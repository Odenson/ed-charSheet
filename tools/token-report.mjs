#!/usr/bin/env node
// Token and cost report for the feature workflows (/new-feature, /build-feature,
// /release-feature). Reads the Claude Code session transcript (main session plus
// the subagent transcripts beside it), totals usage since a start timestamp, and
// records one run in <dir>/token-usage.json, rendering <dir>/token-usage.md.
//
//   node tools/token-report.mjs --workflow build-feature --since 2026-10-04T10:00:00Z \
//        --dir plans/<slug> [--session <id>] [--until <ISO>] [--projects <dir>]
//   node tools/token-report.mjs --rerender plans/<slug>
//
// Cost is an ESTIMATE from tools/token-pricing.json list prices.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const WORKFLOWS = ['new-feature', 'build-feature', 'release-feature'];

export function loadPricing(file = path.join(here, 'token-pricing.json')) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// Ids and price keys: claude-<family>-<major>[-<minor>][-<YYYYMMDD>]; no minor is x.0.
function parseModel(id) {
  const m = /^claude-([a-z]+)-(\d{1,2})(?:-(\d{1,2}))?(?:-\d{8})?$/.exec(id ?? '');
  return m && { family: m[1], version: Number(m[2]) * 100 + Number(m[3] ?? 0) };
}

// The model's own entry, else the same family's highest version below it (borrowed).
export function resolvePrice(pricing, model) {
  const want = parseModel(model);
  if (!want) return null;
  let best = null;
  for (const [key, price] of Object.entries(pricing.models)) {
    const have = parseModel(key);
    if (have?.family !== want.family || have.version > want.version) continue;
    if (have.version === want.version) return { price, key, borrowed: false };
    if (!best || have.version > best.version) best = { price, key, version: have.version };
  }
  return best && { price: best.price, key: best.key, borrowed: true };
}

export function priceFor(pricing, model) {
  return resolvePrice(pricing, model)?.price ?? null;
}

// One message's usage, in tokens and USD. Returns cost null for an unpriced model.
export function messageCost(pricing, model, usage) {
  const count = (x) => Number(x) || 0;
  const cc = usage.cache_creation || {};
  const w1h = count(cc.ephemeral_1h_input_tokens);
  const w5m = count(cc.ephemeral_5m_input_tokens ?? Math.max(0, count(usage.cache_creation_input_tokens) - w1h));
  const t = {
    input: count(usage.input_tokens),
    output: count(usage.output_tokens),
    cacheRead: count(usage.cache_read_input_tokens),
    cacheWrite: w5m + w1h,
  };
  let p = priceFor(pricing, model);
  let cost = null;
  if (p) {
    // Some models charge more for a long prompt, decided per message.
    if (p.longPrompt && t.input + t.cacheRead + t.cacheWrite > p.longPrompt.overTokens) p = { ...p, ...p.longPrompt };
    const fast = usage.speed === 'fast' ? p.fastMultiplier ?? 1 : 1;
    cost = fast * (t.input * p.input + t.output * p.output + t.cacheRead * p.cacheRead
      + w5m * p.cacheWrite5m + w1h * p.cacheWrite1h) / 1e6;
  }
  return { tokens: t, cost };
}

export function blockChars(content) {
  let c = 0;
  for (const b of Array.isArray(content) ? content : []) {
    if (b.type === 'text') c += (b.text || '').length;
    else if (b.type === 'tool_use') c += JSON.stringify(b.input || {}).length + (b.name || '').length;
    else if (b.type === 'thinking') c += (b.thinking || '').length;
  }
  return c;
}

// Parsed lines of a transcript. `badLines` counts unparsable lines other than the
// last one, which may still be being written.
function parseTranscript(file) {
  const raw = fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.trim());
  const lines = [];
  let badLines = 0;
  raw.forEach((l, i) => {
    let d = null;
    try { d = JSON.parse(l); } catch { /* counted below */ }
    if (d && typeof d === 'object') lines.push(d);
    else if (i < raw.length - 1) badLines++;
  });
  return { lines, badLines };
}

const blocks = (d) => (Array.isArray(d.message?.content) ? d.message.content : []);
const toolUses = (d) => (d.type === 'assistant' ? blocks(d).filter((b) => b?.type === 'tool_use') : []);
const isSynthetic = (d) => Boolean(d.message?.model?.startsWith('<'));
const inWindow = (ts, since, until) => typeof ts === 'string' && ts >= since && (!until || ts < until);

// A transcript repeats one assistant message across several lines (one per content
// block). A finished message has a stop_reason and its recorded counts are final.
// A message cut off before finishing has none: its output is raised to a size
// estimate of the content written (~3.5 chars/token).
function messagesOf(lines) {
  const byId = new Map();
  const synthetic = new Map();
  for (const d of lines) {
    const m = d.message;
    if (d.type !== 'assistant' || !m) continue;
    const id = m.id ?? d.uuid;
    if (isSynthetic(d)) {
      if (!synthetic.has(id)) synthetic.set(id, { id, ts: d.timestamp });
      continue;
    }
    if (!m.usage || !m.model) continue;
    const e = byId.get(id) ?? byId.set(id, { chars: 0, final: null }).get(id);
    e.chars += blockChars(m.content);
    e.last = { ts: d.timestamp, model: m.model, usage: m.usage };
    if (m.stop_reason != null) e.final = e.last;
  }
  const messages = [...byId.values()].map(({ chars, final, last }) => {
    const usage = { ...(final ?? last).usage };
    if (!final) usage.output_tokens = Math.max(Number(usage.output_tokens) || 0, Math.ceil(chars / 3.5));
    return { ts: (final ?? last).ts, model: (final ?? last).model, usage, estimated: !final };
  });
  return { messages, synthetic: [...synthetic.values()] };
}

export function readTranscript(file) {
  return messagesOf(parseTranscript(file).lines);
}

export function readMessages(file) {
  return readTranscript(file).messages;
}

export function projectDirFor(cwd, projectsRoot = path.join(os.homedir(), '.claude', 'projects')) {
  return path.join(projectsRoot, cwd.replace(/[^a-zA-Z0-9]/g, '-'));
}

export class SessionError extends Error {
  constructor(message, candidates = []) {
    super(message);
    this.name = 'SessionError';
    this.candidates = candidates;
  }
}

const LOOKBACK_MS = 30 * 60 * 1000;
const SHELL_TOOLS = ['Bash', 'PowerShell'];

// Does this main transcript show the run: its report call, or the workflow being
// started (typed command or Skill call) shortly before or inside the window?
function matchesRun(lines, { workflow, sinceArg, from, until }) {
  const marker = `<command-name>/${workflow}</command-name>`;
  return lines.some((d) => {
    const started = inWindow(d.timestamp, from, until);
    if (d.type === 'user') {
      const c = d.message?.content;
      const texts = typeof c === 'string' ? [c] : blocks(d).filter((b) => b?.type === 'text').map((b) => b.text);
      return started && texts.some((x) => x?.startsWith('<command-') && x.includes(marker));
    }
    return toolUses(d).some((b) => (b.name === 'Skill' && started && b.input?.skill === workflow)
      || (SHELL_TOOLS.includes(b.name)
        && reportCalls(b.input?.command).some((call) => call.workflow === workflow && call.since === sinceArg)));
  });
}

// Which session this run belongs to: --session, else CLAUDE_CODE_SESSION_ID, else
// the one transcript that shows the workflow. Never picked by age or size.
export function resolveSession({ projectDir, flag, env = process.env, workflow, sinceArg, since, until, warn = console.error }) {
  const has = (id) => fs.existsSync(path.join(projectDir, `${id}.jsonl`));
  if (flag) {
    if (!has(flag)) throw new SessionError(`no transcript for --session ${flag}`);
    return { id: flag, source: 'flag' };
  }
  const envId = env.CLAUDE_CODE_SESSION_ID;
  if (envId) {
    if (has(envId)) return { id: envId, source: 'env' };
    warn(`CLAUDE_CODE_SESSION_ID ${envId} has no transcript here; matching on the workflow instead`);
  }
  const files = fs.existsSync(projectDir) ? fs.readdirSync(projectDir).filter((f) => f.endsWith('.jsonl')) : [];
  if (!files.length) throw new SessionError('no session transcripts in the project folder');
  const from = new Date(Date.parse(since) - LOOKBACK_MS).toISOString();
  const candidates = [];
  for (const f of files) {
    const file = path.join(projectDir, f);
    if (fs.statSync(file).mtimeMs < Date.parse(from)) continue;
    const { lines } = parseTranscript(file);
    const assistant = lines.filter((d) => d.type === 'assistant' && !isSynthetic(d));
    if (!assistant.some((d) => inWindow(d.timestamp, since, until))) continue;
    const times = assistant.map((d) => d.timestamp).filter((x) => typeof x === 'string').sort();
    candidates.push({
      id: f.replace(/\.jsonl$/, ''), first: times[0], last: times.at(-1),
      matched: matchesRun(lines, { workflow, sinceArg, from, until }),
    });
  }
  const matched = candidates.filter((c) => c.matched);
  if (matched.length === 1) {
    warn(`session inferred from workflow match: ${matched[0].id}`);
    return { id: matched[0].id, source: 'inferred' };
  }
  const why = matched.length ? `${matched.length} sessions match /${workflow}` : `no session matches /${workflow}`;
  throw new SessionError(`${why}; re-run with --session <id>`, candidates);
}

const agentFiles = (subDir) => (fs.existsSync(subDir) ? fs.readdirSync(subDir).filter((n) => n.endsWith('.jsonl')).sort() : []);

function readMeta(subDir, file) {
  try { return JSON.parse(fs.readFileSync(path.join(subDir, file.replace(/\.jsonl$/, '.meta.json')), 'utf8')) ?? null; } catch { return null; }
}

function agentLabel(meta) {
  const name = meta?.agentType || (meta?.isFork === true ? 'fork' : meta?.description ? `subagent (${meta.description})` : 'subagent');
  return meta?.spawnDepth > 1 ? `${name} (depth ${meta.spawnDepth})` : name;
}

// Everything in the window: one row per message, plus marker rows for spawns and
// continuations, and the counts of synthetic and estimated messages.
function scan({ projectDir, sessionId, since, until, pricing }) {
  const subDir = path.join(projectDir, sessionId, 'subagents');
  const transcripts = [{ agent: 'orchestrator', file: path.join(projectDir, `${sessionId}.jsonl`) }]
    .concat(agentFiles(subDir).map((f) => ({ agent: agentLabel(readMeta(subDir, f)), name: f, file: path.join(subDir, f) })));
  const rows = [];
  const sends = new Map();
  let synthetic = 0;
  let estimated = 0;
  const mark = (agent, kind) => rows.push({ agent, marker: kind, model: null, tokens: zero(), cost: 0 });
  for (const tr of transcripts) {
    const { lines } = parseTranscript(tr.file);
    const t = messagesOf(lines);
    // Spawned in this window only if its first message is.
    if (tr.name && t.messages.length && inWindow(t.messages[0].ts, since, until)) mark(tr.agent, 'spawn');
    for (const m of t.messages) {
      if (!inWindow(m.ts, since, until)) continue;
      if (m.estimated) estimated++;
      rows.push({ agent: tr.agent, model: m.model, ...messageCost(pricing, m.model, m.usage) });
    }
    synthetic += t.synthetic.filter((x) => inWindow(x.ts, since, until)).length;
    for (const d of lines) {
      if (!inWindow(d.timestamp, since, until)) continue;
      for (const b of toolUses(d)) if (b.name === 'SendMessage') sends.set(b.id, b.input?.to);
    }
  }
  for (const to of sends.values()) {
    const target = transcripts.find((tr) => tr.name === `agent-${to}.jsonl`);
    if (target) mark(target.agent, 'continuation');
  }
  return { rows, synthetic, estimated };
}

// Rows: { agent, model, tokens, cost } per message in [since, until).
export function collect(options) {
  return scan(options).rows;
}

const zero = () => ({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
function addTo(acc, r) {
  for (const k of Object.keys(acc.tokens)) acc.tokens[k] += r.tokens[k];
  if (r.cost == null) acc.unpriced = true; else acc.cost += r.cost;
  acc.messages += 1;
}
const blank = () => ({ tokens: zero(), cost: 0, messages: 0, spawns: 0, unpriced: false });

export function summarize(rows) {
  const byAgent = {}, byModel = {}, total = blank();
  for (const r of rows) {
    const agent = (byAgent[r.agent] ??= blank());
    if (r.marker === 'spawn') agent.spawns += 1;
    else if (r.marker === 'continuation') agent.continuations = (agent.continuations ?? 0) + 1;
    else {
      addTo(agent, r);
      addTo((byModel[r.model] ??= blank()), r);
      addTo(total, r);
    }
  }
  byAgent.orchestrator && (byAgent.orchestrator.spawns = 1);
  return { total, byAgent, byModel };
}

// Checks that the transcripts still have the shape the report reads. Returns one
// line per file and problem. Files are named relatively: the report is committed.
export function checkShape({ projectDir, sessionId, since, until }) {
  const subDir = path.join(projectDir, sessionId, 'subagents');
  const files = [{ name: `${sessionId}.jsonl`, file: path.join(projectDir, `${sessionId}.jsonl`) }]
    .concat(agentFiles(subDir).map((f) => ({ name: `subagents/${f}`, file: path.join(subDir, f), agent: f })));
  const warnings = [];
  let active = false;
  for (const { name, file, agent } of files) {
    const problems = new Map();
    const note = (problem, count = 1) => problems.set(problem, (problems.get(problem) ?? 0) + count);
    const { lines, badLines } = parseTranscript(file);
    if (badLines) note('unparsable line', badLines);
    for (const d of lines) {
      if ((d.type !== 'assistant' && d.type !== 'user') || (d.type === 'assistant' && isSynthetic(d))) continue;
      if (Number.isNaN(Date.parse(d.timestamp))) note(`unparsable ${d.type} timestamp`);
      if (d.type !== 'assistant') continue;
      if (inWindow(d.timestamp, since, until)) active = true;
      const m = d.message ?? {};
      if (!m.id) note('missing message.id');
      if (!m.model) note('missing message.model');
      if (!m.usage) note('missing message.usage');
      else for (const k of ['input_tokens', 'output_tokens']) if (typeof m.usage[k] !== 'number') note(`no numeric ${k}`);
    }
    if (agent) {
      const meta = readMeta(subDir, agent);
      if (!meta) note('missing .meta.json');
      else if (!meta.agentType && meta.isFork !== true) note('.meta.json without agentType');
    }
    for (const [problem, count] of problems) warnings.push(`${name}: ${problem} (${count})`);
  }
  if (!active) warnings.push(`${sessionId}: no assistant line in the window`);
  return warnings;
}

export const freshTokens = (t) => t.input + t.output + t.cacheWrite;
const n = (x) => x.toLocaleString('en-US');
const usd = (x, unpriced) => (unpriced ? '≥ ' : '') + '$' + x.toFixed(x < 1 ? 3 : 2);
const STALE_MS = 90 * 24 * 60 * 60 * 1000;
const isStale = (run) => Boolean(run.pricingAsOf) && Date.parse(run.until) - Date.parse(run.pricingAsOf) > STALE_MS;

function table(head, rows) {
  const line = (cells) => '| ' + cells.map((c) => String(c).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|')).join(' | ') + ' |';
  return [line(head), line(head.map((_, i) => (i === 0 ? '---' : '---:'))), ...rows.map(line)].join('\n');
}
function tokenCells(s) {
  return [usd(s.cost, s.unpriced), n(freshTokens(s.tokens)), n(s.tokens.input), n(s.tokens.output), n(s.tokens.cacheRead), n(s.tokens.cacheWrite)];
}
const COLS = ['Est. cost', 'Fresh tokens', 'Input', 'Output', 'Cache read', 'Cache write'];

function intro(runs) {
  const numbers = (test) => runs.flatMap((r, i) => (test(r) ? [i + 1] : []));
  const named = (list) => `Run${list.length > 1 ? 's' : ''} ${list.join(', ')}`;
  const text = ['Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs '
    + 'about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes.'];
  const dates = [...new Set(runs.map((r) => r.pricingAsOf).filter(Boolean))];
  if (dates.length) text.push(`Price list dated ${dates.join(', ')}.`);
  const oldPrices = numbers((r) => !r.pricingAsOf);
  if (oldPrices.length) text.push(`${named(oldPrices)} used an earlier price table.`);
  if (runs.some((r) => r.estimatedOutputMessages != null)) {
    text.push('Output is the recorded count; a message cut off before finishing is estimated from its size.');
  }
  const oldOutput = numbers((r) => r.estimatedOutputMessages == null);
  if (oldOutput.length) {
    text.push(`${named(oldOutput)} counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).`);
  }
  return text.join(' ');
}

function notes(r) {
  const unpriced = r.unpricedModels ?? Object.entries(r.byModel).filter(([, s]) => s.unpriced).map(([m]) => m);
  const out = [];
  if (unpriced.length) out.push(`> Unpriced models: ${unpriced.join(', ')}; cost is a lower bound.`);
  for (const [model, key] of Object.entries(r.borrowedPrices ?? {})) {
    out.push(`> Priced from an older model: ${model} (as ${key}). The estimate may be high or low.`);
  }
  if (r.estimatedOutputMessages > 0) out.push(`> Output estimated for ${r.estimatedOutputMessages} cut-off message(s).`);
  if (r.skipped?.synthetic > 0) out.push(`> Skipped ${r.skipped.synthetic} synthetic message(s).`);
  if (r.formatWarnings?.length) out.push(`> Transcript format warnings: ${r.formatWarnings.join('; ')}.`);
  return out.flatMap((line) => [line, '']);
}

// A run record is plain JSON, so token-usage.md can be re-rendered from it.
export function render(slug, runs, pricing) {
  const out = [`# Token usage: ${slug}`, '', intro(runs), ''];
  for (const asOf of new Set(runs.filter(isStale).map((r) => r.pricingAsOf))) {
    out.push(`> Prices as of ${asOf} are more than 90 days old.`, '');
  }
  const wf = {};
  for (const r of runs) {
    const w = (wf[r.workflow] ??= { ...blank(), runs: 0 });
    for (const k of Object.keys(w.tokens)) w.tokens[k] += r.total.tokens[k];
    w.cost += r.total.cost; w.unpriced ||= r.total.unpriced; w.runs += 1;
  }
  const all = blank();
  out.push('## Total per workflow', '');
  out.push(table(['Workflow', 'Runs', ...COLS], Object.entries(wf).map(([k, w]) => {
    for (const x of Object.keys(all.tokens)) all.tokens[x] += w.tokens[x];
    all.cost += w.cost; all.unpriced ||= w.unpriced;
    return ['/' + k, String(w.runs), ...tokenCells(w)];
  }).concat([['**All workflows**', String(runs.length), ...tokenCells(all)]])), '');
  runs.forEach((r, i) => {
    const models = r.mainModels.filter(Boolean).join(', ') || 'none recorded';
    out.push(`## Run ${i + 1}: /${r.workflow} — ${r.finished.slice(0, 16).replace('T', ' ')}Z`, '',
      `Window: ${r.since} → ${r.until}. Session: ${r.session}${r.sessionSource ? ` (${r.sessionSource})` : ''}. Main-session model(s): ${models}.`
      + (r.note ? ` ${r.note}` : ''), '');
    out.push('### By model (mode)', '', table(['Model', ...COLS],
      Object.entries(r.byModel).map(([m, s]) => [m, ...tokenCells(s)])), '');
    const continued = Object.values(r.byAgent).some((s) => s.continuations > 0);
    const counts = (s) => (continued ? [s.spawns, s.continuations ?? 0] : [s.spawns]);
    out.push('### By participant', '', table(['Participant', 'Spawns', ...(continued ? ['Continuations'] : []), ...COLS],
      Object.entries(r.byAgent).map(([a, s]) => [a, ...counts(s), ...tokenCells(s)])
        .concat([['**Workflow total**', '', ...(continued ? [''] : []), ...tokenCells(r.total)]])), '');
    out.push(...notes(r));
  });
  return out.join('\n');
}

function writeMarkdown(dir, runs, pricing) {
  const md = path.join(dir, 'token-usage.md');
  fs.writeFileSync(md, render(path.basename(path.resolve(dir)), runs, pricing) + '\n');
  return md;
}

// Rewrites token-usage.md from token-usage.json; the JSON is left alone.
export function rerender(dir, pricing) {
  const { runs } = JSON.parse(fs.readFileSync(path.join(dir, 'token-usage.json'), 'utf8'));
  return writeMarkdown(dir, runs, pricing);
}

export function record({ dir, workflow, since, until, projectDir, sessionId, sessionSource, pricing, note }) {
  const { rows, synthetic, estimated } = scan({ projectDir, sessionId, since, until, pricing });
  const messages = rows.filter((r) => !r.marker);
  if (!messages.length) throw new SessionError(`session ${sessionId} has no message between ${since} and ${until}`);
  const mainModels = [...new Set(messages.filter((r) => r.agent === 'orchestrator').map((r) => r.model).filter(Boolean))];
  const unpriced = [];
  const borrowed = {};
  for (const model of new Set(messages.map((r) => r.model))) {
    const p = resolvePrice(pricing, model);
    if (!p) unpriced.push(model);
    else if (p.borrowed) borrowed[model] = p.key;
  }
  const formatWarnings = checkShape({ projectDir, sessionId, since, until });
  const run = {
    workflow, since, until, finished: until, session: sessionId, ...(sessionSource && { sessionSource }),
    mainModels, note: note || '', pricingAsOf: pricing.asOf, estimatedOutputMessages: estimated,
    ...(unpriced.length && { unpricedModels: unpriced }),
    ...(Object.keys(borrowed).length && { borrowedPrices: borrowed }),
    ...(synthetic && { skipped: { synthetic } }),
    ...(formatWarnings.length && { formatWarnings }),
    ...summarize(rows),
  };
  if (unpriced.length) console.error(`unpriced models (cost is a lower bound): ${unpriced.join(', ')}`);
  const older = Object.entries(borrowed).map(([m, k]) => `${m} (as ${k})`);
  if (older.length) console.error(`priced from an older model: ${older.join(', ')}`);
  if (isStale(run)) console.error(`prices as of ${run.pricingAsOf} are more than 90 days old; update tools/token-pricing.json`);
  fs.mkdirSync(dir, { recursive: true });
  const jf = path.join(dir, 'token-usage.json');
  const runs = fs.existsSync(jf) ? JSON.parse(fs.readFileSync(jf, 'utf8')).runs : [];
  // Re-running for the same window replaces the earlier record.
  const next = runs.filter((r) => !(r.workflow === workflow && r.since === since)).concat(run)
    .sort((a, b) => a.since.localeCompare(b.since));
  fs.writeFileSync(jf, JSON.stringify({ schema: 'ed-token-usage/1', runs: next }, null, 2) + '\n');
  return { run, md: writeMarkdown(dir, next, pricing), jf };
}

// Splits a shell command (Bash or PowerShell) into simple commands, each a list of
// words with quotes stripped. Separators are unquoted ; & | < > and newline;
// comments, heredoc bodies and here-strings are skipped.
function shellSegments(command) {
  const s = String(command ?? '').replace(/\r\n/g, '\n').replace(/[\\`]\n/g, ' ');
  const segments = [[]];
  const heredocs = [];
  let word = null;
  let quote = null;
  const endWord = () => { if (word !== null) segments.at(-1).push(word); word = null; };
  const endSegment = () => { endWord(); if (segments.at(-1).length) segments.push([]); };
  // Index of the newline ending the first line from `from` that `isEnd` accepts.
  const skipPast = (from, isEnd) => {
    let start = from;
    while (start < s.length) {
      const nl = s.indexOf('\n', start);
      const stop = nl < 0 ? s.length : nl;
      if (isEnd(s.slice(start, stop))) return stop;
      start = stop + 1;
    }
    return s.length;
  };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quote) {
      if (c === quote) quote = null;
      else if (c === '\\' && quote === '"' && s[i + 1] === '"') word += s[++i];
      else word += c;
    } else if (c === '@' && (s[i + 1] === '"' || s[i + 1] === "'") && s[i + 2] === '\n') {
      const close = s[i + 1] + '@';
      endSegment();
      i = skipPast(i + 3, (l) => l.startsWith(close));
    } else if (c === '"' || c === "'") {
      quote = c;
      word ??= '';
    } else if (c === '\\' && /["';&|<>]/.test(s[i + 1] ?? '')) {
      word = (word ?? '') + s[++i];
    } else if (c === '#' && word === null) {
      const nl = s.indexOf('\n', i);
      i = (nl < 0 ? s.length : nl) - 1;
    } else if (c === '<' && s[i + 1] === '<') {
      const m = /^<<(-?)[ \t]*(['"]?)([A-Za-z_]\w*)\2/.exec(s.slice(i));
      endSegment();
      if (m) { heredocs.push(m[3]); i += m[0].length - 1; } else i += 1;
    } else if (c === '\n') {
      endSegment();
      while (heredocs.length) {
        const delim = heredocs.shift();
        i = skipPast(i + 1, (l) => l.trim() === delim);
      }
    } else if (/[;&|<>]/.test(c)) {
      endSegment();
    } else if (/\s/.test(c)) {
      endWord();
    } else {
      word = (word ?? '') + c;
    }
  }
  endWord();
  return segments.filter((x) => x.length);
}

// Every `node …token-report.mjs …` invocation in a shell command.
export function reportCalls(command) {
  const calls = [];
  for (const words of shellSegments(command)) {
    let i = 0;
    while (i < words.length && /^[A-Za-z_]\w*=/.test(words[i])) i++;
    if (!/(^|[\\/])node(\.exe)?$/i.test(words[i] ?? '')) continue;
    do i++; while (words[i]?.startsWith('-'));
    if (!/(^|[\\/])token-report\.mjs$/.test(words[i] ?? '')) continue;
    const a = args(words.slice(i + 1));
    const { workflow, since, until, dir, projects, session } = a;
    calls.push({ workflow, since, until, dir, projects, session });
  }
  return calls;
}

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i];
  return o;
}

const USAGE = 'usage: token-report.mjs --workflow <new-feature|build-feature|release-feature> --since <ISO> --dir <plans/...> '
  + '[--until ISO] [--session id] [--projects dir] [--note text]\n       token-report.mjs --rerender <plans/...>';

function fail(message) {
  console.error(message);
  process.exit(2);
}

function main(argv) {
  const a = args(argv);
  if (argv.includes('--rerender')) {
    if (!a.rerender) fail(USAGE);
    if (!fs.existsSync(path.join(a.rerender, 'token-usage.json'))) fail(`no token-usage.json in ${a.rerender}`);
    console.log(rerender(a.rerender, loadPricing()));
    return;
  }
  if (!WORKFLOWS.includes(a.workflow) || !a.since || !a.dir) fail(USAGE);
  const [since, until] = [a.since, a.until || Date.now()].map((x) => new Date(x));
  if (Number.isNaN(since.getTime()) || Number.isNaN(until.getTime())) fail(`--since and --until must be ISO date-times\n${USAGE}`);
  const window = { since: since.toISOString(), until: until.toISOString() };
  const projectDir = a.projects ? path.resolve(a.projects) : projectDirFor(process.cwd());
  try {
    const session = resolveSession({ projectDir, flag: a.session, workflow: a.workflow, sinceArg: a.since, ...window });
    const { run, md } = record({
      dir: a.dir, workflow: a.workflow, ...window, projectDir, sessionId: session.id,
      sessionSource: session.source, pricing: loadPricing(), note: a.note,
    });
    for (const w of run.formatWarnings ?? []) console.error(`transcript format warning: ${w}`);
    console.log(`${md}\n/${a.workflow}: ${usd(run.total.cost, run.total.unpriced)} est. `
      + `(${n(freshTokens(run.total.tokens))} fresh tokens, ${n(run.total.tokens.cacheRead)} cache-read)`);
  } catch (e) {
    if (!(e instanceof SessionError)) throw e;
    const list = e.candidates.map((c) => `  ${c.id}  ${c.first} to ${c.last}  ${c.matched ? 'matched' : 'no match'}`);
    fail([e.message, ...list, 'Nothing was written. Re-run with --session <id>.'].join('\n'));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
