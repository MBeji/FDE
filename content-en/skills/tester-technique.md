---
id: "tester-technique"
titre: "Run the technical tests"
description: "Runs a solution's technical tests: performance and latency, load, cost per case, security (injection, exfiltration, access control), resilience to failures, degraded mode, kill switch and recovery, against quantified targets set in advance. Use before the pilot, then before each volume increase or go-live."
entrees: ["Quantified non-functional requirements", "Risk analysis and adversarial test plan", "Environment representative of production"]
sorties: ["Technical test report", "Gaps against targets and remediation plan"]
---

## Mission

Prove that the solution holds when conditions stop being favourable: more volume, a dependency down, a malicious user. The skill guides the FDE Build through a technical test campaign against quantified targets. What has not been tested before production will be tested by it.

## When to use it

- Before the pilot: security and kill switch at a minimum.
- Before go-live and before each wave that changes the order of magnitude of the volume.
- After a change of architecture, model or hosting.

Do not use it to judge whether the answers are right: that is [Evaluate an agent](/skills/evaluer-agent).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The quantified targets: latency, throughput, availability, cost per case, recovery time | Yes | Have them set before testing: without a target, a result says nothing. |
| An environment close to production | Yes | Test anyway, and write down what the environment gap prevents you from concluding. |
| The risk analysis and its adversarial test plan | Yes | Go back through the risk analysis. |
| The agreement of the teams whose systems will be called upon | Yes | Obtain it in writing before any load or penetration test. |

## Procedure

1. **Write the plan**: what is tested, target, method, environment, success criterion, window agreed with the client.
2. **Measure nominal performance** on representative cases: end-to-end latency at the median and at high percentiles, breakdown by step, number of model and tool calls per case.
3. **Ramp up the load** in steps to the target volume, then beyond. Record the point where latency breaks down and where rate limits appear: ours, and those of the client's systems and of the model provider.
4. **Measure the cost per case** at the target volume and compare it with the budget. Spot the cases with abnormal consumption.
5. **Test security.** Direct injections and indirect ones through content that is read, exfiltration attempts, tool abuse, bypassing permissions, access to another user's data. Penetration tests according to the client's policy.
6. **Test resilience.** Cut each dependency in turn: model, tool, client system. Check timeouts, retries, circuit breaker, degraded mode, message returned to the user.
7. **Test the execution bounds**: loop, exceeding the number of steps, the budget or the duration; escalation to a human must happen.
8. **Exercise the kill switch and the rollback**: disable an agent or a tool without redeploying, revert to the previous version, restore a backup. Time it.
9. **Check observability**: does each test show up in the traces, the indicators and the alerts?
10. **Conclude** target by target, and schedule the fixes.

## Deliverable

A technical test report:

| Target | Goal | Measured | Method and environment | Verdict | Action |
| --- | --- | --- | --- | --- | --- |

With: results of the adversarial tests by scenario, measured times for the kill switch, the rollback and the restore, limits of validity of the results, open gaps with owner and date.

## Quality criteria

- Every target has a goal set before the tests.
- Load is tested beyond the target volume, and the breaking point is known.
- Every scenario in the adversarial test plan is executed ([SEC-03](/standards#SEC-03)).
- Every dependency has been cut at least once.
- The kill switch is tested before the pilot ([AGT-08](/standards#AGT-08)) and the execution bounds work ([AGT-07](/standards#AGT-07)).
- Backup and restore are exercised ([CLD-06](/standards#CLD-06)); the cost per case is measured ([MLO-05](/standards#MLO-05)).

## Guardrails

- No load or penetration test on a client system without written authorisation, an agreed window and an on-call contact.
- No destructive test in production.
- A vulnerability discovered is reported immediately to the CISO through the designated channel; its details do not circulate.
- Do not extrapolate to production a result obtained on an undersized environment without saying so.

## Connections

- **Upstream**: [Define the test strategy](/skills/definir-strategie-tests).
- **Downstream**: [Go live](/skills/mettre-en-production).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [Risk analysis and guardrails](/templates/analyse-risques-agent), [Security and compliance checklist](/templates/checklist-securite-conformite), [LLMOps and AgentOps checklist](/templates/checklist-llmops), [Agent security](/frameworks/securite-agents), [Guardrails: defence in depth](/frameworks/garde-fous), [AI FinOps](/frameworks/finops-ia).
