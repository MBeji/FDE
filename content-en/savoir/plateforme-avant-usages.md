---
id: "plateforme-avant-usages"
titre: "Platform before use cases"
resume: "Eighteen months building a generic technical foundation, without a single user in production. When the first use case arrives, the platform does not match its needs."
secteur: ""
---

## Symptoms

- The AI programme is steered by the progress of a platform: model catalogue, orchestrator, vector database, developer portal. No business indicator in the tracking.
- The roadmap talks about “building blocks” and “core services”, not processes.
- Business teams wait “until the platform is ready” to get started.
- The architecture covers hypothetical needs: multi-cloud, ten types of agent, protocols nobody uses yet.
- The first use cases to try it discover that what they need is missing (write access to the CRM, action traceability, evaluations) and that what exists is of no use.

## Why it happens

- **It is more comfortable for the IT department.** Building a foundation requires neither arbitrating between business units nor changing a process.
- **Fear of debt.** “We are not going to redo the integration for every use case”: a sound argument, applied too early.
- **Needs are guessed, not observed.** Without a real use case, the architecture answers a list of market capabilities.
- **An infrastructure budget is easier to defend** than a transformation budget, which commits the business.

## Consequences

Cost is committed with no value to show for it; after eighteen months, the finance department asks what it has bought. The platform is frozen before it has learnt what an agent in production really requires: well-designed tools, guardrails, observability, continuous evaluation. The first projects work around it, and two foundations coexist.

## How to get out of it

1. **Choose a lighthouse use case** in a high-stakes domain, with a business owner ([a lighthouse first](/savoir/lighthouse-d-abord)).
2. **Deliver it as a [vertical slice](/savoir/tranche-verticale)** on the existing platform, using only what serves, and noting every gap.
3. **Freeze foundation work** that no use case is pulling. Redirect the platform team to the gaps observed.
4. **Measure the platform by its users**: number of agents in production, lead time to put a new agent into production.

## How to avoid it

- Have the platform extracted from the use cases: the second and third use cases justify pooling, not the first.
- At Voxalis, platform and integration account for €0.7M of the €3.1M initial investment, and the MCP gateway exposes only the nine tools the agents need. The foundation followed the domain, not the other way round.
- Document every structural choice in an [ADR](/templates/adr) that cites the need behind it.
- Use the [reference architecture](/frameworks/architecture-reference) as the target, and the [agent factory](/frameworks/usine-agents) as a step after the first successes, not before.

See also: [technology first](/savoir/techno-d-abord), [Rewired](/frameworks/rewired-six-capacites), [POC, pilot, production](/frameworks/poc-pilote-production).
