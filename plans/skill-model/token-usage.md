# Token usage: skill-model

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.35 | 197,295 | 94 | 30,855 | 2,791,977 | 166,346 |
| /build-feature | 1 | $0.248 | 56,199 | 18 | 3,300 | 254,931 | 52,881 |
| /release-feature | 1 | $0.413 | 14,460 | 24 | 4,348 | 1,647,675 | 10,088 |
| **All workflows** | 3 | $2.01 | 267,954 | 136 | 38,503 | 4,694,583 | 229,315 |

## Run 1: /new-feature — 2026-11-22 12:50Z

Window: 2026-11-22T12:33:09.000Z → 2026-11-22T12:50:47.188Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.35 | 197,295 | 94 | 30,855 | 2,791,977 | 166,346 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.677 | 49,988 | 42 | 7,241 | 2,169,888 | 42,705 |
| feature-planner | 1 | $0.317 | 63,441 | 22 | 13,477 | 288,280 | 49,942 |
| feature-plan-reviewer | 1 | $0.133 | 32,773 | 12 | 4,104 | 100,142 | 28,657 |
| rule-agent | 1 | $0.220 | 51,093 | 18 | 6,033 | 233,667 | 45,042 |
| **Workflow total** |  | $1.35 | 197,295 | 94 | 30,855 | 2,791,977 | 166,346 |

## Run 2: /build-feature — 2026-11-22 13:00Z

Window: 2026-11-22T12:55:25.000Z → 2026-11-22T13:00:17.489Z. Session: 081332d7-364c-4ed3-b6dc-9fa7f07fb1ce. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.248 | 56,199 | 18 | 3,300 | 254,931 | 52,881 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.117 | 21,740 | 4 | 557 | 132,999 | 21,179 |
| rule-agent | 1 | $0.131 | 34,459 | 14 | 2,743 | 121,932 | 31,702 |
| **Workflow total** |  | $0.248 | 56,199 | 18 | 3,300 | 254,931 | 52,881 |

## Run 3: /release-feature — 2026-11-22 13:04Z

Window: 2026-11-22T13:01:50.000Z → 2026-11-22T13:04:41.554Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.413 | 14,460 | 24 | 4,348 | 1,647,675 | 10,088 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.413 | 14,460 | 24 | 4,348 | 1,647,675 | 10,088 |
| **Workflow total** |  | $0.413 | 14,460 | 24 | 4,348 | 1,647,675 | 10,088 |

