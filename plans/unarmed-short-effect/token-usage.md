# Token usage: unarmed-short-effect

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.39 | 183,518 | 126 | 31,698 | 3,191,865 | 151,694 |
| /build-feature | 1 | $1.02 | 136,568 | 78 | 21,382 | 2,408,356 | 115,108 |
| **All workflows** | 2 | $2.41 | 320,086 | 204 | 53,080 | 5,600,221 | 266,802 |

## Run 1: /new-feature — 2026-11-26 22:02Z

Window: 2026-11-26T21:53:56.000Z → 2026-11-26T22:02:17.800Z. Session: b5911a7f-a3a3-4201-b7a9-fa43e4f4c941. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.39 | 183,518 | 126 | 31,698 | 3,191,865 | 151,694 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.668 | 48,066 | 42 | 9,875 | 2,082,812 | 38,149 |
| rule-agent | 1 | $0.194 | 39,435 | 24 | 6,242 | 242,483 | 33,169 |
| feature-plan-reviewer | 1 | $0.171 | 37,490 | 20 | 4,070 | 235,793 | 33,400 |
| feature-planner | 1 | $0.359 | 58,527 | 40 | 11,511 | 630,777 | 46,976 |
| **Workflow total** |  | $1.39 | 183,518 | 126 | 31,698 | 3,191,865 | 151,694 |

## Run 2: /build-feature — 2026-11-26 22:07Z

Window: 2026-11-26T22:04:26.000Z → 2026-11-26T22:07:38.595Z. Session: b5911a7f-a3a3-4201-b7a9-fa43e4f4c941. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.02 | 136,568 | 78 | 21,382 | 2,408,356 | 115,108 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.554 | 31,039 | 30 | 5,557 | 1,984,952 | 25,452 |
| feature-designer | 1 | $0.102 | 24,340 | 8 | 4,034 | 56,504 | 20,298 |
| design-agent | 1 | $0.106 | 29,938 | 8 | 2,679 | 57,751 | 27,251 |
| feature-tester | 1 | $0.110 | 23,936 | 10 | 4,675 | 77,587 | 19,251 |
| feature-dev | 1 | $0.148 | 27,315 | 22 | 4,437 | 231,562 | 22,856 |
| **Workflow total** |  | $1.02 | 136,568 | 78 | 21,382 | 2,408,356 | 115,108 |

