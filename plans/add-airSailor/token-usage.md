# Token usage: add-airSailor

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.51 | 340,012 | 158 | 62,961 | 5,538,910 | 276,893 |
| /build-feature | 1 | $0.299 | 54,241 | 10 | 1,271 | 369,696 | 52,960 |
| **All workflows** | 2 | $2.81 | 394,253 | 168 | 64,232 | 5,908,606 | 329,853 |

## Run 1: /new-feature — 2026-11-22 10:53Z

Window: 2026-11-22T10:43:30.000Z → 2026-11-22T10:53:14.021Z. Session: 1d4b9c02-4d6f-42ba-8e91-a0f524ce0857. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.51 | 340,012 | 158 | 62,961 | 5,538,910 | 276,893 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.11 | 77,735 | 62 | 20,981 | 3,383,337 | 56,692 |
| feature-plan-reviewer | 1 | $0.150 | 37,025 | 14 | 4,108 | 134,192 | 32,903 |
| rule-agent | 1 | $0.780 | 138,589 | 46 | 22,350 | 1,327,400 | 116,193 |
| feature-planner | 1 | $0.472 | 86,663 | 36 | 15,522 | 693,981 | 71,105 |
| **Workflow total** |  | $2.51 | 340,012 | 158 | 62,961 | 5,538,910 | 276,893 |

## Run 2: /build-feature — 2026-11-22 12:33Z

Window: 2026-11-22T12:26:57.000Z → 2026-11-22T12:33:19.214Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.299 | 54,241 | 10 | 1,271 | 369,696 | 52,960 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.299 | 54,241 | 10 | 1,271 | 369,696 | 52,960 |
| **Workflow total** |  | $0.299 | 54,241 | 10 | 1,271 | 369,696 | 52,960 |

