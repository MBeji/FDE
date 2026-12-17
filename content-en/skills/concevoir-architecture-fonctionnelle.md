---
id: "concevoir-architecture-fonctionnelle"
titre: "Design the functional architecture"
description: "Splits the solution into functional blocks, actors, flows and data objects, independently of technology, and states for each block whether it belongs to a human, a rule, a workflow or an agent. Use when the specifications exist and before choosing components and technologies."
entrees: ["Design cards for the segments", "Target process and human-agent matrix", "Existing application map"]
sorties: ["Functional architecture", "Traceability matrix from specifications to blocks", "Interfaces with existing systems to detail"]
---

## Mission

Set the split of the solution before talking about technology: which blocks, who does what, what information flows. Design guarantees that the split is faithful to the target process; Build answers for the consistency of the blocks and interfaces. It is the plan the business can review and engineering can build.

## When to use it

- The specifications for the first segments are signed.
- A new segment or a new use case is added to the system.
- Two teams are building in parallel and must agree on the boundaries.

Do not use it to choose components: that is [Design the technical architecture](/skills/concevoir-architecture-technique). For a simple automation of a single step, a diagram in the design card is enough.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The design cards: outcomes, rules, decision rights | Yes | Go back through writing the specifications. |
| The target process and its lanes | Yes | Stop. |
| The map of existing applications | No | Take it from the data and information system review. |
| Known non-functional requirements | No | List them as questions for the technical architecture. |

## Procedure

1. **List the actors.** Human roles, planned agents, existing systems, third parties. For each: what it triggers, what it receives, what it decides.
2. **Identify the functions.** From the steps of the target process, group what serves the same outcome into blocks: a block has one responsibility, inputs and outputs.
3. **Qualify each block** on the solution ladder: tool-assisted human task, rule, model call, workflow, agent. Choose the lowest rung that is enough and note why. Spot the cross-cutting blocks: data access, control and approval, traceability, supervision.
4. **Trace the flows.** For each lane of the process, draw the sequence of blocks and the information that passes from one to the next. Mark the human approval points and the takeover points.
5. **Describe the data objects**: the business objects handled, their system of record, who creates them, who changes them, what must be kept to reconstruct a decision.
6. **Set the boundaries with existing systems.** What the solution reads, what it writes, in which system, and what remains the master. A piece of data has a single system of record.
7. **Check coverage.** Draw up the matrix: every rule and every acceptance criterion in the specifications is carried by a block; every block serves at least one specification. An orphan block is removed.
8. **Test it on cases.** Run three real cases, including one exception, through the blocks. Fix the places where information is missing.
9. **Have it reviewed** by the process owner for faithfulness, by the FDE Build for buildability.

## Deliverable

1. Map of the actors and their responsibilities.
2. Diagram of the functional blocks, with the solution level of each.
3. Flows by process lane, with approval and takeover points marked.
4. Data objects and systems of record.
5. Interfaces with existing systems: direction, content, frequency.
6. Traceability matrix from specifications to blocks.
7. Open questions for the technical architecture.

These elements feed the “Context and objectives”, “Requirements” and “Topology” sections of the [Multi-agent system architecture document](/templates/dossier-architecture-multi-agents).

## Quality criteria

- No product or technology names in the document.
- Every block has a single responsibility, inputs and outputs.
- The solution level of every block is justified, in line with [ARC-06](/standards#ARC-06).
- Every specification is covered, and no block is an orphan.
- Every data object has a single system of record.
- All the human approval points of the target process appear on the flows.

## Guardrails

- The process owner validates faithfulness to the target; the FDE Build validates the split: neither validates alone.
- Do not add an agent to orchestrate other agents as long as a workflow is enough to chain them.
- Do not move a human decision to an automated block without going back through the human-agent matrix and its owner.
- An unsettled question stays an open, visible question rather than an implicit choice.

## Connections

- **Upstream**: [Write the specifications](/skills/rediger-specifications).
- **Downstream**: [Design the technical architecture](/skills/concevoir-architecture-technique), [Decide on a technology choice](/skills/arbitrer-choix-technologiques).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Reference architecture for an agentic system](/frameworks/architecture-reference), [Process architecture: locating the scope](/frameworks/architecture-processus), [Multi-agent topologies](/frameworks/topologies-multi-agents), [Do you need an agent? The solution ladder](/frameworks/faut-il-un-agent), [Premature multi-agent](/savoir/multi-agents-premature).
