# Token usage: v2.13.1

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.419 | 13,199 | 22 | 5,137 | 1,676,224 | 8,040 |
| **All workflows** | 1 | $0.419 | 13,199 | 22 | 5,137 | 1,676,224 | 8,040 |

## Run 1: /release-feature — 2026-11-26 21:41Z

Window: 2026-11-26T21:38:19.000Z → 2026-11-26T21:41:09.343Z. Session: 586e065f-a4ea-4db1-b27d-f190f9efe2e5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.419 | 13,199 | 22 | 5,137 | 1,676,224 | 8,040 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.419 | 13,199 | 22 | 5,137 | 1,676,224 | 8,040 |
| **Workflow total** |  | $0.419 | 13,199 | 22 | 5,137 | 1,676,224 | 8,040 |

