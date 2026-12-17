---
id: "checklist-llmops"
titre: "LLMOps and AgentOps checklist"
resume: "The checklist for running agents in production: versions, regression evals, tracing, alerts, progressive roll-out, model updates, costs, incidents, feedback loop into the golden set, roles and on-call. Status and evidence for every line."
effort: "1 day to gather evidence, 2 h of review"
---

<!-- section: mode-emploi -->
## What it is for

An agent in production changes without anyone touching the code: the model evolves, data drifts, usage shifts. This checklist verifies that the team knows how to **see** (traces, dashboards, alerts), **prevent** (versions, regression evals, progressive roll-out), **react** (rollback, incidents, on-call) and **learn** (feedback loop into the golden set). It applies [AgentOps](/frameworks/agentops) practices, [eval-driven development](/frameworks/eval-driven-development) and [cost management](/frameworks/finops-ia).

## When to use it

Before each scale-up step (first wave, next wave, new scope), then every quarter. It complements the [go-live checklist](/templates/checklist-mise-en-production), which focuses on launch, and the [runbook](/templates/runbook-agent), which describes the operations routines.

## How to fill it in

1. For each line, attach evidence that can be consulted: dashboard, configuration, minutes, test result.
2. Give a status: compliant, partial, non-compliant. “Planned” counts as non-compliant.
3. Classify each gap: blocking for scale-up, or reservation with a due date.
4. Have the summary approved by the person who will run operations on the client side, not by the team that built the system.

## Quality criteria

- [ ] Each line has evidence that can be consulted, not a statement.
- [ ] A rollback has actually been executed and timed.
- [ ] Alert thresholds are quantified and linked to the evaluation thresholds.
- [ ] Cost per case is measured and compared with the business case.
- [ ] Each operations role is held by a named person on the client side.

<!-- section: template -->
# LLMOps and AgentOps checklist — {{client}}, _[System name]_

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Review** | _[Before wave no. / Quarterly]_ on {{date}} |
| **Prepared by** | {{auteur}} |
| **Approved by** | _[Head of operations on the client side]_ |

**Statuses**: Compliant / Partial / Non-compliant. **Gap**: B (blocking for scale-up) or R (reservation with a due date).

## 1. Versions

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| V1 | Prompts and instructions versioned, each version linked to an evaluation result | | | |
| V2 | Tool definitions versioned, compatibility checked | | | |
| V3 | Model version pinned and explicit for each agent | | | |
| V4 | Configuration (thresholds, caps, action catalogue) versioned | | | |

## 2. Automated evals and regression testing

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| E1 | Golden set and adversarial set replayed automatically on every change | | | |
| E2 | Deployment blocked automatically below the thresholds | | | |
| E3 | Periodic replay in production (nightly or weekly) | | | |
| E4 | Judge models calibrated on human ratings | | | |

## 3. Tracing and dashboards

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| T1 | End-to-end trace per case, including human decisions | | | |
| T2 | Quality dashboard: scores, escalations, human corrections | | | |
| T3 | Operational dashboard: volumes, latency, tool errors | | | |
| T4 | Business dashboard linked to the value indicators | | | |

## 4. Alerts

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| A1 | Quantified alert thresholds on quality, latency, errors and cost | | | |
| A2 | Recipient and response time for each alert | | | |
| A3 | Alerts tested by fault injection | | | |

## 5. Progressive roll-out and rollback

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| D1 | Activation by scope (site, issue type, share of traffic) | | | |
| D2 | Criteria for moving from one step to the next | | | |
| D3 | One-command rollback, executed and timed | | | |
| D4 | Degraded mode without agents, tested | | | |

## 6. Model updates

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| M1 | Watch on deprecations announced by the provider | | | |
| M2 | Procedure to qualify a new model on the golden set | | | |
| M3 | Progressive, reversible switchover | | | |

## 7. Cost per case and budgets

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| C1 | Cost per case measured, by agent and by lane | | | |
| C2 | Comparison with the cost assumed in the business case | | | |
| C3 | Hard cap per case and monthly budget, with an alert | | | |

## 8. Incidents and post-mortems

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| I1 | Definition and severity levels of an agent incident | | | |
| I2 | Handling procedure, linked to the client's incident process | | | |
| I3 | Blameless post-mortem for every incident, actions tracked | | | |

## 9. Feedback loop into the golden set

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| GS1 | Errors observed in production become evaluation cases | | | |
| GS2 | Annotation by business experts, at a defined pace | | | |
| GS3 | Golden set governance: owner, versions, representativeness | | | |

## 10. Roles and on-call

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| R1 | Head of agent operations named on the client side | | | |
| R2 | Operations team trained, target headcount reached | | | |
| R3 | On-call defined, hours and escalation | | | |
| R4 | Governance committee that decides on changes in autonomy | | | |

## Summary

| Area | Compliant | Partial | Non-compliant | Blocking |
| --- | --- | --- | --- | --- |
| | | | | |

**Decision**: _[Scale-up authorised / authorised with reservations / refused]_

**Reservations**: _[List, due date, owner]_

<!-- section: exemple -->
# LLMOps and AgentOps checklist — Voxalis, Augmented Support

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Review** | Before wave 1 (West, W30), review of 29 July 2026 |
| **Prepared by** | Inès, FDE, with the Voxalis AgentOps lead |
| **Approved by** | Thomas Nguyen, Head of Data & AI |

**Statuses**: Compliant / Partial / Non-compliant. **Gap**: B (blocking for scale-up) or R (reservation with a due date).

## 1. Versions

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| V1 | Prompts versioned | Compliant | Single repository; 23 versions released during the pilot, each linked to its evaluation report | |
| V2 | Tools versioned | Compliant | The 9 MCP gateway tools at version 1.3; contract tests run on every release | |
| V3 | Model pinned | Compliant | Model version pinned per agent in the configuration; no floating version | |
| V4 | Configuration versioned | Compliant | Escalation thresholds, caps and action catalogue in the repository, reviewed in committee | |

## 2. Automated evals and regression testing

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| E1 | Replay on every change | Compliant | 600 golden set cases, 142 cases from the pilot and 120 adversarial cases replayed in 40 minutes on every release | |
| E2 | Blocking below the thresholds | Compliant | Release refused if qualification < 95%, diagnosis < 90%, message compliance < 98% or a single inappropriate action; 2 actual blocks during the pilot | |
| E3 | Replay in production | Compliant | Nightly replay on the golden set; 30-day trend chart | |
| E4 | Judge models calibrated | Partial | Message compliance judge calibrated on 80 rated cases (94% agreement); evidence quality judge calibrated on only 50 cases | R: 150 rated cases before wave 2, Inès and tier-2 experts |

## 3. Tracing and dashboards

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| T1 | End-to-end trace | Compliant | OpenTelemetry traces linked to the ticket, advisor approvals included; 13-month retention | |
| T2 | Quality dashboard | Compliant | Weekly scores on the 5% sample reviewed by tier-2 experts, escalation rate, correction rate | |
| T3 | Operational dashboard | Compliant | Volumes by lane, 95th percentile latency, errors by tool | |
| T4 | Business dashboard | Partial | MTTR, FCR, reopening and resolution with no human intervention tracked; fully loaded cost per ticket not yet calculated automatically by finance | R: feed into the value dashboard before wave 2, Hugo and management control |

## 4. Alerts

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| A1 | Quantified thresholds | Compliant | Weekly diagnosis correctness < 88%; escalation rate > 1.5 times the average over 2 h; errors on one tool > 5% over 15 min; hourly cost > 150% of forecast; more than 5 identical diagnoses in one area within 30 min | |
| A2 | Recipients and response times | Compliant | AgentOps on-call within 15 minutes; Network Department for area-level correlations | |
| A3 | Alerts tested | Compliant | Simulated monitoring outage and cost overrun injected on 22 July: alerts received in 3 and 6 minutes | |

## 5. Progressive roll-out and rollback

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| D1 | Activation by scope | Compliant | Activation by site, by issue type and by share of traffic; West wave plan: 25% of tickets in the first week, 100% in W32 if the criteria are met | |
| D2 | Criteria for moving on | Compliant | No extension if reopening exceeds 10% or if there is an inappropriate action during the week | |
| D3 | Rollback | Compliant | Executed on 15 July in staging, then in production out of hours: back to the previous version in 4 minutes | |
| D4 | Degraded mode | Compliant | Switch to the assisted lane without agents tested during the pilot's shadow mode (W23), repeated on 22 July | |

## 6. Model updates

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| M1 | Watch on deprecations | Partial | Tracked by the FDE team; not yet written into the Voxalis AgentOps roles | R: AgentOps job description updated in W31, Thomas Nguyen |
| M2 | Qualifying a new model | Compliant | Written procedure: full replay, agent-by-agent comparison, review of 50 traces by tier-2 experts, decision by the AI governance committee | |
| M3 | Progressive switchover | Compliant | Same mechanism as D1, per agent | |

## 7. Cost per case and budgets

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| C1 | Cost per case measured | Compliant | €0.38 of inference per ticket on average over the pilot, broken down by agent and by lane | |
| C2 | Comparison with the business case | Compliant | Projection over 420,000 tickets consistent with the €0.55M a year “inference and platform” envelope; note from Julien Faure dated 24 July | |
| C3 | Caps and budget | Compliant | Hard cap of €1.20 per case across all agents, stop and escalation beyond it; monthly budget per site with an alert at 80% | |

## 8. Incidents and post-mortems

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| I1 | Severity defined | Compliant | Three levels: inappropriate action or data leak (critical), incorrect customer message (major), quality degradation (minor) | |
| I2 | Procedure linked to the client's process | Compliant | Agent incidents logged in the IT department's incident management tool, under a dedicated category | |
| I3 | Post-mortems | Compliant | Post-mortem of the two minor incidents in W24 (duplicate messages sent): cause, a tool call retried without an idempotency key; fix and regression test added | |

## 9. Feedback loop into the golden set

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| GS1 | Errors into evals | Compliant | The Quality Agent flags corrected or reopened cases; 142 cases added during the pilot | |
| GS2 | Annotation | Compliant | Two tier-2 experts, 4 h a week, weekly annotation queue | |
| GS3 | Golden set governance | Partial | Owner named (Sophie Lambert); representativeness not checked for sites outside the West | B for wave 2: sample of 100 North and East cases annotated before W33, tier-2 experts |

## 10. Roles and on-call

| No. | Check | Status | Evidence | Gap |
| --- | --- | --- | --- | --- |
| R1 | Lead named | Compliant | Voxalis AgentOps lead named on 1 July, reporting to Thomas Nguyen | |
| R2 | Team trained | Partial | 2 of the 3 planned FTE in post and trained; the third arrives in W33 | R: FDE pair as back-up until they arrive, Léo |
| R3 | On-call | Compliant | Monday to Saturday, 8 am to 8 pm, aligned with site hours; outside those hours, autonomous network actions are suspended and tickets wait for the assisted lane | |
| R4 | Governance committee | Compliant | Monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad: mandate signed on 22 July (autonomy decisions, quarterly review of permissions), first meeting on 6 August | |

## Summary

| Area | Compliant | Partial | Non-compliant | Blocking |
| --- | --- | --- | --- | --- |
| Versions and evals | 7 | 1 | 0 | 0 |
| Observability and alerts | 6 | 1 | 0 | 0 |
| Roll-out and models | 6 | 1 | 0 | 0 |
| Costs and incidents | 6 | 0 | 0 | 0 |
| Golden set and roles | 5 | 2 | 0 | 1 for wave 2 |

**Decision**: move to wave 1 (West) authorised with reservations on 29 July 2026 by Thomas Nguyen and Sophie Lambert. Wave 2 (North and East, W33) is conditional on GS3 (feedback loop into the golden set) being cleared.

**Reservations**

| Reservation | Due | Owner |
| --- | --- | --- |
| E4: calibration of the evidence quality judge on 150 cases | Before W33 | Inès, tier-2 experts |
| T4: fully loaded cost per ticket in the value dashboard | Before W33 | Hugo, management control |
| M1: model watch written into the AgentOps roles | W31 | Thomas Nguyen |
| R2: back-up until the third AgentOps FTE arrives | W33 | Léo |
| GS3: 100 North and East cases annotated (blocking for wave 2) | Before W33 | Tier-2 experts |
