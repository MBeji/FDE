---
id: "concevoir-architecture-technique"
titre: "Design the technical architecture"
description: "Translates the functional architecture into components, integrations, data flows, identities, environments, observability and costs, within the constraints of the client's information system, and produces the architecture document. Use before the design gate, then at every structural change to the system."
entrees: ["Functional architecture", "Data and IT readiness review", "Non-functional requirements and the client's security policy"]
sorties: ["Architecture document", "List of architecture decisions to settle", "Environment and access needs"]
---

## Mission

Settle how the system will be built, deployed and operated at this client. The skill produces for the FDE Build the architecture document: components, flows, trust boundaries, operations, costs. An architecture is judged by what it makes possible on the day of an outage, an audit or a model change.

## When to use it

- The functional architecture has been reviewed and gate G4 is approaching.
- A new agent, a new tool or a new data source enters the system.
- A client constraint changes: hosting, security, volumes.

Do not use it to settle a single choice: every structural choice is documented through [Decide on a technology choice](/skills/arbitrer-choix-technologiques).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The functional architecture: blocks, flows, data objects | Yes | Go back through the functional architecture. |
| The data and information system review | Yes | Run it first: you do not design on an information system you have not seen. |
| The non-functional requirements: volumes, latency, availability, cost per case | Yes | Have the process owner set them; mark `[TO BE CONFIRMED]`. |
| The client's security and hosting policy | Yes | Ask the CISO for it. |
| The client's platform and technical standards | No | Ask their architect before proposing anything. |

## Procedure

1. **Quantify the requirements.** Case volume, acceptable latency, availability, tolerated data loss, recovery time, budget per case. Without figures, no option can be compared.
2. **Start from what the client already has.** Platform, hosting, identities, monitoring already in place: reuse before adding.
3. **Map blocks to components.** For each functional block: the component that carries it, how it runs, its state. Keep deterministic logic in code and reserve models for what requires interpretation.
4. **Choose the simplest agent topology**: one agent with its tools, then a code-driven sequence, and only after that several coordinated agents. Describe the orchestration and state management.
5. **Design access to the information system.** A dedicated tool layer between the agents and the systems, enforcing authentication, authorisation and logging. Each agent has its own identity and the permissions of its mission.
6. **Trace the data flows and the trust boundaries.** Where the data goes, which data leaves the client's environment, what is encrypted, retained, masked. All external content is treated as untrusted.
7. **Plan operations now**: end-to-end traces, audit log of actions with effects, quality indicators, kill switch per agent and per tool, degraded mode, rollback.
8. **Estimate the costs**: cost per case, monthly cost at target volume, sensitivity to volume.
9. **Define the environments and the deployment path.**
10. **List the decisions to settle** and the open risks, then have the client's architect and CISO review it.

## Deliverable

The [Multi-agent system architecture document](/templates/dossier-architecture-multi-agents), also used for a single agent: context and objectives, requirements, topology, agents, orchestration and state management, tools and gateway, data and knowledge, security, observability, deployment, costs, architecture decisions, risks and open points.

## Quality criteria

- The non-functional requirements are quantified and every choice maps to them.
- Every functional block has its component; no component without a block.
- Agents access the information system only through the tool layer ([API-01](/standards#API-01)), each under a least-privilege identity ([CLD-03](/standards#CLD-03)).
- Data flows and trust boundaries are drawn ([ARC-02](/standards#ARC-02)), and data residency is respected ([CLD-04](/standards#CLD-04)).
- Traces, audit log and kill switch are designed, not postponed ([OBS-02](/standards#OBS-02), [OBS-03](/standards#OBS-03)).
- The cost per case is estimated and compared with the budget ([MLO-05](/standards#MLO-05)).

## Guardrails

- The architecture and the data flows are validated by the client's CISO before the pilot ([SEC-02](/standards#SEC-02)): the skill prepares the document, it is not a validation.
- Select no component the client will be unable to operate or that breaches their policy.
- Do not introduce multi-agent for a problem that one agent or a workflow solves.
- Stay neutral: the document describes categories of components; choosing a product goes through a written architecture decision.

## Connections

- **Upstream**: [Design the functional architecture](/skills/concevoir-architecture-fonctionnelle), [Review the data and the information system](/skills/evaluer-donnees-si).
- **Downstream**: [Specify an agent](/skills/specifier-agent), [Integrate with the client's information system](/skills/integrer-au-si), [Prepare the environments](/skills/preparer-environnements), [Generate the code for an increment](/skills/generer-code), [Write the documentation](/skills/rediger-documentation).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Reference architecture for an agentic system](/frameworks/architecture-reference), [Multi-agent topologies](/frameworks/topologies-multi-agents), [Agentic patterns](/frameworks/patterns-agentiques), [Interoperability protocols: MCP and A2A](/frameworks/protocoles-mcp-a2a), [Memory and knowledge](/frameworks/memoire-connaissance), [Context engineering](/frameworks/context-engineering).
