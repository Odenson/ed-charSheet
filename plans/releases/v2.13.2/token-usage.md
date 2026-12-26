# Token usage: v2.13.2

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.341 | 11,956 | 18 | 3,569 | 1,359,654 | 8,369 |
| **All workflows** | 1 | $0.341 | 11,956 | 18 | 3,569 | 1,359,654 | 8,369 |

## Run 1: /release-feature — 2026-11-26 22:15Z

Window: 2026-11-26T22:08:38.000Z → 2026-11-26T22:15:00.650Z. Session: b5911a7f-a3a3-4201-b7a9-fa43e4f4c941. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.341 | 11,956 | 18 | 3,569 | 1,359,654 | 8,369 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.341 | 11,956 | 18 | 3,569 | 1,359,654 | 8,369 |
| **Workflow total** |  | $0.341 | 11,956 | 18 | 3,569 | 1,359,654 | 8,369 |

