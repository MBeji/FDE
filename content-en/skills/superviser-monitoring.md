---
id: "superviser-monitoring"
titre: "Monitor the service"
description: "Sets up and runs the monitoring of an agent-based service: quality, volume and latency, cost and security indicators, end-to-end traces, alerts linked to an action, sample reviews and drift detection. Use before go-live to install it, then every day and every week to run it."
entrees: ["Service in production and its instrumentation", "Service level objectives and budgets", "Runbook and on-call organisation"]
sorties: ["Operational dashboards and alerts", "Weekly review report", "Drift or incident reports"]
---

## Mission

Know at any moment whether the service is doing its job well, at what cost, and find out before the users do. The skill guides the operations team in installing monitoring and then keeping it alive. An agent can degrade without going down: availability is not enough, you have to look at quality.

## When to use it

- Before the pilot and go-live: install traces, indicators and alerts.
- Every day: watch; every week: review.
- After a change of model, prompt, tool or volume.

Do not use it to handle a confirmed alert: switch to [Manage an incident](/skills/gerer-incident).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| An instrumented service: traces, metrics, logs | Yes | Instrument it first; a blind service does not go into production. |
| The service level objectives and the budget per case | Yes | Have them set by the process owner and the operations manager. |
| The runbook and the on-call rota | Yes | Every alert must have a recipient: appoint them. |
| The reference evaluation results | No | Take the first weeks of production as the reference, and say so. |

## Procedure

1. **Trace end to end.** Every agent execution is traced step by step: inputs, model calls (version, tokens, latency), tool calls with parameters and results, decision, output. A trace identifier links it all.
2. **Track four families of indicators.** Quality: escalation rate, human corrections, reopenings, eval score on a sample. Service: volumes, latency, error rate, availability of dependencies. Cost: cost per case and per agent, consumption per step. Security: guardrails triggered, actions refused, injection attempts detected.
3. **Set the objectives and alert thresholds** from the pilot and the evals, for the critical journeys.
4. **Link every alert to an action.** An alert has a recipient, a runbook and a severity. An alert that calls for no action is removed or reworked.
5. **Review a sample of cases** every week with a business expert: successful cases, escalations, corrected cases. It is the only way to see a plausible error that nobody has reported.
6. **Detect drift.** Compare over time the nature of the requests, the escalation and correction rates, the cost per case. Periodically replay the evaluation set on the version in service.
7. **Watch costs** every day, with an alert on deviation from the budget; spot abnormally expensive cases.
8. **Hold the weekly review**: indicators against objectives, alerts of the week, cases reviewed, drifts, decisions. Pass the business indicators on to the process owner.
9. **Maintain the monitoring**: every undetected incident adds an alert; every alert ignored three times is reviewed.

## Deliverable

1. The dashboards: quality, service, cost, security, plus the business indicators.
2. The alert catalogue: condition, severity, recipient, runbook.
3. The weekly review report: deviations, cases reviewed, decisions, actions.
4. The drift or incident reports passed on.

## Quality criteria

- Traces, metrics and logs follow OpenTelemetry conventions, correlated by a common identifier ([OBS-01](/standards#OBS-01)); every agent execution is traced step by step ([OBS-02](/standards#OBS-02)).
- Actions with an effect are in a protected audit log ([OBS-03](/standards#OBS-03)); nothing sensitive in clear text in the logs ([OBS-04](/standards#OBS-04)).
- Service level objectives, quality included, are defined and tracked ([OBS-05](/standards#OBS-05)).
- Every alert points to a runbook and an on-call rota ([OBS-06](/standards#OBS-06)).
- Business indicators are produced by the system ([OBS-07](/standards#OBS-07)) and the cost per case is tracked daily ([OBS-08](/standards#OBS-08)).
- A sample of cases is reviewed every week by a business expert.

## Guardrails

- Traces contain business data: restricted access, retention period applied, personal data masked at source.
- Monitoring is not used to watch individual users.
- A monitoring agent reports and proposes; triggering a kill switch or changing a threshold remains a decision of the operations manager, except for an automatic shutdown provided for in the runbook.
- Do not hide a drift by raising a threshold: the threshold is changed by a logged decision.

## Connections

- **Upstream**: [Go live](/skills/mettre-en-production).
- **Downstream**: [Manage an incident](/skills/gerer-incident), [Improve continuously](/skills/ameliorer-en-continu).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [AgentOps: running agents in production](/frameworks/agentops), [AI FinOps](/frameworks/finops-ia), [LLMOps and AgentOps checklist](/templates/checklist-llmops), [Operations runbook](/templates/runbook-agent), [Process control plan](/templates/plan-de-controle-processus).
