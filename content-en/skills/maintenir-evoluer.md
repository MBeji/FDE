---
id: "maintenir-evoluer"
titre: "Maintain and evolve"
description: "Runs the corrective, adaptive and evolutive maintenance of a system in production: qualification of the request, impact analysis, model version change, dependency updates and security patches, versioned evolution of prompts and tools, technical debt. Use for any modification of a system in service."
entrees: ["Fix or change request, or end-of-support notice", "Repository, documentation and agent registry", "Non-regression suite and evaluation sets"]
sorties: ["Change delivered through the pipeline", "Impact analysis and decision logged", "Documentation and registry updated"]
---

## Mission

Keep a system in service correct, secure and up to date, without every modification being a risk. The skill guides the team maintaining the system in qualifying, analysing, modifying and delivering. An agent system ages even if nobody touches it: models are retired, dependencies receive patches, the business changes its rules.

## When to use it

- A defect or the cause of an incident must be fixed.
- A model, an interface or a dependency changes version or reaches end of support.
- A vulnerability is published on a component in use.
- A change is decided by the process owner.
- Technical debt is slowing deliveries down.

Do not use it for a change that alters the scope of an agent or the process: go back through [Specify an agent](/skills/specifier-agent) or through the design of the target process.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The request, with its origin and its urgency | Yes | Have it stated: symptom, case concerned, expected effect. |
| The repository, the documentation and the architecture decisions | Yes | Read the code and reconstruct before modifying. |
| The non-regression suite and the evaluation set | Yes | Restore them first: without them, no change is safe. |
| The end-of-support calendar: models, components | No | Draw it up and keep it current: it is an input to planning. |

## Procedure

1. **Qualify.** Corrective (restore the specified behaviour), adaptive (follow an external change: model, interface, regulation), evolutive (new behaviour), preventive (debt, robustness). Set the urgency.
2. **Analyse the impact.** Components, agents, tools, prompts and data affected; workflows and users concerned; tests and documentation to adapt.
3. **Reproduce before fixing.** For a defect: find the case in the traces, replay it, write the failing test. Look for the cause, not just the symptom.
4. **Treat a model change as a project.** Pin the new version in staging, replay the full evaluation of all the agents concerned, compare case by case, measure latency and cost, adjust the prompts if necessary, and switch over only at the threshold. Keep reverting to the old version possible for as long as it exists.
5. **Keep dependencies current.** Apply security patches according to their severity, update regularly rather than in bulk, check through the tests. A critical vulnerability is handled as an incident.
6. **Evolve prompts and tools like code**: version, change note, evals replayed.
7. **Reduce the debt** on every pass: leave the code you touch in a better state, and reserve a share of capacity for deeper work.
8. **Deliver through the pipeline**, with non-regression and the planned approval. No shortcut on the grounds that the change is small.
9. **Update** the documentation, the runbook, the agent registry and, for a structural choice, the architecture decision, in the same pull request.
10. **Check in production** and close the request with whoever raised it.

## Deliverable

1. The qualified request and its impact analysis.
2. The change: code, prompts, tools, tests, in a described pull request.
3. For a model change: the comparative evaluation report and the switch-over decision.
4. The documentation, the [Operations runbook](/templates/runbook-agent) and the [Agent registry](/templates/registre-agents), up to date.
5. The end-of-support calendar and the state of the debt, kept up to date.

## Quality criteria

- Every fix comes with a test that reproduced the defect.
- The model version is pinned and every change has gone back through the full evaluation ([MLO-02](/standards#MLO-02)).
- Prompts and tools are versioned and delivered through the pipeline ([MLO-01](/standards#MLO-01)); a regression blocks ([MLO-03](/standards#MLO-03)).
- Dependencies are pinned and scanned ([LOG-05](/standards#LOG-05), [OPS-05](/standards#OPS-05)).
- The documentation changes in the same pull request ([ARC-08](/standards#ARC-08)) and the registry is up to date ([ARC-03](/standards#ARC-03)).
- Every deployment is traced and reversible ([OPS-04](/standards#OPS-04)).

## Guardrails

- Switching to a new model version is decided by the technical lead and the process owner, on the evaluation report.
- A change in business behaviour is decided by the process owner; the technical team does not introduce it while fixing something.
- No direct change in production.
- Do not let a model or a component reach its end of support without a plan: the alert is raised months ahead.

## Connections

- **Upstream**: [Guarantee non-regression](/skills/tester-non-regression), [Manage an incident](/skills/gerer-incident), [Improve continuously](/skills/ameliorer-en-continu).
- **Downstream**: [Go live](/skills/mettre-en-production).
- **Workflow**: [Handling an incident and turning it into an improvement](/skills/workflows/traiter-un-incident).
- **Resources**: [AgentOps: running agents in production](/frameworks/agentops), [The agent factory](/frameworks/usine-agents), [Architecture Decision Record (ADR)](/templates/adr), [Engineering standards](/standards).
