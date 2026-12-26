# Token usage: ui-kit-modal-keyboard-contract

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $27.78 | 2,620,700 | 464 | 300,696 | 42,867,649 | 2,319,540 |
| /build-feature | 1 | $16.57 | 1,681,394 | 326 | 326,719 | 27,107,037 | 1,354,349 |
| **All workflows** | 2 | $44.36 | 4,302,094 | 790 | 627,415 | 69,974,686 | 3,673,889 |

## Run 1: /new-feature — 2026-11-18 16:38Z

Window: 2026-11-18T11:50:42.000Z → 2026-11-18T16:38:54.002Z. Session: 835ca9e3-2eec-4ed4-a31c-c3550ccb7e33. Main-session model(s): claude-opus-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-opus-5-5 | $27.78 | 2,620,700 | 464 | 300,696 | 42,867,649 | 2,319,540 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $7.03 | 571,503 | 74 | 39,512 | 9,916,766 | 531,917 |
| feature-planner | 2 | $15.60 | 1,695,197 | 260 | 164,285 | 23,297,128 | 1,530,652 |
| feature-plan-reviewer | 1 | $5.15 | 354,000 | 130 | 96,899 | 9,653,755 | 256,971 |
| **Workflow total** |  | $27.78 | 2,620,700 | 464 | 300,696 | 42,867,649 | 2,319,540 |

## Run 2: /build-feature — 2026-11-19 23:20Z

Window: 2026-11-18T19:59:06.000Z → 2026-11-19T23:20:36.788Z. Session: 57be8f43-7538-4393-b001-1c07bd442ee8. Main-session model(s): claude-opus-5-5, claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-opus-5-5 | $11.22 | 972,881 | 212 | 184,826 | 15,467,243 | 787,843 |
| claude-sonnet-5-5 | $5.35 | 708,513 | 114 | 141,893 | 11,639,794 | 566,506 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $2.62 | 304,402 | 46 | 14,779 | 2,845,458 | 289,577 |
| feature-designer | 1 | $5.68 | 446,383 | 90 | 129,616 | 7,510,848 | 316,677 |
| feature-dev | 1 | $7.05 | 740,497 | 146 | 123,753 | 15,785,670 | 616,598 |
| design-agent | 1 | $0.275 | 36,430 | 16 | 4,118 | 156,427 | 32,296 |
| feature-tester | 1 | $0.954 | 153,682 | 28 | 54,453 | 808,634 | 99,201 |
| **Workflow total** |  | $16.57 | 1,681,394 | 326 | 326,719 | 27,107,037 | 1,354,349 |

