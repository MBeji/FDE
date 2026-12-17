---
id: "capitaliser-rex"
titre: "Capture lessons learned"
description: "Turns what a mission has learned into reusable knowledge: ongoing collection, lessons-learned workshop, anonymisation, writing of the lessons learned and of the patterns or anti-patterns, contribution of reusable components and revision of the skills used. Use at each gate to capture, and at mission close to report back."
entrees: ["Mission log: decisions, risks, learnings", "Deliverables, value measurements and evaluation reports", "List of the skills used during the mission"]
sorties: ["Anonymised lessons learned, ready for a pull request", "Proposed patterns or anti-patterns", "Skill revision requests"]
---

## Mission

Make sure the next mission starts from what this one has learned. Design and Build capitalise together: the mission's lessons learned, the patterns and anti-patterns it reveals, the reusable components, and the update of the skills that proved wrong or incomplete. A learning left in one FDE's head is lost by the next mission.

## When to use it

- At each gate: note while it is fresh what worked, what failed, what surprised.
- At close: lessons-learned workshop and write-up.
- After a notable incident or failure, without waiting for the end.

Do not use it for the review handed to the client: that belongs to the mission close-out. Lessons learned are addressed to the pool and also say what did not work.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The mission log: decisions, risks, learnings | Yes | Reconstruct it with the pair, gate by gate. |
| The results: measured value, evals, incidents | Yes | Write the lessons learned without figures rather than with assumed figures. |
| Both members of the pair, and if possible an outside peer | Yes | Do not write alone: lessons learned with a single voice are a plea. |
| The list of skills, templates and frameworks used | No | Draw it up by rereading the deliverables. |

## Procedure

1. **Capture as you go.** At each gate, three lines in the log: a decision that mattered, a difficulty, a surprise. This is the raw material; by close, memory has already rewritten the story.
2. **Hold the lessons-learned workshop** at close, with the pair and a peer from the pool: go through the mission phase by phase, and for each ask what you would do again, what you would do differently, what you did not know.
3. **Look for the causes.** Behind each success or difficulty, the condition that made it possible: that is what gets passed on, not the anecdote.
4. **Sort out what is reusable**: a practice that worked and would work elsewhere (pattern), a trap others will fall into (anti-pattern), the full story of a mission (lessons learned), a technical component, a correction to make to a portal resource.
5. **Anonymise.** Remove the name of the client, of people, of products, and any figure that would identify it; keep the sector and the orders of magnitude. Have it reviewed by someone who does not know the client: if they recognise it, start again.
6. **Write the lessons learned** in the portal's format: context, what we did, results, what worked, what we would do differently, key takeaways.
7. **Write the patterns and anti-patterns** the mission reveals, one per sheet, in their format.
8. **Revise the skills used.** For each: was the procedure right, what was missing, which guardrail would have prevented an error? Each gap becomes a change request, handled with [Create or update a skill](/skills/creer-skill). An activity carried out without a skill becomes a skill to create.
9. **Contribute the reusable components** (tools, generic prompts, synthetic evaluation sets, scripts), cleaned of all client data.
10. **Submit** through a pull request and present to the pool in peer review.

## Deliverable

1. The anonymised lessons learned, based on [Mission lessons learned](/templates/rex-mission), ready for a pull request into field knowledge.
2. The proposed pattern or anti-pattern sheets.
3. The list of revision requests: skills, templates, frameworks, with the finding behind each.
4. The reusable components contributed, with their notes.

## Quality criteria

- The lessons learned say what did not work and what would be done differently, not only the successes.
- No client, person or product name; no identifying figure.
- Every lesson is linked to a condition or a cause, not to an anecdote.
- The figures quoted come from the mission's measurements.
- Every skill used has been reviewed, and the gaps have been filed.
- A peer from outside the mission has reviewed it.

## Guardrails

- Nothing confidential leaves the mission: when in doubt about a piece of information, leave it out. The contract's confidentiality commitments take precedence.
- No real client data in a component contributed to the pool.
- Publication goes through a reviewed pull request: an agent prepares the lessons learned, the pair validates them, a peer approves them.
- The lessons learned do not judge people, neither at the client nor in the team.

## Connections

- **Upstream**: [Organise the handoff](/skills/organiser-passation), [Measure the value delivered](/skills/mesurer-valeur).
- **Downstream**: [Create or update a skill](/skills/creer-skill).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [Capitalising: turning field work into shared knowledge](/guides/capitaliser), [Field knowledge](/savoir), [Contributing to field knowledge](/savoir/contribuer), [Governance of the skills library](/skills/gouvernance).
