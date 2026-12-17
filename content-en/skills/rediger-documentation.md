---
id: "rediger-documentation"
titre: "Write the documentation"
description: "Writes and maintains the documentation for those who will take over the system: architecture document, decisions, operations runbook, agent documentation (sheet, prompts, tools, evals), getting-started guide and user guides by role. Use with every increment, and before the transfer to complete it and have it tested in use."
entrees: ["System built, repository and architecture decisions", "Agent sheets, prompts, tools and evaluation reports", "Reader profiles: operations, development, users"]
sorties: ["Technical and operations documentation in the repository", "User guides by role", "Report of the test run by a third party"]
---

## Mission

Enable someone who did not build the system to understand it, run it and evolve it. The skill guides the writing of the documentation as the build progresses, then its testing in use before the transfer. Documentation is judged on a single criterion: does a third party succeed with it, without calling the author?

## When to use it

- With every increment: the documentation changes in the same pull request as the code.
- Before go-live: runbook and user guides complete.
- Before the transfer: overall review and a test run by the team taking over.

Do not use it to produce an end-of-mission document written in one go: what is written after the fact describes what people remember, not what is.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The system as it is: repository, configuration, pipeline | Yes | Read it: the documentation describes what is real, not what was planned. |
| The architecture decisions and their reasons | Yes | Reconstruct them with the FDE Build and write them down. |
| The target readers and what they must be able to do | Yes | List them with the client before writing. |
| The incidents and questions that have already come up | No | Ask support: they are the best inputs for the runbook. |

## Procedure

1. **Start from the readers and their tasks.** The operator must diagnose and restore; the developer must install, modify and deliver; the user must work with the system and take back control; the process owner must steer. Each document serves one of these tasks.
2. **Keep the architecture document up to date**: components, data flows, trust boundaries, external dependencies, with the decisions and their reasons.
3. **Write the getting-started guide**: install the project and run its tests locally, in less than half a day.
4. **Document each agent**: its sheet, its prompt and its history, its tools and their permissions, its golden set, its latest evaluation results, its autonomy level and the conditions for raising it.
5. **Write the runbook** per service and per agent: what each alert means, diagnosis of common failures, the kill switch, degraded mode, rollback, contacts and escalation. Exact commands, not principles.
6. **Describe the routine operations**: delivering a change, modifying a prompt and replaying the evals, adding a case to the golden set, changing model version, rotating secrets.
7. **Write the user guides by role**: what the agent does and does not do, how to check, correct, take back control and report an error.
8. **File things in the right place**: technical documentation in the repository, next to the code; user guides where the users work.
9. **Test in use.** Have a member of the client's team carry out, unaided: an installation, an alert diagnosis, a rollback, a prompt change. Fix every point where they stumble.

## Deliverable

1. The [Multi-agent system architecture document](/templates/dossier-architecture-multi-agents), up to date, and the [Architecture Decision Records (ADR)](/templates/adr).
2. The repository's getting-started guide.
3. For each agent: [Agent sheet](/templates/fiche-agent), versioned prompt, tool specifications, latest evaluation report; all referenced in the [Agent registry](/templates/registre-agents).
4. The [Operations runbook](/templates/runbook-agent), per service and per agent.
5. The procedures for routine operations.
6. The user guides by role.
7. The report of the test run: who carried out what, what was fixed.

## Quality criteria

- The architecture document describes the system in service ([ARC-02](/standards#ARC-02)).
- A newcomer gets the project and its tests running in less than half a day ([LOG-08](/standards#LOG-08)).
- Every service and every agent has a runbook, exercised by the client's team ([ARC-04](/standards#ARC-04)).
- The documentation lives in the repository and changes with the code ([ARC-08](/standards#ARC-08)).
- Every procedure has been carried out by someone other than its author.
- No secret, no personal data, no details of an unfixed vulnerability.

## Guardrails

- Describe only what has been checked in the real system; mark `[TO BE CONFIRMED]` whatever has not.
- Never write a secret in the documentation: refer to the vault.
- The documentation handed to the client contains no commercial element and no information about other clients.
- User guides are reviewed by a business manager before distribution.

## Connections

- **Upstream**: [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Downstream**: [Transfer skills](/skills/transferer-competences), [Provide support](/skills/assurer-support).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [FDE dependency](/savoir/dependance-fde), [AgentOps: running agents in production](/frameworks/agentops), [Engineering standards](/standards).
