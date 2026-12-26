# Token usage: v1.34.1

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Run 1 used an earlier price table. Run 1 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /release-feature | 1 | $0.243 | 6,689 | 14 | 2,796 | 997,841 | 3,879 |
| **All workflows** | 1 | $0.243 | 6,689 | 14 | 2,796 | 997,841 | 3,879 |

## Run 1: /release-feature — 2026-11-14 11:18Z

Window: 2026-11-14T11:15:38.000Z → 2026-11-14T11:18:09.284Z. Session: 43383dd6-8f13-48a1-8559-c1149cf2a061. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.243 | 6,689 | 14 | 2,796 | 997,841 | 3,879 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.243 | 6,689 | 14 | 2,796 | 997,841 | 3,879 |
| **Workflow total** |  | $0.243 | 6,689 | 14 | 2,796 | 997,841 | 3,879 |

