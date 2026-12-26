# Token usage: v1.41.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.277 | 6,459 | 16 | 2,376 | 1,184,182 | 4,067 |
| **All workflows** | 1 | $0.277 | 6,459 | 16 | 2,376 | 1,184,182 | 4,067 |

## Run 1: /release-feature — 2026-11-21 05:28Z

Window: 2026-11-21T05:26:02.000Z → 2026-11-21T05:28:32.916Z. Session: 7b31e0fe-982f-4bed-b2c1-b9e037962779. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.277 | 6,459 | 16 | 2,376 | 1,184,182 | 4,067 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.277 | 6,459 | 16 | 2,376 | 1,184,182 | 4,067 |
| **Workflow total** |  | $0.277 | 6,459 | 16 | 2,376 | 1,184,182 | 4,067 |

