# Tech Spec: Token report reads the wrong session (token-report-fixes)

## Overview
`tools/token-report.mjs` gets explicit session resolution, final-count output
totals, version-aware pricing, corrected spawn and label handling, a cost-first
layout with `--rerender`, and a transcript format check. A new allowlist script,
`tools/token-fixture-clean.mjs`, makes a real-shaped fixture for the tests.
Requirements are in `design.md` (R1-R6, layouts in section 7); `plan.md` wins
where the two differ.

## Guardrail alignment
All Tier 3 (`tools/*`, `docs/FEATURE-WORKFLOW.md`, three workflow commands,
`plans/**/token-usage.md`). No Tier 1 or 2 surface, no sign-off needed. No UI,
engine, character data, `rules/*.json` or taxonomy change, so data-down,
pure-engine and store-only-inputs are unaffected. `ed-token-usage/1` stays; new
fields are optional. The repo is public: the fixture has an owner gate.

## Build order
1. **I1 only**, by `feature-dev`, before any test. No `git add`, no commit. It
   reports the file list, sizes and leak-check result.
2. Owner gate (plan.md "Fixture step and owner gate").
3. Tester, then dev: I2, I3, I4, I5, I6, I7, I8. I9 is the orchestrator's
   separate commit in Phase 6.

## Design

### Data / types
New optional fields in `token-usage.json`:

| Field | Where | Value |
|---|---|---|
| `sessionSource` | run | `"flag"`, `"env"` or `"inferred"` |
| `estimatedOutputMessages` | run | int, always stored on new runs (`0` when none) |
| `pricingAsOf` | run | `pricing.asOf` at record time |
| `unpricedModels` | run | `string[]` |
| `borrowedPrices` | run | `{ "<model>": "<entry used>" }` |
| `skipped` | run | `{ synthetic: int }` |
| `formatWarnings` | run | `string[]` |
| `continuations` | `byAgent` entry | int, set only when above 0 |

`tools/token-pricing.json`: same entry shape, more entries (see Pricing).

### I1: `tools/token-fixture-clean.mjs` (new) and `tools/fixtures/token-report/`
CLI: `--session <id> --out <dir> [--projects <project transcript dir>]
[--max-messages 12] [--max-subagents 2]`. `--projects` defaults to
`projectDirFor(process.cwd())`. CLI code runs only when the file is the entry
point.

Exports:
- `cleanSession({ projectDir, sessionId, outDir, maxMessages, maxSubagents, identities })`
  returns `{ files: [{ path, bytes }] }`, and throws on a leak.
- `findLeaks(text, identities)` returns `string[]`.
- `localIdentities()` returns `{ home, user, gitName, gitEmail }`.

Shared parser: add one exported pure function to `tools/token-report.mjs` in this
step, with no other change to that file.

```js
// Every `node …token-report.mjs …` invocation in a shell command.
export function reportCalls(command) // -> [{ workflow, since, until, dir, projects, session }]
```

Rules for it: the script must be run by `node`; flags are read up to the first
unquoted `;`, `&`, `|`, `<`, `>` or newline (backslash and backtick line
continuations are joined first); surrounding quotes are stripped; heredoc bodies
are ignored.

Output layout, usable directly as a `projectDir`:

```
tools/fixtures/token-report/sess-1.jsonl
tools/fixtures/token-report/sess-1/subagents/agent-001.jsonl
tools/fixtures/token-report/sess-1/subagents/agent-001.meta.json
```

Cleaning is an allowlist that builds new objects; it never copies a line and
deletes fields.
- **Assistant lines:** `type`, `timestamp`, `sessionId`, `uuid`, `isSidechain`;
  `message.{id, model, role, stop_reason, usage, content}`.
- **`usage`:** `input_tokens`, `output_tokens`, `cache_read_input_tokens`,
  `cache_creation_input_tokens`,
  `cache_creation.{ephemeral_5m_input_tokens, ephemeral_1h_input_tokens}`,
  `speed`, `output_tokens_details.thinking_tokens`.
- **Content blocks:** only `text`, `thinking` and `tool_use`; other types are
  dropped. Text and thinking become filler of the same length; no `signature`.
  `tool_use` keeps `type`, `id`, `name` (`mcp__*` becomes `mcp__tool`).
- **Tool input:** `{ "filler": "xxx…" }` with the original JSON length where it
  can (13 characters of wrapper); `{}` stays `{}`. Exceptions:
  - `Bash` or `PowerShell` report call: `command` is **rebuilt** from the first
    `reportCalls()` result as `node tools/token-report.mjs` plus only
    `--workflow` (in `WORKFLOWS`), `--since` / `--until` (ISO date-time),
    `--dir` / `--projects` (cut to the `plans/...` tail, else the flag is
    dropped) and `--session` (`sess-1`). A value that fails its check drops the
    flag. `input` holds only `command`.
  - `Skill`: `{ skill }` only when it is a workflow name, else filler.
  - `SendMessage`: `{ to, filler }`; `to` is the new id (`001`) when it names a
    kept subagent, otherwise filler. No other key survives.
- **User lines:** kept only when string content, or a text block, starts with a
  `<command-` tag and names a workflow. Keep `type`, `timestamp`, `sessionId`,
  `uuid` and a string content of just the `<command-message>` and
  `<command-name>` tags.
- **Meta:** `agentType`, `spawnDepth`, `model`, `finished`,
  `description: "agent <n>"`.
- Everything else is dropped. Session id becomes `sess-1`, message ids `msg-001…`
  (same source id, same fake id), agent file names `agent-001…`. Timestamps and
  `uuid` stay.
- **Trimming:** `--max-messages` is per transcript and keeps whole messages (all
  their lines). Main messages come from between the `/build-feature` command line
  and its report call, so they fall in that window. Always kept: the command
  line, the report call, one multi-line message and one `SendMessage` if present.
  `--max-subagents` prefers the continuation target.
- **Writing:** build in a temporary folder, run the leak check, then move into
  `--out`, replacing only `sess-*` entries. On failure nothing is left in
  `--out`, the temporary folder is removed and the exit code is 1. On success,
  print each file with its size, the total and `leak check: passed`.

**Leak check** (case-insensitive; JSON-escaped and plain backslashes both
normalised to `/` first): home path, OS user name, git `user.name` and
`user.email` (empty values skipped), drive path
(`(?<![A-Za-z])[A-Za-z]:/`), `/Users/`, `/home/`, `@` plus a domain, and
`github.com` / `githubusercontent.com` URLs. File names are checked too.

**Source session:** a `/build-feature` run with a multi-line message, a report
call, at least two subagents and preferably a `SendMessage`. Qualifying sessions
exist locally. Total fixture under 50 KB.

### I2: output counting (`tools/token-report.mjs`)
Investigate two or three real transcripts first and write the findings to
`build-log.md`. Expected route:

- Add `readTranscript(file)` returning
  `{ messages: [{ ts, model, usage, estimated }], synthetic: [{ id, ts }] }`.
  `readMessages(file)` stays exported and returns `.messages`.
- A message is final when any of its lines has a non-null `stop_reason`; use the
  last such line's usage. Otherwise use the last line's usage, raise output to
  `ceil(chars / 3.5)` and set `estimated: true`.
- Lines whose model starts with `<` go to `synthetic`, once per message id.
- `run.estimatedOutputMessages` counts estimated messages in the window.

If the recorded count proves not to be final, keep the estimate for all messages
and change the wording (design R4.3).

### I3: session resolution (`tools/token-report.mjs`)
`findSession()` is removed.

```js
export class SessionError extends Error {} // .candidates: [{ id, first, last, matched }]
export function resolveSession({ projectDir, flag, env = process.env,
  workflow, sinceArg, since, until, warn = console.error }) // -> { id, source }
```

Order:
1. `flag` gives source `flag`; a missing `<flag>.jsonl` is a `SessionError`.
2. `env.CLAUDE_CODE_SESSION_ID` with an existing file gives `env`. Set but
   missing: warn and continue.
3. Workflow match over top-level `*.jsonl` main transcripts (mtime at or after
   `since - 30 min` as a pre-filter). Candidates have an assistant message in
   `[since, until)`. A candidate matches on either:
   - a `Bash` or `PowerShell` `tool_use` for which `reportCalls()` gives this
     `workflow` and `since === sinceArg` (the raw `--since` string);
   - in `[since - 30 min, until)`, user content starting with a `<command-` tag
     that holds `<command-name>/<wf></command-name>`, or a `Skill` `tool_use`
     with `input.skill === <wf>`.

   Exactly one match gives `inferred` and warns
   `session inferred from workflow match: <id>`. Otherwise throw, listing each
   candidate with id, first and last message time and whether it matched, and
   saying to re-run with `--session <id>`. Never pick by mtime or size.

A missing or empty project folder is a `SessionError`. `record()` also throws
`SessionError` before creating or writing anything when the resolved session has
no message in the window, subagents included.

CLI: an unparsable `--since` or `--until` is a usage error. A `SessionError`
prints message and candidates on stderr and exits 2. Pass the raw `--since` to
the resolver and the ISO form to `record()`. `record()` gains `sessionSource`
(omitted from the run when not given).

Each of `.claude/commands/{new,build,release}-feature.md` gets one sentence by
its report command: "If the report stops with a session error, re-run it with
`--session <id>` from the list it prints." The command lines do not change.

In `build-log.md`, note that the report call is on disk before the command runs
(re-confirmed on a main session).

### I4: pricing
- Add `claude-fable-5-2`, `claude-sonnet-5-6`, `claude-haiku-5-5`, the 4.x ids
  the pricing page lists, and `claude-opus-5-6` only if listed. Re-check every
  existing figure and `fastMultiplier`; update `asOf` and `note`. Figures come
  only from the official page, fetched by the orchestrator. Sonnet 5.6, Haiku
  5.5 or Fable 5.2 missing: stop and ask the owner. Opus 5.6 missing: add
  nothing and tell the owner.

```js
export function resolvePrice(pricing, model) // -> { price, key, borrowed } | null
export function priceFor(pricing, model)     // -> resolvePrice(...)?.price ?? null
```

- Parse ids and keys as
  `^claude-([a-z]+)-(\d{1,2})(?:-(\d{1,2}))?(?:-\d{8})?$`; a missing minor is 0.
- Same family and version: `borrowed: false`. Otherwise the same family's entry
  with the highest version below the model's: `borrowed: true`. Else null.
- `messageCost()` keeps its return shape. `record()` derives `unpricedModels`
  and `borrowedPrices` from the models of counted messages, and prints one
  stderr line for each kind.
- **Stale:** `until - pricingAsOf` is more than 90 days. Warned on stderr and in
  the Markdown. Runs without `pricingAsOf` get no warning.

### I5: collection and labels
- **Spawn:** only in the window holding the subagent file's first real message.
- **Continuation:** each `SendMessage` `tool_use` in the window (main or
  subagent transcript, once per `tool_use` id) whose
  `subagents/agent-<input.to>.jsonl` exists adds 1 to the recipient's label.
  Re-confirm the append behaviour and record it in `build-log.md`.
  `collect()` emits marker rows for spawns and continuations; `summarize()`
  counts them without adding messages or tokens.
- **Label:** `meta.agentType`; else `fork` when `meta.isFork === true`; else
  `subagent (<description>)`; else `subagent`. `meta.spawnDepth > 1` appends
  ` (depth N)`. Escape `|` and newlines in table cells. The fork meta shape is
  unverified; say so in `build-log.md`.
- **Models:** `mainModels` drops empty values.
- **Skipped:** `run.skipped.synthetic` counts synthetic messages in the window
  across all transcripts.

### I6: rendering and `--rerender`
`render(slug, runs, pricing)` stays pure; layout per design 7.4.
- All tables: label, (`Spawns`, then `Continuations` when any entry in that run
  is above 0), Est. cost, Fresh tokens, Input, Output, Cache read, Cache write.
  `freshTokens(t) = input + output + cacheWrite` replaces `totalTokens`.
- Intro, in order: cost is an estimate and the headline, because a cache read
  costs about a tenth of an input token; the price dates taken from the runs'
  `pricingAsOf` (never `pricing.asOf`); output wording per I2 ("the recorded
  count; a message cut off before finishing is estimated from its size").
- Runs lacking `estimatedOutputMessages`: the intro names them (by run number)
  as using the old size estimate. Runs lacking `pricingAsOf`: the intro says
  those were priced with an earlier table.
- Stale line under the intro, one per distinct stale `pricingAsOf`:
  `> Prices as of <date> are more than 90 days old.`
- Window line:
  `Window: A → B. Session: <id> (<source>). Main-session model(s): <list | none recorded>. <note>`.
  Without `sessionSource`, omit only the parenthesis.
- Notes under each run, only when non-empty:
  - `> Unpriced models: <ids>; cost is a lower bound.` (old runs: ids from
    `byModel` entries with `unpriced: true`)
  - `> Priced from an older model: <model> (as <entry>). The estimate may be high or low.`
  - `> Output estimated for <n> cut-off message(s).`
  - `> Skipped <n> synthetic message(s).`
  - `> Transcript format warnings: <a; b>.` (added with I7)
- `export function rerender(dir, pricing)` reads `token-usage.json`, writes only
  `token-usage.md` and returns its path. CLI `--rerender <dir>` needs no other
  flag; a missing JSON is exit 2.
- CLI stdout: the md path, then
  `/<wf>: $X.XX est. (<fresh> fresh tokens, <cacheRead> cache-read)`, with `≥ `
  when unpriced. All warnings go to stderr.

### I7: `checkShape()`
```js
export function checkShape({ projectDir, sessionId, since, until }) // -> string[]
```
Checks the main transcript and each subagent file:
- assistant lines (synthetic excluded) have `message.id`, `message.model`,
  `message.usage`, and numeric `input_tokens` / `output_tokens`;
- timestamps on assistant and user lines parse as ISO dates;
- each subagent `.jsonl` has a `.meta.json` with `agentType` (no warning for a
  fork meta);
- the session has an assistant line in the window.

One warning per file and problem, with a count; name files relatively (never an
absolute path, since it is committed). An unparsable **final** line is ignored.
A line with missing `usage` warns and is skipped, without crashing. `record()`
stores a non-empty result as `formatWarnings`; the CLI prints each; `render()`
shows the line. The report is still written.

### I8: docs
Rewrite "Token usage report" in `docs/FEATURE-WORKFLOW.md` to match the code:
resolution order and exit 2, columns, output wording, borrowed, unpriced and
stale prices, spawns and continuations, `--rerender`, format warnings. Replace
the token-total wording in `new-feature.md` (about line 215),
`build-feature.md` (about line 234) and `release-feature.md` (about line 139)
with estimated cost, fresh tokens and cache-read tokens.

### I9: re-render (orchestrator)
`--rerender` every folder with a `token-usage.json` under `plans/*/` and
`plans/releases/*/`; commit only the `.md` files, by explicit path, separately.

### Rules
None. No Earthdawn rules are involved (`rules.md`).

### Edge cases & invariants
- Nothing is written when the report exits 2.
- Window is `ts >= since && ts < until`.
- `--session` beats the env variable; an env session beats a newer transcript.
- A `/new-feature` start never matches a `build-feature` run. Edit or Write
  input mentioning the command never matches.
- A subagent started before `since` and continued inside it: 0 spawns, 1
  continuation.
- A borrowed-only run is not marked `≥`; a date-suffixed listed id has no
  warning; an older-than-every-entry model and `gpt-x` are unpriced and named.
- Old-format JSON renders without errors or claims about the new method.
- Re-recording the same `(workflow, since)` still replaces the run.

## Testability notes
- Tests stay in `tools/token-report.test.js` (node:test, temporary folders).
  `resolveSession` takes `env` and `warn`; always pass `env` so the real
  `CLAUDE_CODE_SESSION_ID` cannot leak into a test.
- Planted-leak tests must plant in a field the allowlist **keeps** (for example
  `message.model` or meta `agentType`), with made-up `identities`; text content
  is replaced by filler and would never trigger. A planted `--note` and a chained
  command must not appear in the output.
- Run `findLeaks()` over the committed fixture.
- Fixture totals are hand-worked literals; the match tests use its command line
  and report call, with `sinceArg` taken from that call.
- Keep the 7 existing tests passing, including
  `priceFor(pricing, 'claude-opus-5-20260101').input === 5`. Rewrite the output
  estimate test: one message without `stop_reason` is raised, a completed one is
  not.
- Cover `reportCalls()` directly: chained, quoted, PowerShell, heredoc, `grep`.
- Live test: `checkShape()` on the newest transcript of this repo's project
  folder that has assistant lines, with `since` and `until` spanning all of it;
  skipped with a reason when there is none. Derive the repo root from the test
  file's location.
- Manual: run a report for a recent real session into a temporary `--dir` and
  check it by eye.

## Changelog entry
none (developer tooling only; nothing changes in the app).

## Out of scope
Subscription billing, per-skill attribution, and any change to `ui/*`,
`engine/*`, `rules/*` or `data/*`. No schema tag bump, and no JSON changes during
the re-render.
