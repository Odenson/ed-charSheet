#!/usr/bin/env node
// Makes a small, real-shaped test fixture from a Claude Code session transcript.
// The repo is public, so this is an allowlist: every output object is built from
// scratch out of named fields; no source line is copied and then edited. Text,
// thinking and tool input become filler of the same length. A leak check runs
// before anything is written, and the owner still reviews the result by eye.
//
//   node tools/token-fixture-clean.mjs --session <id> --out <dir> [--projects <dir>]
//        [--max-messages 12] [--max-subagents 2]

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectDirFor, reportCalls, WORKFLOWS } from './token-report.mjs';

const FAKE_SESSION = 'sess-1';
const SHELLS = ['Bash', 'PowerShell'];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/;
const WRAPPER = JSON.stringify({ filler: '' }).length;

const filler = (length) => 'x'.repeat(Math.max(0, length));

// Copies the named keys that are present.
function pick(source, keys) {
  const out = {};
  for (const k of keys) if (source?.[k] !== undefined) out[k] = source[k];
  return out;
}

function cleanUsage(usage) {
  const out = pick(usage, ['input_tokens', 'output_tokens', 'cache_read_input_tokens',
    'cache_creation_input_tokens', 'speed']);
  if (usage.cache_creation) {
    out.cache_creation = pick(usage.cache_creation, ['ephemeral_5m_input_tokens', 'ephemeral_1h_input_tokens']);
  }
  if (usage.output_tokens_details) {
    out.output_tokens_details = pick(usage.output_tokens_details, ['thinking_tokens']);
  }
  return out;
}

// The part of a --dir / --projects value from `plans/` on, or null.
function plansTail(value) {
  const m = /(?:^|\/)(plans(?:\/[A-Za-z0-9._-]+)+)\/?$/.exec(value.replace(/\\/g, '/'));
  return m && !m[1].split('/').includes('..') ? m[1] : null;
}

function rebuildReportCall(call) {
  const words = ['node tools/token-report.mjs'];
  const add = (flag, value) => { if (value) words.push(`--${flag} ${value}`); };
  add('workflow', WORKFLOWS.includes(call.workflow) && call.workflow);
  add('since', ISO.test(call.since ?? '') && call.since);
  add('until', ISO.test(call.until ?? '') && call.until);
  add('dir', call.dir && plansTail(call.dir));
  add('projects', call.projects && plansTail(call.projects));
  add('session', call.session && FAKE_SESSION);
  return words.join(' ');
}

function fillerInput(input) {
  const json = JSON.stringify(input ?? {});
  return json === '{}' ? {} : { filler: filler(json.length - WRAPPER) };
}

function cleanInput(block, agentIds) {
  const input = block.input ?? {};
  if (SHELLS.includes(block.name)) {
    const [call] = reportCalls(input.command);
    if (call) return { command: rebuildReportCall(call) };
  }
  if (block.name === 'Skill' && WORKFLOWS.includes(input.skill)) return { skill: input.skill };
  if (block.name === 'SendMessage') {
    const to = agentIds.get(input.to) ?? filler(String(input.to ?? '').length);
    const rest = JSON.stringify(input).length - JSON.stringify({ to, filler: '' }).length;
    return { to, filler: filler(rest) };
  }
  return fillerInput(input);
}

function cleanBlock(block, agentIds) {
  if (block?.type === 'text') return { type: 'text', text: filler((block.text ?? '').length) };
  if (block?.type === 'thinking') return { type: 'thinking', thinking: filler((block.thinking ?? '').length) };
  if (block?.type === 'tool_use') {
    const name = String(block.name ?? '').startsWith('mcp__') ? 'mcp__tool' : block.name;
    return { type: 'tool_use', id: block.id, name, input: cleanInput(block, agentIds) };
  }
  return null;
}

const messageKey = (line) => line.message.id ?? line.uuid;
const isAssistant = (line) => line.type === 'assistant' && Boolean(line.message?.usage);
const envelope = (line) => ({
  ...pick(line, ['type', 'timestamp']),
  sessionId: FAKE_SESSION,
  ...pick(line, ['uuid', 'isSidechain']),
});

function cleanAssistant(line, messageIds, agentIds) {
  const key = messageKey(line);
  if (!messageIds.has(key)) messageIds.set(key, `msg-${String(messageIds.size + 1).padStart(3, '0')}`);
  const m = line.message;
  const content = (Array.isArray(m.content) ? m.content : [])
    .map((b) => cleanBlock(b, agentIds)).filter(Boolean);
  return {
    ...envelope(line),
    message: {
      id: messageIds.get(key),
      ...pick(m, ['model', 'role', 'stop_reason']),
      usage: cleanUsage(m.usage),
      content,
    },
  };
}

// The workflow a slash-command user line starts, or null.
function commandWorkflow(line) {
  if (line.type !== 'user') return null;
  const content = line.message?.content;
  const texts = typeof content === 'string'
    ? [content]
    : (Array.isArray(content) ? content : []).filter((b) => b.type === 'text').map((b) => b.text ?? '');
  for (const text of texts) {
    if (!text.startsWith('<command-')) continue;
    const name = /<command-name>\/([a-z-]+)<\/command-name>/.exec(text)?.[1];
    if (WORKFLOWS.includes(name)) return name;
  }
  return null;
}

function cleanCommandLine(line) {
  const wf = commandWorkflow(line);
  return {
    ...pick(line, ['type', 'timestamp']),
    sessionId: FAKE_SESSION,
    ...pick(line, ['uuid']),
    message: {
      role: 'user',
      content: `<command-message>${wf}</command-message>\n<command-name>/${wf}</command-name>`,
    },
  };
}

function readLines(file) {
  const lines = [];
  for (const raw of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!raw.trim()) continue;
    try { lines.push(JSON.parse(raw)); } catch { /* a line still being written */ }
  }
  return lines;
}

const toolUses = (lines) => lines.flatMap((l) =>
  (Array.isArray(l.message?.content) ? l.message.content : []).filter((b) => b.type === 'tool_use'));
const reportCallIn = (lines, workflow) => toolUses(lines).some((b) =>
  SHELLS.includes(b.name) && reportCalls(b.input?.command).some((c) => !workflow || c.workflow === workflow));

// Assistant lines grouped by message, in order of first appearance.
function messagesOf(lines) {
  const byId = new Map();
  for (const line of lines.filter(isAssistant)) {
    const key = messageKey(line);
    if (!byId.has(key)) byId.set(key, []);
    byId.get(key).push(line);
  }
  return [...byId.values()];
}

// The /build-feature command line and the report call that ends its run; else any
// workflow pair; else the whole transcript.
function findRun(lines) {
  for (const wanted of [['build-feature'], WORKFLOWS]) {
    for (let start = 0; start < lines.length; start++) {
      const wf = commandWorkflow(lines[start]);
      if (!wanted.includes(wf)) continue;
      for (let end = start + 1; end < lines.length; end++) {
        if (isAssistant(lines[end]) && reportCallIn([lines[end]], wf)) {
          return { command: lines[start], lines: lines.slice(start, end + 1) };
        }
      }
    }
  }
  return { command: lines.find((l) => commandWorkflow(l)) ?? null, lines };
}

const weight = (message) => message.reduce((n, l) => n + JSON.stringify(l.message.content ?? '').length, 0);
const lightest = (messages) => [...messages].sort((a, b) => weight(a) - weight(b))[0];
const sendsTo = (message, ids) => toolUses(message).some((b) => b.name === 'SendMessage' && (!ids || ids.has(b.input?.to)));

// At most `max` whole messages, in their original order. The report call, one
// multi-line message and one SendMessage are kept first; the rest are the earliest.
function trim(messages, max, agentIds) {
  const keep = new Set();
  const want = (message) => { if (message) keep.add(message); };
  want([...messages].reverse().find((m) => reportCallIn(m)));
  const sends = messages.filter((m) => sendsTo(m, agentIds));
  want(lightest(sends.length ? sends : messages.filter((m) => sendsTo(m))));
  if (![...keep].some((m) => m.length > 1)) want(lightest(messages.filter((m) => m.length > 1)));
  for (const m of messages) {
    if (keep.size >= max) break;
    keep.add(m);
  }
  return messages.filter((m) => keep.has(m));
}

// The kept subagents, the continuation target first, then in order of start.
function chooseSubagents(subDir, run, max) {
  if (!fs.existsSync(subDir)) return [];
  const times = run.lines.map((l) => l.timestamp).filter(Boolean).sort();
  const from = times[0];
  const to = times.at(-1);
  const targets = new Set(toolUses(run.lines).filter((b) => b.name === 'SendMessage').map((b) => b.input?.to));
  const agents = fs.readdirSync(subDir).filter((f) => /^agent-.+\.jsonl$/.test(f)).map((f) => {
    const id = f.slice('agent-'.length, -'.jsonl'.length);
    const lines = readLines(path.join(subDir, f));
    const first = lines.find(isAssistant)?.timestamp ?? '';
    let meta = null;
    try { meta = JSON.parse(fs.readFileSync(path.join(subDir, `agent-${id}.meta.json`), 'utf8')); } catch { /* no meta */ }
    return { id, lines, meta, first, inRun: first >= from && first <= to };
  }).filter((a) => a.first);
  const rank = (a) => (a.inRun ? 0 : 2) + (targets.has(a.id) ? 0 : 1);
  return agents.sort((a, b) => rank(a) - rank(b) || a.first.localeCompare(b.first)).slice(0, max);
}

const jsonl = (lines) => lines.map((l) => JSON.stringify(l)).join('\n') + '\n';

export function localIdentities() {
  const git = (key) => {
    try { return execFileSync('git', ['config', key], { encoding: 'utf8' }).trim(); } catch { return ''; }
  };
  let user = '';
  try { user = os.userInfo().username; } catch { /* no user record */ }
  return { home: os.homedir(), user, gitName: git('user.name'), gitEmail: git('user.email') };
}

const normalise = (text) => String(text ?? '').replace(/\\+/g, '/').toLowerCase();

export function findLeaks(text, identities = {}) {
  const hay = normalise(text);
  const leaks = [];
  const known = [['home path', identities.home], ['user name', identities.user],
    ['git user.name', identities.gitName], ['git user.email', identities.gitEmail]];
  for (const [kind, value] of known) {
    const needle = normalise(value).trim();
    if (needle && hay.includes(needle)) leaks.push(`${kind}: ${needle}`);
  }
  const patterns = [
    ['drive path', /(?<![a-z])[a-z]:\//],
    ['/Users/ path', /\/users\//],
    ['/home/ path', /\/home\//],
    ['email or @domain', /@[a-z0-9-]+(\.[a-z0-9-]+)+/],
    ['GitHub URL', /github\.com|githubusercontent\.com/],
  ];
  for (const [kind, re] of patterns) {
    const m = re.exec(hay);
    if (m) leaks.push(`${kind}: ${m[0]}`);
  }
  return leaks;
}

export function cleanSession({
  projectDir, sessionId, outDir, maxMessages = 12, maxSubagents = 2, identities = localIdentities(),
}) {
  const main = readLines(path.join(projectDir, `${sessionId}.jsonl`));
  const run = findRun(main);
  const agents = chooseSubagents(path.join(projectDir, sessionId, 'subagents'), run, maxSubagents);
  const agentIds = new Map(agents.map((a, i) => [a.id, String(i + 1).padStart(3, '0')]));
  const messageIds = new Map();
  const clean = (messages) => messages.flat().map((l) => cleanAssistant(l, messageIds, agentIds));

  const mainLines = clean(trim(messagesOf(run.lines), maxMessages, agentIds));
  if (run.command) mainLines.unshift(cleanCommandLine(run.command));
  const files = new Map([[`${FAKE_SESSION}.jsonl`, jsonl(mainLines)]]);
  agents.forEach((a) => {
    const base = `${FAKE_SESSION}/subagents/agent-${agentIds.get(a.id)}`;
    files.set(`${base}.jsonl`, jsonl(clean(trim(messagesOf(a.lines), maxMessages, agentIds))));
    if (a.meta) {
      const meta = {
        ...pick(a.meta, ['agentType', 'spawnDepth', 'model', 'finished']),
        description: `agent ${Number(agentIds.get(a.id))}`,
      };
      files.set(`${base}.meta.json`, JSON.stringify(meta, null, 2) + '\n');
    }
  });

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'token-fixture-'));
  try {
    for (const [name, text] of files) {
      fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
      fs.writeFileSync(path.join(temp, name), text);
    }
    const leaks = [...files].flatMap(([name, text]) =>
      findLeaks(`${name}\n${text}`, identities).map((leak) => `${name}: ${leak}`));
    if (leaks.length) throw new Error(`leak check failed, nothing written:\n  ${leaks.join('\n  ')}`);
    fs.mkdirSync(outDir, { recursive: true });
    for (const entry of fs.readdirSync(outDir).filter((e) => e.startsWith('sess-'))) {
      fs.rmSync(path.join(outDir, entry), { recursive: true, force: true });
    }
    fs.cpSync(temp, outDir, { recursive: true });
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
  return { files: [...files].map(([name, text]) => ({ path: name, bytes: Buffer.byteLength(text) })) };
}

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i];
  return o;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = args(process.argv.slice(2));
  const maxMessages = Number(a['max-messages'] ?? 12);
  const maxSubagents = Number(a['max-subagents'] ?? 2);
  if (!a.session || !a.out || !Number.isInteger(maxMessages) || !Number.isInteger(maxSubagents)) {
    console.error('usage: token-fixture-clean.mjs --session <id> --out <dir> [--projects dir] [--max-messages 12] [--max-subagents 2]');
    process.exit(2);
  }
  try {
    const { files } = cleanSession({
      projectDir: a.projects ? path.resolve(a.projects) : projectDirFor(process.cwd()),
      sessionId: a.session,
      outDir: path.resolve(a.out),
      maxMessages,
      maxSubagents,
    });
    for (const f of files) console.log(`${f.path}  ${f.bytes} bytes`);
    console.log(`total  ${files.reduce((n, f) => n + f.bytes, 0)} bytes\nleak check: passed`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
