# Token usage: unarmed-combat

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.52 | 395,577 | 170 | 45,146 | 5,298,041 | 350,261 |
| /build-feature | 1 | $1.38 | 198,259 | 92 | 18,478 | 2,567,148 | 179,689 |
| /release-feature | 1 | $0.399 | 8,606 | 20 | 3,773 | 1,709,363 | 4,813 |
| **All workflows** | 3 | $4.30 | 602,442 | 282 | 67,397 | 9,574,552 | 534,763 |

## Run 1: /new-feature — 2026-10-05 00:42Z

Window: 2026-10-05T00:16:20.000Z → 2026-10-05T00:42:44.462Z. Session: f3c989fa-dc00-41a2-b8f2-7cff7f5931f5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.52 | 395,577 | 170 | 45,146 | 5,298,041 | 350,261 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.39 | 106,269 | 82 | 18,121 | 4,264,657 | 88,066 |
| feature-planner | 3 | $0.382 | 103,451 | 30 | 9,547 | 259,966 | 93,874 |
| rule-agent | 2 | $0.627 | 150,267 | 48 | 14,860 | 698,278 | 135,359 |
| feature-plan-reviewer | 1 | $0.124 | 35,590 | 10 | 2,618 | 75,140 | 32,962 |
| **Workflow total** |  | $2.52 | 395,577 | 170 | 45,146 | 5,298,041 | 350,261 |

## Run 2: /build-feature — 2026-10-05 00:50Z

Window: 2026-10-05T00:45:51.000Z → 2026-10-05T00:50:37.107Z. Session: f3c989fa-dc00-41a2-b8f2-7cff7f5931f5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.808 | 128,402 | 54 | 14,568 | 1,723,492 | 113,780 |
| claude-opus-5-5 | $0.577 | 69,857 | 38 | 3,910 | 843,656 | 65,909 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.412 | 27,260 | 18 | 5,431 | 1,351,770 | 21,811 |
| feature-designer | 1 | $0.125 | 34,484 | 8 | 3,480 | 65,292 | 30,996 |
| feature-dev | 1 | $0.155 | 34,000 | 20 | 3,018 | 237,767 | 30,962 |
| design-agent | 1 | $0.577 | 69,857 | 38 | 3,910 | 843,656 | 65,909 |
| feature-tester | 1 | $0.115 | 32,658 | 8 | 2,639 | 68,663 | 30,011 |
| **Workflow total** |  | $1.38 | 198,259 | 92 | 18,478 | 2,567,148 | 179,689 |

## Run 3: /release-feature — 2026-10-05 01:03Z

Window: 2026-10-05T00:57:53.000Z → 2026-10-05T01:03:41.496Z. Session: f3c989fa-dc00-41a2-b8f2-7cff7f5931f5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.399 | 8,606 | 20 | 3,773 | 1,709,363 | 4,813 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.399 | 8,606 | 20 | 3,773 | 1,709,363 | 4,813 |
| **Workflow total** |  | $0.399 | 8,606 | 20 | 3,773 | 1,709,363 | 4,813 |

