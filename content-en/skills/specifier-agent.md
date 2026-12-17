---
id: "specifier-agent"
titre: "Specify an agent"
description: "Writes the sheet for an AI agent: mission, scope, tools, autonomy level per tool, guardrails, escalation conditions and success criteria. Use when a use case is confirmed as needing an agent and before writing the first prompt; one sheet per agent, including within a multi-agent system."
entrees: ["Specifications of the process segment entrusted to the agent", "Technical architecture and inventory of accessible systems", "Human-agent matrix validated by the business"]
sorties: ["Approved agent sheet", "List of tools to specify", "Failure modes to cover in the evaluation"]
---

## Mission

Describe an agent the way you would describe a job: what it must achieve, with what means, within what limits, and how its work is judged. The agent sheet is the contract between the business, which validates the mission and the limits; engineering, which builds; security, which validates the permissions; and operations, which will run it. It is written before the system prompt, never after.

## When to use it

- A use case is placed on rung 4 or 5 of the solution ladder (agent or multi-agent system) and the target process is validated.
- An existing agent changes scope, gets a new tool or has its autonomy raised: the sheet is updated before the code.

Do not use it if a rule, a single model call or a workflow is enough: go back through [Do you need an agent?](/frameworks/faut-il-un-agent). For interactions between several agents, the sheet is not enough: it complements the document produced by [Design the technical architecture](/skills/concevoir-architecture-technique).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The process segment entrusted to the agent, with its business rules | Yes | Stop: refer back to [Write the specifications](/skills/rediger-specifications). |
| The agent's business owner, named | Yes | Ask the FDE Design; no sheet without an owner. |
| The accessible systems and data, with their permissions | Yes | List the assumed access and mark it `[TO BE CONFIRMED]`. |
| The human-agent matrix of the target process | No | Propose a cautious autonomy level (L2) and have it decided. |
| Real cases, including difficult ones | No | Ask the business for them: they will feed the failure modes. |

## Procedure

1. **Write the mission in one sentence**: action verb, outcome produced, beneficiary. If it does not fit in one sentence, the agent is too broad: split it.
2. **Set the success criteria** with the business owner: two to four measures linked to a process indicator, each with its threshold.
3. **Bound the scope.** List what the agent handles, then, more importantly, what it does not do. This list prevents most incidents.
4. **Inventory the tools.** For each: what it reads or writes, the target system, the risk level (read, reversible write, irreversible write), the owner. Expose no tool the mission does not need.
5. **Set autonomy tool by tool**, from L1 to L4, never globally. Every tool that writes carries an explicit approval rule. Start low: autonomy is raised on evidence.
6. **Write the escalation conditions** to a human in testable form: confidence threshold, amount, case type, number of steps exceeded. Specify to whom, through which channel, with what context passed on.
7. **Describe the context and the memory**: what the agent receives for each case, what it retrieves, what it is not allowed to retain.
8. **Bound the execution**: maximum number of steps and tool calls, duration and cost per case, and what happens when a bound is exceeded.
9. **List the failure modes**: for each, how it is detected and what happens. Each mode becomes a case in the golden set.
10. **Have it reviewed**: the mission and the limits by the business owner, the permissions by security, operability by the team that will run it.

## Deliverable

The portal's [Agent sheet](/templates/fiche-agent), complete: mission and success criteria, scope and exclusions, tools and risk levels, autonomy per tool, escalation, context and memory, execution bounds, failure modes, owners. The [Agent Designer](/outils/agent-designer) tool generates its skeleton. Appended: the list of tools to detail with the [Tool specification](/templates/specification-outil).

## Quality criteria

- The mission fits in one sentence and names an outcome, not an activity.
- Every success criterion is measurable and linked to a business indicator.
- Every tool has an owner, a risk level and an approval rule.
- Autonomy is set per tool; no irreversible-write tool above L2 without a written decision.
- The escalation conditions are testable, not phrased as “if necessary”.
- Every failure mode has a detection and a countermeasure.
- The sheet complies with standards [AGT-01](/standards#AGT-01), [AGT-03](/standards#AGT-03), [AGT-04](/standards#AGT-04) and [AGT-07](/standards#AGT-07).

## Guardrails

- The sheet is approved by the business owner and by the FDE Build before any build: no approval, no prompt, no code.
- Never give the agent its designer's permissions: its own identity, least privilege.
- Do not propose an autonomy level the evaluation will not be able to prove; when in doubt, go down one level.
- Any processing of personal data or any decision with an effect on a person is flagged to the FDE Design, who refers it to the client's DPO.
- Do not invent business rules: anything not in the specifications is a question for the business.

## Connections

- **Upstream**: [Write the specifications](/skills/rediger-specifications), [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Downstream**: [Analyse risks and set guardrails](/skills/analyser-risques-garde-fous), [Write an agent's system prompt](/skills/ecrire-system-prompt), [Define the test strategy](/skills/definir-strategie-tests).
- **Workflow**: [Design the solution](/skills/workflows/concevoir-la-solution).
- **Resources**: [Designing an agent from A to Z](/guides/concevoir-un-agent), [Anatomy of an agent](/frameworks/anatomie-agent), [Agent autonomy levels](/frameworks/niveaux-autonomie), [Designing an agent's tools](/frameworks/conception-outils), [Design · Build RACI](/raci).
