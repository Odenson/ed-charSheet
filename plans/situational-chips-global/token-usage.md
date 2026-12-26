# Token usage: situational-chips-global

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.87 | 278,221 | 136 | 37,560 | 3,855,297 | 240,525 |
| /build-feature | 1 | $3.65 | 428,075 | 234 | 42,601 | 9,580,593 | 385,240 |
| /release-feature | 1 | $0.464 | 10,485 | 20 | 3,497 | 2,003,243 | 6,968 |
| **All workflows** | 3 | $5.98 | 716,781 | 390 | 83,658 | 15,439,133 | 632,733 |

## Run 1: /new-feature — 2026-10-05 03:40Z

Window: 2026-10-05T03:27:17.000Z → 2026-10-05T03:40:33.084Z. Session: bc4d8315-3678-43b7-9059-aecb48557851. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.87 | 278,221 | 136 | 37,560 | 3,855,297 | 240,525 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.13 | 96,666 | 66 | 17,418 | 3,192,937 | 79,182 |
| feature-planner | 2 | $0.332 | 80,438 | 26 | 9,966 | 279,049 | 70,446 |
| rule-agent | 3 | $0.265 | 63,348 | 30 | 8,093 | 227,256 | 55,225 |
| feature-plan-reviewer | 1 | $0.141 | 37,769 | 14 | 2,083 | 156,055 | 35,672 |
| **Workflow total** |  | $1.87 | 278,221 | 136 | 37,560 | 3,855,297 | 240,525 |

## Run 2: /build-feature — 2026-10-05 04:08Z

Window: 2026-10-05T03:54:39.000Z → 2026-10-05T04:08:39.715Z. Session: bc4d8315-3678-43b7-9059-aecb48557851. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.90 | 344,200 | 188 | 36,025 | 8,404,804 | 307,987 |
| claude-opus-5-5 | $0.753 | 83,875 | 46 | 6,576 | 1,175,789 | 77,253 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.01 | 65,648 | 44 | 9,920 | 3,462,117 | 55,684 |
| feature-dev | 2 | $1.41 | 166,180 | 102 | 14,593 | 4,431,793 | 151,485 |
| feature-tester | 2 | $0.334 | 75,804 | 34 | 7,105 | 456,390 | 68,665 |
| design-agent | 1 | $0.753 | 83,875 | 46 | 6,576 | 1,175,789 | 77,253 |
| feature-designer | 1 | $0.135 | 36,568 | 8 | 4,407 | 54,504 | 32,153 |
| **Workflow total** |  | $3.65 | 428,075 | 234 | 42,601 | 9,580,593 | 385,240 |

## Run 3: /release-feature — 2026-10-05 04:26Z

Window: 2026-10-05T04:15:27.000Z → 2026-10-05T04:26:01.722Z. Session: bc4d8315-3678-43b7-9059-aecb48557851. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.464 | 10,485 | 20 | 3,497 | 2,003,243 | 6,968 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.464 | 10,485 | 20 | 3,497 | 2,003,243 | 6,968 |
| **Workflow total** |  | $0.464 | 10,485 | 20 | 3,497 | 2,003,243 | 6,968 |

