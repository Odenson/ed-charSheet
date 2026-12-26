# Token usage: spell-nights-edge

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2 used an earlier price table. Runs 1, 2 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /build-feature | 1 | $4.72 | 539,039 | 258 | 55,222 | 13,233,557 | 483,559 |
| /release-feature | 1 | $0.253 | 53,392 | 6 | 530 | 178,985 | 52,856 |
| **All workflows** | 2 | $4.97 | 592,431 | 264 | 55,752 | 13,412,542 | 536,415 |

## Run 1: /build-feature — 2026-10-04 05:04Z

Window: 2026-10-04T04:49:58.000Z → 2026-10-04T05:04:54.267Z. Session: 397d1c3e-8d68-479d-bea7-81fe79d67bd4. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $4.19 | 471,384 | 230 | 50,718 | 12,640,788 | 420,436 |
| claude-opus-5-5 | $0.524 | 67,655 | 28 | 4,504 | 592,769 | 63,123 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $1.42 | 82,631 | 48 | 11,267 | 5,089,907 | 71,316 |
| feature-dev | 2 | $1.72 | 206,378 | 114 | 19,942 | 5,257,229 | 186,322 |
| feature-designer | 1 | $0.175 | 49,022 | 12 | 4,246 | 104,654 | 44,764 |
| feature-tester | 1 | $0.886 | 133,353 | 56 | 15,263 | 2,188,998 | 118,034 |
| design-agent | 1 | $0.524 | 67,655 | 28 | 4,504 | 592,769 | 63,123 |
| **Workflow total** |  | $4.72 | 539,039 | 258 | 55,222 | 13,233,557 | 483,559 |

## Run 2: /release-feature — 2026-10-04 05:16Z

Window: 2026-10-04T05:14:10.000Z → 2026-10-04T05:16:26.450Z. Session: 9f48a0aa-5c34-4861-b9fe-6f42c629a349. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.253 | 53,392 | 6 | 530 | 178,985 | 52,856 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.253 | 53,392 | 6 | 530 | 178,985 | 52,856 |
| **Workflow total** |  | $0.253 | 53,392 | 6 | 530 | 178,985 | 52,856 |

