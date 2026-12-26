# Token usage: v2.14.1

Estimated from list prices in `tools/token-pricing.json` (as of 2026-09-25); a subscription plan bills differently. Output is the larger of the recorded count and a size estimate of the text and tool calls written (transcripts under-record it), so treat it as a lower bound; hidden thinking is not visible. Cache read/write are prompt-cache tokens, billed at their own rates.

## Total per workflow

| Workflow | Runs | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | 22 | 4,291 | 1,102,834 | 18,075 | 1,125,222 | $0.336 |
| **All workflows** | 1 | 22 | 4,291 | 1,102,834 | 18,075 | 1,125,222 | $0.336 |

## Run 1: /release-feature — 2026-12-26 11:09Z

Window: 2026-12-26T11:04:40.000Z → 2026-12-26T11:09:08.477Z. Main-session model(s): claude-sonnet-5-6.

### By model (mode)

| Model | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-6 | 22 | 4,291 | 1,102,834 | 18,075 | 1,125,222 | $0.336 |

### By participant

| Participant | Spawns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | 22 | 4,291 | 1,102,834 | 18,075 | 1,125,222 | $0.336 |
| **Workflow total** |  | 22 | 4,291 | 1,102,834 | 18,075 | 1,125,222 | $0.336 |

