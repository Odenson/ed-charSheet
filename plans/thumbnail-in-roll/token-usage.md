# Token usage: thumbnail-in-roll

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.10 | 111,511 | 66 | 22,260 | 3,138,096 | 89,185 |
| /build-feature | 1 | $1.41 | 180,195 | 96 | 34,925 | 2,458,450 | 145,174 |
| **All workflows** | 2 | $2.50 | 291,706 | 162 | 57,185 | 5,596,546 | 234,359 |

## Run 1: /new-feature — 2026-11-14 10:20Z

Window: 2026-11-14T10:13:52.000Z → 2026-11-14T10:20:08.774Z. Session: 0b80d3d8-713d-43b2-9f29-f965d781899f. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.10 | 111,511 | 66 | 22,260 | 3,138,096 | 89,185 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.718 | 22,113 | 38 | 7,425 | 2,925,922 | 14,650 |
| feature-planner | 2 | $0.262 | 60,007 | 18 | 11,298 | 137,748 | 48,691 |
| feature-plan-reviewer | 1 | $0.115 | 29,391 | 10 | 3,537 | 74,426 | 25,844 |
| **Workflow total** |  | $1.10 | 111,511 | 66 | 22,260 | 3,138,096 | 89,185 |

## Run 2: /build-feature — 2026-11-14 10:26Z

Window: 2026-11-14T10:21:14.000Z → 2026-11-14T10:26:44.328Z. Session: d5d2cf1f-4edd-44c0-86be-1e1fa9fd395c. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.11 | 142,904 | 82 | 29,049 | 2,338,441 | 113,773 |
| claude-opus-5-5 | $0.299 | 37,291 | 14 | 5,876 | 120,009 | 31,401 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.648 | 51,913 | 40 | 8,132 | 1,956,804 | 43,741 |
| feature-dev | 1 | $0.167 | 31,491 | 20 | 6,438 | 200,463 | 25,033 |
| design-agent | 1 | $0.299 | 37,291 | 14 | 5,876 | 120,009 | 31,401 |
| feature-designer | 1 | $0.106 | 24,463 | 10 | 3,865 | 81,597 | 20,588 |
| feature-tester | 1 | $0.187 | 35,037 | 12 | 10,614 | 99,577 | 24,411 |
| **Workflow total** |  | $1.41 | 180,195 | 96 | 34,925 | 2,458,450 | 145,174 |

