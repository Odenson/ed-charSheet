# Token usage: token-report-fixes

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Price list dated 2026-12-26. Run 1 used an earlier price table. Output is the recorded count; a message cut off before finishing is estimated from its size. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.32 | 350,041 | 100 | 54,368 | 4,412,413 | 295,573 |
| /build-feature | 1 | $3.32 | 652,718 | 156 | 128,021 | 7,076,110 | 524,541 |
| **All workflows** | 2 | $5.63 | 1,002,759 | 256 | 182,389 | 11,488,523 | 820,114 |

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

## Run 2: /build-feature — 2026-12-26 11:56Z

Window: 2026-12-26T11:39:04.000Z → 2026-12-26T11:56:29.126Z. Session: 6a94f081-63fb-4fd7-92ae-f105b53691d8 (env). Main-session model(s): claude-sonnet-5-6.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-6 | $3.31 | 621,994 | 152 | 124,105 | 7,071,316 | 497,737 |
| claude-haiku-5-5 | $0.005 | 30,724 | 4 | 3,916 | 4,794 | 26,804 |

### By participant

| Participant | Spawns | Continuations | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | 0 | $0.916 | 92,793 | 64 | 13,247 | 4,655,078 | 79,482 |
| feature-dev | 2 | 1 | $1.07 | 223,379 | 40 | 50,679 | 1,272,803 | 172,660 |
| feature-tester | 1 | 1 | $0.679 | 137,783 | 24 | 35,097 | 713,617 | 102,662 |
| feature-designer | 1 | 0 | $0.401 | 93,954 | 12 | 19,194 | 218,682 | 74,748 |
| web-fetch | 1 | 0 | $0.005 | 30,724 | 4 | 3,916 | 4,794 | 26,804 |
| design-agent | 1 | 0 | $0.250 | 74,085 | 12 | 5,888 | 211,136 | 68,185 |
| **Workflow total** |  |  | $3.32 | 652,718 | 156 | 128,021 | 7,076,110 | 524,541 |

