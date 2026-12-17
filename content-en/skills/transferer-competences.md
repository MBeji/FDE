---
id: "transferer-competences"
titre: "Transfer skills"
description: "Builds and carries out the skills transfer plan to the client's team: target skills by role, gaps, pairing and reverse shadowing, evidence of self-sufficiency, progressive withdrawal of the team. Use from industrialisation onwards to prepare it, then up to the handoff."
entrees: ["System documentation and runbook", "Client team appointed to take over", "End-of-mission schedule"]
sorties: ["Skills transfer plan", "Observed evidence of self-sufficiency", "Residual gaps and support plan"]
---

## Mission

Make sure the client's team knows how to operate, steer and evolve the system without us. Build transfers operations and technical evolution; Design transfers the steering of value, adoption and governance. The success criterion is not having trained people: it is having seen the team do it alone.

## When to use it

- During industrialisation: appoint the team that will take over and build the plan.
- After go-live: carry out the transfer.
- When a key member of the client's team changes.

Do not use it to train users in the new way of working: that belongs to [Support the client through change](/skills/accompagner-client).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The people taking over, named, with dedicated time | Yes | Alert the sponsor: without an appointed team, there is nothing to transfer. |
| Up-to-date documentation and runbook | Yes | Complete them in parallel: nothing is transferred on the basis of word of mouth. |
| The end date of the mission | Yes | Have it confirmed: the plan is built backwards from it. |
| Each person's starting level | No | Measure it with an interview and a short exercise. |

## Procedure

1. **List the roles to be held** on the client side after we leave: process owner, operations manager, engineer who evolves agents and prompts, evals lead, business leads, value owner.
2. **Describe for each role the actions to master**, as verbs: diagnose an alert, trigger the kill switch, modify a prompt and replay the evals, add a case to the golden set, read the value dashboard, decide on an increase in autonomy.
3. **Measure the gap** person by person, action by action: never done, done with support, done alone.
4. **Choose the methods.** Few presentations, a lot of practice: pairing on real work, then reverse shadowing, where the client's team does the work and the FDE observes. Workshops serve to understand the why.
5. **Plan backwards** from the end date, with a progressive withdrawal: the FDE does, then does with, then watches others do, then is only on call.
6. **Organise the evidence of self-sufficiency.** The client's team, alone: handles a real or simulated incident, delivers a change through the pipeline, runs a value review, conducts a review of a sample of cases.
7. **Observe and record** each piece of evidence: date, people, what was done unaided, what was missing.
8. **Deal with the remaining gaps**: targeted follow-up, corrected documentation, or a written risk taken to the sponsor.
9. **Transfer the rituals**: value review, incident review, agent governance committee, run by the client before we leave.

## Deliverable

The [Skills transfer plan](/templates/plan-transfert): target roles, skills matrix per person, methods and schedule, evidence of self-sufficiency planned then observed, residual gaps and support agreed after the mission.

## Quality criteria

- Every target role is held by a named person, with a deputy for critical roles.
- Skills are expressed as observable actions.
- The client's team has deployed, diagnosed and evolved the system without the FDE ([ARC-05](/standards#ARC-05)).
- The runbook has been exercised by the client's team ([ARC-04](/standards#ARC-04)).
- Every piece of evidence of self-sufficiency is dated and recorded.
- Residual gaps are written down and accepted by the sponsor.

## Guardrails

- Self-sufficiency is confirmed with the sponsor and the head of the client's team; the FDE does not grant it to themselves.
- Do not declare a skill transferred after seeing it once in a demo.
- Do not do the work in the team's place during a self-sufficiency test: stepping in voids the evidence.
- Do not extend the FDE's presence to make up for a team that has not been appointed: tell the sponsor.

## Connections

- **Upstream**: [Write the documentation](/skills/rediger-documentation).
- **Downstream**: [Organise the handoff](/skills/organiser-passation).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [FDE dependency](/savoir/dependance-fde), [The business-FDE pair](/savoir/binome-metier-fde), [AI-Native operating model](/frameworks/modele-operationnel-cible), [The six capabilities of a successful transformation](/frameworks/rewired-six-capacites), [Design · Build RACI](/raci).
