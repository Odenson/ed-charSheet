# Token usage: update-notes-edit

Cost is an estimate from list prices in `tools/token-pricing.json`, and it is the headline figure because a cache read costs about a tenth of an input token; a subscription plan bills differently. Fresh tokens are input, output and cache writes. Runs 1, 2, 3 used an earlier price table. Runs 1, 2, 3 counted output with the old size estimate (the larger of the recorded count and an estimate from the text written).

## Total per workflow

| Workflow | Runs | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /new-feature | 1 | $1.99 | 241,033 | 128 | 47,282 | 4,763,342 | 193,623 |
| /build-feature | 1 | $1.94 | 276,447 | 136 | 51,590 | 3,967,736 | 224,721 |
| /release-feature | 1 | $0.429 | 14,554 | 24 | 4,615 | 1,717,204 | 9,915 |
| **All workflows** | 3 | $4.35 | 532,034 | 288 | 103,487 | 10,448,282 | 428,259 |

## Run 1: /new-feature — 2026-11-26 21:12Z

Window: 2026-11-26T21:01:40.000Z → 2026-11-26T21:12:10.269Z. Session: 586e065f-a4ea-4db1-b27d-f190f9efe2e5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.99 | 241,033 | 128 | 47,282 | 4,763,342 | 193,623 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.938 | 62,682 | 56 | 11,692 | 3,085,567 | 50,934 |
| feature-planner | 1 | $0.746 | 114,816 | 48 | 27,854 | 1,252,400 | 86,914 |
| feature-plan-reviewer | 1 | $0.302 | 63,535 | 24 | 7,736 | 425,375 | 55,775 |
| **Workflow total** |  | $1.99 | 241,033 | 128 | 47,282 | 4,763,342 | 193,623 |

## Run 2: /build-feature — 2026-11-26 21:20Z

Window: 2026-11-26T21:13:29.000Z → 2026-11-26T21:20:26.515Z. Session: 586e065f-a4ea-4db1-b27d-f190f9efe2e5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $1.94 | 276,447 | 136 | 51,590 | 3,967,736 | 224,721 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.698 | 51,032 | 40 | 8,336 | 2,217,392 | 42,656 |
| design-agent | 1 | $0.159 | 37,389 | 14 | 5,192 | 130,934 | 32,183 |
| feature-dev | 1 | $0.538 | 84,898 | 40 | 15,392 | 1,049,619 | 69,466 |
| feature-tester | 1 | $0.278 | 47,931 | 24 | 12,729 | 311,336 | 35,178 |
| feature-designer | 1 | $0.264 | 55,197 | 18 | 9,941 | 258,455 | 45,238 |
| **Workflow total** |  | $1.94 | 276,447 | 136 | 51,590 | 3,967,736 | 224,721 |

## Run 3: /release-feature — 2026-11-26 21:28Z

Window: 2026-11-26T21:25:39.000Z → 2026-11-26T21:28:49.399Z. Session: 586e065f-a4ea-4db1-b27d-f190f9efe2e5. Main-session model(s): claude-sonnet-5-5.

### By model (mode)

| Model | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| claude-sonnet-5-5 | $0.429 | 14,554 | 24 | 4,615 | 1,717,204 | 9,915 |

### By participant

| Participant | Spawns | Est. cost | Fresh tokens | Input | Output | Cache read | Cache write |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| orchestrator | 1 | $0.429 | 14,554 | 24 | 4,615 | 1,717,204 | 9,915 |
| **Workflow total** |  | $0.429 | 14,554 | 24 | 4,615 | 1,717,204 | 9,915 |

