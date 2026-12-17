---
id: "ameliorer-en-continu"
titre: "Improve continuously"
description: "Runs the improvement loop of a service in production: collection of feedback, escalations, errors and incidents, analysis by category, prioritisation by value, decision, delivery through the normal path and measurement of the effect, increases in autonomy included. Use at each periodic review of the service, and after any incident or drift."
entrees: ["Indicators from the control plan and from monitoring", "User feedback, escalations, human corrections, incidents", "Recent evaluation reports"]
sorties: ["Prioritised improvement plan", "Logged decisions (including increases in autonomy)", "Measurement of the effect of the improvements delivered"]
---

## Mission

Make sure the service improves instead of wearing out. The skill organises the loop: look at what production teaches, choose what is worth changing, deliver it properly, check the effect. The process owner holds the value; the operations team holds the technical side. Without this loop, an agent put into service stays at the level of its first day.

## When to use it

- At the periodic review of the service, monthly by default.
- After an incident or an observed drift.
- When an indicator in the control plan goes outside its limits.
- When the conditions for an increase in autonomy seem to be met.

Do not use it for a request that changes the scope of the process: that is a change, to be examined with [Maintain and evolve](/skills/maintenir-evoluer) and, if need be, a new design.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The control plan indicators: value, quality, lead time, cost | Yes | Restore them before deciding: otherwise you would be improving blind. |
| The escalations, human corrections and reopenings over the period | Yes | Extract them from the traces. |
| Support reports and post-mortems | No | Ask support for its summary. |
| The latest evaluation report | No | Replay the evaluation set on the version in service. |

## Procedure

1. **Gather the facts** for the period: indicators against targets, escalated cases, cases corrected by a human, reported errors, incidents, cost per case, adoption.
2. **Read cases.** Review a sample from each family with a business expert: the figures say where to look, the cases say why.
3. **Classify by cause**: missing or ambiguous business rule, missing or wrong data, faulty or poorly described tool, the agent's instructions, guardrail too strict or too loose, usage or training, the process itself. Count.
4. **Estimate the stake** of each cause: volume affected, effect on the target indicator, risk. Set aside what is rare and harmless.
5. **Choose the simplest response**: clarify a rule before touching the prompt; fix a piece of data before adding a tool; train before rebuilding.
6. **Prioritise** a few actions per cycle, each with its expected effect, its owner and its date.
7. **Deliver through the normal path**: specification updated, versioned change, evals and non-regression replayed, controlled go-live.
8. **Measure the effect** at the next cycle, on the targeted indicator. An action with no effect is withdrawn or reworked.
9. **Examine increases in autonomy.** Check the written conditions: volume handled, measured error rate, no incidents, shadow mode result. Present the evidence to the process owner.
10. **Feed the sets**: validated error cases enter the evaluation set; clarified rules enter the specifications.

## Deliverable

1. The review report: indicators against targets, causes classified and quantified, notable cases.
2. The improvement plan: action, cause targeted, expected effect, owner, date, status.
3. The logged decisions, including increases or decreases in autonomy with their evidence.
4. The measurement of the effect of the previous cycle's actions.

The [Process control plan](/templates/plan-de-controle-processus) and the [Value dashboard](/templates/tableau-de-bord-valeur) are updated.

## Quality criteria

- Every action responds to a quantified cause, not to an impression.
- Real cases were reviewed with a business expert during the cycle.
- Every action has a measurable expected effect and a date.
- The effect of the previous actions is measured.
- Production feedback feeds the evaluation set on a planned schedule ([MLO-07](/standards#MLO-07)).
- Every change of autonomy level is decided on evidence and recorded ([AGT-10](/standards#AGT-10)).

## Guardrails

- An increase in autonomy is decided by the process owner, with the opinion of the technical lead and, for sensitive actions, of security: an agent does not grant itself more autonomy.
- No improvement bypasses the evals or the non-regression tests.
- A business rule is changed by its owner, not by the technical team to bring an error rate down.
- Lowering autonomy after an incident does not require waiting for the review.

## Connections

- **Upstream**: [Monitor the service](/skills/superviser-monitoring), [Provide support](/skills/assurer-support), [Manage an incident](/skills/gerer-incident).
- **Downstream**: [Maintain and evolve](/skills/maintenir-evoluer), [Evaluate an agent](/skills/evaluer-agent).
- **Workflow**: [Handling an incident and turning it into an improvement](/skills/workflows/traiter-un-incident).
- **Resources**: [Process governance: owner, control plan, continuous improvement](/frameworks/gouvernance-processus), [Process mining and augmented DMAIC](/frameworks/process-mining-dmaic), [Evaluating an agent](/frameworks/evaluation-agents), [Agent autonomy levels](/frameworks/niveaux-autonomie), [Progressive autonomy](/savoir/autonomie-progressive), [The weekly value review](/savoir/revue-de-valeur-hebdo).
