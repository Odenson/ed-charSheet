# Token usage: v2.10.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.433 | 15,239 | 26 | 4,312 | 1,732,856 | 10,901 |
| **All workflows** | 1 | $0.433 | 15,239 | 26 | 4,312 | 1,732,856 | 10,901 |

## Run 1: /release-feature — 2026-11-24 11:46Z

Window: 2026-11-24T11:42:23.000Z → 2026-11-24T11:46:37.154Z. Session: a60933cc-4834-4e40-aec5-bd48dfb8eee4. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.433 | 15,239 | 26 | 4,312 | 1,732,856 | 10,901 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.433 | 15,239 | 26 | 4,312 | 1,732,856 | 10,901 |
| **Workflow total** |  | $0.433 | 15,239 | 26 | 4,312 | 1,732,856 | 10,901 |

