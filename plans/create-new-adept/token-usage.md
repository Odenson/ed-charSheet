# Token usage: create-new-adept

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $3.77 | 490,610 | 242 | 95,267 | 8,501,856 | 395,101 |
| /build-feature | 1 | $44.79 | 4,211,207 | 1,122 | 934,571 | 130,844,116 | 3,275,514 |
| /release-feature | 1 | $0.865 | 20,362 | 38 | 5,539 | 3,750,860 | 14,785 |
| **All workflows** | 3 | $49.42 | 4,722,179 | 1,402 | 1,035,377 | 143,096,832 | 3,685,400 |

## Run 1: /new-feature — 2026-11-21 10:32Z

Window: 2026-11-21T10:08:18.000Z → 2026-11-21T10:32:35.718Z. Session: 4bc74c6e-48e0-485e-8d64-736b3421a8eb. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $3.77 | 490,610 | 242 | 95,267 | 8,501,856 | 395,101 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.86 | 109,576 | 98 | 26,343 | 6,331,938 | 83,135 |
| rule-agent | 4 | $0.922 | 175,775 | 94 | 28,719 | 1,336,961 | 146,962 |
| feature-plan-reviewer | 1 | $0.216 | 49,992 | 14 | 7,069 | 190,910 | 42,909 |
| feature-planner | 2 | $0.765 | 155,267 | 36 | 33,136 | 642,047 | 122,095 |
| **Workflow total** |  | $3.77 | 490,610 | 242 | 95,267 | 8,501,856 | 395,101 |

## Run 2: /build-feature — 2026-11-21 23:23Z

Window: 2026-11-21T11:22:50.000Z → 2026-11-21T23:23:48.858Z. Session: 1c2a4ad0-b9c4-493d-894b-789829510d4a. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $43.44 | 4,086,223 | 1,064 | 917,666 | 128,454,586 | 3,167,493 |
| claude-opus-5-5 | $1.36 | 124,984 | 58 | 16,905 | 2,389,530 | 108,021 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $4.04 | 479,037 | 126 | 46,701 | 9,222,038 | 432,210 |
| feature-dev | 3 | $18.22 | 1,454,998 | 472 | 336,846 | 60,286,136 | 1,117,680 |
| rule-agent | 1 | $2.30 | 260,879 | 98 | 79,242 | 5,263,643 | 181,539 |
| feature-tester | 1 | $13.02 | 1,321,967 | 224 | 321,998 | 36,511,615 | 999,745 |
| design-agent | 1 | $1.36 | 124,984 | 58 | 16,905 | 2,389,530 | 108,021 |
| feature-designer | 1 | $5.85 | 569,342 | 144 | 132,879 | 17,171,154 | 436,319 |
| **Workflow total** |  | $44.79 | 4,211,207 | 1,122 | 934,571 | 130,844,116 | 3,275,514 |

## Run 3: /release-feature — 2026-11-22 02:10Z

Window: 2026-11-22T02:06:54.000Z → 2026-11-22T02:10:17.464Z. Session: 1c2a4ad0-b9c4-493d-894b-789829510d4a. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.865 | 20,362 | 38 | 5,539 | 3,750,860 | 14,785 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.865 | 20,362 | 38 | 5,539 | 3,750,860 | 14,785 |
| **Workflow total** |  | $0.865 | 20,362 | 38 | 5,539 | 3,750,860 | 14,785 |

