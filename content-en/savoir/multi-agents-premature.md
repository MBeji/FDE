---
id: "multi-agents-premature"
titre: "Premature multi-agent"
resume: "Splitting a system into several agents before proving that a single agent, or a workflow, is not enough. You pay the coordination complexity without reaping the benefit."
secteur: ""
---

## Symptoms

- The architecture diagram shows six agents before the first case has been handled end to end.
- Agents are split along the org chart (one agent per department) or by human analogy (“a planner agent, a critic agent, a writer agent”), not by technical constraint.
- Several agents share the same tools and the same context; their boundaries are blurred.
- A large share of the exchanges between agents is spent passing information to each other.
- An error cannot be attributed: nobody knows which agent misunderstood what.
- Cost and latency per case are a multiple of what a single call would cost.

## Why it happens

- **Multi-agent is seen as the next level up**, and therefore as the default target of an AI-Native mission.
- **Splitting is reassuring**: each agent looks simple and testable in isolation. The complexity moves into coordination, where it is less visible.
- **Nobody tried anything simpler.** No single-agent version, no code-driven workflow, so no point of comparison.
- **The vocabulary of public demos** pushes towards spectacular architectures.

## Consequences

Every handoff between agents loses context and adds a point of failure. Evaluation becomes hard: each agent and the system as a whole must be evaluated. Debugging, observability and security get more complicated (more tools, more permissions, more injection surface). The project falls behind on a problem of its own making.

## How to get out of it

1. **Build a single-agent version** (or a workflow) on the same golden set and compare: quality, cost, latency.
2. **Merge the agents that share tools and context.**
3. **Keep a split only if it is justified** by a named constraint: different permissions, different autonomy levels, context too large for a single agent, useful parallelisation.
4. **Record every split you keep in an [ADR](/templates/adr).**

## How to avoid it

- Climb the [solution ladder](/frameworks/faut-il-un-agent) one rung at a time: rule, single call, workflow, agent, multi-agent. Rung 5 has to be justified.
- Start with a single-agent [vertical slice](/savoir/tranche-verticale). At Voxalis, the prototype covered a single reason end to end before the full design.
- Base every agent boundary on a difference in permissions or autonomy. In Augmented Support, the Diagnostic agent is read-only, the Resolution agent only executes the remediation catalogue, and the Communication agent drops to L2 for any commercial gesture: the split follows risk levels, not the org chart.
- Choose the topology with the [multi-agent topologies](/frameworks/topologies-multi-agents) and document it in the [architecture dossier](/templates/dossier-architecture-multi-agents).

See also: [agentic patterns](/frameworks/patterns-agentiques), [agents everywhere](/savoir/agent-partout), [designing an agent](/guides/concevoir-un-agent).
