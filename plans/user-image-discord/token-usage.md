# Token usage: user-image-discord

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $0.724 | 100,806 | 60 | 14,732 | 1,658,246 | 86,014 |
| /build-feature | 1 | $1.12 | 154,231 | 78 | 27,496 | 1,845,082 | 126,657 |
| /release-feature | 1 | $0.228 | 7,094 | 16 | 2,392 | 927,186 | 4,686 |
| **All workflows** | 3 | $2.07 | 262,131 | 154 | 44,620 | 4,430,514 | 217,357 |

## Run 1: /new-feature — 2026-11-14 10:57Z

Window: 2026-11-14T10:51:15.000Z → 2026-11-14T10:57:43.135Z. Session: 6909c573-9b7c-409d-9899-1c70d646b8f7. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.724 | 100,806 | 60 | 14,732 | 1,658,246 | 86,014 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.422 | 24,849 | 32 | 5,199 | 1,455,970 | 19,618 |
| feature-planner | 2 | $0.207 | 50,429 | 18 | 7,066 | 138,365 | 43,345 |
| feature-plan-reviewer | 1 | $0.095 | 25,528 | 10 | 2,467 | 63,911 | 23,051 |
| **Workflow total** |  | $0.724 | 100,806 | 60 | 14,732 | 1,658,246 | 86,014 |

## Run 2: /build-feature — 2026-11-14 11:03Z

Window: 2026-11-14T10:59:04.000Z → 2026-11-14T11:03:07.969Z. Session: 43383dd6-8f13-48a1-8559-c1149cf2a061. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.882 | 122,849 | 66 | 23,255 | 1,753,575 | 99,528 |
| claude-opus-5-5 | $0.239 | 31,382 | 12 | 4,241 | 91,507 | 27,129 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.481 | 39,210 | 32 | 5,790 | 1,449,920 | 33,388 |
| feature-tester | 1 | $0.180 | 34,779 | 12 | 9,417 | 111,887 | 25,350 |
| feature-dev | 1 | $0.147 | 29,890 | 16 | 5,366 | 160,170 | 24,508 |
| design-agent | 1 | $0.239 | 31,382 | 12 | 4,241 | 91,507 | 27,129 |
| feature-designer | 1 | $0.074 | 18,970 | 6 | 2,682 | 31,598 | 16,282 |
| **Workflow total** |  | $1.12 | 154,231 | 78 | 27,496 | 1,845,082 | 126,657 |

## Run 3: /release-feature — 2026-11-14 11:10Z

Window: 2026-11-14T11:08:44.000Z → 2026-11-14T11:10:55.288Z. Session: 43383dd6-8f13-48a1-8559-c1149cf2a061. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.228 | 7,094 | 16 | 2,392 | 927,186 | 4,686 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.228 | 7,094 | 16 | 2,392 | 927,186 | 4,686 |
| **Workflow total** |  | $0.228 | 7,094 | 16 | 2,392 | 927,186 | 4,686 |

