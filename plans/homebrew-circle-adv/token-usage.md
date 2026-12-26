# Token usage: homebrew-circle-adv

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $3.64 | 509,650 | 186 | 81,662 | 7,522,964 | 427,802 |
| /build-feature | 1 | $3.09 | 375,659 | 192 | 79,473 | 5,820,228 | 295,994 |
| **All workflows** | 2 | $6.72 | 885,309 | 378 | 161,135 | 13,343,192 | 723,796 |

## Run 1: /new-feature — 2026-11-13 22:02Z

Window: 2026-11-13T10:58:32.000Z → 2026-11-13T22:02:11.886Z. Session: dd8d5529-0277-493a-bbaf-c1887bd1cdb7. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $3.64 | 509,650 | 186 | 81,662 | 7,522,964 | 427,802 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $2.05 | 183,939 | 70 | 18,740 | 6,029,746 | 165,129 |
| feature-planner | 3 | $0.942 | 189,399 | 44 | 39,681 | 853,318 | 149,674 |
| rule-agent | 3 | $0.481 | 98,069 | 62 | 16,615 | 554,838 | 81,392 |
| feature-plan-reviewer | 1 | $0.162 | 38,243 | 10 | 6,626 | 85,062 | 31,607 |
| **Workflow total** |  | $3.64 | 509,650 | 186 | 81,662 | 7,522,964 | 427,802 |

## Run 2: /build-feature — 2026-11-13 22:15Z

Window: 2026-11-13T22:03:29.000Z → 2026-11-13T22:15:10.374Z. Session: ac0d0c9c-2b35-4d1f-ad43-7092dcbb8d7c. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.42 | 305,079 | 158 | 66,643 | 5,201,256 | 238,278 |
| claude-opus-5-5 | $0.669 | 70,580 | 34 | 12,830 | 618,972 | 57,716 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.21 | 90,735 | 66 | 14,438 | 3,807,189 | 76,231 |
| feature-dev | 2 | $0.470 | 75,758 | 50 | 14,667 | 852,496 | 61,041 |
| feature-designer | 1 | $0.162 | 35,360 | 14 | 6,536 | 121,656 | 28,810 |
| feature-tester | 2 | $0.575 | 103,226 | 28 | 31,002 | 419,915 | 72,196 |
| design-agent | 1 | $0.669 | 70,580 | 34 | 12,830 | 618,972 | 57,716 |
| **Workflow total** |  | $3.09 | 375,659 | 192 | 79,473 | 5,820,228 | 295,994 |

