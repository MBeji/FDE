---
id: "usine-agents"
titre: "The agent factory"
resume: "Move from a few handcrafted agents to an industrial capability: reusable components, a paved road, a catalogue, a platform team and go-live criteria."
origine: "In-house"
---

## In short

The first agent is expensive because everything has to be built. The tenth should cost only a fraction, provided that what was built can be reused. The agent factory is the set-up that makes this possible: shared components, a paved road from idea to production, a catalogue of what exists, a team that maintains it and the same go-live criteria for everyone.

Our position is clear: **the factory is built after two or three agents are in production, never before.** It is by industrialising the first ones that you learn what deserves to be shared.

## When to use it

- When two or three agents are running in production and other teams are asking for them.
- When you see the same building block built twice (connector, evaluator, dashboard).
- In [Sustain](/methode/perenniser), so that the client can multiply agents without the FDEs.

Do not use it before the first agent is in production: you would be building a platform with no use, the most expensive [anti-pattern](/savoir/plateforme-avant-usages) of scaling up.

## How to apply it

### 1. Inventory what has been repeated

Review the existing agents and list the building blocks built several times or bound to be. Share only what has already been used at least twice.

| Reusable component | Content |
| --- | --- |
| Tools | MCP servers to the client's systems, with rights and logging |
| Knowledge | Indexing, search, source freshness rules |
| Evaluation | Eval harness, standard evaluators, golden set management |
| Observability | Tracing, dashboards for quality, cost, latency, escalations |
| Security | Input and output filters, baseline adversarial sets |
| Experience | Supervision console components: validation, taking back control |

### 2. Lay the paved road

A standard, tooled path that any team can follow: project template, mandatory golden set, risk analysis, shadow mode, go-live criteria. The paved road does not forbid leaving it; it makes the right path easier than the wrong one.

### 3. Open the catalogue

Publish what exists: agents in production, available tools, knowledge sources, with their owner and their level of maturity. The catalogue is built on the [agent registry](/templates/registre-agents).

### 4. Set up the platform team

A small product team that treats the business teams as its customers: it maintains the components, supports new agents, measures time to production. It does not build the agents in the business teams' place.

### 5. Set the go-live criteria

The same for everyone: eval thresholds met, risk analysis validated, agent owner named, runbook written, cost per case estimated, entry in the registry. Make the review proportionate to the risk (see [AI governance](/frameworks/gouvernance-ia)).

### 6. Measure the factory

Lead time from idea to production, share of reused components, cost of building an agent, number of agents per platform team.

## Example

Voxalis did not build a factory during the mission: it would have come before the use cases. At handover in W39, six agents are running (the Orchestrator and five specialists). The capitalisation review identifies three candidates for sharing: the MCP gateway and its nine tools, the eval harness, the supervision console. The AI governance committee then sets the rule: the second domain (for example SME billing) will reuse these three building blocks and follow the same paved road. The 3-FTE AgentOps team forms the core of the future platform team.

## Pitfalls to avoid

- **Building the factory first.** Countermeasure: two or three agents in production before any sharing.
- **Turning the platform team into a bottleneck.** If it builds every agent, it becomes the queue. Countermeasure: it provides the tooling, the product teams build.
- **A paved road that is too heavy.** Teams go around it. Countermeasure: a review proportionate to the risk, and a fast track for read-only agents.
- **A catalogue nobody maintains.** Countermeasure: entry in the registry is a condition for go-live.

## Going further

- Frameworks: [reference architecture](/frameworks/architecture-reference), [AgentOps](/frameworks/agentops), [AI governance](/frameworks/gouvernance-ia), [target operating model](/frameworks/modele-operationnel-cible)
- Template: [agent registry](/templates/registre-agents)
- Field knowledge: [platform before use cases](/savoir/plateforme-avant-usages), [a lighthouse first](/savoir/lighthouse-d-abord)
- Reference: platform engineering and “paved road” practices from software engineering.
