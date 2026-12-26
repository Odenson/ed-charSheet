# Token usage: token-report-fixes

Estimated from list prices in `tools/token-pricing.json` (as of 2026-09-25); a subscription plan bills differently. Output is the larger of the recorded count and a size estimate of the text and tool calls written (transcripts under-record it), so treat it as a lower bound; hidden thinking is not visible. Cache read/write are prompt-cache tokens, billed at their own rates.

## Total per workflow

| Workflow | Runs | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | 100 | 54,368 | 4,412,413 | 295,573 | 4,762,454 | $2.32 |
| **All workflows** | 1 | 100 | 54,368 | 4,412,413 | 295,573 | 4,762,454 | $2.32 |

## Run 1: /new-feature — 2026-12-26 11:36Z

Window: 2026-12-26T11:26:22.000Z → 2026-12-26T11:36:26.259Z. Main-session model(s): claude-sonnet-5-6.

### By model (mode)

| Model | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-6 | 100 | 54,368 | 4,412,413 | 295,573 | 4,762,454 | $2.32 |

### By participant

| Participant | Spawns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | 56 | 10,725 | 3,185,856 | 100,004 | 3,296,641 | $1.14 |
| feature-plan-reviewer | 1 | 18 | 16,188 | 513,326 | 95,179 | 624,711 | $0.503 |
| feature-planner | 1 | 26 | 27,455 | 713,231 | 100,390 | 841,102 | $0.668 |
| **Workflow total** |  | 100 | 54,368 | 4,412,413 | 295,573 | 4,762,454 | $2.32 |

