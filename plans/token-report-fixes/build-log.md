# Build log: token-report-fixes

## Run 1 — 2026-12-26 (since 2026-12-26T11:39:04Z)

### Alignment (passed)
- Guardrails: all items Tier 3; no sign-off needed.
- Rules: none apply (rules.md).
- Open questions: none blocking. "Closest older" = same family is the ticket's assumption; it was
  flagged to the owner, who then asked for the build without changing it.
- Tree: clean at start; `dev` 2 commits ahead of origin/dev (backlog grouping, plan), not behind.
- Phase order: spec, I1 fixture, owner gate, tests, build (plan.md "Fixture step and owner gate").

### I1 — cleaner and fixture (awaiting owner review; nothing staged)
- Added `tools/token-fixture-clean.mjs`; added `reportCalls()` (and its private word splitter)
  to `tools/token-report.mjs`, no other change there.
- Fixture from session 57be8f43 with `--max-messages 8` (12 gave 61 KB): 40,076 bytes, leak check
  passed. The 7 existing tests pass.

### Pricing page (fetched by the Dev Lead before Phase 3)
- Sonnet 5.6, Opus 5.6, Haiku 5.5 and Fable 5.2 are all listed.
- Haiku 5.5 has two prices (prompt up to / over 100,000 tokens), which the table shape did not
  cover. Dev Lead call (owner away): price by prompt length per message. For owner review.

### I2 — output count investigation
281 local transcripts, 6,253 messages: no multi-line message differs in `output_tokens` between
lines; `stop_reason` is on all lines or none; one message has none; 4 finished messages sit below
the size estimate, by at most 7%; output is never below `thinking_tokens` (3,133 with thinking).
The recorded count is final, so the expected route (design R4) is built.

### I3 to I8 — built (not committed)
- `tools/token-report.mjs`, `tools/token-pricing.json`, `docs/FEATURE-WORKFLOW.md`, the three
  workflow commands. No changelog line (spec: none).
- `SendMessage` append behaviour re-confirmed: 26 of 26 main-session sends have an agent file
  that gained messages after the send.
- Fork meta shape is unverified: none of 226 local metas is a fork or lacks `agentType`.
- Report call on disk before the command runs: seen on a subagent transcript only. Not
  re-confirmed on a main session (dev runs as a subagent).
- A real report for this session into a temporary folder: source `env`, no format warnings.
- `checkShape()` also warns for an unparsable line that is not the last one.

Pricing, for owner review:
- Cache-read corrected to the official figure: Sonnet 5.5 0.2 to 0.1, Fable 5 0.25 to 1.
- `claude-opus-4` changed from 5/25 to 15/75 (it now means 4.0 only; 4.5 to 4.8 have their own
  entries). `fastMultiplier` removed from it: the page lists no fast price for 4.x, and no test
  needs it.
- `claude-haiku-4` kept for old transcripts (no 4.0 row on the page).
- Haiku 5.5 is tiered: new optional `longPrompt` field, applied per message when the prompt
  (input + cache read + cache write) is over 100,000 tokens. Documented in the file note and docs.

### Gate and dispute
`node --test tools/token-report.test.js`: 56 of 57 pass. `npm test`: 2657 of 2658 pass.
NEEDS_TESTER: `messageCost: splits cache writes by TTL and doubles fast mode` expects the
Sonnet 5.5 total `2 + 10 + 0.2 + 2.5 + 4`; the official cache-read price is 0.10, so the total is
`2 + 10 + 0.1 + 2.5 + 4` (18.6). Nothing is staged or committed.

### Dispute resolved
TESTER_UPDATED: the tester corrected the Sonnet 5.5 assertion to 0.10.
Gate: `node --test tools/token-report.test.js` 57 of 57; `npm test` 2658 of 2658. Committed;
not pushed. I9 is left to the orchestrator.

### Dev Lead review (Phase 4)
- Read the full diff of 2248648. No findings. Tester tests and fixture unchanged since snapshot/approval.
- longPrompt (Haiku 5.5 tiers) has no test; checked by reading messageCost.
- Doc sync (design-agent): applied D1-D4 (build-feature.md token wording; FEATURE-WORKFLOW.md
  exit 2, run replacement, spawn counts, live check). None deferred; no Tier-1/2.

### Handoff to owner
Gate: `npm test` 2658/2658. Fixture and tester tests match the approved/snapshot copies.

GUARDRAILS PR checklist:
- [x] No Tier-1 invariant changed (tools, docs and workflow commands only)
- [x] Overview viewport fit: N/A, no UI change
- [x] Placeholder pills: N/A
- [x] Light/dark and modals: N/A
- [x] UI kit: N/A (UI-kit check runs in `npm test`, green)
- [x] Taxonomy change: N/A
- [x] Asset/fetch paths: N/A

To review: Haiku 5.5 is priced by prompt length (no test covers it; spot-checked); corrected
prices (Sonnet 5.5 cache read 0.10, Fable 5 cache read 1, Opus 4.0 15/75); "closest older" read as
same family; fork subagent shape unverified.
