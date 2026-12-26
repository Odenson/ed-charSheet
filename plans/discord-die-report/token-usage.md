# Token usage: discord-die-report

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.29 | 179,751 | 74 | 34,871 | 2,653,427 | 144,806 |
| /build-feature | 1 | $2.40 | 322,786 | 134 | 59,736 | 4,023,923 | 262,916 |
| **All workflows** | 2 | $3.69 | 502,537 | 208 | 94,607 | 6,677,350 | 407,722 |

## Run 1: /new-feature — 2026-11-14 09:04Z

Window: 2026-11-14T08:58:32.000Z → 2026-11-14T09:04:26.916Z. Session: b24b4c45-17de-4883-9523-a3fb75a465c9. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.29 | 179,751 | 74 | 34,871 | 2,653,427 | 144,806 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.665 | 41,826 | 36 | 10,164 | 2,182,522 | 31,626 |
| feature-planner | 2 | $0.455 | 97,585 | 26 | 18,679 | 356,739 | 78,880 |
| feature-plan-reviewer | 1 | $0.169 | 40,340 | 12 | 6,028 | 114,166 | 34,300 |
| **Workflow total** |  | $1.29 | 179,751 | 74 | 34,871 | 2,653,427 | 144,806 |

## Run 2: /build-feature — 2026-11-14 09:21Z

Window: 2026-11-14T09:06:58.000Z → 2026-11-14T09:21:13.260Z. Session: de050c8c-fe2e-46e2-aedb-3ea03c25c71d. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.81 | 258,951 | 102 | 49,924 | 3,438,012 | 208,925 |
| claude-opus-5-5 | $0.584 | 63,835 | 32 | 9,812 | 585,911 | 53,991 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.904 | 83,352 | 44 | 13,810 | 2,440,854 | 69,498 |
| feature-designer | 1 | $0.190 | 42,194 | 14 | 7,070 | 158,467 | 35,110 |
| design-agent | 1 | $0.584 | 63,835 | 32 | 9,812 | 585,911 | 53,991 |
| feature-tester | 1 | $0.267 | 55,862 | 12 | 12,939 | 150,027 | 42,911 |
| feature-dev | 1 | $0.452 | 77,543 | 32 | 16,105 | 688,664 | 61,406 |
| **Workflow total** |  | $2.40 | 322,786 | 134 | 59,736 | 4,023,923 | 262,916 |

