# Token usage: v2.12.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.959 | 176,732 | 16 | 3,316 | 1,162,531 | 173,400 |
| **All workflows** | 1 | $0.959 | 176,732 | 16 | 3,316 | 1,162,531 | 173,400 |

## Run 1: /release-feature — 2026-11-26 12:31Z

Window: 2026-11-26T01:08:46.000Z → 2026-11-26T12:31:36.801Z. Session: f208d8ed-f8d4-4567-bb89-0a118e3a40bf. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.959 | 176,732 | 16 | 3,316 | 1,162,531 | 173,400 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.959 | 176,732 | 16 | 3,316 | 1,162,531 | 173,400 |
| **Workflow total** |  | $0.959 | 176,732 | 16 | 3,316 | 1,162,531 | 173,400 |

