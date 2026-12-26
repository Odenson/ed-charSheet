# Token usage: active-condition-window

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $4.52 | 527,614 | 186 | 96,174 | 11,026,685 | 431,254 |
| /build-feature | 1 | $3.74 | 497,455 | 212 | 97,979 | 8,168,943 | 399,264 |
| /release-feature | 1 | $0.313 | 9,990 | 16 | 2,775 | 1,283,333 | 7,199 |
| **All workflows** | 3 | $8.57 | 1,035,059 | 414 | 196,928 | 20,478,961 | 837,717 |

## Run 1: /new-feature — 2026-11-24 10:45Z

Window: 2026-11-24T09:47:19.000Z → 2026-11-24T10:45:52.028Z. Session: b91e2148-043a-4898-8d15-4e0293b19391. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $4.52 | 527,614 | 186 | 96,174 | 11,026,685 | 431,254 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $3.03 | 220,453 | 100 | 38,395 | 9,598,480 | 181,958 |
| feature-planner | 1 | $0.861 | 181,912 | 38 | 35,026 | 717,497 | 146,848 |
| rule-agent | 1 | $0.407 | 74,024 | 36 | 14,044 | 581,751 | 59,944 |
| feature-plan-reviewer | 1 | $0.219 | 51,225 | 12 | 8,709 | 128,957 | 42,504 |
| **Workflow total** |  | $4.52 | 527,614 | 186 | 96,174 | 11,026,685 | 431,254 |

## Run 2: /build-feature — 2026-11-24 11:02Z

Window: 2026-11-24T10:50:11.000Z → 2026-11-24T11:02:45.051Z. Session: b91e2148-043a-4898-8d15-4e0293b19391. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $3.74 | 497,455 | 212 | 97,979 | 8,168,943 | 399,264 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.946 | 93,685 | 44 | 11,078 | 2,525,983 | 82,563 |
| feature-dev | 1 | $1.40 | 160,823 | 86 | 32,809 | 3,770,442 | 127,928 |
| feature-designer | 1 | $0.427 | 84,598 | 22 | 17,907 | 407,834 | 66,669 |
| design-agent | 1 | $0.164 | 46,158 | 10 | 3,401 | 113,699 | 42,747 |
| feature-tester | 1 | $0.797 | 112,191 | 50 | 32,784 | 1,350,985 | 79,357 |
| **Workflow total** |  | $3.74 | 497,455 | 212 | 97,979 | 8,168,943 | 399,264 |

## Run 3: /release-feature — 2026-11-24 11:17Z

Window: 2026-11-24T11:15:17.000Z → 2026-11-24T11:17:40.722Z. Session: b91e2148-043a-4898-8d15-4e0293b19391. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.313 | 9,990 | 16 | 2,775 | 1,283,333 | 7,199 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.313 | 9,990 | 16 | 2,775 | 1,283,333 | 7,199 |
| **Workflow total** |  | $0.313 | 9,990 | 16 | 2,775 | 1,283,333 | 7,199 |

