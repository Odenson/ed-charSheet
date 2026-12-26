# Token usage: display-free-talents

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.12 | 305,453 | 146 | 54,147 | 4,369,487 | 251,160 |
| /build-feature | 1 | $2.09 | 306,025 | 120 | 45,097 | 3,278,874 | 260,808 |
| **All workflows** | 2 | $4.21 | 611,478 | 266 | 99,244 | 7,648,361 | 511,968 |

## Run 1: /new-feature — 2026-11-21 03:52Z

Window: 2026-11-21T03:42:20.000Z → 2026-11-21T03:52:08.464Z. Session: 7b31e0fe-982f-4bed-b2c1-b9e037962779. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.12 | 305,453 | 146 | 54,147 | 4,369,487 | 251,160 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.973 | 62,899 | 48 | 13,680 | 3,197,142 | 49,171 |
| rule-agent | 3 | $0.471 | 93,130 | 56 | 15,363 | 616,262 | 77,711 |
| feature-planner | 2 | $0.450 | 100,520 | 24 | 18,106 | 316,326 | 82,390 |
| feature-plan-reviewer | 1 | $0.223 | 48,904 | 18 | 6,998 | 239,757 | 41,888 |
| **Workflow total** |  | $2.12 | 305,453 | 146 | 54,147 | 4,369,487 | 251,160 |

## Run 2: /build-feature — 2026-11-21 04:28Z

Window: 2026-11-21T04:21:31.000Z → 2026-11-21T04:28:22.070Z. Session: 7b31e0fe-982f-4bed-b2c1-b9e037962779. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.57 | 249,236 | 90 | 35,845 | 2,782,513 | 213,301 |
| claude-opus-5-5 | $0.522 | 56,789 | 30 | 9,252 | 496,361 | 47,507 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.762 | 87,072 | 32 | 6,677 | 1,867,234 | 80,363 |
| feature-designer | 1 | $0.198 | 51,353 | 10 | 6,737 | 96,434 | 44,606 |
| feature-tester | 1 | $0.432 | 73,775 | 30 | 17,397 | 585,148 | 56,348 |
| feature-dev | 1 | $0.177 | 37,036 | 18 | 5,034 | 233,697 | 31,984 |
| design-agent | 1 | $0.522 | 56,789 | 30 | 9,252 | 496,361 | 47,507 |
| **Workflow total** |  | $2.09 | 306,025 | 120 | 45,097 | 3,278,874 | 260,808 |

