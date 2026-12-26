# Token usage: gen-skill-other

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.32 | 316,104 | 138 | 50,937 | 4,993,217 | 265,029 |
| /build-feature | 1 | $4.91 | 606,354 | 226 | 125,850 | 11,486,019 | 480,278 |
| **All workflows** | 2 | $7.24 | 922,458 | 364 | 176,787 | 16,479,236 | 745,307 |

## Run 1: /new-feature — 2026-11-22 21:39Z

Window: 2026-11-22T21:22:01.000Z → 2026-11-22T21:39:43.879Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.32 | 316,104 | 138 | 50,937 | 4,993,217 | 265,029 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.32 | 116,478 | 64 | 14,399 | 3,858,926 | 102,015 |
| rule-agent | 1 | $0.235 | 42,163 | 34 | 7,063 | 383,364 | 35,066 |
| feature-plan-reviewer | 1 | $0.184 | 45,464 | 12 | 5,680 | 140,641 | 39,772 |
| feature-planner | 1 | $0.581 | 111,999 | 28 | 23,795 | 610,286 | 88,176 |
| **Workflow total** |  | $2.32 | 316,104 | 138 | 50,937 | 4,993,217 | 265,029 |

## Run 2: /build-feature — 2026-11-22 21:56Z

Window: 2026-11-22T21:42:28.000Z → 2026-11-22T21:56:43.511Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $4.91 | 606,354 | 226 | 125,850 | 11,486,019 | 480,278 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.843 | 110,487 | 28 | 7,224 | 1,786,384 | 103,235 |
| feature-dev | 1 | $2.50 | 261,342 | 122 | 55,982 | 7,129,000 | 205,238 |
| design-agent | 1 | $0.104 | 25,516 | 10 | 3,539 | 69,045 | 21,967 |
| feature-designer | 1 | $0.152 | 33,853 | 6 | 7,841 | 43,273 | 26,006 |
| feature-tester | 1 | $1.31 | 175,156 | 60 | 51,264 | 2,458,317 | 123,832 |
| **Workflow total** |  | $4.91 | 606,354 | 226 | 125,850 | 11,486,019 | 480,278 |

