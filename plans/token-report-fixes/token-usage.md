# Token usage: token-report-fixes

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.32 | 350,041 | 100 | 54,368 | 4,412,413 | 295,573 |
| **All workflows** | 1 | $2.32 | 350,041 | 100 | 54,368 | 4,412,413 | 295,573 |

## Run 1: /new-feature — 2026-12-26 11:36Z

Window: 2026-12-26T11:26:22.000Z → 2026-12-26T11:36:26.259Z. Session: 6a94f081-63fb-4fd7-92ae-f105b53691d8. Main-session model(s): claude-sonnet-5-6.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-6 | $2.32 | 350,041 | 100 | 54,368 | 4,412,413 | 295,573 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.14 | 110,785 | 56 | 10,725 | 3,185,856 | 100,004 |
| feature-plan-reviewer | 1 | $0.503 | 111,385 | 18 | 16,188 | 513,326 | 95,179 |
| feature-planner | 1 | $0.668 | 127,871 | 26 | 27,455 | 713,231 | 100,390 |
| **Workflow total** |  | $2.32 | 350,041 | 100 | 54,368 | 4,412,413 | 295,573 |

