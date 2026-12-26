# Token usage: v1.31.0

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $1.15 | 16,558 | 22 | 6,769 | 5,217,353 | 9,767 |
| **All workflows** | 1 | $1.15 | 16,558 | 22 | 6,769 | 5,217,353 | 9,767 |

## Run 1: /release-feature — 2026-10-05 03:29Z

Window: 2026-10-05T03:27:19.000Z → 2026-10-05T03:29:57.493Z. Session: 9f48a0aa-5c34-4861-b9fe-6f42c629a349. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.15 | 16,558 | 22 | 6,769 | 5,217,353 | 9,767 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.15 | 16,558 | 22 | 6,769 | 5,217,353 | 9,767 |
| **Workflow total** |  | $1.15 | 16,558 | 22 | 6,769 | 5,217,353 | 9,767 |

