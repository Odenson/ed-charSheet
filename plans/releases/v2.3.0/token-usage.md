# Token usage: v2.3.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.559 | 17,999 | 30 | 5,448 | 2,270,283 | 12,521 |
| **All workflows** | 1 | $0.559 | 17,999 | 30 | 5,448 | 2,270,283 | 12,521 |

## Run 1: /release-feature — 2026-11-22 12:46Z

Window: 2026-11-22T12:42:58.000Z → 2026-11-22T12:46:36.634Z. Session: 1d4b9c02-4d6f-42ba-8e91-a0f524ce0857. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.559 | 17,999 | 30 | 5,448 | 2,270,283 | 12,521 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.559 | 17,999 | 30 | 5,448 | 2,270,283 | 12,521 |
| **Workflow total** |  | $0.559 | 17,999 | 30 | 5,448 | 2,270,283 | 12,521 |

