# Token usage: custom-item-builder

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.33 | 202,957 | 98 | 23,695 | 3,030,993 | 179,164 |
| /build-feature | 1 | $0.000 | 0 | 0 | 0 | 0 | 0 |
| /release-feature | 1 | $0.257 | 5,854 | 12 | 2,123 | 1,106,690 | 3,719 |
| **All workflows** | 3 | $1.59 | 208,811 | 110 | 25,818 | 4,137,683 | 182,883 |

## Run 1: /new-feature — 2026-10-05 02:15Z

Window: 2026-10-05T01:16:33.000Z → 2026-10-05T02:15:17.565Z. Session: 34fed4a0-60cc-46e4-ad7b-b94572a89425. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.33 | 202,957 | 98 | 23,695 | 3,030,993 | 179,164 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.730 | 38,017 | 46 | 10,909 | 2,564,209 | 27,062 |
| feature-planner | 2 | $0.276 | 74,199 | 18 | 7,229 | 180,314 | 66,952 |
| rule-agent | 1 | $0.186 | 53,092 | 20 | 3,566 | 133,257 | 49,506 |
| feature-plan-reviewer | 1 | $0.140 | 37,649 | 14 | 1,991 | 153,213 | 35,644 |
| **Workflow total** |  | $1.33 | 202,957 | 98 | 23,695 | 3,030,993 | 179,164 |

## Run 2: /build-feature — 2026-10-05 02:22Z

Window: 2026-10-05T02:17:07.000Z → 2026-10-05T02:22:02.690Z. Session: 56a6c2b4-2154-456e-aec9-2f40f94d45f0. Main-session model(s): none recorded.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Workflow total** |  | $0.000 | 0 | 0 | 0 | 0 | 0 |

## Run 3: /release-feature — 2026-10-05 02:49Z

Window: 2026-10-05T02:47:22.000Z → 2026-10-05T02:49:52.311Z. Session: 34fed4a0-60cc-46e4-ad7b-b94572a89425. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.257 | 5,854 | 12 | 2,123 | 1,106,690 | 3,719 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.257 | 5,854 | 12 | 2,123 | 1,106,690 | 3,719 |
| **Workflow total** |  | $0.257 | 5,854 | 12 | 2,123 | 1,106,690 | 3,719 |

