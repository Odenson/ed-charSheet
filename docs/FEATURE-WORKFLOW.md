# Feature workflow — `/new-feature`, `/build-feature`, `/release-feature`

Three Claude Code slash commands deliver a feature in order: plan it, build it,
then (after the owner has tested it) release it. Adapted from the portable agent-workflow design to this repo's tiers,
`npm test` gate and `plans/` folder. The commands and subagent prompts are the
source of truth for exact behavior; this doc is the map. Claude Code only — the
orchestrators are not ported to OpenCode.

Governing rules: [GUARDRAILS.md](GUARDRAILS.md) (tiers, sign-off, PR checklist),
[CLAUDE.md](../CLAUDE.md). Tooling map: [AI-WORKFLOWS.md](AI-WORKFLOWS.md).

## Overview

| Order | Command | Orchestrator | Purpose | Produces |
|---|---|---|---|---|
| 0 | `/idea [text]` | Scribe | Capture an idea, problem or suggestion as a backlog item — no interview | one entry in `plans/backlog/BACKLOG.md` |
| 1 | `/new-feature [name \| B-NNN]` | Interrogator | Interview the owner, classify tickets by tier, produce a reviewed plan | `tickets.md`, `qa-log.md`, `plan.md`, `review.md`, `token-usage.md` |
| 2 | `/build-feature [slug \| B-NNN]` | Dev Lead | Spec, test-first build, review, doc sync, push to `dev` | `spec.md`, `test-plan.md`, `build-log.md`, code, tests, commit on `dev`, `token-usage.md` |
| 3 | `/release-feature [slug \| B-NNN]` | Release Manager | After the owner has tested: finalize the changelog, release PR, squash-merge, sync `dev` | changelog entry, plans `shipped: vX.Y.Z`, merged release PR, `token-usage.md` |

All artifacts live in `plans/<slug>/` (kebab-case slug), the shared context for
every participant. The older flat `plans/PLAN-*.md` files are history.

**Orchestrators** run in the main session and are the only participants who can
ask the owner questions, **one at a time**. **Subagents** run non-interactively;
when they need a human decision they end their report with `NEEDS_HUMAN: <q>`,
and the orchestrator asks, appends to `qa-log.md` and re-spawns them. When they
need an Earthdawn rules ruling they end with `NEEDS_RULES: <q>` instead; the
orchestrator gets it from `rule-agent` (subagents cannot spawn agents).

## Roster

| Agent | Source | Invoked by | Writes |
|---|---|---|---|
| Interrogator | `.claude/commands/new-feature.md` | owner | `tickets.md`, `qa-log.md` |
| `feature-planner` | `.agents/feature-planner.md` | `/new-feature` | `plan.md` |
| `feature-plan-reviewer` | `.agents/feature-plan-reviewer.md` | `/new-feature` | `review.md` (no other files) |
| Dev Lead | `.claude/commands/build-feature.md` | owner | `build-log.md`, `qa-log.md` |
| `feature-designer` | `.agents/feature-designer.md` | `/build-feature` | `spec.md` |
| `feature-tester` | `.agents/feature-tester.md` | `/build-feature` | test files, `test-plan.md` |
| `feature-dev` | `.agents/feature-dev.md` | `/build-feature` | source, data, docs, changelog line, commit |
| `design-agent` | `.agents/design-agent.md` | `/build-feature` | nothing (proposes doc edits; Dev Lead applies) |
| `rule-agent` | `.agents/rule-agent.md` | Interrogator (rules sweep), either orchestrator on `NEEDS_RULES` | `docs/RULES-FAQ.md` only |

The five `feature-*` subagents are Claude-only (no `.opencode.yml` fragment).
Edit `.agents/`, then `node tools/sync-agents.mjs`.

## Flow 0 — `/idea` (backlog capture)

The owner describes something seen in the app or a feature wanted; `/idea`
appends a short `### B-NNN — <title>` entry (one line each for status, kind,
area, slug and date, then a 2–5 sentence blurb) to the single growing file
`plans/backlog/BACKLOG.md`. It does not interview, classify or plan.
`/new-feature B-NNN` later uses the entry's title as the feature title and its
slug as the `plans/<slug>/` folder (proposing one for older entries without a
slug), reads the blurb as its opening context, and links the Slug line to
`plans/<slug>/`. That link lets `/build-feature B-NNN` and
`/release-feature B-NNN` resolve the id to the slug.

Items that share a slug are one **group**, built as one feature: the workflow
links all of them to `plans/<slug>/` and moves their Status lines together.

Each item's **Status** line tracks where it is, rewritten in place with the
date it was set:

| Status | Set by |
|---|---|
| `💡 idea` | `/idea` |
| `📝 planning` → `📋 planned` | `/new-feature` (setup → report; stays `planning` while a Tier-1 ticket is `BLOCKED`) |
| `🔨 building` → `🧪 testing` | `/build-feature` (alignment → push to `dev`; committed with the feature) |
| `🚀 released vX.Y.Z` | `/release-feature`, via `tools/release.mjs apply` |
| `⏸️ parked`, `❌ dropped` | the owner, by hand |

The file's header is the format reference; keep the `- **Field:** value` lines
in that shape, because the commands and `tools/release.mjs` parse them.

## Flow 1 — `/new-feature` (no code, no commits)

1. **Setup** — derive slug, create `plans/<slug>/`, read CLAUDE.md, GUARDRAILS.md
   and relevant docs, load the `ed-change-guardrail` skill.
2. **Interrogation** — one question at a time, broad to narrow, logged to
   `qa-log.md`. Earthdawn rules questions go to `rule-agent`, never to the owner
   first. Each ticket gets a tier; each **Tier-1** ticket needs explicit owner
   sign-off (quote the rule, offer a Tier-3 alternative) or is marked `BLOCKED`.
   Ends with `tickets.md`.
   **Rules grounding:** before tickets are final, the Interrogator lists every
   Earthdawn rule the feature depends on (including values tests will assert),
   batches them to `rule-agent`, and records the answers in `rules.md`.
   `NOT-COVERED`, `CONFLICT` and `APP-DIFFERS` results go to the owner, and the
   answer is recorded as a house rule or homebrew entry (`Decision:` on the FAQ
   entry). Planning does not start with an unresolved rule.
3. **Plan** — `feature-planner` (draft) writes `plan.md` with a guardrail
   classification section, a rules-dependencies section, and a tier and rule
   ids on every item.
4. **Review** — `feature-plan-reviewer`, single pass, writes `review.md`. An
   unsigned Tier-1 item, a Tier-2 item missing a migration step, or a rules
   claim with no cited `rules.md` entry (or built on an undecided
   `NOT-COVERED`/`CONFLICT`/`APP-DIFFERS`) is a **blocker**.
5. **Revise** — `feature-planner` (revise) fixes each finding or records a
   dispute under `## Review responses`.
6. **Report** — ticket list with tiers, blocked items, finding counts, open
   questions; `plan.md` is sent to the owner.

## Flow 2 — `/build-feature` (build and push to `dev`)

| Phase | Who | What |
|---|---|---|
| 0. Alignment | Dev Lead + owner | Read folder; **refuse any Tier-1 item without recorded sign-off**; **verify `rules.md` covers every rule dependency, each undecided gap having an owner `Decision`**; clear open questions; note unrelated tree changes |
| 1. Spec | `feature-designer` | `spec.md`: guardrail alignment, data, modules, UI/dispatch behavior, rules table (cited), edge cases, testability, changelog line |
| 2. Tests first | `feature-tester` (author) | `node:test` `*.test.js` files + `test-plan.md`; expected rules values only from `rules.md`; expected to fail. Dev Lead snapshots them |
| 3. Build | `feature-dev` (build) | Implement to spec; all tester tests plus `npm test` green; commit |
| 3b. Adjudication | `feature-tester` (adjudicate) | Only on `NEEDS_TESTER`; one cycle |
| 4. Review | Dev Lead (+ `feature-dev` revise, once) | Spec, golden rule, tiers, UI rules, quality, real gate status |
| 5. Doc sync | `design-agent` (Sonnet, scoped; skipped if no design surface changed), applied by Dev Lead | Doc edits go in the commit; Tier-1/2 doc edits only if signed off, else listed in `build-log.md` |
| 6. Ship | Dev Lead | Test-snapshot diff, gate green, finalize commit, push `dev`, owner handoff (checklists) in `build-log.md`. **No PR**; `/release-feature` opens it |

### Signals

| Signal | From | Orchestrator response |
|---|---|---|
| `NEEDS_HUMAN: <q>` | any subagent | Ask the owner, log in `qa-log.md`, re-spawn |
| `NEEDS_RULES: <q>` | any subagent | Run `rule-agent` (slug as context), append the cited answer to `rules.md`, get an owner decision for `NOT-COVERED`/`CONFLICT`/`APP-DIFFERS`, re-spawn |
| `NEEDS_TESTER: <test>::<case> — <problem>` | `feature-dev` | Phase 3b, one cycle |
| `TESTER_UPDATED: <what/why>` | `feature-tester` | Re-snapshot tests; dev finishes |
| `TESTER_REJECTED: <why>` | `feature-tester` | Dev makes the code satisfy the test |

### Gate and UI verification

The gate is `npm test` (`node --test`; `pretest` runs `tools/check-imports.mjs` and `tools/check-ui-kit.mjs`).
There is no browser test harness and agents never open the preview: UI changes
are verified by the owner on `dev`, from the manual checklist the Dev Lead puts in
`build-log.md` and, in full, in the final message under "UI test requirements" (what to look at, light and dark mode, mobile fold, Overview viewport fit).

## Rules of the road

- **Bounded loops.** One plan review pass, one tester adjudication, one Dev Lead
  revision. If still unresolved, stop and report.
- **Test integrity.** `feature-dev` never edits, skips or weakens the tester's
  tests; the Dev Lead diffs against the snapshot before shipping.
- **Git.** The shared permission baseline (`.claude/settings.json`) allows
  `git add`, `git commit` and `git push origin dev`, so a `/build-feature` run
  proceeds without prompts; `git pull` still asks (the release commands are
  pre-allowed narrowly, see Flow 3). Only inside `/build-feature`: `feature-dev` commits, only the Dev Lead
  pushes to `dev`; stage by explicit path (never `git add -A`), scoped to the
  feature. No PR at build time; the release PR is `/release-feature`'s.
  `/new-feature` never commits.
- **Token economy.** Three rules keep cost down (each cold agent re-reading a
  ~200 KB folder was the largest waste, see the token reports):
  1. **`brief.md`** — the planner writes a ~5 KB hand-off (tickets and tiers,
     items, rule values, owner decisions). `feature-designer`, `feature-tester`
     and `feature-dev` read it plus `spec.md` (and the designer `plan.md`) instead
     of `qa-log.md`, `review.md`, `tickets.md` and earlier `build-log.md` runs,
     which they Grep only for a specific point. A feature without `brief.md`
     falls back to reading the whole folder.
  2. **Continue, don't re-spawn.** Revise, adjudicate and `NEEDS_*` answers go to
     the same subagent via `SendMessage`, so it keeps the files it already read.
     A fresh spawn only if the agent is no longer addressable.
  3. **`design-agent` is Sonnet and scoped.** Phase 5 is skipped when the commit
     touches no design surface (`ui/`, `engine/`, `rules/`, `data/` other than the
     changelog, `store.js`, an existing doc); otherwise it gets the changed-file
     list and reads only `brief.md`, the relevant `spec.md` sections and the diff.
- **Changelog.** User-visible features add one line to `data/changelog.json`
  `unreleased.changes`, as a `{type, text}` object (`added|improved|changed|fixed`; `tools/release.mjs` rejects bare strings); `/release-feature` turns them into the release entry.
- **Guardrails.** Subagents load `ed-change-guardrail` before touching a
  protected surface, so the first-edit hook does not stall a build.

## Flow 3 — `/release-feature [slug]` (release)

Run by the product owner **after** they have finished testing. The slug is
optional: **with a slug** that feature is the release headline (its plan must be
`implemented` + `shipped: unreleased`); **without** one it is a full release.
Either way everything unreleased on `dev` ships, because a squash of `dev`
cannot carve out one feature. There are no subagents; file logic is in
`tools/release.mjs` (tested by `tools/release.test.js`), the rest is git/gh.

| Phase | What |
|---|---|
| 0. Preflight | **Hard stops:** not on `dev`, dirty or ahead/behind `origin/dev`, `dev` missing `origin/main`, `npm test` red, CI red on the `dev` head, nothing unreleased, named slug not implemented + unreleased. |
| 1. Draft + one confirmation | Proposed version (patch if every change is `fixed`, else minor; never major unprompted), summary line, every change, plans to mark shipped, **warnings** (in-flight plans, unreleased lines with no plan, plans with no changelog line), and a reminder if `tools/worker/worker.js` changed (owner redeploys the Cloudflare worker). The owner confirms, edits the version or summary, or cancels. |
| 2. Finalize | `release.mjs apply` moves `unreleased` to a new top release, marks plans `shipped: vX.Y.Z` and sets their backlog items' Status to `🚀 released vX.Y.Z`; `npm test`; commit by explicit path; push `dev`. |
| 3. Release PR | PR `dev → main` with the changelog as the body and the GUARDRAILS checklist; wait for checks; **squash-merge** with the changelog entry as the commit message. |
| 4. Sync | Merge `origin/main` into `dev`, push, verify the trees match. |
| 5. Report | Version, PR, merge commit, plans shipped, deploy run, worker reminder. |

Running the command is the owner's authorization for exactly these git actions
(changelog commit, push `dev`, release PR, squash-merge, sync). Never a direct push
to `main`, never `git add -A`, never force. The shared permission baseline pre-allows
exactly these commands, so the Phase 1 version confirmation is the only stop. The only files it
edits are `data/changelog.json`, plan `shipped:` lines and the token-usage report.

## Token usage report

Each workflow ends by running `tools/token-report.mjs` with the start time it
recorded in its first step. The tool reads the Claude Code session transcript and
the subagent transcripts beside it, totals every assistant message in the window
(`--since` up to but not including `--until`, default now), and records one run in
the feature folder.

**Which session.** In this order:

1. `--session <id>`.
2. The `CLAUDE_CODE_SESSION_ID` environment variable, if that transcript exists.
3. The one transcript with a message in the window that shows this run: its own
   report call (same workflow and `--since`), or the workflow being started (typed
   command or Skill call) from 30 minutes before the window.

No match, several matches, a `--session` id with no transcript, or a session with
no message in the window stops the report with exit code 2 and writes nothing.
When matching fails it lists the candidate sessions; re-run with `--session <id>`.
 A session is never picked because it is the newest or largest.

| File | Content |
|---|---|
| `token-usage.json` | one record per workflow run (the source; re-running with the same workflow and `--since` replaces it) |
| `token-usage.md` | rendered: **total per workflow**, then per run a **by-model (mode)** table and a **by-participant** table (orchestrator and each subagent type, with spawn counts); columns Est. cost, Fresh tokens (input + output + cache write), Input, Output, Cache read, Cache write |

**Spawns and continuations.** A subagent counts as a spawn in the window that
holds its first message. Each `SendMessage` to an existing subagent counts as a
continuation, shown in its own column when a run has any. A subagent with no type
is labelled `fork` or by its description, and a nested one gets `(depth N)`.

Where it lands: `/new-feature` and `/build-feature` write `plans/<slug>/` (the
build commits and pushes it as a follow-up to `dev`; `/new-feature` leaves it on
the tree with the other plan files). `/release-feature` writes `plans/<slug>/`
when given a slug, else `plans/releases/vX.Y.Z/`, and commits and pushes it to
`dev` as the last step. Runs accumulate in the same files, so a feature's folder
shows plan, build and release cost together.

**Cost** is an **estimate** and the headline figure: tokens per message times the
list prices in `tools/token-pricing.json` (per model; cache writes at 5m/1h
rates; a higher rate for long prompts and for fast mode where a model has one). A
subscription plan bills differently from the API list price. Output is the
recorded count; a message cut off before finishing is estimated from its size.

The report names these, on stderr and in `token-usage.md`:

- **Borrowed price:** a model with no entry uses the same family's closest older
  one, so the estimate may be high or low.
- **Unpriced model:** no older entry; the cost is a lower bound (`≥`).
- **Stale prices:** the price date is more than 90 days before the end of the
  window. Update the table and its `asOf`.
- **Format warnings:** a transcript no longer has the shape the tool reads. The
  report is still written; treat its figures with care.

`node tools/token-report.mjs --rerender <dir>` rebuilds `token-usage.md` from the
stored `token-usage.json` without reading transcripts or changing the JSON.

Tests: `tools/token-report.test.js`, which includes a cleaned real-session fixture
(made by `tools/token-fixture-clean.mjs`; any change to the fixture needs owner
review, as the repo is public) and a format check on the newest local transcript of
this repo (skipped when there is none).

## Plan status

Every plan — legacy `plans/PLAN-*.md` and workflow `plans/<slug>/plan.md` —
starts with YAML frontmatter that is the authoritative status:

```yaml
---
status: draft | approved | building | implemented | superseded
shipped: v1.23.0 | unreleased      # required when implemented or superseded
supersededBy: PLAN-OTHER           # required when superseded
deferred: ["item left unbuilt"]    # optional
---
```

Lifecycle for workflow plans: the planner writes `status: draft`;
`/build-feature` sets `building` once alignment passes, then `implemented` with
`shipped: unreleased` in the feature commit; at release, `/release-feature` sets
`shipped: vX.Y.Z` on every plan that was `shipped: unreleased` (`design-agent` can
still report stragglers). `status` records what shipped; a plan whose design was
later replaced is `superseded`. Prose banners inside a plan may be historical —
the frontmatter wins. `tools/plans-status.test.js` (in `npm test`) enforces the
fields and that `shipped` names a real changelog release.

## Feature folder

| File | Written by | Phase |
|---|---|---|
| `tickets.md` | Interrogator | `/new-feature` 2 |
| `qa-log.md` | any orchestrator (append-only) | throughout |
| `rules.md` | Interrogator, Dev Lead (from `rule-agent` answers) | `/new-feature` 2; appended on `NEEDS_RULES` |
| `plan.md` | `feature-planner` | `/new-feature` 3, 5 |
| `brief.md` | `feature-planner` (regenerated on revise) | `/new-feature` 3, 5 |
| `review.md` | `feature-plan-reviewer` | `/new-feature` 4 |
| `spec.md` | `feature-designer` | `/build-feature` 1 |
| `test-plan.md` | `feature-tester` | `/build-feature` 2, 3b |
| `build-log.md` | Dev Lead, `feature-dev` | `/build-feature` 0–6 |
| `token-usage.md` / `.json` | `tools/token-report.mjs`, run by each orchestrator | end of every workflow |

`qa-log.md` entry format:

```markdown
## <ISO datetime> — asked by <interrogator|planner|reviewer|dev-lead|designer|tester|dev>
**Q:** <question>
**A:** <answer>
```
