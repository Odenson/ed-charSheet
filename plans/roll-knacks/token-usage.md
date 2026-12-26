# Token usage: roll-knacks

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $3.00 | 404,377 | 200 | 80,870 | 6,441,716 | 323,307 |
| /build-feature | 1 | $2.65 | 345,556 | 174 | 57,538 | 4,935,759 | 287,844 |
| /release-feature | 1 | $0.339 | 8,336 | 16 | 3,011 | 1,439,071 | 5,309 |
| **All workflows** | 3 | $6.00 | 758,269 | 390 | 141,419 | 12,816,546 | 616,460 |

## Run 1: /new-feature — 2026-11-15 11:41Z

Window: 2026-11-15T11:13:11.000Z → 2026-11-15T11:41:39.776Z. Session: 730b5756-63be-4e1c-9dcf-92087bc8a634. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $3.00 | 404,377 | 200 | 80,870 | 6,441,716 | 323,307 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.38 | 85,077 | 80 | 20,407 | 4,580,592 | 64,590 |
| feature-planner | 2 | $0.690 | 141,938 | 34 | 28,960 | 588,082 | 112,944 |
| rule-agent | 2 | $0.503 | 99,106 | 54 | 16,622 | 653,637 | 82,430 |
| feature-plan-reviewer | 1 | $0.431 | 78,256 | 32 | 14,881 | 619,405 | 63,343 |
| **Workflow total** |  | $3.00 | 404,377 | 200 | 80,870 | 6,441,716 | 323,307 |

## Run 2: /build-feature — 2026-11-15 11:52Z

Window: 2026-11-15T11:43:44.000Z → 2026-11-15T11:52:09.238Z. Session: 82bf5f99-2c4d-48cd-9ead-595e3fe05236. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.94 | 266,995 | 140 | 45,932 | 4,183,939 | 220,923 |
| claude-opus-5-5 | $0.717 | 78,561 | 34 | 11,606 | 751,820 | 66,921 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.750 | 66,802 | 40 | 8,271 | 2,166,002 | 58,491 |
| design-agent | 1 | $0.717 | 78,561 | 34 | 11,606 | 751,820 | 66,921 |
| feature-tester | 2 | $0.480 | 83,881 | 36 | 18,989 | 637,231 | 64,856 |
| feature-dev | 1 | $0.539 | 76,067 | 54 | 12,450 | 1,279,256 | 63,563 |
| feature-designer | 1 | $0.168 | 40,245 | 10 | 6,222 | 101,450 | 34,013 |
| **Workflow total** |  | $2.65 | 345,556 | 174 | 57,538 | 4,935,759 | 287,844 |

## Run 3: /release-feature — 2026-11-15 12:16Z

Window: 2026-11-15T12:14:52.000Z → 2026-11-15T12:16:25.691Z. Session: 82bf5f99-2c4d-48cd-9ead-595e3fe05236. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.339 | 8,336 | 16 | 3,011 | 1,439,071 | 5,309 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.339 | 8,336 | 16 | 3,011 | 1,439,071 | 5,309 |
| **Workflow total** |  | $0.339 | 8,336 | 16 | 3,011 | 1,439,071 | 5,309 |

