# Token usage: add-char-portrait

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.43 | 187,514 | 88 | 33,770 | 3,284,264 | 153,656 |
| /build-feature | 1 | $6.42 | 729,521 | 302 | 158,956 | 14,837,091 | 570,263 |
| /release-feature | 1 | $0.337 | 9,420 | 16 | 2,538 | 1,419,962 | 6,866 |
| **All workflows** | 3 | $8.19 | 926,455 | 406 | 195,264 | 19,541,317 | 730,785 |

## Run 1: /new-feature — 2026-11-22 02:21Z

Window: 2026-11-22T02:11:29.000Z → 2026-11-22T02:21:06.316Z. Session: d29ade11-56db-4ed0-80e0-e2b7502dc4e0. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.43 | 187,514 | 88 | 33,770 | 3,284,264 | 153,656 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.837 | 47,339 | 56 | 10,967 | 2,910,370 | 36,316 |
| feature-planner | 2 | $0.447 | 101,617 | 22 | 18,417 | 273,917 | 83,178 |
| feature-plan-reviewer | 1 | $0.149 | 38,558 | 10 | 4,386 | 99,977 | 34,162 |
| **Workflow total** |  | $1.43 | 187,514 | 88 | 33,770 | 3,284,264 | 153,656 |

## Run 2: /build-feature — 2026-11-22 03:00Z

Window: 2026-11-22T02:40:22.000Z → 2026-11-22T03:00:27.292Z. Session: d29ade11-56db-4ed0-80e0-e2b7502dc4e0. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $5.46 | 629,603 | 260 | 144,888 | 13,586,563 | 484,455 |
| claude-opus-5-5 | $0.961 | 99,918 | 42 | 14,068 | 1,250,528 | 85,808 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.890 | 67,411 | 46 | 10,848 | 2,776,492 | 56,517 |
| feature-dev | 1 | $2.76 | 260,516 | 128 | 67,633 | 7,996,240 | 192,755 |
| feature-tester | 1 | $1.12 | 160,267 | 50 | 47,788 | 1,785,699 | 112,429 |
| design-agent | 1 | $0.961 | 99,918 | 42 | 14,068 | 1,250,528 | 85,808 |
| general-purpose | 1 | $0.514 | 97,214 | 28 | 10,167 | 974,569 | 87,019 |
| feature-designer | 1 | $0.185 | 44,195 | 8 | 8,452 | 53,563 | 35,735 |
| **Workflow total** |  | $6.42 | 729,521 | 302 | 158,956 | 14,837,091 | 570,263 |

## Run 3: /release-feature — 2026-11-22 03:53Z

Window: 2026-11-22T03:52:17.000Z → 2026-11-22T03:53:39.183Z. Session: d29ade11-56db-4ed0-80e0-e2b7502dc4e0. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.337 | 9,420 | 16 | 2,538 | 1,419,962 | 6,866 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.337 | 9,420 | 16 | 2,538 | 1,419,962 | 6,866 |
| **Workflow total** |  | $0.337 | 9,420 | 16 | 2,538 | 1,419,962 | 6,866 |

