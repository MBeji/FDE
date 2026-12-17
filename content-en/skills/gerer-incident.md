---
id: "gerer-incident"
titre: "Manage an incident"
description: "Runs the handling of an incident, from report to post-mortem: severity qualification, containment through kill switch, degraded mode or rollback, communication at fixed intervals, restoration, cause analysis and dated actions. Use as soon as an alert or a report reveals a degraded service, an error with an effect or a security risk."
entrees: ["Monitoring alert or qualified report", "Runbook, traces and audit log", "Contact list and escalation rules"]
sorties: ["Service restored and incident closed", "Incident log", "Post-mortem with dated actions"]
---

## Mission

Limit the damage, restore the service, then understand and prevent recurrence, in that order. The skill guides the operations team, and the agent assisting it, during and after an incident. In an agent system, an incident is not always an outage: a series of wrong answers or an unintended action is one too.

## When to use it

- Service unavailable or heavily slowed down.
- Wrong answer or action with an effect on a customer, a case file or a system.
- Out-of-scope action, suspected injection, data leak.
- Sudden drift in quality or cost beyond the alert threshold.

Do not use it for an assistance request or a non-urgent defect: that is [Provide support](/skills/assurer-support). When in doubt, treat it as an incident.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The alert or the report, with the time and the case concerned | Yes | Record what is known and start: containment is not delayed. |
| The runbook for the service and the agent | Yes | Apply the generic measures: kill switch, degraded mode. |
| Access to the traces and the audit log | Yes | Escalate to whoever has it. |
| The contacts: on-call, process owner, security | Yes | Escalate to the operations manager. |

## Procedure

1. **Open the incident** and name a single incident lead. Record the time, the symptom, the apparent scope. Keep a timestamped log from that minute on.
2. **Qualify the severity.** Critical: effect on customers or third parties, breach of security or data, wrong actions in series. Major: service unavailable or degraded for many users. Minor: limited effect, workaround possible. The severity determines who is informed and how often.
3. **Contain first.** Disable the agent or tool at fault through the kill switch, switch to degraded mode (cases taken over by the teams), or revert to the previous version. Do not wait to understand before stopping the effect.
4. **Inform.** Notify the people designated for the severity, say what is known, what is not, and the time of the next update. Keep to this cadence even when there is no news.
5. **Measure the extent.** From the traces and the audit log: which cases, since when, which actions were performed. Draw up the list of cases to take over.
6. **Restore.** Apply the fix or keep the rollback in place; check on a real journey; lift the containment by explicit decision.
7. **Repair the effects.** Have the teams take over the cases handled badly; cancel or correct the wrong actions; inform the people affected according to the client's rules.
8. **Close the incident** when the service is restored and the effects dealt with, not when the cause is understood.
9. **Analyse the cause** in the following days: factual timeline, immediate cause, root causes (the successive “whys”), why detection and guardrails were not enough.
10. **Hold a blameless post-mortem** and decide on the actions: lasting fix, case added to the tests, alert, guardrail, runbook update. Each action has an owner and a date.

## Deliverable

1. The incident log: timestamped timeline of findings, decisions and communications.
2. The list of affected cases and the status of their takeover.
3. The post-mortem: summary, impact, timeline, causes, what worked well and badly, dated actions.
4. The updates to the runbook and the tests.

## Quality criteria

- Containment preceded analysis, and its time is recorded.
- Communication followed the announced cadence.
- The extent is established from the traces, not estimated.
- All affected cases are taken over or explicitly classified.
- The post-mortem looks for causes in the system, without naming a culprit.
- The incident's case is added to the non-regression suite or to the evaluation set.
- The response plan covers agent-specific scenarios ([SEC-08](/standards#SEC-08)).

## Guardrails

- Reactivating an agent stopped by the kill switch is decided by the operations manager, with the process owner if the business is affected: an agent does not reactivate itself.
- Any security incident or incident involving personal data is passed on without delay to security and the DPO, who decide on notifications.
- Communication to customers and the outside world belongs to the client, through its channels.
- No direct change in production outside the runbook's emergency procedure; such a change is regularised through the pipeline within twenty-four hours.
- Preserve the traces and logs: delete nothing during or after the incident.

## Connections

- **Upstream**: [Monitor the service](/skills/superviser-monitoring), [Provide support](/skills/assurer-support).
- **Downstream**: [Maintain and evolve](/skills/maintenir-evoluer), [Guarantee non-regression](/skills/tester-non-regression), [Improve continuously](/skills/ameliorer-en-continu).
- **Workflow**: [Handling an incident and turning it into an improvement](/skills/workflows/traiter-un-incident).
- **Resources**: [Operations runbook](/templates/runbook-agent), [Root cause analysis](/frameworks/analyse-causes-racines), [AgentOps: running agents in production](/frameworks/agentops), [Guardrails: defence in depth](/frameworks/garde-fous).
