---
id: "architecture-reference"
titre: "Reference architecture for an agentic system"
resume: "Eight decoupled layers, from the interface to the model, to design an agent system that can be reused, observed and outlive a change of model."
origine: "In-house"
---

## In short

An agent in production is not a prompt plugged into a model: it is a stack of eight layers, each with its own responsibility and owner. The reference architecture is a grid for forgetting nothing and for putting each decision in the right place. Three principles govern it: **decouple** (one layer changes without breaking the others), **reuse** (tools, knowledge and observability serve every agent), **depend on no model** (the model is a replaceable component behind a gateway).

For an FDE, it is also the best defence against the prototype that never scales: whatever has no layer at design time ends up hard-coded in a prompt.

## When to use it

- In the [Design](/methode/concevoir) phase, to structure the [architecture dossier](/templates/dossier-architecture-multi-agents) and the review with the IT department.
- In the [Industrialise](/methode/industrialiser) phase, to identify what must become shared before the second agent.
- When reviewing an existing prototype: every missing layer is a named debt.

Do not impose it in full on a four-week prototype: stub the model gateway and governance layers there, but name them.

## How to apply it

### 1. Place each component in its layer

| Layer | Responsibility | Question to ask |
| --- | --- | --- |
| Experience | Customer channels, human supervision console | Where does the human see, validate, take back control? |
| Orchestration | Case state, routing, escalations, retries | Who holds the plan and the state if an agent goes down? |
| Agents | Instructions, reasoning, choice of tools | Does each agent have a distinct scope and distinct rights? |
| Tool gateway (MCP) | Controlled exposure of the information system, rights, logging | Which tools write, with what authorisation? |
| Knowledge and data | Document base, search, memory, business data | Who guarantees the freshness of the sources? |
| Model gateway | Routing between models, quotas, cache, failover | Can we change model without touching the agents? |
| Observability and evaluation | Traces, metrics, continuous evals | Can we replay and explain any case? |
| Security and governance | Identities, filters, registry, policies | Who authorises a service launch, who pulls the plug? |

### 2. Draw the flows and the trust boundaries

```mermaid
flowchart TD
  X["Experience: channels and supervision"] --> O["Orchestration"]
  O --> A["Specialised agents"]
  A --> T["MCP tool gateway"]
  A --> K["Knowledge and data"]
  A --> M["Model gateway"]
  T --> SI["Client systems"]
  OBS["Observability and evaluation"] -.-> O
  OBS -.-> A
  SEC["Security and governance"] -.-> T
  SEC -.-> M
```

Mark every boundary where untrusted data enters (customer text, web page, document) and every tool that writes.

### 3. Check the three principles

1. **Decoupling**: an agent never calls a business API directly, always through the tool gateway.
2. **Reuse**: a tool, a knowledge source, a dashboard serve several agents.
3. **Model independence**: the evals run on at least two models before go-live.

### 4. Record the structuring choices

One [ADR](/templates/adr) per decision: topology, tool protocol, memory strategy, model hosting.

## Example

At Voxalis, Augmented Support maps out as follows: the advisors' supervision console (experience); the Case Orchestrator (orchestration); five specialised agents; an MCP gateway exposing nine tools, three of which write (`crm.mettre_a_jour_ticket`, `reseau.executer_action`, `client.envoyer_message`); the knowledge base of 2,300 articles, cleaned of its 35% out-of-date content; a model gateway that routes qualification to a lightweight model; tracing and the Quality Agent that feeds the evals; the agent registry and the governance committee.

Of six applications, four exposed APIs: the other two were wrapped behind the gateway, which spared the agents any dependency on their interface.

## Pitfalls to avoid

- **Coding system access into the agents.** Each agent reinvents authentication and logging. Countermeasure: a tool gateway from the first agent.
- **Tying the system to one model.** The day the model changes its price or behaviour, everything has to be redone. Countermeasure: a model gateway and multi-model evals.
- **Forgetting the experience layer.** A system without a supervision console cannot be adopted. Countermeasure: design the supervisor's screen at the same time as the orchestration.
- **Building the platform before the use cases.** Eight complete layers for a single agent is six months lost. Countermeasure: see [the anti-pattern](/savoir/plateforme-avant-usages) and the [agent factory](/frameworks/usine-agents).

## Going further

- Frameworks: [multi-agent topologies](/frameworks/topologies-multi-agents), [MCP and A2A protocols](/frameworks/protocoles-mcp-a2a), [memory and knowledge](/frameworks/memoire-connaissance), [AgentOps](/frameworks/agentops), [agent security](/frameworks/securite-agents)
- Templates: [multi-agent architecture dossier](/templates/dossier-architecture-multi-agents), [ADR](/templates/adr)
- References: the Model Context Protocol specification; OpenTelemetry for tracing.
