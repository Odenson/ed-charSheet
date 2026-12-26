# Token usage: v2.5.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $1.16 | 17,068 | 32 | 6,910 | 5,227,847 | 10,126 |
| **All workflows** | 1 | $1.16 | 17,068 | 32 | 6,910 | 5,227,847 | 10,126 |

## Run 1: /release-feature — 2026-11-23 06:59Z

Window: 2026-11-23T06:39:18.000Z → 2026-11-23T06:59:19.784Z. Session: 631b0139-b69e-4577-9486-0cb12ed48395. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.16 | 17,068 | 32 | 6,910 | 5,227,847 | 10,126 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.16 | 17,068 | 32 | 6,910 | 5,227,847 | 10,126 |
| **Workflow total** |  | $1.16 | 17,068 | 32 | 6,910 | 5,227,847 | 10,126 |

