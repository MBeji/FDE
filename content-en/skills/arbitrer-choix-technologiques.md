---
id: "arbitrer-choix-technologiques"
titre: "Decide on a technology choice"
description: "Settles a structural technology choice (model, platform, storage, hosting, protocol, build or buy) using criteria set in advance, real options compared, a time-boxed trial if needed, and records it in an architecture decision record. Use whenever a choice commits the system beyond a single sprint."
entrees: ["Question to settle and its context", "The client's quantified requirements and constraints", "Possible options"]
sorties: ["Architecture Decision Record (ADR)", "Signal for revisiting the decision"]
---

## Mission

Make a technology choice in a way that lets someone else, a year from now, understand why it was made and when to revisit it. The skill helps the FDE Build compare options on criteria set beforehand, and write down the decision. An unwritten choice is reopened every time someone joins the team.

## When to use it

- A choice has lasting effects: model or model family, agent platform, storage and search, hosting, integration protocol, build or buy.
- Two team members, or the team and the client, disagree on an option.
- A signal for revisiting a past decision is triggered.

Do not use it for a choice that can be reversed within a day: make it and move on. Do not use it to justify after the fact a choice already made.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The question, stated in one sentence | Yes | Restate it with the requester before anything else. |
| The quantified requirements: volumes, latency, cost per case, security | Yes | Take them from the architecture document; otherwise have them set. |
| The client's constraints: standards, contracts, skills, procurement policy | Yes | Ask their architect: a prohibited option is not compared. |
| Real cases for a trial | No | Limit the comparison to documentation and say so. |

## Procedure

1. **State the decision to be made** and what it commits: what will become hard to undo, for whom, for how long.
2. **Set the criteria before looking at the options**, with their weights: fit with the need, quality measured on our cases, fully loaded cost, security and compliance, operability by the client's team, reversibility, maturity. Five to seven criteria, no more.
3. **List two to four real options**, including “add nothing” or “use what the client already has”. Rule out straight away, in writing, those a constraint prohibits.
4. **Document each option** against each criterion, from verifiable facts: documentation, measurement, lessons learned. Flag what is claimed by a vendor and not verified.
5. **Trial it when the doubt matters.** A time-boxed trial of a few days, on the same real cases for every option, with success criteria written beforehand. For a model: the golden set, quality, latency and cost per case.
6. **Assess reversibility.** What a change would cost in a year, and what must be isolated now to make it possible: an abstraction layer, an open format, replayable evaluations.
7. **Decide.** Score the options, but let the reasoning prevail over the total: say which criterion carried the decision and what you are giving up.
8. **Write the consequences and the revisit signal**: the event that must reopen the decision (cost increase, a change in need, end of support).
9. **Have it reviewed** by the client's architect, then commit the decision to the repository.

## Deliverable

An [Architecture Decision Record (ADR)](/templates/adr): context, decision criteria, options considered, decision, consequences, revisit signal, implementation. One or two pages, versioned in the repository.

## Quality criteria

- The criteria and their weights are dated before the comparison.
- At least two real options are compared, including the simplest one.
- Every assessment rests on a fact, with its source.
- The fully loaded cost includes operations and exit.
- The revisit signal is observable.
- The decision complies with [ARC-01](/standards#ARC-01); a model choice complies with [MLO-02](/standards#MLO-02).

## Guardrails

- The decision is taken by the FDE Build with the client's architect; when it commits a contract or a budget, it is escalated to the sponsor.
- No personal preference or habit stands in for a criterion.
- Report no performance figure not measured on our cases without marking it as declared.
- Do not commit the client to a vendor; send no client data to a vendor for a trial without written authorisation.

## Connections

- **Upstream**: [Design the functional architecture](/skills/concevoir-architecture-fonctionnelle).
- **Downstream**: [Design the technical architecture](/skills/concevoir-architecture-technique), which references the decisions.
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Do you need an agent? The solution ladder](/frameworks/faut-il-un-agent), [Business case and total cost of ownership of an agentic system](/frameworks/business-case-tco), [AI FinOps](/frameworks/finops-ia), [Interoperability protocols: MCP and A2A](/frameworks/protocoles-mcp-a2a), [Technology first](/savoir/techno-d-abord).
