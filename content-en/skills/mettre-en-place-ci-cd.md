---
id: "mettre-en-place-ci-cd"
titre: "Set up the CI/CD pipeline"
description: "Sets up the delivery pipeline: a single artefact promoted from environment to environment, blocking tests and evals, security scans, prompts and tools deployed like code, automated progressive deployment and rollback, traceability. Use from the first vertical slice, and before any go-live."
entrees: ["Code repository and available environments", "Test strategy and thresholds", "Client's deployment and segregation-of-duties rules"]
sorties: ["Operational integration and deployment pipeline", "Tested rollback procedure", "Deployment log"]
---

## Mission

Make delivering an ordinary, controlled and reversible act. The skill guides the FDE Build in building the pipeline that tests, evaluates, secures and deploys. In an agent system, a prompt or a tool definition changes behaviour as much as code does: they go through the same path.

## When to use it

- From the first vertical slice: a minimal pipeline, enriched afterwards.
- Before the pilot: tests, evals and rollback must be in place.
- When a manual delivery has caused a defect or a discrepancy between environments.

Do not use it to decide what to test: that is [Define the test strategy](/skills/definir-strategie-tests).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The client's repository and its continuous integration tool | Yes | Use the client's tooling; introduce another only with their written agreement. |
| Environments described as code | Yes | Prepare them first. |
| The test and eval suites, with their thresholds | Yes | Start with the existing tests and complete them. |
| The client's rules: approvals, windows, segregation of duties | No | Ask for them; apply author/deployer separation by default. |

## Procedure

1. **Set up the integration stage.** On every pull request: formatter, static analysis, automated tests. A failure blocks the merge.
2. **Add the security checks**: secret detection on every commit, static security analysis, dependency and image scanning, with a blocking threshold on critical vulnerabilities.
3. **Build a single artefact**, immutable, versioned, with its component inventory. The same artefact is promoted all the way to production: it is never rebuilt.
4. **Take the configuration out of the code**: it is injected by the environment.
5. **Treat prompts, tools and model like code.** Versioned in the repository, model version pinned, deployed by the pipeline. Any change triggers the evals; a regression below the threshold blocks.
6. **Automate deployment** to each environment, infrastructure included. Explicit approval before production, by someone other than the author.
7. **Deploy progressively**: a fraction of the traffic or a restricted population first, measured gate criteria, then widening.
8. **Automate the rollback** and try it: revert to the previous artefact, prompts and configuration included, in a few minutes.
9. **Trace** every deployment: who, what, when, on what approval, with what test and eval results.
10. **Look after speed.** A slow pipeline gets bypassed: parallelise, keep the fast suite on every merge and the full suite before deployment.
11. **Document** the pipeline and train the client's team to modify it.

## Deliverable

1. The pipeline definition, in the repository.
2. The diagram of the stages: triggers, blocking checks, approvals.
3. The rollback procedure, with the date and result of its last trial.
4. The deployment log.
5. The list of disabled or tolerated checks, with their justification and their deadline.

## Quality criteria

- The artefact is single, immutable and promoted without rebuilding ([OPS-03](/standards#OPS-03)); configuration is outside the code ([LOG-04](/standards#LOG-04)).
- Tests block the merge ([LOG-03](/standards#LOG-03)); secret detection runs on every commit ([OPS-02](/standards#OPS-02)); security scans have a blocking threshold ([OPS-05](/standards#OPS-05)).
- Prompts, tools and model version are versioned and deployed by the pipeline ([MLO-01](/standards#MLO-01), [MLO-02](/standards#MLO-02)), and the evals block a regression ([MLO-03](/standards#MLO-03)).
- Every production deployment is automated, traced and reversible ([OPS-04](/standards#OPS-04)).
- The author of a change cannot deploy it alone ([OPS-06](/standards#OPS-06)).
- A component inventory accompanies every artefact ([OPS-07](/standards#OPS-07)).

## Guardrails

- No manual change in production; an emergency intervention is regularised through the pipeline within twenty-four hours and recorded.
- Go-live approval is human and follows the client's rules.
- Do not disable a blocking check to hold a date: the waiver is decided by the FDE Build and the client's technical lead, in writing, with a deadline.
- The pipeline's secrets come from the vault and do not appear in the logs.

## Connections

- **Upstream**: [Prepare the environments](/skills/preparer-environnements), [Automate the tests](/skills/automatiser-tests).
- **Downstream**: [Go live](/skills/mettre-en-production).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [LLMOps and AgentOps checklist](/templates/checklist-llmops), [AgentOps: running agents in production](/frameworks/agentops), [The agent factory](/frameworks/usine-agents), [Engineering standards](/standards).
