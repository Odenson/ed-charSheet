# Token usage: improve-attributes

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.61 | 231,960 | 112 | 42,144 | 3,206,193 | 189,704 |
| /build-feature | 1 | $1.55 | 226,856 | 98 | 44,700 | 3,012,326 | 182,058 |
| /release-feature | 1 | $0.341 | 9,924 | 16 | 2,768 | 1,421,244 | 7,140 |
| **All workflows** | 3 | $3.50 | 468,740 | 226 | 89,612 | 7,639,763 | 378,902 |

## Run 1: /new-feature — 2026-11-23 09:57Z

Window: 2026-11-23T09:44:50.000Z → 2026-11-23T09:57:19.897Z. Session: 22b9905e-54cc-4c6f-95c0-e7979b5db630. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.61 | 231,960 | 112 | 42,144 | 3,206,193 | 189,704 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.714 | 57,419 | 40 | 10,932 | 2,091,857 | 46,447 |
| rule-agent | 1 | $0.304 | 59,193 | 28 | 9,944 | 409,366 | 49,221 |
| feature-plan-reviewer | 1 | $0.124 | 31,125 | 12 | 3,413 | 100,802 | 27,700 |
| feature-planner | 1 | $0.465 | 84,223 | 32 | 17,855 | 604,168 | 66,336 |
| **Workflow total** |  | $1.61 | 231,960 | 112 | 42,144 | 3,206,193 | 189,704 |

## Run 2: /build-feature — 2026-11-23 10:03Z

Window: 2026-11-23T09:58:03.000Z → 2026-11-23T10:03:27.579Z. Session: 22b9905e-54cc-4c6f-95c0-e7979b5db630. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.55 | 226,856 | 98 | 44,700 | 3,012,326 | 182,058 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.545 | 35,833 | 26 | 5,104 | 1,855,582 | 30,703 |
| design-agent | 1 | $0.072 | 21,700 | 6 | 1,618 | 28,975 | 20,076 |
| feature-designer | 1 | $0.143 | 31,142 | 12 | 5,650 | 112,951 | 25,480 |
| feature-tester | 1 | $0.337 | 61,442 | 18 | 18,483 | 225,515 | 42,941 |
| feature-dev | 1 | $0.454 | 76,739 | 36 | 13,845 | 789,303 | 62,858 |
| **Workflow total** |  | $1.55 | 226,856 | 98 | 44,700 | 3,012,326 | 182,058 |

## Run 3: /release-feature — 2026-11-23 10:29Z

Window: 2026-11-23T10:24:23.000Z → 2026-11-23T10:29:13.955Z. Session: 22b9905e-54cc-4c6f-95c0-e7979b5db630. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.341 | 9,924 | 16 | 2,768 | 1,421,244 | 7,140 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.341 | 9,924 | 16 | 2,768 | 1,421,244 | 7,140 |
| **Workflow total** |  | $0.341 | 9,924 | 16 | 2,768 | 1,421,244 | 7,140 |

