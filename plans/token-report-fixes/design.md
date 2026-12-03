# Design: token usage report fixes

- **Backlog:** B-008 (main item), with B-009, B-010 and B-011 built in the same change
- **Slug:** `token-report-fixes`
- **Written:** 2026-12-03, from an investigation of `tools/token-report.mjs`
- **Status:** design ready, not built

This document gives `/new-feature` and `/build-feature` the problem, the
requirements and the acceptance tests in one place, so the interview only needs
to confirm them. All owner decisions are settled (section 6).

## 1. Background: how the report works today

`tools/token-report.mjs` runs at the end of `/new-feature`, `/build-feature`
and `/release-feature`:

```bash
node tools/token-report.mjs --workflow <wf> --since <since> --dir plans/<slug>
```

1. **Session.** `findSession()` takes the most recently written `*.jsonl` file in
   `~/.claude/projects/<cwd-mangled>/` as the workflow's session. The workflows
   never pass `--session`.
2. **Usage.** It reads the main transcript, labelled `orchestrator`. It then reads
   every `<session>/subagents/agent-*.jsonl`, labelled with the `agentType` from
   the matching `.meta.json`. Only messages in `[since, until)` count. Each
   subagent file with a message in that window counts as one spawn.
3. **De-duplication.** One assistant message is spread across several lines,
   one per content block. `readMessages()` merges them by `message.id`. It
   raises `output_tokens` to `ceil(chars / 3.5)` of the text, tool input and
   thinking written, because it assumes the recorded count is a streaming
   snapshot that is too low.
4. **Cost.** Prices come from `tools/token-pricing.json`, matching the longest
   model-name prefix. Cache writes are priced at the 5-minute and 1-hour rates
   separately, and `fastMultiplier` applies when `usage.speed === 'fast'`.
5. **Output.** Runs are kept in `<dir>/token-usage.json` (schema
   `ed-token-usage/1`); re-running the same workflow and start time replaces the
   earlier record. `<dir>/token-usage.md` is rebuilt from it with three tables:
   per workflow, by model, and by participant.
6. **Tests.** There are 7 tests in `tools/token-report.test.js`, all built on
   made-up transcripts.

Skills and slash commands run inside the main session, so their tokens are
counted under `orchestrator`. That is correct and stays as is.

### Facts checked on 2026-12-03

- Claude Code sets **`CLAUDE_CODE_SESSION_ID`** in the environment of the
  commands it runs. Its value equals the session's transcript file name
  (`<id>.jsonl`).
- Every transcript line carries a `sessionId`.
- Subagent `.meta.json` files carry `agentType`, `model`, `description`,
  `toolUseId`, `spawnDepth` and `finished`. Each subagent also has a
  `.prefix.json` file; the report ignores it.
- In a recent session, every line of one message recorded the same
  `output_tokens`, for example 428 on both lines of a two-line message. So the
  recorded figure may already be the final count, and it may include thinking.
  Requirement R4 settles this.
- Of 94 runs recorded so far, one (`plans/custom-item-builder`, 2026-10-05) has
  main model `n/a`: its orchestrator rows carry no model.

## 2. Scope

| # | Weak spot | Backlog | Kind |
|---|---|---|---|
| R1 | Session picked as "most recently written": can be the wrong session | B-008 | bug |
| R2 | Pricing table misses `claude-haiku-5-5`; `claude-fable-5-2` falls back; dated 2026-09-25 | B-009 | bug |
| R3 | "Total tokens" (about 95% cache reads) is the headline figure and overstates the work done | B-010 | improvement |
| R4 | Output and thinking tokens are an estimate and a lower bound | none (found in the same investigation) | improvement |
| R5 | Tests never run against a real transcript layout | B-011 | improvement |
| R6 | Smaller gaps: spawns from continued subagents, forks, `n/a` model, no session id in the report | none (found in the same investigation) | bug |

**Not in scope:** subscription billing, per-skill attribution (skills already
count under `orchestrator`), and any change to the application (`ui/*`,
`engine/*`, `rules/*`, `data/*`).

**Guardrail tier:** only tooling, docs and the workflow commands change, so this
is expected to be Tier 3. `/new-feature` confirms it with the
`ed-change-guardrail` skill.

## 3. Requirements

### R1 — Read the right session (B-008)

1. Session resolution order:
   1. `--session <id>` if given.
   2. Otherwise `process.env.CLAUDE_CODE_SESSION_ID`, if set and
      `<projectDir>/<id>.jsonl` exists.
   3. Otherwise a **workflow match** (decided, D1). Candidates are the
      transcripts with at least one assistant message in `[since, until)`. A
      candidate matches when it contains either of these:
      - **Report call:** an assistant `tool_use` whose input runs
        `token-report.mjs` with this run's `--workflow <wf>` and the same
        `--since` value as given. This is the strongest signal: it is the very
        command being run. It only works if Claude Code writes the tool call to
        the transcript before running it; check this in the R5 fixture work.
      - **Workflow start:** the workflow was invoked between `since − 30 min`
        and `until`. It can appear as a user line whose content holds
        `<command-name>/<wf></command-name>` (a typed slash command), or as an
        assistant `Skill` `tool_use` with `skill: "<wf>"`. The 30-minute margin
        is there because `<since>` is recorded just after the command starts.

      Outcomes:
      - Exactly one candidate matches → use it, with
        `session inferred from workflow match: <id>` on stderr.
      - None, or more than one → **stop with exit code 2**. The error lists every
        candidate with its id, first and last message times, and whether it
        matched. It says to re-run with `--session <id>`. The script never picks
        by message count or modification time.
2. If the env id is set but its file is missing, warn and use the fallback.
3. When a session is resolved and none of its messages fall in the window, fail
   with a clear error instead of writing an empty run.
4. Each run record stores `session` (already done) and `sessionSource`
   (`flag | env | inferred`). `token-usage.md` prints both in the run's
   "Window" line.
5. The three workflow commands (`.claude/commands/new-feature.md`,
   `build-feature.md`, `release-feature.md`) keep their command lines unchanged:
   the env variable is picked up automatically. Each gets one sentence: "if the
   report stops with a session error, re-run it with `--session <id>` from the
   list it prints".
6. `docs/FEATURE-WORKFLOW.md` "Token usage report" describes the new resolution
   order.

**Acceptance**

- Two transcripts are active in the window, with no flag or env, and only one
  has a `<command-name>/build-feature</command-name>` line → the report uses
  that one, with `sessionSource: "inferred"`.
- Same setup, but the matching transcript has a `Skill` `tool_use` for
  `build-feature` instead of a typed command → that transcript is still picked.
- Same setup, but only one transcript has the `token-report.mjs` tool call with
  the matching `--since` → that one is picked.
- Both transcripts match, or neither does → exit 2, and the error lists both
  with whether each matched.
- A `/new-feature` start in the other transcript does not match a
  `build-feature` run.
- With `CLAUDE_CODE_SESSION_ID` set to the older of two transcripts, the report
  uses the older one, even though the other was written later.
- `--session` overrides the env variable.

### R2 — Pricing table up to date (B-009)

1. Look up current list prices on the official pricing page
   (`https://platform.claude.com/docs/en/about-claude/pricing`) **at build
   time**. Do not copy figures from memory or from this document.
2. Add an entry for every current model: Fable 5.2, Opus 5.5, Sonnet 5.5 and
   Haiku 5.5. Keep the older entries so old transcripts still price correctly.
   Add an exact `claude-fable-5-2` entry instead of relying on the
   `claude-fable-5` fallback.
3. Update `asOf`, and keep `fastMultiplier` only on models that offer fast mode.
4. **Staleness warning (required, owner decision 2026-12-03).** When `asOf` is
   more than 90 days before the run's `until`, print a warning on stderr and add
   a line to `token-usage.md`. The 90-day threshold is fixed. It is a warning,
   not an error: the report is still written.
5. **Unpriced models are named.** When a run has unpriced models, the existing
   lower-bound note in `token-usage.md` lists their model ids, and the
   command-line summary prints them.

**Acceptance**

- `priceFor(pricing, 'claude-haiku-5-5')` is not null.
- `priceFor(pricing, 'claude-fable-5-2')` returns the exact `claude-fable-5-2`
  entry.
- A run whose `asOf` is more than 90 days old renders the staleness line.
- An unpriced model's id appears in the rendered note.

### R3 — Lead with cost, not raw tokens (B-010)

1. In every table, put **Est. cost** right after the label column.
2. Add a **Fresh tokens** column: `input + output + cacheWrite`, the tokens the
   model processed new.
3. Keep **Cache read** as its own column. Drop **Total tokens** from the tables
   (decided, D2). The JSON keeps every counter, so nothing is lost.
4. The command-line summary line becomes:
   `/<wf>: $X.XX est. (N fresh tokens, M cache-read)`.
5. The intro paragraph explains in one sentence that a cache read costs about a
   tenth of an input token, which is why cost and not raw tokens is the
   headline figure.
6. Add a `--rerender <dir>` mode. It rebuilds `token-usage.md` from the existing
   `token-usage.json` without reading any transcript, so the old reports can
   take the new layout. All 44 existing report folders are rebuilt
   this way, in a separate commit (decided, D3).

**Acceptance**

- A rendered table's columns are, in order: label, Est. cost, Fresh tokens,
  Input, Output, Cache read, Cache write.
- `--rerender` on an existing folder changes only `token-usage.md`.

### R4 — Output and thinking tokens: measure, then fix

1. **Investigate first**, as the first build step. Write the findings to
   `plans/token-report-fixes/build-log.md`. Use two or three real transcripts,
   one of them with extended thinking. For messages that span several lines,
   check:
   - Is `output_tokens` the same on every line of a message, and is it set on
     the line with a `stop_reason`?
   - Does it cover thinking? Compare it with the length of the visible thinking
     text, if any, and with `ceil(chars / 3.5)`.
2. **If the recorded count is final** (the expected result): use the value from
   the line with a `stop_reason`, and drop the `chars / 3.5` estimate for those
   messages. Keep the estimate only for messages that have no line with a
   `stop_reason` (cut off mid-stream), and count those messages in the run as
   `estimatedOutputMessages`.
3. **If the recorded count is not final:** keep the estimate, and change the
   report wording to say exactly what is estimated and why.
4. Either way, update the intro paragraph of `token-usage.md` and
   `docs/FEATURE-WORKFLOW.md` to match what was found. Remove the claim that
   output is always a lower bound if it no longer holds.

**Acceptance:** a test with a cut-off message (no `stop_reason`) and a
completed one shows the estimate applied only to the cut-off message, if the
investigation took the expected route.

### R5 — Tests on the real transcript layout (B-011)

Decided (D5): a **cleaned real copy** for the tests, plus a **live format
check** to catch format changes. The repo is public, so nothing private may
reach it.

#### R5a — Cleaning script

1. Add `tools/token-fixture-clean.mjs`:

   ```bash
   node tools/token-fixture-clean.mjs --session <id> --out tools/fixtures/token-report \
        [--projects <dir>] [--max-messages 12] [--max-subagents 2]
   ```

   It reads one real session (main transcript plus subagents) and writes a
   cleaned copy.
2. **Keep only what is listed. Everything else is dropped, including fields
   Claude Code adds in future.**

   | Kept | What is kept |
   |---|---|
   | `assistant` lines | `type`, `timestamp`, `sessionId`, `uuid`, `isSidechain`; `message.{id, model, role, stop_reason, usage}`; `message.content` blocks as below |
   | `text` / `thinking` blocks | `type`, and the text replaced by filler of the **same length**, so the character counts R4 uses still hold. Thinking `signature` is dropped. |
   | `tool_use` blocks | `type`, `id`, `name`. `input` is replaced by `{ "filler": "<x repeated to the same JSON length>" }`, **except** a `Bash` command that runs `token-report.mjs` (kept word for word, but any `--dir` / `--projects` path is reduced to `plans/<slug>`), and a `Skill` call (only `input.skill` kept). These are the R1 match signals. |
   | `user` lines | only those whose content contains `<command-name>/…</command-name>`. Kept: `type`, `timestamp`, `sessionId`, `uuid`, and content reduced to the `<command-name>` and `<command-message>` tags. Arguments are dropped. |
   | subagent `.meta.json` | `agentType`, `spawnDepth`, `model`, `finished`, and `description` replaced by `"agent <n>"` |
   | everything else | dropped: every other line type (attachments, file-history, API request records, `cost-state`, …), `cwd`, `gitBranch`, `version`, PR links, `.prefix.json` files |

3. Session and message ids are swapped for stable fake ids (`sess-1`,
   `msg-001`, …), applied the same way everywhere, so links between lines still
   work. Timestamps are kept.
4. **Leak check.** After writing, the script scans the output and fails, deleting
   the output, if it finds any of these: the home folder path, the OS user name,
   the `git config user.email` / `user.name` values, a drive path (`C:\`,
   `/Users/`, `/home/`), `@` followed by a domain, or a GitHub URL.
5. **Owner review gate.** The fixture is committed only after the owner has
   looked at it. `/build-feature` stops before the commit that adds
   `tools/fixtures/token-report/**`, shows the files with their sizes and the
   leak-check result, and waits for a yes. This is the one stop added to the
   build.
6. Choose a source session that has a multi-line message, a tool call, at least
   two subagents, and a `/build-feature` start. The `--max-*` limits keep the
   fixture small, aiming for under 50 KB in total.

#### R5b — Tests on the fixture

1. New tests run `collect`, `summarize` and `record` on the fixture and compare
   the result with totals worked out by hand and written in the test.
2. The R1 workflow-match tests use the fixture's command line and report call.
3. Keep the existing made-up tests and extend them for R1–R4 and R6.

#### R5c — Live format check

1. Add `checkShape()` to `tools/token-report.mjs`. On every run it checks each
   transcript it reads:
   - assistant lines have `message.id`, `message.model` and `message.usage`
     with numeric `input_tokens` / `output_tokens`;
   - timestamps parse as ISO dates;
   - each subagent `.jsonl` has a `.meta.json` with `agentType`;
   - the resolved session has at least one assistant line in the window.
2. Problems are **warnings, not errors**. Each is printed on stderr, stored in
   the run's `formatWarnings`, and shown in `token-usage.md` as
   `> Transcript format warnings: …`. The report is still written.
3. A **local live test** runs `checkShape()` on the newest real transcript in
   this project's Claude Code folder and expects no warnings. It is skipped, with
   the reason given, when there is no such folder (CI or another machine).
   `node --test tools/token-report.test.js` runs it.

**Acceptance**

- The cleaned fixture contains none of the leak-check patterns, and a test runs
  the leak check on the committed fixture.
- A planted email or home folder path in the source makes the script fail and
  leaves no output behind.
- A fixture assistant line with its `usage` removed produces a format warning,
  and the report is still written.
- The live test passes on this machine and is reported as skipped where there
  are no transcripts.

### R6 — Smaller gaps

1. **Continued subagents.** Find out whether a subagent continued with
   SendMessage appends to the same `.jsonl` or starts a new file. Spawn counts
   must count each launch once. A continuation is not a new spawn; show
   continuations in their own column if they can be detected.
2. **Forks and missing `agentType`.** A subagent whose meta has no `agentType`
   is labelled `fork` when its meta says it is a fork, otherwise
   `subagent (<description>)`, instead of a bare `subagent`.
3. **Nested subagents.** If a meta file shows `spawnDepth` greater than 1, the
   participant label shows the depth, so nested work is not hidden.
4. **`n/a` main model.** "Main-session model(s)" ignores rows with no model.
   When there are none, it says `none recorded`.
5. **Synthetic models.** Messages whose model starts with `<` (synthetic) are
   already skipped. The report now counts them in a "skipped messages" line, so
   the reader knows what was dropped.

## 4. Files touched

| File | Change |
|---|---|
| `tools/token-report.mjs` | R1, R3, R4, R5c, R6 |
| `tools/token-pricing.json` | R2 |
| `tools/token-report.test.js` | R1–R6 tests |
| `tools/token-fixture-clean.mjs` | R5a cleaning script (new) |
| `tools/fixtures/token-report/**` | R5a cleaned fixture (new; owner review before commit) |
| `docs/FEATURE-WORKFLOW.md` | "Token usage report" section: session resolution, columns, output wording |
| `.claude/commands/{new,build,release}-feature.md` | one sentence each on the session error (R1.5) |
| `plans/*/token-usage.md` | all 44 re-rendered with `--rerender` in a separate commit (D3) |

The `ed-token-usage/1` JSON stays readable. New fields (`sessionSource`,
`estimatedOutputMessages`, `skipped`, `unpricedModels`) are optional, so old
files still render. The schema tag stays `/1` because only optional fields are
added. Bump it to `/2` only if a field changes meaning.

## 5. Build order

1. R5a cleaning script and fixture (stop for the owner review), plus the R4
   investigation, which uses the same real transcripts.
2. R1 session resolution, with tests.
3. R4 output counting, following what the investigation found.
4. R2 pricing table.
5. R6 smaller gaps.
6. R3 rendering and `--rerender`.
7. Docs and the command sentences. Run `node --test tools/token-report.test.js`,
   and generate a report for a real recent session to check it by eye.

## 6. Owner decisions (all settled 2026-12-03)

- **D1** — *Decided 2026-12-03:* when there is no flag and no env id, match the
  session by workflow (the report call, or the workflow start). If not exactly one
  session matches, stop with exit code 2 (R1.1.3).
- **D2** — *Decided 2026-12-03:* drop "Total tokens" from the tables; the JSON
  keeps every counter.
- **D3** — *Decided 2026-12-03:* re-render all existing `token-usage.md` files
  to the new layout in this change, in a separate commit.
- **D4** — *Decided 2026-12-03:* the pricing staleness warning is required,
  with a 90-day threshold (R2.4).
- **D5** — *Decided 2026-12-03:* a cleaned real copy made by an allowlist
  script, reviewed by the owner before it is committed, plus a live format check
  on every run (R5).

## 7. File formats

The script writes two files to `--dir`. The JSON file is the record and the
Markdown file is always rebuilt from it.

### 7.1 `token-usage.json`, current (`ed-token-usage/1`)

```jsonc
{
  "schema": "ed-token-usage/1",
  "runs": [                                  // sorted by `since`; one per workflow run
    {
      "workflow": "release-feature",         // new-feature | build-feature | release-feature
      "since": "2026-11-26T22:08:38.000Z",   // window start (ISO, from --since)
      "until": "2026-11-26T22:15:00.650Z",   // window end (--until or time of the run)
      "finished": "2026-11-26T22:15:00.650Z",// always equals until
      "session": "b5911a7f-a3a3-4201-b7a9-fa43e4f4c941",
      "mainModels": ["claude-sonnet-5-5"],   // distinct models of orchestrator rows
      "note": "",                            // --note text
      "total":   { /* Summary */ },
      "byAgent": { "orchestrator": { /* Summary */ }, "feature-dev": { /* Summary */ } },
      "byModel": { "claude-sonnet-5-5": { /* Summary */ } }
    }
  ]
}
```

`Summary` (from `blank()` / `addTo()`):

| Field | Type | Meaning |
|---|---|---|
| `tokens.input` | int | uncached input tokens |
| `tokens.output` | int | output tokens (recorded, raised to the chars/3.5 estimate) |
| `tokens.cacheRead` | int | prompt-cache read tokens |
| `tokens.cacheWrite` | int | prompt-cache write tokens, 5m + 1h |
| `cost` | number | estimated USD, unrounded |
| `messages` | int | assistant messages counted |
| `spawns` | int | `byAgent` only: subagent files active in the window; always 1 for `orchestrator`; 0 in `total` and `byModel` |
| `unpriced` | bool | true if any message's model had no price; `cost` is then a lower bound |

A run is identified by `(workflow, since)`. Recording the same pair again
replaces the earlier run.

### 7.2 `token-usage.json`, after this change

Still `ed-token-usage/1`: every new field is optional and old files load
unchanged. When a field is missing, the renderer treats it as empty or zero.

| New field | Where | Type | Requirement |
|---|---|---|---|
| `sessionSource` | run | `"flag" \| "env" \| "inferred"` | R1.4 |
| `estimatedOutputMessages` | run | int | R4.2 |
| `skipped` | run | `{ synthetic: int }` | R6.5 |
| `unpricedModels` | run | string[] | R2.5 |
| `formatWarnings` | run | string[] | R5c |
| `pricingAsOf` | run | `YYYY-MM-DD` | R2.4 (staleness is judged against the prices actually used) |
| `continuations` | `byAgent` entry | int | R6.1, only if continuations can be detected |

### 7.3 `token-usage.md`, current

```markdown
# Token usage: <basename of --dir>

<intro paragraph: list-price estimate, output lower bound, cache tokens>

## Total per workflow

| Workflow | Runs | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| /new-feature | 1 | … |
| **All workflows** | 3 | … |

## Run 1: /new-feature — 2026-11-26 23:43Z

Window: <since> → <until>. Main-session model(s): <models | n/a>. <note>

### By model (mode)
| Model | Input | Output | Cache read | Cache write | Total tokens | Est. cost |

### By participant
| Participant | Spawns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| orchestrator | 1 | … |
| feature-dev | 1 | … |
| **Workflow total** |  | … |

> <unpriced note, only when needed>
```

Number format: `en-US` thousands separators. Cost is `$0.341` below $1 and
`$2.40` from $1 up, prefixed `≥ ` when unpriced.

### 7.4 `token-usage.md`, after this change (R2, R3, R4, R6)

```markdown
# Token usage: <basename of --dir>

<intro: cost is the headline; a cache read costs about a tenth of input; what
output counting means (wording from R4)>

> Prices as of <asOf> are more than 90 days old.        ← only when stale (R2.4)

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |

## Run 1: /new-feature — 2026-11-26 23:43Z

Window: <since> → <until>. Session: <id> (<flag|env|inferred>).
Main-session model(s): <models | none recorded>. <note>

### By model (mode)
| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |

### By participant
| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |

> Unpriced models: <ids>; cost is a lower bound.        ← only when needed
> Output estimated for <n> cut-off message(s).          ← only when n > 0
> Skipped <n> synthetic message(s).                     ← only when n > 0
> Transcript format warnings: <list>.                    ← only when any (R5c)
```

`Fresh tokens = input + output + cacheWrite`. "Total tokens" is dropped (D2).

### 7.5 Command-line output

Current: `<md path>` on one line, then
`/<wf>: <total tokens> tokens, $X.XX est.`

After: `<md path>`, then
`/<wf>: $X.XX est. (<fresh> fresh tokens, <cacheRead> cache-read)`.
Any warnings (session inferred, stale prices, unpriced models) go to stderr.
Exit codes: `0` ok, `2` usage or session error (R1.1).

## 8. Code excerpts (current `tools/token-report.mjs`)

These are the parts this change rewrites, quoted as of 2026-12-03 (v2.14.0),
with the requirement each one feeds. `messageCost` and `record` are reflowed
slightly to fit and one comment is dropped; the logic is unchanged. Table
separator rows are left out of the Markdown layouts in section 7.

### 8.1 Session pick — R1

```js
// Most recently written top-level transcript = the running session.
export function findSession(projectDir, sessionId) {
  if (sessionId) return sessionId;
  const files = fs.readdirSync(projectDir).filter((f) => f.endsWith('.jsonl'))
    .map((f) => ({ f, t: fs.statSync(path.join(projectDir, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  if (!files.length) throw new Error(`no session transcripts in ${projectDir}`);
  return files[0].f.replace(/\.jsonl$/, '');
}
```

### 8.2 Message merge and output estimate — R4, R6.5

```js
export function blockChars(content) {
  let c = 0;
  for (const b of Array.isArray(content) ? content : []) {
    if (b.type === 'text') c += (b.text || '').length;
    else if (b.type === 'tool_use') c += JSON.stringify(b.input || {}).length + (b.name || '').length;
    else if (b.type === 'thinking') c += (b.thinking || '').length;
  }
  return c;
}

export function readMessages(file) {
  const byId = new Map();
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line) continue;
    let d;
    try { d = JSON.parse(line); } catch { continue; }
    const m = d.message;
    if (d.type !== 'assistant' || !m?.usage || !m.model || m.model.startsWith('<')) continue;
    const id = m.id ?? d.uuid;
    const prev = byId.get(id);
    const chars = (prev?.chars ?? 0) + blockChars(m.content);
    byId.set(id, { ts: d.timestamp, model: m.model, usage: { ...m.usage }, chars });
  }
  for (const m of byId.values())
    m.usage.output_tokens = Math.max(m.usage.output_tokens ?? 0, Math.ceil(m.chars / 3.5));
  return [...byId.values()];
}
```

The usage kept is the last line's. The `startsWith('<')` skip is silent.

### 8.3 Collection and spawn counting — R6.1–R6.3

```js
export function collect({ projectDir, sessionId, since, until, pricing }) {
  const rows = [];
  const add = (agent, msgs) => {
    for (const m of msgs) {
      if (m.ts < since || (until && m.ts >= until)) continue;
      rows.push({ agent, model: m.model, ...messageCost(pricing, m.model, m.usage) });
    }
  };
  add('orchestrator', readMessages(path.join(projectDir, `${sessionId}.jsonl`)));
  const subDir = path.join(projectDir, sessionId, 'subagents');
  if (fs.existsSync(subDir)) {
    for (const f of fs.readdirSync(subDir).filter((n) => n.endsWith('.jsonl'))) {
      let type = 'subagent';
      try { type = JSON.parse(fs.readFileSync(path.join(subDir, f.replace(/\.jsonl$/, '.meta.json')), 'utf8')).agentType || type; } catch { /* no meta */ }
      const msgs = readMessages(path.join(subDir, f));
      if (msgs.some((m) => m.ts >= since && (!until || m.ts < until))) rows.push({ spawn: type, agent: type, model: null, tokens: zero(), cost: 0, marker: true });
      add(type, msgs);
    }
  }
  return rows;
}
```

The window compares ISO strings, which works because every timestamp is UTC
with milliseconds.

### 8.4 Pricing — R2

```js
export function priceFor(pricing, model) {
  if (!model) return null;
  const keys = Object.keys(pricing.models).sort((a, b) => b.length - a.length);
  const k = keys.find((p) => model.startsWith(p));
  return k ? pricing.models[k] : null;
}

export function messageCost(pricing, model, usage) {
  const cc = usage.cache_creation || {};
  const w1h = cc.ephemeral_1h_input_tokens ?? 0;
  const w5m = cc.ephemeral_5m_input_tokens ?? Math.max(0, (usage.cache_creation_input_tokens ?? 0) - w1h);
  const t = { input: usage.input_tokens ?? 0, output: usage.output_tokens ?? 0,
    cacheRead: usage.cache_read_input_tokens ?? 0, cacheWrite: w5m + w1h };
  const p = priceFor(pricing, model);
  let cost = null;
  if (p) {
    const fast = usage.speed === 'fast' ? p.fastMultiplier ?? 1 : 1;
    cost = fast * (t.input * p.input + t.output * p.output + t.cacheRead * p.cacheRead
      + w5m * p.cacheWrite5m + w1h * p.cacheWrite1h) / 1e6;
  }
  return { tokens: t, cost };
}
```

`tools/token-pricing.json` entry shape (USD per million tokens):
`{ "input", "output", "cacheRead", "cacheWrite5m", "cacheWrite1h", "fastMultiplier"? }`.

### 8.5 Record and render — R1.4, R3

```js
export function record({ dir, workflow, since, until, projectDir, sessionId, pricing, note }) {
  const rows = collect({ projectDir, sessionId, since, until, pricing });
  const s = summarize(rows);
  const mainModels = [...new Set(rows.filter((r) => r.agent === 'orchestrator').map((r) => r.model))];
  const run = { workflow, since, until, finished: until, session: sessionId, mainModels, note: note || '', ...s };
  fs.mkdirSync(dir, { recursive: true });
  const jf = path.join(dir, 'token-usage.json');
  const runs = fs.existsSync(jf) ? JSON.parse(fs.readFileSync(jf, 'utf8')).runs : [];
  const next = runs.filter((r) => !(r.workflow === workflow && r.since === since)).concat(run)
    .sort((a, b) => a.since.localeCompare(b.since));
  fs.writeFileSync(jf, JSON.stringify({ schema: 'ed-token-usage/1', runs: next }, null, 2) + '\n');
  const md = path.join(dir, 'token-usage.md');
  fs.writeFileSync(md, render(path.basename(path.resolve(dir)), next, pricing) + '\n');
  return { run, md, jf };
}

const HEAD = ['', 'Input', 'Output', 'Cache read', 'Cache write', 'Total tokens', 'Est. cost'];
function tokenCells(s) {
  return [n(s.tokens.input), n(s.tokens.output), n(s.tokens.cacheRead), n(s.tokens.cacheWrite),
    n(totalTokens(s.tokens)), usd(s.cost, s.unpriced)];
}
```

`render()` is a pure function of `(slug, runs, pricing)`, which is what makes
R3.6 `--rerender` cheap: load the JSON, call `render`, and write the Markdown.

## 9. Code sketches (target, for the designer to refine)

These are sketches, not final code.

### 9.1 `resolveSession` — R1

```js
// Returns { id, source } or throws SessionError (exit 2) listing candidates.
export function resolveSession({ projectDir, flag, env = process.env, workflow, sinceArg, since, until }) {
  if (flag) return { id: flag, source: 'flag' };
  const envId = env.CLAUDE_CODE_SESSION_ID;
  if (envId && fs.existsSync(path.join(projectDir, `${envId}.jsonl`))) return { id: envId, source: 'env' };
  if (envId) warn(`CLAUDE_CODE_SESSION_ID ${envId} has no transcript here; matching by workflow`);

  const startFrom = new Date(Date.parse(since) - 30 * 60e3).toISOString();
  const inWin = (ts, from = since) => ts >= from && (!until || ts < until);
  const candidates = fs.readdirSync(projectDir).filter((f) => f.endsWith('.jsonl'))
    .filter((f) => fs.statSync(path.join(projectDir, f)).mtimeMs >= Date.parse(startFrom)) // cheap pre-filter
    .map((f) => scanTranscript(path.join(projectDir, f), { workflow, sinceArg, startFrom, inWin }))
    .filter((c) => c.active);                          // has an assistant message in [since, until)

  const matched = candidates.filter((c) => c.reportCall || c.workflowStart);
  if (matched.length === 1) {
    warn(`session inferred from workflow match: ${matched[0].id}`);
    return { id: matched[0].id, source: 'inferred' };
  }
  throw new SessionError(matched.length ? 'more than one session matches this workflow' : 'no session matches this workflow',
    candidates.map(({ id, first, last, reportCall, workflowStart }) => ({ id, first, last, matched: reportCall || workflowStart })));
}

// One pass over a transcript. Signals:
//   reportCall    — assistant tool_use whose input text includes 'token-report.mjs',
//                   `--workflow ${workflow}` and `--since ${sinceArg}` (sinceArg = the raw --since value)
//   workflowStart — in [since − 30 min, until): a user line containing
//                   `<command-name>/${workflow}</command-name>`, or an assistant
//                   tool_use { name: 'Skill', input: { skill: workflow } }
function scanTranscript(file, { workflow, sinceArg, startFrom, inWin }) { /* … */ }
```

The `mtimeMs` pre-filter keeps the scan to transcripts written since the
workflow began, so only a few files are parsed.

### 9.2 `readMessages` with final counts — R4 (expected route)

```js
// Keep the usage from the line that carries stop_reason; estimate only when none does.
const final = m.stop_reason != null;
byId.set(id, { ts, model, chars, final: prev?.final || final,
  usage: final || !prev?.final ? { ...m.usage } : prev.usage });
// after the loop:
for (const m of byId.values()) {
  if (m.final) continue;
  m.usage.output_tokens = Math.max(m.usage.output_tokens ?? 0, Math.ceil(m.chars / 3.5));
  m.estimated = true;                 // counted into run.estimatedOutputMessages
}
// synthetic models: count instead of silently skipping (R6.5)
```
