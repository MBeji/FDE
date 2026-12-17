---
id: "concevoir-processus-cible"
titre: "Design the target process"
description: "Rebuilds a process from the expected outcome, decides the fate of each step (eliminate, re-engineer, automate, agentify), allocates the work between humans and agents with an autonomy level, and has the front line put the target to the test. Use when a bet is selected and before any technical design."
entrees: ["As-is process sheet and quantified baseline", "Bet selected in the portfolio", "Process owner and front-line experts"]
sorties: ["Target process validated by the business", "Human-agent responsibility matrix", "Segments to specify for the build"]
---

## Mission

Design the process you want, rather than adding agents to the one you have. The skill helps the FDE Design start again from the outcome, sort each step and allocate the work between humans and agents. Automating the as-is freezes its defects: the value comes from the redesigned flow.

## When to use it

- A bet in the portfolio is selected and its baseline is known.
- A pilot shows that the target does not hold up on the front line: it is reworked.

Do not use it to simply tool up an isolated task with no change to the flow. Without a diagnosis of the real process, go back through [Diagnose the existing process](/skills/diagnostiquer-processus).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The real process: steps, volumes, lead times, rework | Yes | Stop: you would be redesigning the theoretical procedure. |
| The outcome the process's customer expects | Yes | Have the process owner state it. |
| The process owner, available | Yes | Alert the sponsor: no target without them. |
| Real cases, including exceptions | No | Collect them before the front-line test. |
| Regulatory and internal control constraints | No | Ask compliance before removing a control. |

## Procedure

1. **Start again from the outcome.** Write down what the process must produce, for whom, at what level of quality and lead time. Forget the current steps for a moment.
2. **Put each existing step through the grid**, in order: does it add value, if not eliminate it; does the delay come from the organisation, then re-engineer first; is the rule stable and are the inputs structured, then automate deterministically; does it require interpretation within a bounded frame, then agentify; otherwise the step stays human, and you give it tools.
3. **Rebuild the flow.** Draw the nominal path, then the lanes: autonomous lane with no intervention, assisted lane, expert lane. Aim for a large share of cases to take the shortest lane.
4. **Allocate humans and agents** step by step: who performs, who approves, who checks. Set a starting autonomy level for each step entrusted to an agent, low, with the evidence that will allow it to be raised. The FDE Build says what the evaluations will be able to prove.
5. **Handle the exceptions.** List the cases off the nominal path, their frequency, their handling, and the point where a human takes over with the full context.
6. **Measure the target** against the as-is: lead time, cost, quality, supervision workload created. A target that shifts work to supervision without reducing it must be revisited.
7. **Test it with the front line.** Run the target on ten to twenty real cases with the people who do the work. Note every place where it breaks.
8. **Set out the trajectory**: transition steps, prerequisites, what changes for each role.
9. **Have it validated** by the process owner, who takes the target to gate G3.

## Deliverable

The [AI-Native target process](/templates/processus-cible-ai-native): target outcome, design principles, target flow, lanes, target steps, before-and-after comparison, indicators, exceptions, prerequisites, trajectory, testing. With the [Human-agent responsibility matrix](/templates/matrice-humain-agent) and, if the organisation changes, the [Target operating model](/templates/modele-operationnel-cible).

## Quality criteria

- The target starts from the outcome, not from the list of current steps.
- Every step has a fate justified by the grid.
- Every step entrusted to an agent has an autonomy level, a human check and a condition for raising it.
- Exceptions are listed with their human takeover point.
- The target has been run on real cases with the front line.
- The expected gain is quantified against the baseline, supervision included.

## Guardrails

- The target is validated by the process owner: it is their process, not the FDE's.
- Remove no regulatory or internal control without written agreement from compliance.
- Anything affecting work organisation and jobs goes through the managers and the appropriate bodies, not through the skill.
- Do not promise an autonomy level the FDE Build cannot prove.

## Connections

- **Upstream**: [Diagnose the existing process](/skills/diagnostiquer-processus), [Prioritise the use cases](/skills/prioriser-cas-usage).
- **Downstream**: [Write the specifications](/skills/rediger-specifications), [Support the client through change](/skills/accompagner-client).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Zero-based reinvention](/frameworks/reinvention-zero-base), [Eliminate, re-engineer, automate or agentify: the decision grid](/frameworks/eliminer-automatiser-agentifier), [Augmented BPMN for agentic processes](/frameworks/bpmn-agentique), [Designing human-agent collaboration](/frameworks/collaboration-humain-agent), [Agent autonomy levels](/frameworks/niveaux-autonomie), [Redesigning a process as AI-Native](/guides/repenser-un-processus), [Automating the as-is](/savoir/automatiser-l-existant), the [Process redesign](/outils/redesign-processus) tool.
