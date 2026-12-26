# Feature: Token report reads the wrong session (token-report-fixes)

Backlog: B-008, B-009, B-010, B-011

## Summary
Fix the workflow token-usage report: it can total the wrong session, misses current
models' prices, leads with a figure that is mostly cache reads, and is only tested on
made-up transcripts. Requirements, acceptance tests and build order are in
[design.md](design.md) (R1–R6, D1–D5); these tickets index it, and add the pricing
decisions from [qa-log.md](qa-log.md).

## Goals / Non-goals
- Goal: the report reads the right session, prices the models actually used, and leads with cost.
- Goal: tests run on a cleaned real transcript, with a live format check.
- Non-goal: subscription billing, per-skill attribution, any change to `ui/*`, `engine/*`, `rules/*`, `data/*`.

## Guardrail alignment
Only `tools/*`, `docs/FEATURE-WORKFLOW.md`, the three workflow commands and
`plans/*/token-usage.md` change. Every ticket is Tier 3; nothing is BLOCKED.
No protected surface is touched. The repo is public: nothing private may reach the fixture.

## Tickets
### T1 — Transcript cleaning script and fixture (B-011)
- **What:** design R5a: `tools/token-fixture-clean.mjs` (allowlist, fake ids, leak check) and `tools/fixtures/token-report/**`.
- **Why:** tests need the real layout without private content.
- **Tier:** 3
- **Acceptance criteria:** R5a acceptance; the owner reviews the fixture before it is committed (build stops and waits).
- **Open questions:** none.

### T2 — Output and thinking token counting
- **What:** design R4: investigate first (findings in `build-log.md`), then use the final count or keep the estimate.
- **Why:** output is currently an estimate that may be unnecessary.
- **Tier:** 3
- **Acceptance criteria:** R4 acceptance.
- **Open questions:** none; the route depends on the investigation.

### T3 — Read the right session (B-008)
- **What:** design R1: `--session`, then `CLAUDE_CODE_SESSION_ID`, then workflow match, else exit 2; `sessionSource`; one sentence in each workflow command.
- **Why:** the newest transcript can belong to another session.
- **Tier:** 3
- **Acceptance criteria:** R1 acceptance.
- **Open questions:** whether the report's own tool call is on disk before it runs (check with T1).

### T4 — Pricing covers the models actually used (B-009)
- **What:** design R2, plus owner decisions: add entries for Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5 (Opus 5.5 and Sonnet 5.5 are already listed), taking prices from the official pricing page at build time. A model with no entry of its own borrows the closest older price and is named in a warning.
- **Why:** models used for builds and designs must be priced, and a borrowed price must be visible.
- **Tier:** 3
- **Acceptance criteria:** R2 acceptance; every listed model resolves to its own entry; a model without one is priced from the closest older entry and named on stderr and in `token-usage.md`; a model with no older entry to borrow stays unpriced and is named; a date-suffixed id of a listed model counts as that model, with no warning.
- **Open questions:** "closest older" is assumed to mean the same family (opus, sonnet, haiku, fable). Today's prefix match would silently price e.g. `claude-opus-5-6` as `claude-opus-5`, so the matching rule changes. The borrowed-model list needs an optional run field.

### T5 — Smaller reporting gaps
- **What:** design R6: continued subagents, forks and missing `agentType`, nested depth, `none recorded`, skipped synthetic count.
- **Why:** rows are mislabelled or silently dropped.
- **Tier:** 3
- **Acceptance criteria:** each R6 item has a test; continuations get a column only if detectable.
- **Open questions:** whether a continued subagent appends to the same file (investigate).

### T6 — Lead with cost, and re-render old reports (B-010)
- **What:** design R3: cost first, Fresh tokens, drop Total tokens, new CLI line, `--rerender <dir>`; re-render all existing report folders in a separate commit.
- **Why:** the total is about 95% cache reads and overstates the work.
- **Tier:** 3
- **Acceptance criteria:** R3 acceptance; all existing folders (45 on 2026-12-26; D3 says 44) re-rendered.
- **Open questions:** none.

### T7 — Fixture tests and live format check (B-011)
- **What:** design R5b and R5c: tests on the fixture, `checkShape()`, a local live test.
- **Why:** a transcript format change should be noticed.
- **Tier:** 3
- **Acceptance criteria:** R5 acceptance.
- **Open questions:** none.

### T8 — Docs
- **What:** `docs/FEATURE-WORKFLOW.md` "Token usage report": session order, columns, output wording, borrowed prices.
- **Why:** the doc must match the tool.
- **Tier:** 3
- **Acceptance criteria:** design R1.6 and R4.4; `node --test tools/token-report.test.js` passes; a report for a real session is checked by eye.
- **Open questions:** none.
