# Token usage: v1.39.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.406 | 53,952 | 20 | 2,992 | 859,598 | 50,940 |
| **All workflows** | 1 | $0.406 | 53,952 | 20 | 2,992 | 859,598 | 50,940 |

## Run 1: /release-feature — 2026-11-20 09:19Z

Window: 2026-11-20T09:17:58.000Z → 2026-11-20T09:19:20.106Z. Session: 57be8f43-7538-4393-b001-1c07bd442ee8. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.406 | 53,952 | 20 | 2,992 | 859,598 | 50,940 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.406 | 53,952 | 20 | 2,992 | 859,598 | 50,940 |
| **Workflow total** |  | $0.406 | 53,952 | 20 | 2,992 | 859,598 | 50,940 |

