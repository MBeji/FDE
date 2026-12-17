---
id: "raci-augmente"
titre: "Augmented RACI"
resume: "Extend the RACI matrix to agents: an agent can carry out an activity, never be accountable for it. Every activity keeps a named human who is accountable."
origine: "In-house"
---

## In short

The RACI matrix gives each activity one or more **R** (responsible: does the work), a single **A** (accountable for the result), some **C** (consulted) and some **I** (informed). The augmented RACI adds agents as columns, with one non-negotiable rule: **an agent can be R, never A**. Accountability stays human, named and single.

For an FDE, it is the fastest way to make accountability gaps visible. When an agent sends a wrong message to a customer, the question “who is accountable?” must have an answer before go-live, not during the crisis.

## When to use it

- In [Reinvent](/methode/reinventer), once the target process is drawn and the autonomy levels sketched out.
- Before any extension of autonomy, to check that the A agrees and is equipped.
- In an incident review, to check that the matrix was followed.

Do not use it to describe an agent's detailed behaviour: that is the job of the agent sheet.

## How to apply it

1. **List the activities of the target process**, at the level of a decision or an action, not a whole step. Separate build activities (modifying a prompt, adding a tool) from operations activities.
2. **Put humans and agents in columns.** Humans by role, and a name for each role.
3. **Assign the Rs.** An agent that is R works at the autonomy level shown in the cell (for example R L3). An L2 activity has two Rs: the agent prepares, the human approves and triggers.
4. **Assign a single A, always human.** Question: “If the result is wrong, who explains it to the customer, the committee, the regulator?” That person is A.
5. **Check the four construction rules.**
   - One A and only one per row, human and named.
   - Every agent that is R has a human supervising it, in real time or by sampling.
   - The A has the means to exercise their accountability: traces, dashboard, the right to stop.
   - Activities that modify an agent have their own A, distinct from the operations one if necessary.
6. **Have the matrix signed** by the As, then record it in the agent registry.

## Example

Augmented RACI for the Voxalis incident flow (extract). Q: Qualification Agent; D: Diagnostic Agent; Rs: Resolution Agent; Cm: Communication Agent; CS: case supervisor; T2: tier-2 expert; OW: agent owner; AO: AgentOps; SL: Sophie Lambert.

| Activity | Q | D | Rs | Cm | CS | T2 | OW | AO | SL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qualify and route a ticket | R L4 | | | | A | | C | I | |
| Diagnose an incident | | R L3 | | | A | C | | | |
| Run a low-risk catalogue action | | | R L3 | | A | | I | I | |
| Run an off-catalogue action | | | R L2 | | R, A | C | | | |
| Send a status message | | | | R L3 | A | | | | |
| Propose a commercial gesture | | | | R L2 | R | | | | A |
| Handle a case in the expert lane | | R | R | | I | R, A | | | |
| Modify an agent's prompt or catalogue | | | | | C | C | A | R | I |
| Stop an agent in the event of an anomaly | | | | | R | | A | R | I |

Two decisions followed from this matrix. The commercial gesture stays under Sophie Lambert's accountability, hence the Communication Agent's L2 level on this point. And the case supervisor gets an immediate right to stop, without waiting for AgentOps: the A must be able to act.

## Pitfalls to avoid

- **Putting an agent as A**, or writing “the system” as A. Countermeasure: reject the matrix as long as a row has no named human A.
- **An A without the means.** The supervisor is accountable for cases they cannot see. Countermeasure: check traces, dashboard and right to stop for each A.
- **Several As.** “The business and IT” are accountable together, so nobody is. Countermeasure: a single A, the others as C.
- **Forgetting modification activities.** Countermeasure: one row per type of change to an agent.
- **A frozen matrix.** Countermeasure: update it at every extension of autonomy.

## Going further

- To draw the approval points in the flow: [augmented BPMN](/frameworks/bpmn-agentique)
- Template: [human-agent matrix](/templates/matrice-humain-agent)
- Frameworks: [AI-Native operating model](/frameworks/modele-operationnel-cible), [human-agent collaboration](/frameworks/collaboration-humain-agent), [autonomy levels](/frameworks/niveaux-autonomie)
- Template: [agent sheet](/templates/fiche-agent)
- Field knowledge: [the forgotten human](/savoir/humain-oublie), [progressive autonomy](/savoir/autonomie-progressive)
