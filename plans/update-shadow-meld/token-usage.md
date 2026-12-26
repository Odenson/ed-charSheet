# Token usage: update-shadow-meld

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.34 | 213,855 | 108 | 27,810 | 2,570,696 | 185,937 |
| /build-feature | 1 | $1.18 | 177,220 | 90 | 19,310 | 2,198,939 | 157,820 |
| **All workflows** | 2 | $2.52 | 391,075 | 198 | 47,120 | 4,769,635 | 343,757 |

## Run 1: /new-feature — 2026-10-05 06:09Z

Window: 2026-10-05T05:55:49.000Z → 2026-10-05T06:09:54.779Z. Session: cd705fc9-e4bb-4774-abcb-6ca18e7677df. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.34 | 213,855 | 108 | 27,810 | 2,570,696 | 185,937 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.744 | 65,591 | 50 | 10,528 | 2,092,483 | 55,013 |
| rule-agent | 1 | $0.148 | 33,785 | 16 | 4,820 | 135,040 | 28,949 |
| feature-planner | 3 | $0.301 | 75,795 | 26 | 9,821 | 188,528 | 65,948 |
| feature-plan-reviewer | 1 | $0.147 | 38,684 | 16 | 2,641 | 154,645 | 36,027 |
| **Workflow total** |  | $1.34 | 213,855 | 108 | 27,810 | 2,570,696 | 185,937 |

## Run 2: /build-feature — 2026-10-05 06:19Z

Window: 2026-10-05T06:11:06.000Z → 2026-10-05T06:19:32.946Z. Session: cd705fc9-e4bb-4774-abcb-6ca18e7677df. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.950 | 142,421 | 80 | 17,089 | 2,108,117 | 125,252 |
| claude-opus-5-5 | $0.225 | 34,799 | 10 | 2,221 | 90,822 | 32,568 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.446 | 33,772 | 24 | 4,439 | 1,419,593 | 29,309 |
| feature-designer | 1 | $0.110 | 29,092 | 8 | 3,408 | 57,153 | 25,676 |
| feature-dev | 1 | $0.248 | 44,256 | 34 | 5,648 | 476,799 | 38,574 |
| feature-tester | 1 | $0.146 | 35,301 | 14 | 3,594 | 154,572 | 31,693 |
| design-agent | 1 | $0.225 | 34,799 | 10 | 2,221 | 90,822 | 32,568 |
| **Workflow total** |  | $1.18 | 177,220 | 90 | 19,310 | 2,198,939 | 157,820 |

