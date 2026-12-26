# Plan Review: Token report reads the wrong session (token-report-fixes)

## Summary
The plan covers T1-T8, is correctly classified Tier 3, and its main code claims match the repo. There are 7 findings: no blockers, 2 major (both about fitting I1 into `/build-feature`'s phases) and 5 minor.

Checked: all 45 stored `token-usage.md` files are identical to what the current `render()` produces from their JSON (line endings aside), so `--rerender` will not lose hand edits.

## Findings

### F1 — I1 / I3 / I7 — The fixture does not exist when the tester writes the tests
- **Severity:** major
- **Problem:** `/build-feature` runs designer, then tester (Phase 2), then dev (Phase 3), and the dev may not change the tester's tests. I7 and the fixture part of I3 need totals worked out by hand from `tools/fixtures/token-report/**`, and the fixture command line and report call. Those files only exist after the dev has written the cleaner (I1) and run it on a real session. The plan's "I1 first" order does not say how this fits the phases, so the tester cannot write these tests.
- **Fix:** State the build order explicitly. For example: build I1 (cleaner and fixture) and get the owner review before Phase 2, so the tester works from an approved fixture. The alternative is to have the tester cover only made-up transcripts and the cleaner, and name the fixture tests as dev-added tests that the Dev Lead checks by hand.

### F2 — I1 — Nothing enforces the owner review gate
- **Severity:** major
- **Problem:** In Phase 3 `feature-dev` implements and then commits by itself. It runs non-interactively and cannot wait for the owner. Phase 6 then pushes to `dev`, and the repo is public. "The build stops before the commit that adds the fixture" and Sequencing step 9 name no one to do this, and `.claude/commands/build-feature.md` has no such stop.
- **Fix:** Say who does what. The orchestrator tells `feature-dev` not to stage `tools/fixtures/token-report/**`. The orchestrator shows the files, sizes and leak-check result, waits for the owner's yes, and only then commits them and pushes. Nothing is pushed before that yes. If F1 is solved by building the fixture first, put the gate at that point.

### F3 — I1 / I5 — `SendMessage` `to` is the bare agent id, not the file name
- **Severity:** minor
- **Problem:** In real transcripts `input.to` is for example `a85f2a965cc34efba` and the file is `agent-a85f2a965cc34efba.jsonl`. I5 says `to` "matches a subagent file id". I1 renames files to `agent-001` and applies that "to `SendMessage` `input.to` as well". A literal reading gives `to: "agent-001"`, which the real matching rule would not match, or leads to a rule that matches the fixture and not real data. `SendMessage` input also carries free text in `summary`, `message`, `content` and `recipient`.
- **Fix:** Define it once: a continuation is where `agent-<to>.jsonl` exists. The cleaner writes `to: "001"` for `agent-001.jsonl`, and everything else in that input is replaced by filler.

### F4 — I1 — The kept report-call segment can still carry free text and real ids
- **Severity:** minor
- **Problem:** The segment is kept word for word apart from `--dir` / `--projects`. The tool also accepts `--note <text>` and `--session <id>`. Free text would reach a public fixture, and a real session id would not be swapped. Real report calls also sit inside long compound commands with commit messages and heredocs.
- **Fix:** Rebuild the command from an allowlist (`--workflow`, `--since`, `--until`, `--dir`, `--projects`, `--session`), swap the session id, and drop `--note`, pipes and redirections. Add a planted `--note` case to the cleaner test.

### F5 — I4 / Discoveries — `claude-opus-5-6` was not found as a response model
- **Severity:** minor
- **Problem:** Discoveries lists `claude-opus-5-6` among the models seen in assistant messages. In this project's transcripts it appears only in `api-request-shape` records. Every assistant line with `usage` in those same files says `claude-sonnet-5-6`, and no stored report lists Opus 5.6. The report reads only assistant lines. Combined with "if a named model is not on the page, stop and ask", a model no run is priced on could stop the build.
- **Fix:** Correct the Discoveries line. Keep the Opus 5.6 entry if it is on the pricing page. If it is not, let it use the borrowed-price rule and tell the owner, without stopping.

### F6 — I6 / I7 — `formatWarnings` has no clear owner for storing and showing it
- **Severity:** minor
- **Problem:** R5c.2 needs warnings on stderr, in the run record and in `token-usage.md`. I7 comes after I6 and its "Where" lists only `checkShape()` and the test file. I6's listed dependencies (I2, I4, I5) also omit I3, which adds the `sessionSource` shown in the Window line, and I7, which adds `formatWarnings`.
- **Fix:** Add `record()`, the CLI block and the `render()` warnings line to I7's "Where", with a test that the line appears. Add I3 to I6's dependencies.

### F7 — I8 — `release-feature.md` still asks for the token total
- **Severity:** minor
- **Problem:** `.claude/commands/release-feature.md` line 139 says "include the token total and estimated cost". The new CLI line has no total. I8 names only `new-feature.md` and `build-feature.md`, and its "Where" lists only `docs/FEATURE-WORKFLOW.md`.
- **Fix:** Add `release-feature.md` line 139, `build-feature.md` line 234 and `new-feature.md` line 215 to I8's "Where", and change them to cost and fresh/cache-read tokens.
