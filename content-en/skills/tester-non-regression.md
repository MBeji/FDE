---
id: "tester-non-regression"
titre: "Guarantee non-regression"
description: "Checks that a change degrades nothing that used to work: non-regression suite replayed, comparison with the reference version, cases from incidents added, full evaluation on any model change, drift monitoring. Use before every merge and every deployment, and after any incident."
entrees: ["Change to check (code, prompt, tool, model, parameter, data)", "Versioned non-regression suite and golden set", "Results of the reference version"]
sorties: ["Non-regression report compared with the reference", "Decision: pass, fix or block", "Cases added to the suite"]
---

## Mission

Guarantee that what worked yesterday still works after today's change. The skill guides the team building or running the system in replaying the non-regression suite, comparing with the reference and deciding. A model-based system can regress without a single line of code having moved: the comparison is what reveals it.

## When to use it

- Before any merge and any deployment.
- On every change of prompt, tool, parameter or reference data.
- On any change of model version: full evaluation.
- After an incident: the case joins the suite.
- At regular intervals in production, to detect drift.

Do not use it to qualify a new feature: that is first tested in its own right.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The description of the change and what it touches | Yes | Ask for it: you do not choose the suite to replay blindly. |
| The versioned non-regression suite and golden set | Yes | Build them with the test automation. |
| The results of the reference version, case by case | Yes | Replay the version in production to establish the reference. |
| The thresholds and the regression tolerance | Yes | Take them from the evaluation plan. |

## Procedure

1. **Qualify the change.** Deterministic code: automated tests and reduced suite. Prompt, tool or parameter: evals of the affected agent. Model: full suite of all agents. Reference data: the cases that rely on it.
2. **Freeze the reference**: the version currently in service, its scores per case, the golden set version.
3. **Replay the suite** on the candidate version, under the same conditions. Repeat the sensitive cases: you compare rates, not a single run.
4. **Compare case by case**, not just on the overall score. A stable average can hide ten degraded cases and ten improved ones.
5. **Classify the differences**: clear regression, improvement, variation within the noise margin. Look closely at every case that went from passed to failed.
6. **Also check** latency, cost per case, escalation rate and the adversarial tests: a regression is not always a wrong answer.
7. **Decide.** No regression beyond the tolerance and thresholds held: pass. Regression on critical cases: block, even if the overall score goes up. In between: fix or have it decided.
8. **Enrich the suite.** Every incident, every recurring human correction, every error found in production becomes a case, with its expected result validated by the business.
9. **Maintain the suite**: remove obsolete cases through a logged decision, keep the run time compatible with the delivery pace.

## Deliverable

A non-regression report:

1. The change, the candidate version, the reference, the golden set version.
2. Overall scores, before and after, by agent and by case category.
3. List of degraded cases and improved cases.
4. Latency, cost per case, escalation rate, adversarial tests: before and after.
5. Decision and justification.
6. Cases added to or removed from the suite.

## Quality criteria

- The comparison is made case by case against an identified reference.
- Every model change has replayed the full evaluation ([MLO-02](/standards#MLO-02)).
- A regression below the threshold blocks deployment ([MLO-03](/standards#MLO-03)).
- The golden set is replayed before any deployment ([AGT-02](/standards#AGT-02)).
- Production feedback feeds the suite on a planned schedule ([MLO-07](/standards#MLO-07)).
- Every case removed is removed through a logged decision.

## Guardrails

- Never raise a threshold, widen a tolerance or remove a case to get a change through: these decisions belong to the business owner and the technical lead, and are logged.
- The expected result of a new case is validated by a business expert, not deduced from the agent's current output.
- Cases from production are anonymised before entering the suite.
- A regression accepted in order to deliver is a written human decision, with its fix scheduled.

## Connections

- **Upstream**: [Automate the tests](/skills/automatiser-tests).
- **Downstream**: [Go live](/skills/mettre-en-production), [Maintain and evolve](/skills/maintenir-evoluer).
- **Workflows**: [Building a verified increment](/skills/workflows/construire-un-increment), [Handling an incident and turning it into an improvement](/skills/workflows/traiter-un-incident).
- **Resources**: [Evaluating an agent](/frameworks/evaluation-agents), [AgentOps: running agents in production](/frameworks/agentops), [Eval-driven development](/frameworks/eval-driven-development).
