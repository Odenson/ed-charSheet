import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as tr from './token-report.mjs';
import { cleanSession, findLeaks, localIdentities } from './token-fixture-clean.mjs';
import { loadPricing, priceFor, messageCost, readMessages, collect, summarize, record, projectDirFor } from './token-report.mjs';

const pricing = loadPricing();

function line(id, ts, model, usage, content = [{ type: 'text', text: 'x' }], stop_reason = null) {
  return JSON.stringify({ type: 'assistant', timestamp: ts, uuid: id + ts, message: { id, model, usage, content, stop_reason } });
}
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tok-'));
  const sid = 'sess1';
  fs.mkdirSync(path.join(root, sid, 'subagents'), { recursive: true });
  const u = (extra = {}) => ({ input_tokens: 10, output_tokens: 100, cache_read_input_tokens: 1000, cache_creation_input_tokens: 200,
    cache_creation: { ephemeral_5m_input_tokens: 0, ephemeral_1h_input_tokens: 200 }, ...extra });
  fs.writeFileSync(path.join(root, `${sid}.jsonl`), [
    line('old', '2026-01-01T00:00:00.000Z', 'claude-sonnet-5-5', u()),
    line('m1', '2026-01-02T00:00:00.000Z', 'claude-sonnet-5-5', u()),
    line('m1', '2026-01-02T00:00:00.000Z', 'claude-sonnet-5-5', u()), // duplicate block line
    'not json',
  ].join('\n'));
  fs.writeFileSync(path.join(root, sid, 'subagents', 'agent-a.jsonl'),
    line('s1', '2026-01-02T01:00:00.000Z', 'claude-opus-5-5', u({ speed: 'fast' })));
  fs.writeFileSync(path.join(root, sid, 'subagents', 'agent-a.meta.json'), JSON.stringify({ agentType: 'feature-dev' }));
  return { root, sid };
}

test('priceFor: longest prefix wins; unknown is null', () => {
  assert.equal(priceFor(pricing, 'claude-opus-5-5').input, 4);
  assert.equal(priceFor(pricing, 'claude-opus-5-20260101').input, 5);
  assert.equal(priceFor(pricing, 'claude-fable-5-1').output, 50);
  assert.equal(priceFor(pricing, 'gpt-x'), null);
});

test('messageCost: splits cache writes by TTL and doubles fast mode', () => {
  const usage = { input_tokens: 1e6, output_tokens: 1e6, cache_read_input_tokens: 1e6, cache_creation_input_tokens: 2e6,
    cache_creation: { ephemeral_5m_input_tokens: 1e6, ephemeral_1h_input_tokens: 1e6 } };
  const std = messageCost(pricing, 'claude-sonnet-5-5', usage);
  near(std.cost, 2 + 10 + 0.1 + 2.5 + 4);
  assert.equal(std.tokens.cacheWrite, 2e6);
  assert.equal(messageCost(pricing, 'claude-opus-5-5', { ...usage, speed: 'fast' }).cost,
    2 * (4 + 20 + 0.2 + 5 + 8));
  assert.equal(messageCost(pricing, 'mystery', usage).cost, null);
});

test('readMessages: dedupes by message id and estimates output only for a cut-off message', () => {
  const { root, sid } = fixture();
  const big = [{ type: 'text', text: 'y'.repeat(3500) }];
  fs.writeFileSync(path.join(root, 'big.jsonl'), [
    line('cut', '2026-01-02T00:00:00.000Z', 'claude-sonnet-5-5', { input_tokens: 1, output_tokens: 5 }, big),
    line('done', '2026-01-02T00:00:01.000Z', 'claude-sonnet-5-5', { input_tokens: 1, output_tokens: 5 }, big, 'end_turn'),
  ].join('\n'));
  const msgs = readMessages(path.join(root, 'big.jsonl'));
  assert.equal(msgs.length, 2);
  assert.deepEqual(msgs.map((m) => m.usage.output_tokens), [1000, 5]);
  assert.equal(readMessages(path.join(root, `${sid}.jsonl`)).length, 2);
});

test('collect + summarize: window filter, per-participant and per-model totals', () => {
  const { root, sid } = fixture();
  const rows = collect({ projectDir: root, sessionId: sid, since: '2026-01-02T00:00:00.000Z', pricing });
  const s = summarize(rows);
  assert.equal(s.byAgent.orchestrator.messages, 1); // 'old' excluded, duplicate collapsed
  assert.equal(s.byAgent['feature-dev'].spawns, 1);
  assert.deepEqual(Object.keys(s.byModel).sort(), ['claude-opus-5-5', 'claude-sonnet-5-5']);
  assert.ok(Math.abs(s.total.cost - (s.byModel['claude-opus-5-5'].cost + s.byModel['claude-sonnet-5-5'].cost)) < 1e-9);
});

test('record: writes json + md, totals per workflow, re-run replaces same window', () => {
  const { root, sid } = fixture();
  const dir = path.join(root, 'out');
  const base = { dir, projectDir: root, sessionId: sid, pricing, until: '2026-02-01T00:00:00.000Z' };
  record({ ...base, workflow: 'new-feature', since: '2026-01-02T00:00:00.000Z' });
  record({ ...base, workflow: 'build-feature', since: '2026-01-02T00:30:00.000Z' });
  record({ ...base, workflow: 'build-feature', since: '2026-01-02T00:30:00.000Z' });
  const j = JSON.parse(fs.readFileSync(path.join(dir, 'token-usage.json'), 'utf8'));
  assert.equal(j.runs.length, 2);
  const md = fs.readFileSync(path.join(dir, 'token-usage.md'), 'utf8');
  assert.match(md, /## Total per workflow/);
  assert.match(md, /\/new-feature/);
  assert.match(md, /\*\*All workflows\*\*/);
  assert.match(md, /### By model \(mode\)/);
});

test('projectDirFor mirrors the Claude Code project folder naming', () => {
  assert.equal(projectDirFor('/a/b.c/d', '/p'), path.join('/p', '-a-b-c-d'));
});

test('projectDirFor also sanitises Windows paths (drive colon, backslashes)', () => {
  assert.equal(
    projectDirFor('C:\\Users\\Gary\\workspace\\EDApps\\ed-charSheet', '/p'),
    path.join('/p', 'C--Users-Gary-workspace-EDApps-ed-charSheet'),
  );
});

// ---------------------------------------------------------------------------
// Helpers for the tests below. New exports are reached through `tr.` so that a
// missing one fails its own tests instead of the whole file.

const here = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(here, 'token-report.mjs');
const CLEANER = path.join(here, 'token-fixture-clean.mjs');
const FIXTURE = path.join(here, 'fixtures', 'token-report');

// Made-up prices (USD per million tokens) so cost literals do not move when the
// real table is updated.
const TABLE = {
  asOf: '2026-11-01',
  models: {
    'claude-opus-5-5': { input: 10, output: 100, cacheRead: 1, cacheWrite5m: 20, cacheWrite1h: 30 },
    'claude-sonnet-5-5': { input: 1, output: 10, cacheRead: 0.1, cacheWrite5m: 2, cacheWrite1h: 3 },
  },
};

const SINCE = '2026-11-10T12:00:00.000Z';
const UNTIL = '2026-11-10T13:00:00.000Z';
const RAW_SINCE = '2026-11-10T12:00:00Z';
const at = (hhmm, day = '10') => `2026-11-${day}T${hhmm}:00.000Z`;

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'tok-'));
const read = (f) => fs.readFileSync(f, 'utf8');
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);
const USAGE = { input_tokens: 10, output_tokens: 100, cache_read_input_tokens: 1000, cache_creation_input_tokens: 200 };

let seq = 0;
function msg(ts, { id = `m${++seq}`, model = 'claude-sonnet-5-5', usage = USAGE, content = [{ type: 'text', text: 'x' }], stop = 'end_turn' } = {}) {
  return { type: 'assistant', timestamp: ts, uuid: `u${++seq}`, message: { id, model, role: 'assistant', stop_reason: stop, usage, content } };
}
const user = (ts, content) => ({ type: 'user', timestamp: ts, uuid: `u${++seq}`, message: { role: 'user', content } });
const command = (ts, wf) => user(ts, `<command-message>${wf}</command-message>\n<command-name>/${wf}</command-name>`);
const tool = (name, input, id = `t${++seq}`) => ({ type: 'tool_use', id, name, input });
const reportCommand = (wf = 'build-feature', since = RAW_SINCE) =>
  `node tools/token-report.mjs --workflow ${wf} --since ${since} --dir plans/x`;
const send = (to, id) => tool('SendMessage', { to, message: 'go' }, id);

const toJsonl = (lines) => lines.map((l) => (typeof l === 'string' ? l : JSON.stringify(l))).join('\n') + '\n';
function writeSession(root, sid, lines, mtime = UNTIL) {
  const file = path.join(root, `${sid}.jsonl`);
  fs.writeFileSync(file, toJsonl(lines));
  fs.utimesSync(file, new Date(mtime), new Date(mtime));
}
function writeAgent(root, sid, id, lines, meta = { agentType: 'feature-dev', spawnDepth: 1 }) {
  const dir = path.join(root, sid, 'subagents');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `agent-${id}.jsonl`), toJsonl(lines));
  if (meta) fs.writeFileSync(path.join(dir, `agent-${id}.meta.json`), JSON.stringify(meta));
}
const summary = (root, { since = SINCE, until = UNTIL, sid = 's', table = TABLE } = {}) =>
  summarize(collect({ projectDir: root, sessionId: sid, since, until, pricing: table }));
const runRecord = (root, extra = {}) => record({
  dir: path.join(root, 'out'), workflow: 'build-feature', since: SINCE, until: UNTIL,
  projectDir: root, sessionId: 's', pricing: TABLE, ...extra,
});

function cli(args) {
  const env = { ...process.env };
  delete env.CLAUDE_CODE_SESSION_ID;
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8', env });
}

// ---------------------------------------------------------------------------
// I2: output counting

test('readTranscript: a finished message uses the last line that has a stop_reason', () => {
  const root = tmp();
  const u = (output_tokens) => ({ input_tokens: 1, output_tokens });
  writeSession(root, 's', [
    msg(at('12:01'), { id: 'a', usage: u(50), stop: 'tool_use' }),
    msg(at('12:01'), { id: 'a', usage: u(7), stop: null }),
  ]);
  const { messages, synthetic } = tr.readTranscript(path.join(root, 's.jsonl'));
  assert.equal(messages.length, 1);
  assert.equal(messages[0].usage.output_tokens, 50);
  assert.equal(messages[0].estimated, false);
  assert.equal(messages[0].model, 'claude-sonnet-5-5');
  assert.deepEqual(synthetic, []);
});

test('readTranscript: a cut-off message takes the last line, raised to the size of all its blocks', () => {
  const root = tmp();
  const text = (n) => [{ type: 'text', text: 'y'.repeat(n) }];
  writeSession(root, 's', [
    msg(at('12:01'), { id: 'a', usage: { output_tokens: 1 }, content: text(1750), stop: null }),
    msg(at('12:01'), { id: 'a', usage: { output_tokens: 2 }, content: text(1750), stop: null }),
    msg(at('12:02'), { id: 'b', usage: { output_tokens: 2000 }, content: text(35), stop: null }),
  ]);
  const { messages } = tr.readTranscript(path.join(root, 's.jsonl'));
  assert.deepEqual(messages.map((m) => [m.usage.output_tokens, m.estimated]), [[1000, true], [2000, true]]);
});

test('readTranscript: synthetic messages are listed once per id and are not messages', () => {
  const root = tmp();
  writeSession(root, 's', [
    msg(at('12:01'), { id: 'z', model: '<synthetic>' }),
    msg(at('12:01'), { id: 'z', model: '<synthetic>' }),
    msg(at('12:02'), { id: 'a' }),
  ]);
  const t = tr.readTranscript(path.join(root, 's.jsonl'));
  assert.equal(t.messages.length, 1);
  assert.deepEqual(t.synthetic.map((x) => x.id), ['z']);
  assert.equal(readMessages(path.join(root, 's.jsonl')).length, 1);
});

test('record: counts estimated and synthetic messages inside the window only, across transcripts', () => {
  const root = tmp();
  writeSession(root, 's', [
    msg(at('11:00'), { stop: null }),
    msg(at('11:01'), { model: '<synthetic>' }),
    msg(at('12:01'), { stop: null }),
    msg(at('12:02'), { model: '<synthetic>' }),
  ]);
  writeAgent(root, 's', 'a', [msg(at('12:03'), { stop: null }), msg(at('12:04'), { model: '<synthetic>' })]);
  const { run, md } = runRecord(root);
  assert.equal(run.estimatedOutputMessages, 2);
  assert.equal(run.skipped.synthetic, 2);
  const text = read(md);
  assert.ok(text.includes('> Output estimated for 2 cut-off message(s).'));
  assert.ok(text.includes('> Skipped 2 synthetic message(s).'));
});

test('record: stores estimatedOutputMessages 0 and no empty notes on a clean run', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'))]);
  const { run, md } = runRecord(root);
  assert.equal(run.estimatedOutputMessages, 0);
  assert.equal(run.pricingAsOf, TABLE.asOf);
  assert.equal(run.skipped?.synthetic ?? 0, 0);
  assert.ok(!('sessionSource' in run));
  assert.doesNotMatch(read(md), /^> /m);
});

// ---------------------------------------------------------------------------
// reportCalls (shared parser)

test('reportCalls: reads flags up to a chain, pipe or redirect and strips quotes', () => {
  const [call, ...rest] = tr.reportCalls(
    'cd x && node "tools/token-report.mjs" --workflow build-feature --since "2026-11-10T12:00:00Z" --dir \'plans/x\' | tee log --session nope; echo done',
  );
  assert.equal(rest.length, 0);
  assert.equal(call.workflow, 'build-feature');
  assert.equal(call.since, RAW_SINCE);
  assert.equal(call.dir, 'plans/x');
  assert.equal(call.session, undefined);
});

test('reportCalls: joins PowerShell backtick and backslash line continuations', () => {
  for (const c of ['`', '\\']) {
    const [call] = tr.reportCalls(`node tools\\token-report.mjs --workflow new-feature ${c}\n  --since ${RAW_SINCE} ${c}\n  --session abc`);
    assert.deepEqual([call.workflow, call.since, call.session], ['new-feature', RAW_SINCE, 'abc']);
  }
});

test('reportCalls: ignores heredoc bodies, searches and other mentions', () => {
  assert.deepEqual(tr.reportCalls(`cat > notes <<'EOF'\n${reportCommand()}\nEOF\nls`), []);
  assert.deepEqual(tr.reportCalls('grep -rn "node tools/token-report.mjs --workflow build-feature" .'), []);
  assert.deepEqual(tr.reportCalls('cat tools/token-report.mjs'), []);
});

// ---------------------------------------------------------------------------
// I3: session resolution

const resolve = (root, extra = {}) => {
  const warnings = [];
  const result = tr.resolveSession({
    projectDir: root, env: {}, workflow: 'build-feature', sinceArg: RAW_SINCE, since: SINCE, until: UNTIL,
    warn: (m) => warnings.push(String(m)), ...extra,
  });
  return { ...result, warnings };
};
const sessionError = (fn) => {
  let caught;
  assert.throws(fn, (e) => { caught = e; return e instanceof tr.SessionError; });
  return caught;
};
const plain = () => [msg(at('12:05'))];

function twoSessions(matching) {
  const root = tmp();
  writeSession(root, 'mine', matching, '2026-11-10T12:30:00.000Z');
  writeSession(root, 'other', plain(), '2026-11-20T00:00:00.000Z');
  return root;
}

test('resolveSession: --session beats the env variable; env beats a newer transcript', () => {
  const root = twoSessions(plain());
  const env = { CLAUDE_CODE_SESSION_ID: 'mine' };
  assert.deepEqual([resolve(root, { env }).id, resolve(root, { env }).source], ['mine', 'env']);
  const f = resolve(root, { env, flag: 'other' });
  assert.deepEqual([f.id, f.source], ['other', 'flag']);
});

test('resolveSession: a --session with no transcript is a SessionError', () => {
  const root = twoSessions(plain());
  sessionError(() => resolve(root, { flag: 'gone', env: { CLAUDE_CODE_SESSION_ID: 'mine' } }));
});

test('resolveSession: an env id with no file warns and falls back to the workflow match', () => {
  const root = twoSessions([command(at('11:58'), 'build-feature'), ...plain()]);
  const r = resolve(root, { env: { CLAUDE_CODE_SESSION_ID: 'gone' } });
  assert.deepEqual([r.id, r.source], ['mine', 'inferred']);
  assert.ok(r.warnings.length >= 2);
  assert.ok(r.warnings.includes('session inferred from workflow match: mine'));
});

test('resolveSession: matches on a typed command, a Skill call or the report call', () => {
  const cases = {
    'typed command': [command(at('11:50'), 'build-feature'), ...plain()],
    'command in a text block': [user(at('11:50'), [{ type: 'text', text: '<command-name>/build-feature</command-name>' }]), ...plain()],
    'Skill call': [msg(at('11:55'), { content: [tool('Skill', { skill: 'build-feature' })] }), ...plain()],
    'Bash report call': [msg(at('12:06'), { content: [tool('Bash', { command: reportCommand() })] })],
    'PowerShell report call': [msg(at('12:06'), { content: [tool('PowerShell', { command: reportCommand() })] })],
  };
  for (const [name, lines] of Object.entries(cases)) {
    assert.equal(resolve(twoSessions(lines)).id, 'mine', name);
  }
});

test('resolveSession: things that only look like a match do not count, and nothing is picked by mtime', () => {
  const cases = {
    'other workflow': [command(at('11:55'), 'new-feature'), ...plain()],
    'command older than since - 30 min': [command(at('11:29'), 'build-feature'), ...plain()],
    'command at until': [command(UNTIL, 'build-feature'), ...plain()],
    'quoted command mid-text': [user(at('11:55'), 'try <command-name>/build-feature</command-name>'), ...plain()],
    'Edit input mentioning the call': [msg(at('12:06'), { content: [tool('Edit', { command: reportCommand(), new_string: reportCommand() })] })],
    'report call with another --since': [msg(at('12:06'), { content: [tool('Bash', { command: reportCommand('build-feature', SINCE) })] })],
    'report call for another workflow': [msg(at('12:06'), { content: [tool('Bash', { command: reportCommand('new-feature') })] })],
  };
  for (const [name, lines] of Object.entries(cases)) {
    const e = sessionError(() => resolve(twoSessions(lines)));
    assert.deepEqual(e.candidates.map((c) => [c.id, c.matched]).sort(), [['mine', false], ['other', false]], name);
  }
});

test('resolveSession: two matches fail and list each candidate with its times', () => {
  const root = tmp();
  writeSession(root, 'one', [command(at('11:55'), 'build-feature'), ...plain()]);
  writeSession(root, 'two', [command(at('11:56'), 'build-feature'), ...plain()]);
  const e = sessionError(() => resolve(root));
  assert.deepEqual(e.candidates.map((c) => [c.id, c.matched]).sort(), [['one', true], ['two', true]]);
  for (const c of e.candidates) assert.ok(c.first && c.last);
});

test('resolveSession: a transcript with no assistant message in the window is not a candidate', () => {
  const root = twoSessions([command(at('11:55'), 'build-feature'), ...plain()]);
  writeSession(root, 'idle', [command(at('11:55'), 'build-feature'), msg(at('11:56'))]);
  assert.equal(resolve(root).id, 'mine');
});

test('resolveSession: a missing or empty project folder is a SessionError', () => {
  sessionError(() => resolve(path.join(tmp(), 'nope')));
  sessionError(() => resolve(tmp()));
});

test('record: an empty window is a SessionError and writes nothing; a subagent message is enough', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('11:00')), msg(UNTIL)]);
  sessionError(() => runRecord(root));
  assert.ok(!fs.existsSync(path.join(root, 'out')));
  writeAgent(root, 's', 'a', [msg(at('12:10'))]);
  const { run, md } = runRecord(root, { sessionSource: 'env' });
  assert.equal(run.sessionSource, 'env');
  assert.deepEqual(run.mainModels, []);
  assert.ok(read(md).includes(`Window: ${SINCE} → ${UNTIL}. Session: s (env). Main-session model(s): none recorded.`));
});

// ---------------------------------------------------------------------------
// I4: pricing

test('resolvePrice: exact version, date suffix, and borrowing the highest lower version of the family', () => {
  const entry = (input) => ({ input, output: 1, cacheRead: 1, cacheWrite5m: 1, cacheWrite1h: 1 });
  const table = { models: { 'claude-opus-4': entry(1), 'claude-opus-5': entry(2), 'claude-opus-5-5': entry(3), 'claude-opus-6': entry(4), 'claude-haiku-4': entry(5) } };
  const got = (model) => {
    const r = tr.resolvePrice(table, model);
    return r && [r.key, r.borrowed, r.price.input];
  };
  assert.deepEqual(got('claude-opus-5-5'), ['claude-opus-5-5', false, 3]);
  assert.deepEqual(got('claude-opus-5-5-20261001'), ['claude-opus-5-5', false, 3]);
  assert.deepEqual(got('claude-opus-5-0'), ['claude-opus-5', false, 2]);
  assert.deepEqual(got('claude-opus-5-7'), ['claude-opus-5-5', true, 3]);
  assert.deepEqual(got('claude-opus-5-3'), ['claude-opus-5', true, 2]);
  assert.deepEqual(got('claude-haiku-4-5-20251001'), ['claude-haiku-4', true, 5]);
  assert.equal(got('claude-opus-3'), null);
  assert.equal(got('claude-sonnet-5'), null);
  assert.equal(got('gpt-x'), null);
  assert.equal(got('claude-opus-5-5-extra'), null);
  assert.equal(priceFor(table, 'claude-opus-5-7').input, 3);
  assert.equal(priceFor(table, 'gpt-x'), null);
});

test('pricing table: new models have their own entries and every entry resolves to itself', () => {
  for (const id of ['claude-fable-5-2', 'claude-sonnet-5-6', 'claude-haiku-5-5']) {
    const r = tr.resolvePrice(pricing, id);
    assert.deepEqual([r?.key, r?.borrowed], [id, false]);
  }
  for (const id of Object.keys(pricing.models)) {
    const r = tr.resolvePrice(pricing, id);
    assert.deepEqual([r?.key, r?.borrowed], [id, false], id);
    for (const k of ['input', 'output', 'cacheRead', 'cacheWrite5m', 'cacheWrite1h']) {
      assert.equal(typeof pricing.models[id][k], 'number', `${id}.${k}`);
    }
  }
  assert.ok(pricing.asOf >= '2026-12-26', 'asOf was not updated');
  assert.doesNotMatch(pricing.note, /longest model-id prefix/i);
});

test('record: names borrowed and unpriced models; only unpriced makes the cost a lower bound', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('11:00'), { model: 'gpt-old' }), msg(at('12:01'), { model: 'claude-opus-5-7' })]);
  const borrowed = runRecord(root);
  assert.deepEqual(borrowed.run.borrowedPrices, { 'claude-opus-5-7': 'claude-opus-5-5' });
  assert.deepEqual(borrowed.run.unpricedModels ?? [], []);
  assert.equal(borrowed.run.total.unpriced, false);
  let text = read(borrowed.md);
  assert.ok(text.includes('> Priced from an older model: claude-opus-5-7 (as claude-opus-5-5). The estimate may be high or low.'));
  assert.ok(!text.includes('≥'));

  writeAgent(root, 's', 'a', [msg(at('12:02'), { model: 'gpt-x' })]);
  const unpriced = runRecord(root);
  assert.deepEqual(unpriced.run.unpricedModels, ['gpt-x']);
  text = read(unpriced.md);
  assert.ok(text.includes('> Unpriced models: gpt-x; cost is a lower bound.'));
  assert.ok(text.includes('≥ $'));
});

test('render: prices older than 90 days get one stale line per price date', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'))]);
  const { run } = runRecord(root);
  const line90 = (asOf) => `> Prices as of ${asOf} are more than 90 days old.`;
  const mk = (asOf, until) => ({ ...run, pricingAsOf: asOf, until, finished: until });
  const fresh = tr.render('x', [mk('2026-01-01', '2026-04-01T00:00:00.000Z')], TABLE);
  assert.ok(!fresh.includes('more than 90 days old'));
  const stale = tr.render('x', [mk('2026-01-01', '2026-04-03T00:00:00.000Z'), mk('2026-01-01', '2026-05-01T00:00:00.000Z')], TABLE);
  assert.equal(stale.split(line90('2026-01-01')).length - 1, 1);
  assert.ok(stale.indexOf(line90('2026-01-01')) < stale.indexOf('## Total per workflow'));
});

// ---------------------------------------------------------------------------
// I5: spawns, continuations, labels, models

test('spawns belong to the window of the first message; a later continuation is not a spawn', () => {
  const root = tmp();
  writeSession(root, 's', [
    msg(at('11:00'), { content: [tool('Agent', {})] }),
    msg(at('12:01'), { content: [send('a', 'call-1')] }),
  ]);
  writeAgent(root, 's', 'a', [msg(at('11:01')), msg(at('12:02'))]);
  const later = summary(root).byAgent['feature-dev'];
  assert.deepEqual([later.spawns, later.continuations, later.messages], [0, 1, 1]);
  const earlier = summary(root, { since: at('10:00'), until: at('12:00') }).byAgent['feature-dev'];
  assert.equal(earlier.spawns, 1);
  assert.equal(earlier.continuations, undefined);
});

test('continuations: once per tool_use id, from any transcript, only to an existing subagent', () => {
  const root = tmp();
  writeSession(root, 's', [
    msg(at('11:00'), { content: [send('a', 'before-window')] }),
    msg(at('12:01'), { id: 'dup', content: [send('a', 'call-1')] }),
    msg(at('12:01'), { id: 'dup', content: [send('a', 'call-1')] }),
    msg(at('12:02'), { content: [send('nobody', 'call-2')] }),
  ]);
  writeAgent(root, 's', 'a', [msg(at('12:03'))]);
  writeAgent(root, 's', 'b', [msg(at('12:04'), { content: [send('a', 'call-3')] })], { agentType: 'code-reviewer' });
  const s = summary(root);
  assert.equal(s.byAgent['feature-dev'].continuations, 2);
  assert.equal(s.byAgent['feature-dev'].spawns, 1);
  assert.equal(s.byAgent.orchestrator.continuations, undefined);
  assert.equal(s.byAgent['code-reviewer'].continuations, undefined);
  assert.equal(s.total.messages, 4);
});

test('labels: fork, description, plain subagent and nesting depth', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:00'))]);
  writeAgent(root, 's', 'a', [msg(at('12:01'))], { isFork: true });
  writeAgent(root, 's', 'b', [msg(at('12:02'))], { description: 'scan files' });
  writeAgent(root, 's', 'c', [msg(at('12:03'))], null);
  writeAgent(root, 's', 'd', [msg(at('12:04'))], { agentType: 'feature-dev', spawnDepth: 2 });
  assert.deepEqual(Object.keys(summary(root).byAgent).sort(),
    ['feature-dev (depth 2)', 'fork', 'orchestrator', 'subagent', 'subagent (scan files)']);
});

test('record: a label holding a pipe or newline cannot break the table', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:00'))]);
  writeAgent(root, 's', 'a', [msg(at('12:01'))], { description: 'a|b\nc' });
  const rows = read(runRecord(root).md).split('\n').filter((l) => l.startsWith('| subagent ('));
  assert.equal(rows.length, 1);
  assert.ok(rows[0].startsWith('| subagent (a\\|b'));
  assert.equal(rows[0].replace(/\\\|/g, '').split('|').length, 10); // 8 columns
});

// ---------------------------------------------------------------------------
// I6: rendering, --rerender, CLI

test('render: cost-first columns, no total-token column, window line and intro', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'))]);
  const { run, md } = runRecord(root, { sessionSource: 'flag', note: 'A note.' });
  const text = read(md);
  const cols = 'Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |';
  assert.ok(text.includes(`| Workflow | Runs | ${cols}`));
  assert.ok(text.includes(`| Model | ${cols}`));
  assert.ok(text.includes(`| Participant | Spawns | ${cols}`));
  assert.doesNotMatch(text, /Total tokens|Continuations/);
  // input 10, output 100, cache write 200, cache read 1000 at TABLE's sonnet prices.
  assert.ok(text.includes('| claude-sonnet-5-5 | $0.002 | 310 | 10 | 100 | 1,000 | 200 |'));
  assert.ok(text.includes(`Window: ${SINCE} → ${UNTIL}. Session: s (flag). Main-session model(s): claude-sonnet-5-5. A note.`));
  const intro = text.split('## Total per workflow')[0];
  assert.match(intro, /tenth/i);
  assert.match(intro, /recorded count/i);
  assert.match(intro, /cut off before finishing/i);
  const dated = tr.render('x', [run], { ...TABLE, asOf: '2031-05-05' }).split('## Total per workflow')[0];
  assert.ok(dated.includes(TABLE.asOf));
  assert.ok(!dated.includes('2031-05-05'));
  assert.doesNotMatch(dated, /earlier/i);
  assert.equal(tr.freshTokens({ input: 1, output: 2, cacheRead: 400, cacheWrite: 8 }), 11);
});

test('render: a Continuations column follows Spawns when a run has one', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'), { content: [send('a', 'c1')] })]);
  writeAgent(root, 's', 'a', [msg(at('12:02'))]);
  const text = read(runRecord(root).md);
  assert.ok(text.includes('| Participant | Spawns | Continuations | Est. cost |'));
  assert.match(text, /^\| feature-dev \| 1 \| 1 \| \$/m);
});

const oldSummary = (extra = {}) => ({ tokens: { input: 1, output: 2, cacheRead: 3, cacheWrite: 4 }, cost: 0.5, messages: 1, spawns: 0, unpriced: false, ...extra });
const OLD_RUN = {
  workflow: 'new-feature', since: '2026-05-01T00:00:00.000Z', until: '2026-05-01T01:00:00.000Z', finished: '2026-05-01T01:00:00.000Z',
  session: 'old-session', mainModels: [], note: '',
  total: oldSummary({ unpriced: true }),
  byAgent: { orchestrator: oldSummary({ spawns: 1, unpriced: true }) },
  byModel: { 'mystery-model': oldSummary({ unpriced: true }) },
};

test('render: an old-format run renders without claiming the new method or current prices', () => {
  const text = tr.render('old', [OLD_RUN], { ...TABLE, asOf: '2031-05-05' });
  const intro = text.split('## Total per workflow')[0];
  assert.match(intro, /size estimate/i);
  assert.match(intro, /earlier/i);
  assert.doesNotMatch(intro, /cut off before finishing/i);
  assert.ok(!text.includes('2031-05-05'));
  assert.doesNotMatch(text, /90 days|Total tokens|undefined|NaN/);
  assert.ok(text.includes('Session: old-session. Main-session model(s): none recorded.'));
  assert.ok(text.includes('> Unpriced models: mystery-model; cost is a lower bound.'));
});

test('render: with old and new runs together the intro names the old run by number', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'))]);
  const { run } = runRecord(root);
  const intro = tr.render('x', [OLD_RUN, run], TABLE).split('## Total per workflow')[0];
  assert.match(intro, /\bruns?\b[^.\n]*\b1\b/i);
  assert.match(intro, /size estimate/i);
});

test('rerender: rewrites only the .md from the .json', () => {
  const dir = tmp();
  const json = JSON.stringify({ schema: 'ed-token-usage/1', runs: [OLD_RUN] });
  fs.writeFileSync(path.join(dir, 'token-usage.json'), json);
  fs.writeFileSync(path.join(dir, 'token-usage.md'), 'stale');
  const md = tr.rerender(dir, TABLE);
  assert.equal(path.resolve(md), path.join(path.resolve(dir), 'token-usage.md'));
  assert.match(read(md), /Fresh tokens/);
  assert.equal(read(path.join(dir, 'token-usage.json')), json);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['token-usage.json', 'token-usage.md']);
});

test('CLI: --rerender needs no other flag; a missing JSON exits 2', () => {
  const dir = tmp();
  assert.equal(cli(['--rerender', dir]).status, 2);
  assert.deepEqual(fs.readdirSync(dir), []);
  fs.writeFileSync(path.join(dir, 'token-usage.json'), JSON.stringify({ schema: 'ed-token-usage/1', runs: [OLD_RUN] }));
  const r = cli(['--rerender', dir]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(read(path.join(dir, 'token-usage.md')), /Fresh tokens/);
});

const cliArgs = (root, extra = [], since = RAW_SINCE, until = UNTIL) => [
  '--workflow', 'build-feature', '--since', since, '--until', until, '--dir', path.join(root, 'out'), '--projects', root, ...extra,
];

test('CLI: passes the raw --since to the match and prints the cost-first summary', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:06'), { content: [tool('Bash', { command: reportCommand() })] })]);
  const r = cli(cliArgs(root));
  assert.equal(r.status, 0, r.stderr);
  const [md, sum] = r.stdout.trim().split(/\r?\n/);
  assert.ok(md.endsWith('token-usage.md'));
  assert.match(sum, /^\/build-feature: \$\d+\.\d+ est\. \(310 fresh tokens, 1,000 cache-read\)$/);
  assert.ok(r.stderr.includes('session inferred from workflow match: s'));
  const [run] = JSON.parse(read(path.join(root, 'out', 'token-usage.json'))).runs;
  assert.deepEqual([run.session, run.sessionSource, run.since], ['s', 'inferred', SINCE]);
});

test('CLI: warns on stderr for borrowed, unpriced and stale prices and marks a lower bound', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'), { model: 'claude-opus-5-9' }), msg(at('12:02'), { model: 'gpt-x' })]);
  const r = cli(cliArgs(root, ['--session', 's'], RAW_SINCE, '2028-01-01T00:00:00Z'));
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /\/build-feature: ≥ \$/);
  assert.match(r.stderr, /claude-opus-5-9/);
  assert.match(r.stderr, /gpt-x/);
  assert.match(r.stderr, /90 days/);
  assert.doesNotMatch(r.stdout, /claude-opus-5-9|90 days/);
});

test('CLI: a session error exits 2, lists the candidates and writes nothing', () => {
  const root = tmp();
  writeSession(root, 'first-one', plain());
  writeSession(root, 'second-one', plain());
  const r = cli(cliArgs(root));
  assert.equal(r.status, 2, r.stdout);
  assert.match(r.stderr, /first-one/);
  assert.match(r.stderr, /second-one/);
  assert.match(r.stderr, /--session/);
  assert.ok(!fs.existsSync(path.join(root, 'out')));
});

test('CLI: an unparsable --since or --until is a usage error', () => {
  const root = tmp();
  writeSession(root, 's', plain());
  for (const [since, until] of [['yesterday', UNTIL], [RAW_SINCE, 'later']]) {
    const r = cli(cliArgs(root, ['--session', 's'], since, until));
    assert.equal(r.status, 2, r.stderr);
    assert.doesNotMatch(r.stderr, /RangeError|\n\s+at /);
  }
  assert.ok(!fs.existsSync(path.join(root, 'out')));
});

// ---------------------------------------------------------------------------
// I7: format check

const shape = (root, sessionId = 's', since = SINCE, until = UNTIL) => tr.checkShape({ projectDir: root, sessionId, since, until });
const broken = (ts, change) => {
  const l = msg(ts);
  change(l);
  return l;
};

test('checkShape: each missing or wrong field on an assistant line warns', () => {
  const changes = {
    'message.id': (l) => delete l.message.id,
    'message.model': (l) => delete l.message.model,
    'message.usage': (l) => delete l.message.usage,
    input_tokens: (l) => { l.message.usage = { output_tokens: 1 }; },
    output_tokens: (l) => { l.message.usage = { input_tokens: 1, output_tokens: '1' }; },
    'assistant timestamp': (l) => { l.timestamp = 'soon'; },
    'user timestamp': (l) => { l.type = 'user'; l.timestamp = 'soon'; },
  };
  for (const [name, change] of Object.entries(changes)) {
    const root = tmp();
    writeSession(root, 's', [msg(at('12:01')), broken(at('12:02'), change), msg(at('12:03'))]);
    assert.equal(shape(root).length, 1, name);
  }
});

test('checkShape: one warning per file and problem with a count, naming files relatively', () => {
  const root = tmp();
  const noUsage = (l) => delete l.message.usage;
  writeSession(root, 's', [msg(at('12:01'))]);
  writeAgent(root, 's', 'bad', [broken(at('12:02'), noUsage), broken(at('12:03'), noUsage), msg(at('12:04'))]);
  writeAgent(root, 's', 'nometa', [msg(at('12:05'))], null);
  const warnings = shape(root);
  assert.equal(warnings.length, 2, warnings.join('\n'));
  assert.ok(warnings.some((w) => w.includes('agent-bad') && /\b2\b/.test(w)));
  assert.ok(warnings.some((w) => w.includes('agent-nometa')));
  for (const w of warnings) assert.ok(!w.includes(root) && !w.includes(path.basename(root)), w);
});

test('checkShape: a meta without agentType warns unless it is a fork', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01'))]);
  writeAgent(root, 's', 'f', [msg(at('12:02'))], { isFork: true });
  assert.deepEqual(shape(root), []);
  writeAgent(root, 's', 'g', [msg(at('12:02'))], { description: 'd' });
  assert.equal(shape(root).length, 1);
});

test('checkShape: ignores synthetic lines and a half-written final line, but not an empty window', () => {
  const root = tmp();
  const synthetic = broken(at('12:02'), (l) => { l.message.model = '<synthetic>'; delete l.message.usage; });
  writeSession(root, 's', [msg(at('12:01')), synthetic]);
  fs.appendFileSync(path.join(root, 's.jsonl'), '{"type":"assistant","timesta');
  assert.deepEqual(shape(root), []);
  assert.equal(shape(root, 's', at('14:00'), at('15:00')).length, 1);
});

test('record: a line without usage is skipped, warned about in the report and on stderr', () => {
  const root = tmp();
  writeSession(root, 's', [msg(at('12:01')), broken(at('12:02'), (l) => delete l.message.usage)]);
  const { run, md } = runRecord(root);
  assert.equal(run.total.messages, 1);
  assert.equal(run.formatWarnings.length, 1);
  assert.ok(read(md).includes(`> Transcript format warnings: ${run.formatWarnings.join('; ')}.`));
  tr.rerender(path.join(root, 'out'), TABLE);
  assert.match(read(md), /> Transcript format warnings:/);
  const r = cli(cliArgs(root, ['--session', 's']));
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stderr.includes(run.formatWarnings[0]));
});

// ---------------------------------------------------------------------------
// The committed fixture (cleaned from a real session). Totals worked by hand
// from its usage fields: 23 messages in the window (msg-001 is before --since).

const F_SINCE_ARG = '2026-11-18T19:59:06Z';
const F_SINCE = '2026-11-18T19:59:06.000Z';
const F_UNTIL = '2026-11-19T23:30:00.000Z';
const totals = (s) => [s.tokens.input, s.tokens.output, s.tokens.cacheRead, s.tokens.cacheWrite, s.messages];
const fixtureArgs = (since = F_SINCE) => ({ projectDir: FIXTURE, sessionId: 'sess-1', since, until: F_UNTIL, pricing: TABLE });

test('fixture: collect + summarize match the hand-worked totals', () => {
  const s = summarize(collect(fixtureArgs()));
  assert.deepEqual(totals(s.total), [46, 7239, 1380829, 332541, 23]);
  assert.deepEqual(totals(s.byAgent.orchestrator), [14, 3565, 663986, 152991, 7]);
  assert.deepEqual(totals(s.byAgent['feature-dev']), [16, 1484, 416019, 92176, 8]);
  assert.deepEqual(totals(s.byAgent['feature-designer']), [16, 2190, 300824, 87374, 8]);
  assert.deepEqual(totals(s.byModel['claude-opus-5-5']), [42, 5893, 1172202, 231459, 21]);
  assert.deepEqual(totals(s.byModel['claude-sonnet-5-5']), [4, 1346, 208627, 101082, 2]);
  near(s.total.cost, 7.2477647);
  near(s.byAgent.orchestrator.cost, 2.5722017);
  near(s.byAgent['feature-dev'].cost, 2.408099);
  near(s.byAgent['feature-designer'].cost, 2.267464);
  near(s.byModel['claude-sonnet-5-5'].cost, 0.3375727);
  assert.deepEqual([s.byAgent['feature-dev'].spawns, s.byAgent['feature-dev'].continuations], [1, 1]);
  assert.deepEqual([s.byAgent['feature-designer'].spawns, s.byAgent['feature-designer'].continuations], [1, undefined]);
});

test('fixture: a window after the subagent started has its continuation but no spawn', () => {
  const s = summarize(collect(fixtureArgs('2026-11-19T00:00:00.000Z')));
  assert.deepEqual(totals(s.total), [4, 1346, 208627, 101082, 2]);
  assert.deepEqual([s.byAgent['feature-dev'].spawns, s.byAgent['feature-dev'].continuations], [0, 1]);
});

test('fixture: record stores the run and checkShape finds nothing wrong', () => {
  const dir = tmp();
  const { run } = record({ ...fixtureArgs(), dir, workflow: 'build-feature' });
  assert.equal(run.total.messages, 23);
  assert.equal(run.estimatedOutputMessages, 0);
  assert.equal(run.skipped?.synthetic ?? 0, 0);
  assert.deepEqual(run.formatWarnings ?? [], []);
  assert.deepEqual([...run.mainModels].sort(), ['claude-opus-5-5', 'claude-sonnet-5-5']);
  assert.deepEqual(tr.checkShape({ projectDir: FIXTURE, sessionId: 'sess-1', since: F_SINCE, until: F_UNTIL }), []);
});

test('fixture: the command line and the report call each identify the session', () => {
  const lines = read(path.join(FIXTURE, 'sess-1.jsonl')).split('\n').filter(Boolean);
  const isCommand = (l) => l.includes('<command-name>');
  const isReport = (l) => l.includes('token-report.mjs');
  assert.ok(lines.some(isCommand) && lines.some(isReport));
  for (const [name, keep] of [['command only', (l) => !isReport(l)], ['report call only', (l) => !isCommand(l)]]) {
    const root = tmp();
    writeSession(root, 'sess-1', lines.filter(keep), F_UNTIL);
    writeSession(root, 'rival', [msg('2026-11-19T10:00:00.000Z')], F_UNTIL);
    const r = resolve(root, { sinceArg: F_SINCE_ARG, since: F_SINCE, until: F_UNTIL });
    assert.deepEqual([r.id, r.source], ['sess-1', 'inferred'], name);
  }
});

// ---------------------------------------------------------------------------
// I1: the fixture cleaner

const fixtureFiles = () => fs.readdirSync(FIXTURE, { recursive: true })
  .map((f) => String(f).replace(/\\/g, '/'))
  .filter((f) => fs.statSync(path.join(FIXTURE, f)).isFile());

test('committed fixture: under 50 KB and passes the leak check, file names included', () => {
  const identities = localIdentities();
  let bytes = 0;
  for (const f of fixtureFiles()) {
    const text = read(path.join(FIXTURE, f));
    bytes += Buffer.byteLength(text);
    assert.deepEqual(findLeaks(`${f}\n${text}`, identities), [], f);
  }
  assert.ok(bytes > 0 && bytes < 50 * 1024, `${bytes} bytes`);
});

const IDS = { home: 'C:\\Users\\zed', user: 'zedwick', gitName: 'Zed Example', gitEmail: 'zed@example.org' };

test('findLeaks: finds each kind, in any case and with escaped backslashes', () => {
  const hits = [
    'c:/users/ZED/x', JSON.stringify('C:\\Users\\zed\\x'), 'by ZEDWICK', 'zed example', 'ZED@example.org',
    'D:\\work', '/Users/someone', '/home/someone', 'a@b.io', 'https://github.com/a/b', 'raw.githubusercontent.com/a',
  ];
  for (const text of hits) assert.ok(findLeaks(text, IDS).length > 0, text);
  assert.deepEqual(findLeaks('claude-opus-5-5 plans/x 2026-11-10T12:00:00.000Z', IDS), []);
  assert.deepEqual(findLeaks('nothing here', { home: '', user: '', gitName: '', gitEmail: '' }), []);
});

function cleanerSource(change = () => {}) {
  const root = tmp();
  const main = [
    command(at('11:58'), 'build-feature'),
    user(at('11:59'), 'private words'),
    msg(at('12:01'), { id: 'real-1', content: [
      { type: 'thinking', thinking: 'secret thought', signature: 'sig' },
      { type: 'text', text: 'secret text' },
      tool('mcp__server__thing', { q: 'a secret query' }),
      send('realagent', 'c1'),
      tool('Skill', { skill: 'build-feature', args: 'secret args' }),
    ] }),
    msg(at('12:30'), { id: 'real-2', content: [tool('Bash', {
      command: `${reportCommand()} --note "secret note" && echo secret-chain`, description: 'secret description',
    })] }),
  ];
  const agent = [msg(at('12:02'), { id: 'real-3' })];
  const meta = { agentType: 'feature-dev', spawnDepth: 1, description: 'secret task' };
  change({ main, agent, meta });
  writeSession(root, 'real-session', main);
  writeAgent(root, 'real-session', 'realagent', agent, meta);
  return root;
}
const clean = (root, outDir) => cleanSession({ projectDir: root, sessionId: 'real-session', outDir, identities: IDS });

test('cleanSession: rebuilds lines from the allowlist and keeps lengths and links', () => {
  const root = cleanerSource();
  const out = path.join(tmp(), 'out');
  const { files } = clean(root, out);
  assert.deepEqual(files.map((f) => f.path).sort(),
    ['sess-1.jsonl', 'sess-1/subagents/agent-001.jsonl', 'sess-1/subagents/agent-001.meta.json']);
  const all = files.map((f) => read(path.join(out, f.path))).join('\n');
  assert.doesNotMatch(all, /secret|private|real-|realagent|"signature"|mcp__server/);
  const content = read(path.join(out, 'sess-1.jsonl')).split('\n').filter(Boolean)
    .flatMap((l) => { const c = JSON.parse(l).message.content; return Array.isArray(c) ? c : []; });
  assert.equal(content.find((b) => b.type === 'text').text.length, 'secret text'.length);
  assert.equal(content.find((b) => b.type === 'thinking').thinking.length, 'secret thought'.length);
  assert.equal(content.find((b) => b.name === 'SendMessage').input.to, '001');
  assert.deepEqual(content.find((b) => b.name === 'Skill').input, { skill: 'build-feature' });
  assert.ok(content.some((b) => b.name === 'mcp__tool'));
  const bash = content.find((b) => b.name === 'Bash').input;
  assert.deepEqual(Object.keys(bash), ['command']);
  assert.equal(bash.command, `${reportCommand()}`);
});

test('cleanSession: a planted leak in a kept field throws and leaves nothing behind', () => {
  const plants = [
    ({ agent }) => { agent[0].message.model = 'zed@example.org'; },
    ({ meta }) => { meta.agentType = 'C:\\Users\\zed\\agent'; },
  ];
  for (const plant of plants) {
    const out = path.join(tmp(), 'out');
    assert.throws(() => clean(cleanerSource(plant), out), /leak/i);
    assert.deepEqual(fs.existsSync(out) ? fs.readdirSync(out) : [], []);
  }
});

test('cleaner CLI: a planted home path exits 1 and writes nothing', () => {
  const root = cleanerSource(({ agent }) => { agent[0].message.model = os.homedir(); });
  const out = path.join(tmp(), 'out');
  const r = spawnSync(process.execPath, [CLEANER, '--session', 'real-session', '--projects', root, '--out', out], { encoding: 'utf8' });
  assert.equal(r.status, 1, r.stdout);
  assert.deepEqual(fs.existsSync(out) ? fs.readdirSync(out) : [], []);
});

// ---------------------------------------------------------------------------
// I7: live format check against this machine's own transcripts

function newestLiveTranscript() {
  const dir = projectDirFor(path.resolve(here, '..'));
  if (!fs.existsSync(dir)) return { reason: 'no Claude Code project folder for this repo on this machine' };
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl'))
    .map((f) => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  for (const { f } of files) {
    const times = [];
    for (const l of read(path.join(dir, f)).split('\n')) {
      try {
        const d = JSON.parse(l);
        if (d.type === 'assistant' && !d.message?.model?.startsWith('<')) times.push(Date.parse(d.timestamp));
      } catch { /* blank or half-written line */ }
    }
    const known = times.filter(Number.isFinite).sort((a, b) => a - b);
    if (known.length) {
      return { dir, sessionId: f.replace(/\.jsonl$/, ''), since: new Date(known[0]).toISOString(), until: new Date(known.at(-1) + 1).toISOString() };
    }
  }
  return { reason: 'no transcript with assistant lines' };
}

const live = newestLiveTranscript();
test('live: the newest real transcript has the expected shape', { skip: live.reason ?? false }, () => {
  assert.deepEqual(tr.checkShape({ projectDir: live.dir, sessionId: live.sessionId, since: live.since, until: live.until }), []);
});
