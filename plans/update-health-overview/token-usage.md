# Token usage: update-health-overview

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.66 | 239,388 | 94 | 43,872 | 3,327,574 | 195,422 |
| /build-feature | 1 | $2.36 | 301,496 | 146 | 55,613 | 4,385,173 | 245,737 |
| /release-feature | 1 | $0.338 | 8,283 | 16 | 2,852 | 1,436,747 | 5,415 |
| **All workflows** | 3 | $4.35 | 549,167 | 256 | 102,337 | 9,149,494 | 446,574 |

## Run 1: /new-feature — 2026-11-14 23:21Z

Window: 2026-11-14T23:02:19.000Z → 2026-11-14T23:21:05.648Z. Session: fed751bd-0a6b-4144-84b5-f0040368b315. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.66 | 239,388 | 94 | 43,872 | 3,327,574 | 195,422 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.849 | 55,352 | 40 | 12,915 | 2,751,624 | 42,397 |
| feature-plan-reviewer | 1 | $0.188 | 46,089 | 12 | 6,031 | 136,781 | 40,046 |
| feature-planner | 2 | $0.432 | 98,894 | 20 | 18,527 | 227,035 | 80,347 |
| rule-agent | 1 | $0.188 | 39,053 | 22 | 6,399 | 212,134 | 32,632 |
| **Workflow total** |  | $1.66 | 239,388 | 94 | 43,872 | 3,327,574 | 195,422 |

## Run 2: /build-feature — 2026-11-14 23:33Z

Window: 2026-11-14T23:25:38.000Z → 2026-11-14T23:33:18.857Z. Session: 80525fd9-e558-4e6b-806e-11ab1130460b. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.88 | 246,155 | 124 | 46,833 | 4,051,266 | 199,198 |
| claude-opus-5-5 | $0.475 | 55,341 | 22 | 8,780 | 333,907 | 46,539 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.931 | 78,998 | 48 | 9,935 | 2,776,170 | 69,015 |
| feature-tester | 1 | $0.212 | 41,672 | 16 | 10,097 | 162,555 | 31,559 |
| design-agent | 1 | $0.475 | 55,341 | 22 | 8,780 | 333,907 | 46,539 |
| feature-dev | 1 | $0.558 | 85,918 | 46 | 19,682 | 979,242 | 66,190 |
| feature-designer | 1 | $0.179 | 39,567 | 14 | 7,119 | 133,299 | 32,434 |
| **Workflow total** |  | $2.36 | 301,496 | 146 | 55,613 | 4,385,173 | 245,737 |

## Run 3: /release-feature — 2026-11-14 23:55Z

Window: 2026-11-14T23:54:13.000Z → 2026-11-14T23:55:54.429Z. Session: 80525fd9-e558-4e6b-806e-11ab1130460b. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.338 | 8,283 | 16 | 2,852 | 1,436,747 | 5,415 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.338 | 8,283 | 16 | 2,852 | 1,436,747 | 5,415 |
| **Workflow total** |  | $0.338 | 8,283 | 16 | 2,852 | 1,436,747 | 5,415 |

