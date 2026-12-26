# Token usage: v1.33.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.246 | 7,912 | 14 | 2,701 | 990,914 | 5,197 |
| **All workflows** | 1 | $0.246 | 7,912 | 14 | 2,701 | 990,914 | 5,197 |

## Run 1: /release-feature — 2026-11-14 10:49Z

Window: 2026-11-14T10:44:44.000Z → 2026-11-14T10:49:14.096Z. Session: d5d2cf1f-4edd-44c0-86be-1e1fa9fd395c. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.246 | 7,912 | 14 | 2,701 | 990,914 | 5,197 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.246 | 7,912 | 14 | 2,701 | 990,914 | 5,197 |
| **Workflow total** |  | $0.246 | 7,912 | 14 | 2,701 | 990,914 | 5,197 |

