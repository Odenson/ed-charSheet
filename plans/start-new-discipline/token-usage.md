# Token usage: start-new-discipline

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $2.18 | 313,229 | 122 | 56,795 | 4,317,153 | 256,312 |
| /build-feature | 1 | $3.53 | 477,485 | 190 | 81,577 | 6,366,095 | 395,718 |
| /release-feature | 1 | $0.334 | 10,421 | 14 | 2,945 | 1,372,543 | 7,462 |
| **All workflows** | 3 | $6.04 | 801,135 | 326 | 141,317 | 12,055,791 | 659,492 |

## Run 1: /new-feature — 2026-11-21 06:08Z

Window: 2026-11-21T05:59:00.000Z → 2026-11-21T06:08:14.409Z. Session: 10090f5e-0c1a-4e9a-8cfd-be57e23eff94. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.18 | 313,229 | 122 | 56,795 | 4,317,153 | 256,312 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.15 | 87,365 | 56 | 18,224 | 3,471,087 | 69,085 |
| rule-agent | 1 | $0.192 | 42,821 | 16 | 6,866 | 167,392 | 35,939 |
| feature-planner | 3 | $0.624 | 134,353 | 36 | 25,015 | 503,968 | 109,302 |
| feature-plan-reviewer | 1 | $0.207 | 48,690 | 14 | 6,690 | 174,706 | 41,986 |
| **Workflow total** |  | $2.18 | 313,229 | 122 | 56,795 | 4,317,153 | 256,312 |

## Run 2: /build-feature — 2026-11-21 06:21Z

Window: 2026-11-21T06:10:04.000Z → 2026-11-21T06:21:21.270Z. Session: 10090f5e-0c1a-4e9a-8cfd-be57e23eff94. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $2.75 | 390,180 | 158 | 69,573 | 5,587,618 | 320,449 |
| claude-opus-5-5 | $0.772 | 87,305 | 32 | 12,004 | 778,477 | 75,269 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.971 | 102,628 | 42 | 9,096 | 2,531,512 | 93,490 |
| feature-tester | 2 | $0.690 | 116,689 | 42 | 27,391 | 963,626 | 89,256 |
| feature-dev | 1 | $0.873 | 121,387 | 60 | 24,933 | 1,913,063 | 96,394 |
| feature-designer | 1 | $0.221 | 49,476 | 14 | 8,153 | 179,417 | 41,309 |
| design-agent | 1 | $0.772 | 87,305 | 32 | 12,004 | 778,477 | 75,269 |
| **Workflow total** |  | $3.53 | 477,485 | 190 | 81,577 | 6,366,095 | 395,718 |

## Run 3: /release-feature — 2026-11-21 10:06Z

Window: 2026-11-21T10:04:06.000Z → 2026-11-21T10:06:26.303Z. Session: 10090f5e-0c1a-4e9a-8cfd-be57e23eff94. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.334 | 10,421 | 14 | 2,945 | 1,372,543 | 7,462 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.334 | 10,421 | 14 | 2,945 | 1,372,543 | 7,462 |
| **Workflow total** |  | $0.334 | 10,421 | 14 | 2,945 | 1,372,543 | 7,462 |

