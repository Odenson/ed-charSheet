# Token usage: v2.8.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $1.01 | 20,128 | 44 | 7,455 | 4,443,786 | 12,629 |
| **All workflows** | 1 | $1.01 | 20,128 | 44 | 7,455 | 4,443,786 | 12,629 |

## Run 1: /release-feature — 2026-11-23 11:26Z

Window: 2026-11-23T11:19:09.000Z → 2026-11-23T11:26:21.378Z. Session: 6de78688-c7be-404d-ab7e-cd4b75f8625b. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.01 | 20,128 | 44 | 7,455 | 4,443,786 | 12,629 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.01 | 20,128 | 44 | 7,455 | 4,443,786 | 12,629 |
| **Workflow total** |  | $1.01 | 20,128 | 44 | 7,455 | 4,443,786 | 12,629 |

