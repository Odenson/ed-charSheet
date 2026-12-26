# Token usage: frighten-uplift

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.47 | 196,631 | 100 | 38,294 | 3,108,727 | 158,237 |
| /build-feature | 1 | $1.51 | 245,711 | 100 | 37,088 | 2,533,130 | 208,523 |
| /release-feature | 1 | $0.201 | 6,637 | 12 | 2,266 | 806,227 | 4,359 |
| **All workflows** | 3 | $3.18 | 448,979 | 212 | 77,648 | 6,448,084 | 371,119 |

## Run 1: /new-feature — 2026-11-24 11:57Z

Window: 2026-11-24T11:47:02.000Z → 2026-11-24T11:57:38.273Z. Session: 90b9d22f-599b-428d-aa31-35e63868e819. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.47 | 196,631 | 100 | 38,294 | 3,108,727 | 158,237 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.807 | 60,355 | 46 | 12,091 | 2,465,008 | 48,218 |
| rule-agent | 1 | $0.137 | 26,217 | 16 | 5,190 | 163,350 | 21,011 |
| feature-plan-reviewer | 1 | $0.231 | 50,799 | 18 | 7,355 | 242,826 | 43,426 |
| feature-planner | 1 | $0.298 | 59,260 | 20 | 13,658 | 237,543 | 45,582 |
| **Workflow total** |  | $1.47 | 196,631 | 100 | 38,294 | 3,108,727 | 158,237 |

## Run 2: /build-feature — 2026-11-24 12:04Z

Window: 2026-11-24T11:58:52.000Z → 2026-11-24T12:04:11.417Z. Session: 90b9d22f-599b-428d-aa31-35e63868e819. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.51 | 245,711 | 100 | 37,088 | 2,533,130 | 208,523 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.715 | 81,514 | 32 | 7,574 | 1,716,694 | 73,908 |
| feature-tester | 1 | $0.281 | 50,281 | 24 | 12,609 | 303,975 | 37,648 |
| feature-dev | 1 | $0.210 | 38,743 | 24 | 6,541 | 319,301 | 32,178 |
| design-agent | 1 | $0.155 | 39,998 | 10 | 4,695 | 98,412 | 35,293 |
| feature-designer | 1 | $0.149 | 35,175 | 10 | 5,669 | 94,748 | 29,496 |
| **Workflow total** |  | $1.51 | 245,711 | 100 | 37,088 | 2,533,130 | 208,523 |

## Run 3: /release-feature — 2026-11-24 12:17Z

Window: 2026-11-24T12:15:30.000Z → 2026-11-24T12:17:56.804Z. Session: 90b9d22f-599b-428d-aa31-35e63868e819. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.201 | 6,637 | 12 | 2,266 | 806,227 | 4,359 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.201 | 6,637 | 12 | 2,266 | 806,227 | 4,359 |
| **Workflow total** |  | $0.201 | 6,637 | 12 | 2,266 | 806,227 | 4,359 |

