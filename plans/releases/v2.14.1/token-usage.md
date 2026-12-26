# Token usage: v2.14.1

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.336 | 22,388 | 22 | 4,291 | 1,102,834 | 18,075 |
| **All workflows** | 1 | $0.336 | 22,388 | 22 | 4,291 | 1,102,834 | 18,075 |

## Run 1: /release-feature — 2026-12-26 11:09Z

Window: 2026-12-26T11:04:40.000Z → 2026-12-26T11:09:08.477Z. Session: f90a728c-7a50-4bde-bc5a-c0d508da34d2. Main-session model(s): claude-sonnet-5-6.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-6 | $0.336 | 22,388 | 22 | 4,291 | 1,102,834 | 18,075 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.336 | 22,388 | 22 | 4,291 | 1,102,834 | 18,075 |
| **Workflow total** |  | $0.336 | 22,388 | 22 | 4,291 | 1,102,834 | 18,075 |

