---
id: "topologies-multi-agents"
titre: "Multi-agent topologies"
resume: "The five ways of organising several agents (supervisor, hierarchy, pipeline, peer-to-peer network, shared workspace), the criteria for choosing and the price of coordination."
origine: "In-house"
---

## In short

A multi-agent system is justified when a single agent saturates: too many tools, too broad a context, incompatible access rights, work that can be parallelised. Once that threshold is crossed, the real decision is the **topology**: who decides what happens next, who holds the state, who talks to whom. Every handoff between agents costs latency, tokens and lost information. The right topology is the one that minimises these handoffs while keeping the case state traceable.

For an FDE, the topology determines auditability, operating cost and the client's ability to run the system on its own.

## When to use it

- In the [Design](/methode/concevoir) phase, after establishing, with evidence, that a single agent is not enough (rung 5 of the [solution ladder](/frameworks/faut-il-un-agent)).
- When an existing system becomes unpredictable: agents passing the case back and forth, inconsistent state, cost per case drifting.

Do not use it to justify splitting into several agents up front. Without measured saturation, see [premature multi-agent](/savoir/multi-agents-premature).

## How to apply it

### 1. Choose the topology

| Topology | Principle | Strengths | Weaknesses | Choose it when |
| --- | --- | --- | --- | --- |
| **Supervisor** | An orchestrator delegates to specialists and takes back control after each task | Centralised state, traceability, simple escalation | Bottleneck, the orchestrator carries a lot of context | Business flow with switching decisions and an audit requirement |
| **Hierarchical** | Supervisors of supervisors | Scales to large scopes | Latency and information loss at each level | Several domains, each with its own team of agents |
| **Pipeline** | Agents in a fixed sequence, each passing on to the next | Simple, can be evaluated step by step | Rigid, no going back | Linear, stable flow with no branching |
| **Peer-to-peer network** | Each agent hands over to whichever one it judges competent | Flexible, no central point | Scattered state, loops, hard to audit | Open conversations where the right interlocutor changes often |
| **Shared workspace (blackboard)** | Agents read and write to a common state, without addressing each other directly | Decoupling, asynchronous contributions | Write conflicts, implicit coordination | Exploration problems where several kinds of expertise enrich the same hypothesis |

Default rule: **start with the supervisor**, and move away from it only for a named reason.

### 2. Define the shared state

Decide explicitly: where the case state lives, who has the right to write to it, according to which schema. A single source of truth. Specialised agents receive a **projection** of the state that is useful to their task, never the complete history.

### 3. Specify the contracts between agents

For each handoff: structured input and output, validated against a schema, with a confidence field and the list of missing information. A handoff in free text is a handoff where information gets lost.

### 4. Put a figure on the cost of coordination

Count, on real cases, the number of handoffs per case, the added latency and the cost of coordination tokens. If orchestration outweighs the useful work, the topology is too fine-grained.

## Example

Augmented Support follows a supervisor topology.

```mermaid
flowchart TD
  T["Incoming ticket"] --> O["Case Orchestrator (L3)"]
  O --> Q["Qualification Agent"]
  O --> D["Diagnostic Agent"]
  O --> R["Resolution Agent"]
  O --> C["Communication Agent"]
  O -->|Escalation| H["Case supervisor or tier-2 expert"]
  O --> K["Case closed"]
  K --> A["Quality Agent"]
  Q --> P["MCP gateway, 9 tools"]
  D --> P
  R --> P
  C --> P
```

The reasons for the choice, recorded in the [architecture dossier](/templates/dossier-architecture-multi-agents):

- **Choosing the lane is a central decision.** Autonomous, assisted or expert: it must be taken and traced in a single place.
- **The pipeline was too rigid.** A low-confidence diagnosis must go back to the Orchestrator for escalation, not move on to resolution.
- **Peer-to-peer could not be audited.** An action on the network must be traceable to the decision that triggered it.
- **The case state lives in the CRM ticket**, updated by the Orchestrator through `crm.mettre_a_jour_ticket`. The Diagnostic Agent receives the qualified ticket, not the history of exchanges with the customer.
- **The Quality Agent is decoupled**: it steps in after closure, off the critical path, without lengthening the resolution time.

## Pitfalls to avoid

- **Splitting along the org chart.** One agent per department reproduces the four handoffs of the current process. Countermeasure: split according to contexts, tools and rights.
- **Letting the state scatter.** Each agent keeps its own version of the case and they diverge. Countermeasure: one source of truth, written by a single actor.
- **Handoffs in natural language.** Countermeasure: structured contracts validated against a schema between agents.
- **An obese orchestrator.** It accumulates every agent's business rules and saturates. Countermeasure: it decides what happens next, the specialists carry the expertise.
- **Ignoring the cost of coordination.** Countermeasure: measure handoffs and cost per case from the prototype onwards.

## Going further

- Frameworks: [do you need an agent?](/frameworks/faut-il-un-agent), [agentic patterns](/frameworks/patterns-agentiques), [MCP and A2A protocols](/frameworks/protocoles-mcp-a2a), [context engineering](/frameworks/context-engineering)
- Templates: [multi-agent architecture dossier](/templates/dossier-architecture-multi-agents), [agent sheet](/templates/fiche-agent)
- Case: [the Voxalis mission](/guides/cas-fil-rouge)
