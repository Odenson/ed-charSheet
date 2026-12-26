# Test Plan: Token report reads the wrong session (token-report-fixes)

## Test files
- `tools/token-report.test.js`

The committed fixture `tools/fixtures/token-report/**` is read by these tests and
was not changed. No Earthdawn rules apply, so every "Rule" is n/a.

State when written: 57 tests, 14 pass (old behaviour, `reportCalls()` and the
cleaner, built in I1), 43 fail until I2 to I7 are built.

## Coverage
All cases are in `tools/token-report.test.js`. Behaviour tests use a made-up price
table, so cost literals do not move when `token-pricing.json` is updated.

### priceFor / messageCost / collect / record / projectDirFor (the 7 earlier tests)
- **Validates:** existing behaviour. `readMessages` is rewritten: only a message with no `stop_reason` is raised to the estimate.
- **Rule:** n/a
- **Why:** regressions; a completed count being inflated (R4).

### readTranscript (3 cases), record: counts estimated and synthetic, record: stores 0
- **Validates:** I2 final-count rule, `estimated`, synthetic once per id, window-limited counts, `skipped.synthetic`, `pricingAsOf`, the two note lines, no notes on a clean run.
- **Rule:** n/a
- **Why:** output overestimated or cut-off and dropped messages hidden.

### reportCalls (3 cases)
- **Validates:** chains, pipes, quotes, line continuations, heredoc and search commands.
- **Rule:** n/a
- **Why:** false session matches, or `--note` and chained text leaking into the fixture.

### resolveSession (8 cases) and record: empty window
- **Validates:** flag, env, workflow match order; typed command, `Skill`, `Bash` and `PowerShell` report calls; near misses; two or no matches; `SessionError.candidates`; nothing written on an empty window.
- **Rule:** n/a
- **Why:** totalling the wrong session (B-008).

### resolvePrice, pricing table, borrowed and unpriced, stale
- **Validates:** version parsing and borrowing, exact entries for Fable 5.2, Sonnet 5.6, Haiku 5.5, `asOf` and `note` updated, run fields, note lines, the 90-day boundary.
- **Rule:** n/a
- **Why:** silent wrong or missing prices (B-009). No new price figure is asserted.

### spawns, continuations (2 cases), labels, pipe in label
- **Validates:** I5.
- **Rule:** n/a
- **Why:** double-counted spawns, hidden nesting, broken tables. The fork meta shape is made up and unverified.

### render (4 cases), rerender, CLI (5 cases)
- **Validates:** column order, no total-token column, Continuations column, Window line, intro wording, old-format runs, `--rerender` writing only the `.md`, summary line, stderr warnings, exit 2 cases.
- **Rule:** n/a
- **Why:** B-010, and old reports being described with the new method.

### checkShape (4 cases), record: line without usage
- **Validates:** each shape problem, one counted warning per file and problem, relative names, fork and partial-line exceptions, `formatWarnings` in JSON, Markdown, rerender and stderr.
- **Rule:** n/a
- **Why:** transcript format drift, or an absolute path being committed.

### fixture (4 cases)
- **Validates:** hand-worked token and cost totals by participant and model, 1 continuation, the started-before-window case, both match signals.
- **Rule:** n/a
- **Why:** real transcript layout differing from the made-up one (B-011).

### committed fixture, findLeaks, cleanSession (2 cases), cleaner CLI
- **Validates:** I1: under 50 KB, leak check, allowlist rebuild, nothing left behind on a leak.
- **Rule:** n/a
- **Why:** private data reaching a public repo.

### live: the newest real transcript has the expected shape
- **Validates:** R5c. Skipped with a reason where there are no transcripts.
- **Rule:** n/a
- **Why:** Claude Code changing its transcript format.

## Assumptions that could be disputed
- I2 assumes the expected route (recorded count is final). If the investigation disproves it, these tests need adjudication.
- The stale stderr warning is expected to contain "90 days".
- The intro wording checks look for "tenth", "recorded count", "cut off before finishing", "size estimate" (old runs) and "earlier" (old pricing).

## Not covered (and why)
- **Current list prices:** check the new `token-pricing.json` entries by eye against the official pricing page.
- **A real report:** run it for a recent session into a temporary `--dir`; the right session, a plausible cost and no format warnings is good.
- **Docs and the three command files (I8):** read them; each has the session-error sentence and no "token total" wording.
- **I9 re-render:** `git diff --stat` shows only `token-usage.md` files.
- **mtime pre-filter and `spawnDepth` on real nested agents:** internal or unverified.

## How to run
`npm test`, or `node --test tools/token-report.test.js`
