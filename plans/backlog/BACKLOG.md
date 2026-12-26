# Feature backlog

Ideas, problems and suggestions captured with `/idea`, waiting to go through
`/new-feature`. One growing file: new items are appended at the bottom and
nothing is deleted. Each item carries a **Status** line that the feature
workflow keeps current as the item moves from idea to release.

Start an item with `/new-feature B-NNN` — the Interrogator reads the blurb as
its opening context and names the feature from the entry: its title becomes the
feature title and its `slug` the `plans/<slug>/` folder. Edit either here any
time before planning. `/build-feature B-NNN` and `/release-feature B-NNN` also
accept the id. Flow reference: [docs/FEATURE-WORKFLOW.md](../../docs/FEATURE-WORKFLOW.md).

## Entry format

```markdown
### B-NNN — <title>

- **Status:** 💡 idea (<YYYY-MM-DD>)
- **Kind:** <bug | feature | improvement>
- **Area:** <tab / screen / subsystem>
- **Slug:** `<slug>`
- **Added:** <YYYY-MM-DD>

<blurb: 2–5 sentences — what was seen or wanted, why it matters, any direction
the owner already has in mind>
```

Keep the field lines exactly in this shape (`- **Field:** value`): the workflow
commands and `tools/release.mjs` read and rewrite them.

When `/new-feature` picks an item up it links the slug to its folder:
``- **Slug:** `<slug>` → [plans/<slug>/](../<slug>/)``. That link is how
`/build-feature B-NNN`, `/release-feature B-NNN` and `tools/release.mjs` find
the feature.

The slug is a 2–4 word kebab-case folder name (e.g. `talent-details-modal`).
Items to be built as one feature share a slug; the workflow links them all to
the same folder and moves their statuses together.

## Status lifecycle

The Status line is `<emoji> <status> (<date it was set>)`, replaced in place
at each step:

| Status | Set by | Meaning |
|---|---|---|
| `💡 idea` | `/idea` | Captured, not started |
| `📝 planning` | `/new-feature` (setup) | Interview and plan in progress |
| `📋 planned` | `/new-feature` (report) | Plan reviewed, ready to build |
| `🔨 building` | `/build-feature` (alignment) | Spec, tests and implementation underway |
| `🧪 testing` | `/build-feature` (ship) | Pushed to `dev`, waiting for the owner's testing |
| `🚀 released vX.Y.Z` | `/release-feature` (`release.mjs apply`) | Shipped to `main` |
| `⏸️ parked` | owner, by hand | Set aside for now |
| `❌ dropped` | owner, by hand | Will not be done |

---

## Items

### B-001 — Unarmed Combat missing short effect

- **Status:** 🚀 released v2.13.2 (2026-11-26)
- **Kind:** bug
- **Area:** Warrior discipline / talents
- **Slug:** `unarmed-short-effect` → [plans/unarmed-short-effect/](../unarmed-short-effect/)
- **Added:** 2026-11-27

While testing the Fighter Test (Troll) character on dev, the Warrior's Unarmed
Combat talent, an optional pick at Circle 1, shows no short effect. Other
talents carry a `shortEffect`, so this one looks incomplete next to them.
Unarmed Combat needs its short effect added.

### B-002 — Optional talent details in the add-talent modal

- **Status:** 🚀 released v2.14.0 (2026-11-27)
- **Kind:** improvement
- **Area:** Circle advancement / add optional talent
- **Slug:** `talent-info-bubbles` → [plans/talent-info-bubbles/](../talent-info-bubbles/)
- **Added:** 2026-11-27

When advancing a Circle and using Add to pick an optional talent, the modal
shows only each talent's name and a short description. There is no way to see
its full description, the bonuses it provides, or the attribute it works off.
The owner wants a way to understand what each optional talent does before
selecting it.

### B-003 — Talent info bubbles in the new-discipline modal

- **Status:** 🚀 released v2.14.0 (2026-11-27)
- **Kind:** improvement
- **Area:** Add new discipline modal
- **Slug:** `talent-info-bubbles` → [plans/talent-info-bubbles/](../talent-info-bubbles/)
- **Added:** 2026-11-27

When adding a new discipline, the modal lists the rank 1 talents needed to
complete the first Circle and the optional talents available for it, but
there is no way to find out what any of them do. The owner wants an
informational bubble on each talent, required and optional, that the user can
click to learn more about it. Closely related to B-002, which is the same need
in the add-optional-talent modal.

### B-004 — Notes tab editable outside edit mode

- **Status:** 🚀 released v2.13.0 (2026-11-26)
- **Kind:** improvement
- **Area:** Notes tab
- **Slug:** `update-notes-edit` → [plans/update-notes-edit/](../update-notes-edit/)
- **Added:** 2026-11-27

Editing normally requires edit mode, but Notes is meant to be an exception,
the same way History already lets you add or edit events without it. Today the
Notes tab only lets you add or edit a note in edit mode. The owner wants the
Add Note button always visible, and small edit and delete icons shown on a
note when you hover over it, even outside edit mode. Described as a quick fix.

### B-005 — Animated WebP portrait saved as a still JPEG

- **Status:** 💡 idea (2026-11-27)
- **Kind:** bug
- **Area:** character portrait (upload / save)
- **Slug:** `animated-webp-portrait`
- **Added:** 2026-11-27

Uploading an animated WebP (about 3.4 MB) as the character portrait in the
local version saves it as a single JPEG that appears to be just the first
frame, so the animation is lost. The owner expects an animated WebP portrait
to stay animated after saving.

### B-006 — Flag talent options already known as skills

- **Status:** 💡 idea (2026-11-27)
- **Kind:** improvement
- **Area:** new-discipline modal (talent options)
- **Slug:** `talent-skill-overlap`
- **Added:** 2026-11-27

When adding a discipline, the modal lists the optional talents to choose from,
but a character may already have one of those abilities as a skill. Nothing in
the list says so today, which makes it easy to miss when picking options. The
owner wants the modal to show when a skill matching one of the optional talents
already exists on the character.

### B-007 — Talent targets for custom item effects

- **Status:** 💡 idea (2026-11-27)
- **Kind:** feature
- **Area:** custom item create/edit modal (effects)
- **Slug:** `item-talent-effects`
- **Added:** 2026-11-27

In the custom item create and edit modals, the effect dropdowns offer no way
to pick a talent, so a custom item cannot modify a talent. The owner wants an
effect on a custom item to be able to target a talent and either add to or
reduce that talent's values.

### B-008 — Token report reads the wrong session

- **Status:** 🔨 building (2026-12-26)
- **Kind:** bug
- **Area:** feature workflow tooling (token usage report)
- **Slug:** `token-report-fixes` → [plans/token-report-fixes/](../token-report-fixes/)
- **Added:** 2026-12-03

`tools/token-report.mjs` picks the most recently written session transcript in
the project folder as the workflow's session, and none of the workflows pass
`--session`. If another session in this project writes after the workflow
does, the report totals the wrong session. The `custom-item-builder` report
shows main model `n/a`, which may be an earlier sign of this. Possible fixes are
passing the current session id from the workflows, or keeping only transcripts
with messages after `since`. Design for this and B-009 to B-011, built as one
feature: [plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-009 — Token pricing table out of date

- **Status:** 🔨 building (2026-12-26)
- **Kind:** bug
- **Area:** feature workflow tooling (token usage report)
- **Slug:** `token-report-fixes` → [plans/token-report-fixes/](../token-report-fixes/)
- **Added:** 2026-12-03

`tools/token-pricing.json` (dated 2026-09-25) has no entry for
`claude-haiku-5-5`, so Haiku 5.5 use is counted but not priced and the cost
becomes a lower bound. `claude-fable-5-2` falls back to the `claude-fable-5`
price. The table should be checked against current list prices and missing
models added. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-010 — Token report leads with a misleading total

- **Status:** 🔨 building (2026-12-26)
- **Kind:** improvement
- **Area:** feature workflow tooling (token usage report)
- **Slug:** `token-report-fixes` → [plans/token-report-fixes/](../token-report-fixes/)
- **Added:** 2026-12-03

The "Total tokens" column in `token-usage.md` is about 95% cache reads, which
cost a tenth of normal input, so it overstates how much work a run did. The
estimated cost column is the meaningful figure, and the report should make that
clearer. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-011 — Token report tests use real transcript shape

- **Status:** 🔨 building (2026-12-26)
- **Kind:** improvement
- **Area:** feature workflow tooling (token usage report)
- **Slug:** `token-report-fixes` → [plans/token-report-fixes/](../token-report-fixes/)
- **Added:** 2026-12-03

`tools/token-report.test.js` builds its own made-up transcripts and never reads
one in the shape Claude Code actually writes, including subagent `.meta.json`
files. A change in the transcript format would break the report without any
test failing. A trimmed fixture copied from a real transcript would catch it. Built with B-008; see
[plans/token-report-fixes/design.md](../token-report-fixes/design.md).

### B-012 — Custom items keep the current taxonomy tag

- **Status:** 💡 idea (2026-12-03)
- **Kind:** bug
- **Area:** custom items (save worker, CI fold)
- **Slug:** `custom-items-taxonomy-tag`
- **Added:** 2026-12-03

Each time the CI fold copies `data/custom-items.json` from the `character-data`
branch into `rules/custom-items.json`, it sets the `effectTaxonomy` tag back
from v6 to v3. The existing file on `character-data` still carries v3, and the
fold copies it exactly. The save worker source (`tools/worker/worker.js`) now
creates a new file with v6, but that does not change a file that already exists;
the deployed worker version has not been checked. This has broken two
conformance tests on `dev` twice, fixed by hand in dfe4968 and eaf85f6. This is
TAXONOMY-AUDIT T-032 (Tier 2). The owner wants it fixed permanently so that a
fold no longer changes the tag.

### B-013 — Prefix character portrait file names

- **Status:** 💡 idea (2026-12-03)
- **Kind:** improvement
- **Area:** character portrait (upload / save)
- **Slug:** `char-image-prefix`
- **Added:** 2026-12-03

Uploaded portraits are saved as `data/<id>-<timestamp>.<ext>`, next to the
app's item images (`dagger.png`, `Backpack.png`, …), so you can't tell
character images apart by name. The owner wants character portraits saved
with a common prefix, for example `char-image-`. That way one `.gitignore`
pattern covers all local portraits, and the images that belong to characters
are listed together.

### B-014 — Portrait file names without a timestamp

- **Status:** 💡 idea (2026-12-03)
- **Kind:** improvement
- **Area:** character portrait (upload / save)
- **Slug:** `portrait-file-naming`
- **Added:** 2026-12-03

An uploaded portrait is saved as `data/<id>-<timestamp>.<ext>`, which puts a
long number string in every file name (e.g. `test-char-1795757954630.jpg`).
The owner doesn't want that number. Save the portrait under a plain name based
on the character, and add a number only when an image with that name already
exists. This goes with B-013 (prefixing portrait names) and could be planned
together with it.
