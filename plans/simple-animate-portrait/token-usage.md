# Token usage: simple-animate-portrait

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $0.953 | 117,736 | 60 | 20,475 | 2,304,631 | 97,201 |
| /build-feature | 1 | $1.32 | 191,662 | 86 | 38,844 | 2,477,465 | 152,732 |
| **All workflows** | 2 | $2.27 | 309,398 | 146 | 59,319 | 4,782,096 | 249,933 |

## Run 1: /new-feature — 2026-11-24 11:31Z

Window: 2026-11-24T11:25:47.000Z → 2026-11-24T11:31:05.174Z. Session: a60933cc-4834-4e40-aec5-bd48dfb8eee4. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.953 | 117,736 | 60 | 20,475 | 2,304,631 | 97,201 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.604 | 37,581 | 34 | 8,113 | 2,025,654 | 29,434 |
| feature-plan-reviewer | 1 | $0.084 | 25,075 | 6 | 2,050 | 30,312 | 23,019 |
| feature-planner | 1 | $0.265 | 55,080 | 20 | 10,312 | 248,665 | 44,748 |
| **Workflow total** |  | $0.953 | 117,736 | 60 | 20,475 | 2,304,631 | 97,201 |

## Run 2: /build-feature — 2026-11-24 11:37Z

Window: 2026-11-24T11:32:17.000Z → 2026-11-24T11:37:20.530Z. Session: a60933cc-4834-4e40-aec5-bd48dfb8eee4. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.32 | 191,662 | 86 | 38,844 | 2,477,465 | 152,732 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.555 | 39,979 | 34 | 5,571 | 1,806,917 | 34,374 |
| feature-dev | 1 | $0.383 | 68,174 | 26 | 15,424 | 483,720 | 52,724 |
| feature-designer | 1 | $0.111 | 25,217 | 8 | 4,899 | 56,798 | 20,310 |
| feature-tester | 1 | $0.194 | 35,811 | 12 | 11,283 | 101,198 | 24,516 |
| design-agent | 1 | $0.074 | 22,481 | 6 | 1,667 | 28,832 | 20,808 |
| **Workflow total** |  | $1.32 | 191,662 | 86 | 38,844 | 2,477,465 | 152,732 |

