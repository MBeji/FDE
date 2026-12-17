---
id: "capitaliser"
titre: "Capitalising: turning field work into shared knowledge"
resume: "Capture during the mission what will serve the next ones, put it in the right format (lessons learned, pattern, anti-pattern, template improvement), anonymise it and publish it through a peer-reviewed pull request."
duree: "9 min"
---

## The goal

A FDE who was not on the mission can, in ten minutes of reading, avoid a mistake the team paid for or reuse a practice that worked. In practice, every mission leaves the portal at least one lessons-learned page, one or two patterns or anti-patterns, and improved templates. Capitalising means opening a pull request in the `content/` folder: whatever stays in an end-of-mission deck or in the team's memory is lost at the next assignment.

## Capture as you go

Lessons learned written at the end of the mission tell a linear success story: memory has erased the detours, and the team has already moved on. The material has to be captured while it is fresh.

| Moment | What to note | Where |
| --- | --- | --- |
| Every Friday, 15 minutes | Three lines: what surprised us, what we would do again, what we would avoid | Mission log |
| At every gate (G0 to G7) | One structural decision and its rationale; a template we had to bend | [ADR](/templates/adr), note on the template |
| At every incident | Cause, detection, fix, test case added | [RAID log](/templates/registre-raid) |
| At every “we should have” | A candidate anti-pattern, dated | Mission log |
| At the end of the mission | The lessons learned, assembled from the log | [Mission lessons learned](/templates/rex-mission) |

Test: could someone who was not there write the lessons learned from the log? If not, the log is too thin.

Three entries from the Voxalis mission log, and what they become.

| Log entry | Proposed contribution |
| --- | --- |
| Diagnosis: “35% of the knowledge base is out of date. The documentation review should have started here, not at design.” | A check line in the [data and information system review](/templates/revue-donnees-si) template |
| Prototype: “A single agent with nine tools: diagnostic accuracy drops from 91% to 84%. Split diagnosis and resolution.” | A worked example with figures for [Do you need an agent?](/frameworks/faut-il-un-agent) |
| Pilot, W24: “Duplicate customer messages. The write tool was not idempotent.” | An “idempotency” field in the [tool specification](/templates/specification-outil) |

## Choose the format

| Format | Answers the question | Acceptance criterion |
| --- | --- | --- |
| Lessons learned (400 to 800 words) | What happened, and what would we do differently? | The “what we would do differently” section contains something uncomfortable |
| Pattern (300 to 500 words) | Which practice should be repeated, and in what context? | Observed in at least two contexts; limits written down |
| Anti-pattern (300 to 500 words) | Which trap should be recognised before falling into it? | Symptoms observable from the outside; a workable way out |
| Template improvement | What had to be added or bent for the template to be useful? | Minimal change; the filled-in example stays consistent with the [running case](/guides/cas-fil-rouge) |

Two rules. An observation made once lives in a lessons-learned page; it becomes a pattern once it has been seen twice. And before creating a page, look for the one that already exists: completing beats duplicating. Reusable technical assets (tool specifications, LLM judge rubrics, evaluation harnesses) belong in the [agent factory](/frameworks/usine-agents), not in a field knowledge page.

The final filter: after reading it, will a peer on a mission do something differently on Monday?

## Anonymise

Removing the client's name is not enough: a sector, a size, a city and a date identify just as surely.

| Remove | Replace with |
| --- | --- |
| Name of the client, the people, internal products | Coarse-grained sector, roles (“the sponsor”, “the CISO”) |
| Exact figures: customers, headcount, revenue, volumes | Ratios and orders of magnitude |
| Places and precise dates | “A regional site”, date as YYYY-MM |
| Excerpts of prompts, tickets, data, screenshots | Rewritten examples |

Before: “On the Nantes site, MTTR fell from 31 h to 14.5 h in eight weeks.” After: “On a regional site of a telecoms operator, resolution time was halved over an eight-week pilot.”

Check the confidentiality clause of the contract and have the mission lead approve the text before opening the pull request. Voxalis is a fictitious client: that is what allows the portal to describe it in detail. Real lessons learned follow the level of anonymisation of [this example](/savoir/rex-exemple-assurance-sinistres).

## Contribute through a pull request

1. Create a branch in the portal repository.
2. Add or edit the file in `content/savoir/`, `content/templates/`, `content/frameworks/` or `content/guides/`. The file name is its `id`; the front matter and sections follow `content/README.md`.
3. Run `npm run content`: validation checks required fields, allowed values and internal links.
4. Open the pull request with the description below and ask for two reviewers.
5. Address the feedback. Once merged, the page is published at the next deployment.

```markdown
## What this contribution brings
## Where it comes from
Anonymised sector, phase, number of contexts in which it was observed.
## What the reader will do differently
## Checks
- [ ] Anonymisation approved by the mission lead
- [ ] `npm run content` passes
- [ ] No duplicate of an existing page
```

## Get peer review

Two reviewers: one who knows the subject and checks accuracy, one who does not and checks that the page stands on its own. Their rubric:

- **Accurate**: verifiable facts, no invented figures, each framework credited to its author.
- **Useful**: the reader knows what to do, in what order, and when not to do it.
- **Anonymous**: no re-identification possible by cross-checking.
- **No duplicate**, and in line with the editorial guidelines.

The reviewer suggests rewordings, not a mere approval. A pull request still unreviewed after a week is handled at the next ritual.

## Run the pool's rituals

| Ritual | Frequency | Content |
| --- | --- | --- |
| Knowledge review | Every two weeks, 45 minutes | One mission presents one thing it learned in ten minutes; the group decides the format, an author and a date |
| Mission clinic | On request | A lead lays out a difficulty, peers challenge it (see [Turning a mission around](/guides/redresser-mission)) |
| End-of-mission lessons learned | Within three weeks of the end | One hour with the team and an outside peer; the lessons learned are published straight after |
| Portal review | Every quarter | Outdated pages removed, duplicates merged, gaps identified |

Put capitalisation time in the [mission plan](/templates/plan-de-mission) from framing onwards: without a budget, it comes after everything else. On the client side, the same material feeds the [transfer plan](/templates/plan-transfert): the ADRs and the log are its memory too.

## Common mistakes

- **Writing everything at the end.** You get a success story, without the detours that teach.
- **Capitalising in slide decks.** Impossible to find, never reviewed, never updated.
- **Turning a single case into a pattern.** A practice seen once is an anecdote.
- **Anonymising by removing only the name.** Cross-checking does the rest.
- **Waiting for the perfect page.** A merged 300-word anti-pattern beats a long draft that is never published.
- **Letting the lead write alone.** Those who lived through the incident write it up better.

## Checklist

- [ ] The mission log has been kept every week since framing.
- [ ] Every gate and every incident has left a usable trace.
- [ ] The chosen format matches the material: lessons learned, pattern, anti-pattern or template improvement.
- [ ] A pattern rests on at least two contexts.
- [ ] The text is anonymised against cross-checking and approved by the mission lead.
- [ ] `npm run content` passes with no errors.
- [ ] The pull request has two reviewers, one of them from outside the subject.
- [ ] The end-of-mission lessons learned are published within three weeks.
- [ ] Capitalisation time is in the mission plan.
