# Token usage: save-spinner

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.02 | 136,743 | 74 | 26,796 | 2,128,123 | 109,873 |
| /build-feature | 1 | $1.12 | 169,837 | 76 | 20,616 | 2,243,092 | 149,145 |
| /release-feature | 1 | $0.227 | 8,726 | 14 | 2,347 | 889,739 | 6,365 |
| **All workflows** | 3 | $2.37 | 315,306 | 164 | 49,759 | 5,260,954 | 265,383 |

## Run 1: /new-feature — 2026-11-23 09:32Z

Window: 2026-11-23T09:27:10.000Z → 2026-11-23T09:32:09.017Z. Session: 245806f5-454e-4987-a27a-c280d87f4550. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.02 | 136,743 | 74 | 26,796 | 2,128,123 | 109,873 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.501 | 37,512 | 32 | 5,562 | 1,587,807 | 31,918 |
| feature-planner | 1 | $0.375 | 65,857 | 30 | 16,268 | 440,576 | 49,559 |
| feature-plan-reviewer | 1 | $0.141 | 33,374 | 12 | 4,966 | 99,740 | 28,396 |
| **Workflow total** |  | $1.02 | 136,743 | 74 | 26,796 | 2,128,123 | 109,873 |

## Run 2: /build-feature — 2026-11-23 09:36Z

Window: 2026-11-23T09:33:42.000Z → 2026-11-23T09:36:39.912Z. Session: 245806f5-454e-4987-a27a-c280d87f4550. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.12 | 169,837 | 76 | 20,616 | 2,243,092 | 149,145 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.698 | 70,195 | 36 | 5,916 | 1,908,746 | 64,243 |
| feature-dev | 1 | $0.172 | 31,429 | 22 | 6,381 | 228,043 | 25,026 |
| design-agent | 1 | $0.091 | 26,388 | 6 | 2,488 | 32,276 | 23,894 |
| feature-tester | 1 | $0.057 | 14,844 | 6 | 1,739 | 32,969 | 13,099 |
| feature-designer | 1 | $0.106 | 26,981 | 6 | 4,092 | 41,058 | 22,883 |
| **Workflow total** |  | $1.12 | 169,837 | 76 | 20,616 | 2,243,092 | 149,145 |

## Run 3: /release-feature — 2026-11-23 09:44Z

Window: 2026-11-23T09:39:35.000Z → 2026-11-23T09:44:08.065Z. Session: 245806f5-454e-4987-a27a-c280d87f4550. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.227 | 8,726 | 14 | 2,347 | 889,739 | 6,365 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.227 | 8,726 | 14 | 2,347 | 889,739 | 6,365 |
| **Workflow total** |  | $0.227 | 8,726 | 14 | 2,347 | 889,739 | 6,365 |

