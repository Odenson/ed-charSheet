# Q&A log: token-report-fixes

## Starting context (backlog B-008 to B-011)

Design with settled owner decisions D1-D5: [design.md](design.md).

### B-008 — Token report reads the wrong session

`tools/token-report.mjs` picks the most recently written session transcript in
the project folder as the workflow's session, and none of the workflows pass
`--session`. If another session in this project writes after the workflow
does, the report totals the wrong session. The `custom-item-builder` report
shows main model `n/a`, which may be an earlier sign of this. Possible fixes are
passing the current session id from the workflows, or keeping only transcripts
with messages after `since`. Design for this and B-009 to B-011, built as one
feature: [plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-009 — Token pricing table out of date

`tools/token-pricing.json` (dated 2026-09-25) has no entry for
`claude-haiku-5-5`, so Haiku 5.5 use is counted but not priced and the cost
becomes a lower bound. `claude-fable-5-2` falls back to the `claude-fable-5`
price. The table should be checked against current list prices and missing
models added. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-010 — Token report leads with a misleading total

The "Total tokens" column in `token-usage.md` is about 95% cache reads, which
cost a tenth of normal input, so it overstates how much work a run did. The
estimated cost column is the meaningful figure, and the report should make that
clearer. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-011 — Token report tests use real transcript shape

`tools/token-report.test.js` builds its own made-up transcripts and never reads
one in the shape Claude Code actually writes, including subagent `.meta.json`
files. A change in the transcript format would break the report without any
test failing. A trimmed fixture copied from a real transcript would catch it. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

## 2026-12-26T11:27:53Z — asked by interrogator
**Q:** Which models should the pricing table cover (the design's R2 list predates Opus 5.6 and Sonnet 5.6)?
**A:** "The pricing table should cover the actually run model used for the builds or the designs, and we need to add those entries to the table."

_Checked after the answer: models found in existing reports and local transcripts are claude-sonnet-5-5, claude-opus-5-5, claude-opus-5-6, claude-sonnet-5-6. The last two have no exact entry and would take the Opus 5 / Sonnet 5 price by prefix._

## 2026-12-26T11:28:44Z — asked by interrogator
**Q:** What about Haiku 5.5 and Fable 5.2, which no run has used?
**A:** "Add them too."

## 2026-12-26T11:29:31Z — asked by interrogator
**Q:** How should a model with no entry of its own be priced?
**A:** "Borrow and warn: use the closest older price, and name the model in a warning."

_Note for planning: D3 says "all 44 existing report folders"; there are 45 today, so read it as all of them._

## 2026-12-26T11:30:48Z — asked by interrogator
**Q:** Anything else to add before I write the tickets?
**A:** (voice) "There is nothing more to add. Please run the design and complete all the tickets."
Read as: write the tickets and run planning. Nothing is built by /new-feature.

## 2026-12-26T11:46:17Z — asked by dev-lead
**Q:** Approve the token-report fixture (5 files, 40,076 bytes; leak check passed; real timestamps, original uuid/toolu ids, model/agent/tool names, one report call) for the public repo?
**A:** (voice, after asking the implications) "No, it's all fine. Approve the fixture."
