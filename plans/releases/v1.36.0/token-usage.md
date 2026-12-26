# Token usage: v1.36.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.219 | 8,364 | 14 | 2,137 | 861,650 | 6,213 |
| **All workflows** | 1 | $0.219 | 8,364 | 14 | 2,137 | 861,650 | 6,213 |

## Run 1: /release-feature — 2026-11-15 00:40Z

Window: 2026-11-15T00:38:56.000Z → 2026-11-15T00:40:09.817Z. Session: a361c47b-439b-4e58-8542-4f0394ce9506. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.219 | 8,364 | 14 | 2,137 | 861,650 | 6,213 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.219 | 8,364 | 14 | 2,137 | 861,650 | 6,213 |
| **Workflow total** |  | $0.219 | 8,364 | 14 | 2,137 | 861,650 | 6,213 |

