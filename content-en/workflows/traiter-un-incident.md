---
id: "traiter-un-incident"
titre: "Handling an incident and turning it into an improvement"
resume: "Restore the service, fix the cause, check that nothing else breaks, put the fix into production and turn the incident into a lasting improvement."
declencheur: "A monitoring alert or a user report qualified as an incident."
resultat: "A restored service, a cause fixed and covered by a test, a blameless post-mortem and an improvement action entered in the plan."
etapes:
  - intention: "Qualify, contain and restore the service, keeping the people concerned informed."
    controle: "Incident closure validated by the operations manager."
  - intention: "Fix the cause, not just the symptom, in a logged change."
  - intention: "Add the incident's case to the tests and check that the fix degrades nothing."
  - intention: "Deliver the fix through the pipeline, with the same level of control as a change."
    controle: "Go-live of the fix approved by the operations manager."
  - intention: "Draw a lasting action from the incident: guardrail, alert, business rule, update of a skill."
---

## When to launch it

As soon as a deviation is qualified as an incident: degraded service, wrong answer with an effect on a customer, drift in quality or cost beyond the alert threshold. A simple assistance request belongs to [Provide support](/skills/assurer-support).

## Orchestration rules

- **Restore before understanding.** The kill switch or degraded mode comes before cause analysis: the first step ends when the service is restored, not when the fix is ready.
- **An emergency fix goes back through the pipeline.** No direct change in production; if the emergency forced one, it is regularised within twenty-four hours.
- **Every incident leaves a test behind.** The case joins the non-regression suite or the golden set before closure.
- **Blameless post-mortem.** Look for what in the system made the error possible, not for who made it.
- **A human decides on the restart.** An agent stopped by the kill switch is reactivated only on the operations manager's decision.

## Workflow exit

An incident caused by a business rule or a poorly defined scope sends you back to design: update the agent sheet with [Specify an agent](/skills/specifier-agent) before fixing.
