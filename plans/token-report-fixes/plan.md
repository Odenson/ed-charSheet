---
status: implemented
shipped: unreleased
---
# Delivery Plan: Token report reads the wrong session (token-report-fixes)

## Context & learnings
Backlog B-008 to B-011, built as one feature. `tools/token-report.mjs` runs at the
end of `/new-feature`, `/build-feature` and `/release-feature`. It can total the
wrong session (it takes the newest transcript), misses prices for models in use,
leads with a token total that is about 95% cache reads, and is tested only on
made-up transcripts.

[design.md](design.md) holds the requirements (R1-R6), acceptance tests, file
formats (section 7) and settled decisions D1-D5. It is the specification; this
plan gives the order, and lists where it deviates or adds to the design. The
deviations are under "Differences from design.md".

Owner decisions from `qa-log.md` (2026-12-26):
- The pricing table must cover the models actually used for builds and designs.
- Haiku 5.5 and Fable 5.2 are added too, although no run has used them.
- A model with no entry of its own borrows the closest older price and is named
  in a warning. This goes beyond design R2 and replaces the prefix match.
- D3 says "44 report folders"; read it as all of them (45 today).

## Discoveries
Code:
- `tools/token-report.mjs`: `findSession()` picks by mtime; `priceFor()` is a
  longest-prefix match, so `claude-sonnet-5-6` silently takes the
  `claude-sonnet-5` price (and `claude-opus-5-6` would take `claude-opus-5`). `render()` is pure over
  `(slug, runs, pricing)`, so `--rerender` is cheap.
- `tools/token-pricing.json` (asOf 2026-09-25) lists Fable 5.1 and 5, Opus 5.5, 5
  and 4, Sonnet 5.5, 5 and 4, Haiku 4.
- `tools/token-report.test.js`: 7 tests. One asserts
  `priceFor(pricing,'claude-opus-5-20260101').input == 5`, which must keep passing.
- There are 45 `token-usage.md` / `token-usage.json` pairs under `plans/*/` and
  `plans/releases/*/`. No stored run is flagged unpriced.
- `.claude/agents/feature-dev.md` has no web tool (Read, Write, Edit, Grep, Glob,
  Bash).

Transcripts (checked 2026-12-26 in this project's Claude Code folder, about 6,000
assistant messages):
- Response models seen on assistant lines: `claude-sonnet-5-5`,
  `claude-opus-5-5`, `claude-sonnet-5-6`, `<synthetic>`. `claude-opus-5-6`
  appears only in `api-request-shape` records, which the report does not read,
  and in no stored report (this corrects the note in `qa-log.md`).
- R4: every multi-line message records the same `output_tokens` on all its lines.
  `stop_reason` is set on **all** lines of a finished message, not only the last.
  `usage.output_tokens_details.thinking_tokens` exists, and in the samples output
  is larger than thinking, so output appears to include it. The only messages
  whose recorded count was far below the size estimate were synthetic ones. The
  expected route (use the recorded count) is very likely.
- Report call on disk (T3 open question): a shell command that searched for its
  own marker found its own `tool_use` line in the running subagent's transcript.
  So the call is written before the command runs. Re-confirm on a main session.
- Report calls in main transcripts have used the `Bash` tool. This is a Windows
  machine with a PowerShell tool too, so matching must accept both.
- SendMessage continuations append to the recipient's existing `.jsonl`. All 25
  `SendMessage` calls found have `input.to` equal to an agent file id, so
  continuations are detectable.
- Slash commands are user lines with string content beginning `<command-message>`
  or `<command-name>`.
- No fork meta file and no missing `agentType` was found locally, so the fork
  shape is unverified.

Working tree: `.claude/commands/{new,build,release}-feature.md`,
`docs/FEATURE-WORKFLOW.md` and `plans/backlog/BACKLOG.md` already have
uncommitted edits (backlog item grouping) that are not part of this feature.

## Guardrail classification
All items are Tier 3: `tools/*`, `docs/FEATURE-WORKFLOW.md`, the three workflow
commands and `plans/*/token-usage.md`. No UI, engine, rules, data or taxonomy
change. The `ed-token-usage/1` schema tag belongs to tooling output, not to the
Tier-1 data shapes. No sign-off is needed. The repo is public, so the fixture has
its own owner review gate (D5).

## Rules dependencies
None. `rules.md` records that no Earthdawn rules are involved.

## Implementation items

### I1 — Cleaning script and fixture
- **Covers tickets:** T1
- **Rules:** none
- **Tier:** 3
- **What:** `tools/token-fixture-clean.mjs` and `tools/fixtures/token-report/**`,
  per design R5a.
- **Where:** new files under `tools/`.
- **Approach:** Follow the R5a allowlist, with these tightenings:
  - `message.usage` is itself an allowlist of the fields the tool reads or checks
    (input, output, cache read, cache creation and its 5m/1h split, `speed`,
    `output_tokens_details.thinking_tokens`).
  - A report call is kept for `Bash` **and** `PowerShell`, but never word for
    word. **Rebuild** it as `node tools/token-report.mjs` plus only these flags:
    `--workflow` (a workflow name), `--since` and `--until` (ISO values),
    `--dir` and `--projects` (reduced to `plans/<slug>`) and `--session` (swapped
    for the fake session id). `--note`, every other flag, chained commands,
    pipes, redirections and heredocs are dropped. This replaces design R5a's
    "kept word for word".
  - `command-name` lines and `Skill` `input.skill` are kept only for the workflow
    names. Any `mcp__*` tool name becomes `mcp__tool`.
  - In real data `SendMessage` `input.to` is the bare agent id and the file is
    `agent-<to>.jsonl`. File names become `agent-001.jsonl` and so on, and a
    `to` naming a kept subagent becomes `001`. Every other part of that input
    (`summary`, `message`, `content`, `recipient`, any new field) is filler, as
    is a `to` that names no kept file.
  - Text filler keeps the length. Tool input filler keeps the JSON length where it
    can (the wrapper needs 13 characters; an empty input stays `{}`).
  - `--max-messages` trims whole messages (all their lines) and always keeps the
    command line, the report call, a multi-line message and a `SendMessage` if the
    session has one.
  - The leak check skips empty `git config` values and compares
    case-insensitively.
  - Source session: a `/build-feature` run with a multi-line message, a report
    call and at least two subagents. Prefer one with a continuation.
- **When and who:** built after Phase 1 (spec) and **before Phase 2** (tests), so
  the tester works from an approved fixture. See "Fixture step and owner gate"
  under Sequencing.
- **Dependencies:** the spec.
- **Acceptance criteria:** R5a acceptance; a planted email or home path in a
  made-up source makes the script fail and leaves no output; a planted `--note`
  text does not appear in the output; total under 50 KB; the owner has approved
  the fixture. The tester writes the planted-input tests in Phase 2.
- **Risks / unknowns:** the leak check is a pattern list; the owner review is the
  real safeguard.

### I2 — Output token counting
- **Covers tickets:** T2
- **Rules:** none
- **Tier:** 3
- **What:** design R4. Investigate, record findings in `build-log.md`, then change
  `readMessages()`.
- **Where:** `tools/token-report.mjs`, `tools/token-report.test.js`,
  `plans/token-report-fixes/build-log.md`.
- **Approach:** Check two or three real transcripts, one with thinking; the
  Discoveries above are the starting evidence. On the expected route, a message is
  final if any of its lines has a `stop_reason`; take the last such line's usage.
  Estimate only messages with none, and count them in
  `estimatedOutputMessages`. Store `0` when there are none, so the renderer can
  tell new runs from old ones (see I6).
- **Dependencies:** none (same transcripts as I1).
- **Acceptance criteria:** R4 acceptance. The existing estimate test is rewritten
  to use a message with no `stop_reason`, plus a completed one that is not raised.
- **Risks / unknowns:** if the investigation shows the count is not final, keep
  the estimate and take R4.3.

### I3 — Read the right session
- **Covers tickets:** T3
- **Rules:** none
- **Tier:** 3
- **What:** design R1: `resolveSession()` replaces `findSession()` (flag, env,
  workflow match, exit 2); `sessionSource` on the run; the error sentence in the
  three commands.
- **Where:** `tools/token-report.mjs`, tests,
  `.claude/commands/{new-feature,build-feature,release-feature}.md`.
- **Approach:** Sketch in design 9.1.
  - Report call: a `Bash` or `PowerShell` `tool_use` whose `command` runs
    `token-report.mjs` with `--workflow <wf>` and `--since <raw value>` (quotes
    allowed). Other tools (Edit, Write) do not count, so developing this tool does
    not create false matches.
  - Workflow start: only user content that begins with a `<command-` tag, or a
    `Skill` call, so quoted text in a chat does not match.
  - `--projects` keeps working. Exit 2 covers no match, several matches, an empty
    project folder and a resolved session (including a `--session` one) with no
    message in the window, counting its subagents. Nothing is written on failure.
  - The CLI passes the raw `--since` to the resolver and the ISO form to the
    window.
- **Dependencies:** I1 (the approved fixture, for the fixture match tests).
- **Acceptance criteria:** all R1 acceptance bullets; `PowerShell` report call
  matches; the fixture's command line and report call both match.
- **Risks / unknowns:** the command files have uncommitted edits (see Open
  questions).

### I4 — Pricing table and borrowed prices
- **Covers tickets:** T4
- **Rules:** none
- **Tier:** 3
- **What:** add entries, replace the prefix match, warn on borrowed, unpriced and
  stale prices.
- **Where:** `tools/token-pricing.json`, `tools/token-report.mjs`, tests.
- **Approach:**
  - Prices come from
    `https://platform.claude.com/docs/en/about-claude/pricing` at build time,
    never from memory. `feature-dev` has no web tool, so the orchestrator fetches
    the page and passes the figures on. If Sonnet 5.6, Haiku 5.5 or Fable 5.2 is
    not on the page, stop and ask the owner; do not invent or copy a price. If
    Opus 5.6 is not on the page, add no entry, let the borrowed-price rule cover
    it, tell the owner in the final report and do not stop.
  - Add `claude-fable-5-2`, `claude-sonnet-5-6`, `claude-haiku-5-5`, and
    `claude-opus-5-6` if the page lists it. Re-check the existing figures and `fastMultiplier`. Update
    `asOf` and the file's `note` ("Longest model-id prefix wins" becomes false).
  - Matching: parse `claude-<family>-<major>[-<minor>][-<YYYYMMDD>]`. A missing
    minor is version x.0. The date suffix is ignored. An exact family and version
    match is that model, with no warning. Otherwise borrow the listed entry of the
    **same family** with the highest version **below** the model's. No older
    entry, another family or an unparsable id stays unpriced.
  - `priceFor()` keeps returning the price or null; add a `resolvePrice()` that
    also returns the key used and whether it was borrowed.
  - Because `claude-haiku-4` then means 4.0 only, also add exact entries for the
    4.x ids the pricing page lists, so old transcripts do not start warning.
  - Run fields: `unpricedModels` (design), `pricingAsOf` (design) and the new
    optional `borrowedPrices` (`{ "<model>": "<entry used>" }`).
  - Staleness (D4): `until` more than 90 days after the run's `pricingAsOf`. Runs
    without the field get no warning.
  - stderr names borrowed and unpriced models. `token-usage.md` says
    `> Priced from an older model: <model> (as <entry>). The estimate may be high or low.`
- **Dependencies:** none.
- **Acceptance criteria:** R2 acceptance; every id in the table resolves to its
  own entry; `claude-opus-5-7` borrows the highest listed Opus below it
  (`claude-opus-5-6` if added, else `claude-opus-5-5`) and is named; a
  date-suffixed listed id has no warning; a model older than every entry in its
  family, and `gpt-x`, are unpriced and named; a borrowed-only run is not marked
  `≥`.
- **Risks / unknowns:** a borrowed price can be higher or lower than the real one
  (Opus 5.5 is cheaper than Opus 5 in the current table).

### I5 — Smaller reporting gaps
- **Covers tickets:** T5
- **Rules:** none
- **Tier:** 3
- **What:** design R6.
- **Where:** `tools/token-report.mjs` (`collect`, `summarize`, `readMessages`),
  tests.
- **Approach:**
  - Spawns: a subagent file counts as a spawn only in the window holding its
    **first** message. Today any activity in the window counts, so a subagent
    carried from plan to build is counted twice.
  - Continuations: a `SendMessage` call in the window is a continuation when
    `subagents/agent-<input.to>.jsonl` exists; store `continuations` on the `byAgent` entry and
    show a column when any run value is above 0. Re-confirm the append behaviour
    first and record it in `build-log.md`.
  - Labels: no `agentType` gives `fork` if the meta says so, else
    `subagent (<description>)`. `spawnDepth > 1` appends ` (depth N)`.
  - `mainModels` drops empty values and renders `none recorded`.
  - Count synthetic messages in the window as `skipped.synthetic`.
- **Dependencies:** none.
- **Acceptance criteria:** one test per R6 item, including a subagent started
  before `since` and continued inside it (0 spawns, 1 continuation).
- **Risks / unknowns:** no local fork meta exists. Test with a made-up meta
  (`agentType: "fork"` or `isFork: true`) and note it as unverified.

### I6 — Lead with cost, and `--rerender`
- **Covers tickets:** T6 (code)
- **Rules:** none
- **Tier:** 3
- **What:** design R3 and the layout in design 7.3 to 7.5.
- **Where:** `render()` and the CLI block in `tools/token-report.mjs`, tests.
- **Approach:** As design. `--rerender <dir>` needs no `--workflow` or `--since`,
  reads only `token-usage.json` and the pricing file, and writes only the `.md`.
  Old runs must not be described as new ones:
  - A run without `estimatedOutputMessages` was counted with the size estimate.
    When any run in the file is like that, the intro says so for those runs.
  - A run without `pricingAsOf` was priced with an earlier table. Do not claim the
    current `asOf` for it; the "Window" line omits session source when absent.
  - For an old unpriced run, list the model ids from `byModel` entries with
    `unpriced: true`.
- **Dependencies:** I2, I3, I4, I5 (they add the fields rendered here,
  including `sessionSource` for the Window line). The `formatWarnings` line is
  added by I7.
- **Acceptance criteria:** R3 acceptance; an old-format JSON renders without
  errors and with the old-method wording; CLI line matches design 7.5.
- **Risks / unknowns:** none.

### I7 — Fixture tests and live format check
- **Covers tickets:** T7
- **Rules:** none
- **Tier:** 3
- **What:** design R5b and R5c.
- **Where:** `tools/token-report.mjs` (`checkShape()`, `record()`, the CLI block
  and the warnings line in `render()`), `tools/token-report.test.js`.
- **Approach:** Hand-work the fixture totals and write them in the test as
  literals. `checkShape()` returns strings; `record()` stores them as
  `formatWarnings`, the CLI prints each on stderr and `render()` shows the
  `> Transcript format warnings: ...` line (also on `--rerender`). Ignore an
  unparsable final line (a transcript being written), and do not warn for a fork
  meta without `agentType`. The live test picks the newest transcript for the repo
  root that has assistant lines, and skips with a reason when there is none. A
  test runs the leak check on the committed fixture.
- **Dependencies:** I1, I2, I3, I5, I6.
- **Acceptance criteria:** R5 acceptance; a test shows that a run with a format
  warning has the line in `token-usage.md` and still writes the report.
- **Risks / unknowns:** `npm test` also runs the live test, so a transcript format
  change will fail the suite on this machine. That is the intended signal.

### I8 — Docs
- **Covers tickets:** T8 (and R1.6, R4.4)
- **Rules:** none
- **Tier:** 3
- **What:** rewrite "Token usage report" in `docs/FEATURE-WORKFLOW.md`: session
  order and exit 2, columns, output wording per the I2 findings, borrowed and
  stale price warnings, spawn and continuation meaning, `--rerender`.
- **Where:** `docs/FEATURE-WORKFLOW.md`; `.claude/commands/new-feature.md` (line
  215), `build-feature.md` (line 234), `release-feature.md` (line 139).
- **Approach:** Describe the code as built. In the three command lines, replace
  "tokens" / "token total" with estimated cost and fresh and cache-read tokens.
  Line numbers are as of 2026-12-26; find the text if they have moved.
- **Dependencies:** I2 to I7.
- **Acceptance criteria:** `node --test tools/token-report.test.js` passes; a
  report for a real recent session (written to a temporary `--dir`, not a plan
  folder) is checked by eye.
- **Risks / unknowns:** none.

### I9 — Re-render existing reports
- **Covers tickets:** T6 (re-render)
- **Rules:** none
- **Tier:** 3
- **What:** run `--rerender` on every folder with a `token-usage.json` under
  `plans/*/` and `plans/releases/*/` (45 on 2026-12-26, plus any added since).
- **Where:** `plans/**/token-usage.md` only.
- **Approach:** The orchestrator does this in Phase 6, after any review revision
  and before the push, as a **separate commit** after the feature commit (D3),
  staging the files by explicit path. No JSON changes.
- **Dependencies:** I6 committed; I8 done.
- **Acceptance criteria:** `git diff --stat` for the commit lists only
  `token-usage.md` files, one per folder with a JSON record.
- **Risks / unknowns:** none.

## Sequencing
This changes the usual `/build-feature` phase order for I1 only.

1. Phase 0 (alignment) and Phase 1 (spec).
2. **Fixture step:** I1.
3. **Owner gate** on the fixture.
4. Phase 2: the tester writes tests against the approved fixture.
5. Phase 3: the dev builds, in this order: I2 (investigate, then counting), I3
   (session, the main bug), I4 (pricing), I5 (small gaps), I6 (rendering, once
   the fields exist), I7 (format check), I8 (docs).
6. Phases 4 and 5 as usual.
7. Phase 6: feature commit checks, **I9** as its own commit, then push.

### Fixture step and owner gate
`.claude/commands/build-feature.md` has no such step, so the orchestrator follows
this one:
- The orchestrator spawns `feature-dev` for I1 only, and tells it **not to stage
  or commit anything**. It writes the cleaner, runs it and reports the file list,
  sizes and leak-check result.
- The orchestrator shows the owner the files, sizes and leak-check result, and
  waits for an explicit yes. A "no" goes back to the same dev. Nothing is staged,
  committed or pushed before the yes.
- After the yes, the orchestrator records the approval in `qa-log.md` and copies
  the approved files to its scratchpad. Phase 3's dev includes them in the
  feature commit unchanged.
- Before pushing, the orchestrator diffs the committed fixture against that copy.
  Any change to the fixture or to what it holds needs a new owner yes, and must
  not be pushed or left in an earlier unpushed commit.

## Differences from design.md
- R2: borrowed-price rule replaces the longest-prefix match (owner, 2026-12-26);
  adds `borrowedPrices`; adds Opus 5.6 and Sonnet 5.6.
- R1 / R5a: the report call is matched and kept for `PowerShell` as well as
  `Bash`.
- R5a: the report call is rebuilt from a flag allowlist, not kept word for word.
- R5a.5 / section 5: the fixture and its owner gate come before the tests.
- R2: Opus 5.6 is added only if the pricing page lists it.
- R4.2: `stop_reason` is on every line of a finished message, so "final" means any
  line has it.
- R6.1: a spawn is counted by the subagent's first message, which changes what
  `spawns` counts for later windows. Treated as a bug fix, so the schema stays
  `/1`.
- R3 / R5c: extra wording rules for old runs, and small fork and partial-line
  exceptions.

## Open questions
Not blocking:
- The three command files, `docs/FEATURE-WORKFLOW.md` and `BACKLOG.md` hold
  uncommitted backlog-grouping edits. The build edits some of the same files. The
  build should ask the owner whether to commit those first or together, and must
  not include them silently.
- "Closest older" is read as same family, highest version below (ticket T4
  assumption).
- The fork meta shape is unverified.

## Review responses
All seven findings in `review.md` are accepted; none disputed.

| Finding | Resolution |
|---|---|
| F1 (major) fixture missing when tests are written | Fixed: I1 and the owner gate now come before Phase 2. |
| F2 (major) nothing enforces the gate | Fixed: "Fixture step and owner gate" says who stages, asks, commits and checks. |
| F3 `SendMessage` `to` is the bare id | Fixed: one definition in I1 and I5; the other input fields are filler. |
| F4 report call can carry free text and ids | Fixed: rebuilt from a flag allowlist, session id swapped, `--note` test. |
| F5 Opus 5.6 not a response model | Fixed: Discoveries corrected; entry only if on the page, no stop. The owner's "add those entries" is met for every model the report has read, and a missing Opus 5.6 is reported to the owner. |
| F6 `formatWarnings` ownership | Fixed: I7 covers `record()`, CLI and `render()` with a test; I6 depends on I3. |
| F7 command files still ask for token totals | Fixed: I8 lists the three lines. |

## Q&A log reference
See `qa-log.md` for the full interrogation record.
