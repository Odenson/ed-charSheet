# Brief: Token report reads the wrong session (token-report-fixes)
## What & why
`tools/token-report.mjs` can total the wrong session, lacks prices for models in
use, leads with a mostly-cache-read total, and is only tested on made-up data.
Spec: `design.md` (R1-R6, layouts in section 7). Detail: `plan.md`.

## Tickets & tiers
All Tier 3, no sign-off needed (B-008..B-011).
T1 cleaner+fixture; T2 output counting; T3 session; T4 pricing; T5 small gaps;
T6 cost-first + rerender; T7 fixture tests + live check; T8 docs.

## Items (in this order; I1 runs before the tests are written)
- I1 cleaner + fixture — `tools/token-fixture-clean.mjs`, `tools/fixtures/token-report/**` — T1
- I2 output counting (investigate first, log in `build-log.md`) — `tools/token-report.mjs` — T2
- I3 session: flag, env `CLAUDE_CODE_SESSION_ID`, workflow match, exit 2 — script, 3 command files — T3
- I4 prices + borrow/warn — `tools/token-pricing.json`, script — T4
- I5 spawns, continuations, fork/depth labels, `none recorded`, skipped count — script — T5
- I6 layout, CLI line, `--rerender` — script — T6
- I7 fixture tests, `checkShape()`, live test; `formatWarnings` in `record()`, stderr and `render()` — script, `tools/token-report.test.js` — T7
- I8 docs — `docs/FEATURE-WORKFLOW.md`; token-total wording at `new-feature.md`:215, `build-feature.md`:234, `release-feature.md`:139 — T8
- I9 rerender all `plans/**/token-usage.md` (45+), separate commit — T6

## Rules
None.

## Owner decisions
- 2026-12-03 D1: no flag/env: match by report call or workflow start; not exactly one: exit 2.
- 2026-12-03 D2: drop "Total tokens" from tables; JSON keeps all counters.
- 2026-12-03 D3: re-render all existing reports, separate commit.
- 2026-12-03 D4: warn when prices are over 90 days old.
- 2026-12-03 D5: allowlist-cleaned real fixture, **owner reviews before commit**; live format check.
- 2026-12-26: price the models actually used; add Opus 5.6, Sonnet 5.6, Haiku 5.5, Fable 5.2.
- 2026-12-26: unlisted model borrows the closest older price and is named in a warning.

## Constraints & gotchas
- **Phase order:** spec, then I1 by `feature-dev` alone (**no staging or commit**), then the orchestrator shows files, sizes and leak-check result and waits for the owner's yes, then tester, then dev. Keep a copy of the approved fixture; diff before push; any change needs a new yes. Public repo.
- Prices only from https://platform.claude.com/docs/en/about-claude/pricing at build time. `feature-dev` has no web tool: orchestrator fetches. Sonnet 5.6, Haiku 5.5 or Fable 5.2 missing: ask the owner. Opus 5.6 missing (never a response model): no entry, borrow, tell the owner, do not stop.
- Borrow rule: parse `claude-family-major[-minor][-date]`; missing minor = .0; same family, highest version below; none = unpriced. Add exact 4.x entries the page lists. New run field `borrowedPrices`. Update the pricing file `note`.
- Keep test `priceFor('claude-opus-5-20260101').input == 5` passing.
- Report call may be `Bash` or `PowerShell`; it is on disk before the command runs. Fixture: rebuild it from `--workflow --since --until --dir --projects --session` (fake id); drop `--note`, pipes, chains; test a planted `--note`.
- `stop_reason` is on all lines of a finished message. Store `estimatedOutputMessages: 0` when none.
- Spawn = subagent's first message is in the window. Continuation = `agent-<to>.jsonl` exists (`to` is the bare id; same file appended). Fixture: `agent-001.jsonl` with `to: "001"`, rest of that input filler.
- Old runs (no `estimatedOutputMessages` / `pricingAsOf` / `sessionSource`) must render without claiming the new method or current price date; `--rerender` writes only the `.md`.
- Leak check: skip empty `git config` values.
- I9: orchestrator, Phase 6, after review revisions, before push.
- Schema stays `ed-token-usage/1`; new fields optional.
- `.claude/commands/*`, `docs/FEATURE-WORKFLOW.md`, `BACKLOG.md` have unrelated uncommitted edits: ask the owner, never sweep them in; stage by explicit path.
