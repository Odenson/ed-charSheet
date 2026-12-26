# Token usage: talent-info-bubbles

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.40 | 290,870 | 166 | 53,294 | 5,962,682 | 237,410 |
| /build-feature | 1 | $1.90 | 307,666 | 126 | 46,280 | 3,346,800 | 261,260 |
| /release-feature | 1 | $0.306 | 12,676 | 16 | 3,696 | 1,167,632 | 8,964 |
| **All workflows** | 3 | $4.61 | 611,212 | 308 | 103,270 | 10,477,114 | 507,634 |

## Run 1: /new-feature — 2026-11-26 23:43Z

Window: 2026-11-26T23:16:28.000Z → 2026-11-26T23:43:48.908Z. Session: b838d10a-2a7d-4cb8-befc-be59eba84ffc. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.40 | 290,870 | 166 | 53,294 | 5,962,682 | 237,410 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.929 | 66,824 | 54 | 12,010 | 2,949,317 | 54,760 |
| feature-plan-reviewer | 1 | $0.620 | 98,998 | 50 | 13,485 | 1,356,212 | 85,463 |
| feature-planner | 1 | $0.853 | 125,048 | 62 | 27,799 | 1,657,153 | 97,187 |
| **Workflow total** |  | $2.40 | 290,870 | 166 | 53,294 | 5,962,682 | 237,410 |

## Run 2: /build-feature — 2026-11-26 23:55Z

Window: 2026-11-26T23:49:48.000Z → 2026-11-26T23:55:57.860Z. Session: b838d10a-2a7d-4cb8-befc-be59eba84ffc. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.90 | 307,666 | 126 | 46,280 | 3,346,800 | 261,260 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.752 | 84,246 | 34 | 7,763 | 1,842,788 | 76,449 |
| feature-designer | 1 | $0.293 | 64,879 | 18 | 9,517 | 295,502 | 55,344 |
| feature-dev | 1 | $0.344 | 61,758 | 30 | 10,503 | 556,593 | 51,225 |
| design-agent | 1 | $0.141 | 37,547 | 12 | 3,531 | 102,718 | 34,004 |
| feature-tester | 1 | $0.370 | 59,236 | 32 | 14,966 | 549,199 | 44,238 |
| **Workflow total** |  | $1.90 | 307,666 | 126 | 46,280 | 3,346,800 | 261,260 |

## Run 3: /release-feature — 2026-11-27 00:06Z

Window: 2026-11-27T00:04:19.000Z → 2026-11-27T00:06:26.450Z. Session: b838d10a-2a7d-4cb8-befc-be59eba84ffc. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.306 | 12,676 | 16 | 3,696 | 1,167,632 | 8,964 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.306 | 12,676 | 16 | 3,696 | 1,167,632 | 8,964 |
| **Workflow total** |  | $0.306 | 12,676 | 16 | 3,696 | 1,167,632 | 8,964 |

