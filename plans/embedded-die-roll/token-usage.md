# Token usage: embedded-die-roll

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.24 | 109,997 | 74 | 19,110 | 4,036,800 | 90,813 |
| /build-feature | 1 | $1.68 | 236,739 | 102 | 46,979 | 2,724,861 | 189,658 |
| **All workflows** | 2 | $2.93 | 346,736 | 176 | 66,089 | 6,761,661 | 280,471 |

## Run 1: /new-feature — 2026-11-14 09:32Z

Window: 2026-11-14T09:25:50.000Z → 2026-11-14T09:32:15.354Z. Session: de050c8c-fe2e-46e2-aedb-3ea03c25c71d. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.24 | 109,997 | 74 | 19,110 | 4,036,800 | 90,813 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.887 | 19,123 | 50 | 6,369 | 3,862,945 | 12,704 |
| feature-planner | 2 | $0.260 | 63,695 | 16 | 10,142 | 122,850 | 53,537 |
| feature-plan-reviewer | 1 | $0.098 | 27,179 | 8 | 2,599 | 51,005 | 24,572 |
| **Workflow total** |  | $1.24 | 109,997 | 74 | 19,110 | 4,036,800 | 90,813 |

## Run 2: /build-feature — 2026-11-14 09:57Z

Window: 2026-11-14T09:39:49.000Z → 2026-11-14T09:57:09.664Z. Session: 0b80d3d8-713d-43b2-9f29-f965d781899f. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.40 | 200,060 | 88 | 42,124 | 2,591,135 | 157,848 |
| claude-opus-5-5 | $0.283 | 36,679 | 14 | 4,855 | 133,726 | 31,810 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.657 | 53,044 | 40 | 8,712 | 1,964,522 | 44,292 |
| feature-tester | 1 | $0.370 | 68,684 | 16 | 20,840 | 212,093 | 47,828 |
| feature-designer | 1 | $0.125 | 30,959 | 8 | 4,857 | 56,286 | 26,094 |
| design-agent | 1 | $0.283 | 36,679 | 14 | 4,855 | 133,726 | 31,810 |
| feature-dev | 1 | $0.248 | 47,373 | 24 | 7,715 | 358,234 | 39,634 |
| **Workflow total** |  | $1.68 | 236,739 | 102 | 46,979 | 2,724,861 | 189,658 |

