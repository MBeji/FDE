---
id: "portefeuille-priorise"
titre: "Prioritised portfolio and roadmap"
resume: "The decision deliverable of the Target phase: every use case scored on a weighted grid, those kept, deferred or dropped with the reason, then the roadmap in waves tested against dependencies and capacity."
effort: "2 to 3 days, after the cases have been assessed"
---

<!-- section: mode-emploi -->
## What it is for

This document turns a list of use cases into a decision: what we do, in what order, with what resources, and what we do not do. It then protects the mission: any request to reopen a dropped case is answered with a decided score, not an opinion.

## When to use it

At the end of the [Target](/methode/cibler) phase, for gate G2. The inputs are the domain's [use case sheets](/templates/canevas-cas-usage) and [business case](/templates/business-case). The [Prioritisation](/outils/priorisation) tool calculates the scores and draws the matrix.

## How to fill it in

1. Set the grid (criteria, weights, anchors) with the process owner and finance before scoring.
2. Score every case, including those you sense are out of the running: a case dropped without a score will come back.
3. Place the cases in the [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite), then decide. The matrix proposes; dependencies and capacity dispose.
4. For each deferred case, write the condition that will reopen it.
5. Build the waves by scope and by autonomy, not case by case.

## Quality criteria

- [ ] Each criterion has a weight and anchors; the scores are reproducible.
- [ ] Every case identified appears in the table, dropped ones included.
- [ ] Each decision rests on one factual reason.
- [ ] The cases kept reinforce each other on a single flow.
- [ ] Each wave has a scope, an expected proof and a date.
- [ ] The workload is tested against real capacity, with the bottleneck named.

<!-- section: template -->
# Prioritised portfolio and roadmap — {{client}} — {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Decision body** | _[Committee, date]_ |

## 1. Summary

_[Three to five sentences: how many cases identified, how many kept, the logic that links them, what this commits, what is asked of the committee.]_

## 2. Scoring grid

Each criterion is scored from 1 to 5. The value score and the feasibility score are weighted averages.

| Dimension | Criterion | Weight | Score 1 | Score 5 |
| --- | --- | --- | --- | --- |
| Value | _[Criterion linked to the sponsor's objective no. 1]_ | _[%]_ | | |
| Value | _[Criterion linked to objective no. 2]_ | | | |
| Value | _[Effect for the end customer]_ | | | |
| Value | _[Knock-on effect on the other cases]_ | | | |
| Feasibility | _[Data and knowledge]_ | | | |
| Feasibility | _[Integration with IT systems]_ | | | |
| Feasibility | _[Risk control]_ | | | |
| Feasibility | _[Acceptability and change effort]_ | | | |

**Reading thresholds**: _[High from… ; medium from… to… ; low below…]_

| Quadrant | Definition | Default treatment |
| --- | --- | --- |
| Quick win | Medium to high value, high feasibility | Launch early |
| Core or structural bet | High value, medium feasibility | Launch while securing the prerequisites |
| To incubate | High value, low feasibility | Remove the obstacle before investing |
| To drop | Low value | Do not launch |

_[Medium value without high feasibility: defer if an identified obstacle can be removed, otherwise drop.]_

## 3. Scored use cases

| No. | Use case | Rung | _[V1]_ | _[V2]_ | _[V3]_ | _[V4]_ | Value | _[F1]_ | _[F2]_ | _[F3]_ | _[F4]_ | Feasibility | Quadrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | _[1 to 5]_ | | | | | | | | | | | |

## 4. Matrix

| | Low feasibility | Medium feasibility | High feasibility |
| --- | --- | --- | --- |
| **High value** | _[Case numbers]_ | | |
| **Medium value** | | | |
| **Low value** | | | |

## 5. Decisions

**Kept**

| No. | Use case | Role in the portfolio | Reason |
| --- | --- | --- | --- |
| | | _[Quick win / Core / Structural bet]_ | |

**Deferred**

| No. | Use case | Reason | Condition for review | Due |
| --- | --- | --- | --- | --- |
| | | | _[Observable fact that reopens the case]_ | |

**Dropped**

| No. | Use case | Reason |
| --- | --- | --- |
| | | |

## 6. Roadmap in waves

| Use case | Wave 1 — _[Name, dates]_ | Wave 2 — _[Name, dates]_ | Wave 3 — _[Name, dates]_ |
| --- | --- | --- | --- |
| | _[Scope and autonomy level]_ | | |
| **Proof expected at the end of the wave** | | | |

## 7. Dependencies

| Item | Depends on | Owner | Due | If the dependency is not cleared |
| --- | --- | --- | --- | --- |
| | | | | |

## 8. Capacity

| Resource | Available capacity | Estimated workload | Load | Comment |
| --- | --- | --- | --- | --- |
| | _[FTE-weeks over the period]_ | | | |

**Bottleneck**: _[The limiting resource, and the countermeasure]_

## 9. Decisions requested and next steps

| Decision requested | Recommendation | If no decision |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# Prioritised portfolio and roadmap — Voxalis — Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.0 of 10 March 2026 |
| **Author** | Hugo, FDE |
| **Decision body** | Steering committee of 12 March 2026 (gate G2) |

## 1. Summary

Fourteen use cases were identified in the domain at the workshop on 25 February, then assessed and scored in W8. We recommend keeping five. They sit on the same flow, from incoming ticket to customer back up and running, and reinforce each other: qualification feeds diagnosis, which conditions resolution. Four cases are deferred with a condition for review, five are dropped. The portfolio kept matches the business case approved by Julien Faure: €3.1M of initial investment for €5.4M of annual value at steady state. The team's capacity covers these five cases, not a sixth.

## 2. Scoring grid

Grid set on 20 February with Sophie Lambert and management control, before the workshop.

| Dimension | Criterion | Weight | Score 1 | Score 5 |
| --- | --- | --- | --- | --- |
| Value | V1. Resolution time | 30% | No effect on MTTR | Acts on more than a third of the 31 h |
| Value | V2. Cost per ticket | 30% | No effect on the €41 | Removes work on most of the 420,000 tickets |
| Value | V3. Customer experience and retention | 20% | Invisible to the customer | Changes what the customer goes through during the incident |
| Value | V4. Knock-on effect | 20% | Isolated case | Prerequisite for at least two other cases |
| Feasibility | F1. Data and knowledge | 30% | Data missing or unusable | Data available, labelled, up to date |
| Feasibility | F2. Integration with IT systems | 30% | Application with no programmatic access, outside the domain | Existing API in an application within the domain |
| Feasibility | F3. Risk control | 20% | Costly, irreversible error | Error detectable and reversible with no damage |
| Feasibility | F4. Acceptability and change effort | 20% | Likely rejection by customers or teams | Requested by those who will use it |

**Reading thresholds**: high from 4.0; medium from 3.0 to 3.9; low below 3.0.

| Quadrant | Definition | Default treatment |
| --- | --- | --- |
| Quick win | Medium to high value, high feasibility | Launch early |
| Core or structural bet | High value, medium feasibility | Launch while securing the prerequisites |
| To incubate | High value, low feasibility | Remove the obstacle before investing |
| To drop | Low value | Do not launch |

Medium value without high feasibility: defer if an identified obstacle can be removed, otherwise drop.

## 3. Scored use cases

| No. | Use case | Rung | V1 | V2 | V3 | V4 | Value | F1 | F2 | F3 | F4 | Feasibility | Quadrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Automatic ticket qualification and routing | 2 | 4 | 4 | 4 | 5 | **4.2** | 5 | 4 | 5 | 4 | **4.5** | Quick win |
| 2 | Automated technical diagnosis | 4 | 5 | 5 | 3 | 5 | **4.6** | 3 | 3 | 5 | 4 | **3.6** | Core |
| 3 | Autonomous resolution of the 12 recurring issue types | 4 | 5 | 5 | 5 | 4 | **4.8** | 4 | 2 | 3 | 3 | **3.0** | Structural bet |
| 4 | Proactive customer communication | 3 | 3 | 3 | 5 | 4 | **3.6** | 4 | 4 | 4 | 5 | **4.2** | Quick win |
| 5 | Tier-2 expert assistant (case search and summary) | 2 | 4 | 4 | 2 | 3 | **3.4** | 4 | 4 | 5 | 5 | **4.4** | Quick win |
| 6 | Predictive fault detection | Predictive model | 5 | 5 | 5 | 2 | **4.4** | 1 | 1 | 3 | 4 | **2.0** | To incubate |
| 7 | First-line voicebot | 4 | 2 | 4 | 3 | 3 | **3.0** | 2 | 2 | 3 | 3 | **2.4** | Medium value, low feasibility |
| 8 | Automatic credit note generation | 3 | 2 | 4 | 3 | 2 | **2.8** | 3 | 3 | 1 | 3 | **2.6** | To drop |
| 9 | Automated handling of change requests | 3 | 3 | 5 | 4 | 3 | **3.8** | 4 | 2 | 2 | 3 | **2.8** | Medium value, low feasibility |
| 10 | Customer self-service diagnosis | 4 | 3 | 4 | 4 | 3 | **3.5** | 3 | 2 | 2 | 3 | **2.5** | Medium value, low feasibility |
| 11 | Scheduling of on-site interventions | Optimisation | 5 | 4 | 4 | 2 | **3.9** | 2 | 2 | 3 | 2 | **2.2** | Medium value, low feasibility |
| 12 | Assisted knowledge base updates | 3 | 3 | 3 | 2 | 5 | **3.2** | 4 | 4 | 4 | 4 | **4.0** | Quick win |
| 13 | Real-time help during the call | 2 | 2 | 3 | 3 | 3 | **2.7** | 3 | 3 | 5 | 3 | **3.4** | To drop |
| 14 | Contact reason analysis | 2 | 1 | 2 | 4 | 3 | **2.3** | 4 | 4 | 5 | 4 | **4.2** | To drop |

The rung refers to the solution ladder: 1 rule, 2 single model call, 3 workflow, 4 agent, 5 multi-agent system. Cases 6 and 11 call for other techniques. The flow formed by cases 1 to 5 will be assessed as a single system in the Design phase.

## 4. Matrix

| | Low feasibility (below 3.0) | Medium feasibility (3.0 to 3.9) | High feasibility (4.0 and above) |
| --- | --- | --- | --- |
| **High value (4.0 and above)** | 6 | 2, 3 | 1 |
| **Medium value (3.0 to 3.9)** | 7, 9, 10, 11 | — | 4, 5, 12 |
| **Low value (below 3.0)** | 8 | 13 | 14 |

## 5. Decisions

**Kept: five cases, one flow**

| No. | Use case | Role in the portfolio | Reason |
| --- | --- | --- | --- |
| 1 | Automatic ticket qualification and routing | Quick win | Reversible error, data ready: 12 months of classified tickets. Feeds all the other cases |
| 2 | Automated technical diagnosis | Core of the system | Acts on the 23% of resolution time spent gathering information and on part of the 41% spent waiting between tiers. Read-only |
| 3 | Autonomous resolution of the 12 recurring issue types | Structural bet | Highest value in the portfolio: 58% of incidents fall into these issue types. Feasibility to be built with the Network Department |
| 4 | Proactive customer communication | Quick win | Acts on waiting on the customer (18% of resolution time) and on satisfaction. Visible early to SMEs |
| 5 | Tier-2 expert assistant | Quick win | Reuses the diagnosis for complex cases. Brings on board the experts, on whom annotation depends |

**Deferred: four cases**

| No. | Use case | Reason | Condition for review | Due |
| --- | --- | --- | --- | --- |
| 6 | Predictive fault detection | Insufficient data: short alarm history, not linked to tickets, no event bus | Twelve months of alarms stored and linked to tickets. Storage to be started by Thomas Nguyen now | Committee review at 12 months |
| 9 | Automated handling of change requests | Outside the charter's initial scope (technical incidents first); touches the order chain and billing | Roll-out completed on incidents and value measured | After W39 |
| 10 | Customer self-service diagnosis | Exposes the diagnosis externally before it has proved itself internally | Diagnosis correctness held in production for three months | Measurement at +3 months |
| 12 | Assisted knowledge base updates | Well placed in the matrix, but a sixth case for a capacity of five. Requires annotated closed cases that do not yet exist | Flow of closed, checked cases available. The manual review of the articles for the 12 issue types remains a prerequisite of case 2, outside this case | Review in the Design phase |

**Dropped: five cases**

| No. | Use case | Reason |
| --- | --- | --- |
| 7 | First-line voicebot | Acts on making contact, not on the 64% of resolution time lost waiting and gathering information. No call corpus, telephony to integrate, voice reception poorly received by SME managers |
| 8 | Automatic credit note generation | Financial risk: an error is a direct loss, hard to recover. Low value and outside the scope of technical incidents |
| 11 | Scheduling of on-site interventions | Outside the charter's scope: carrying out interventions is the Network Department's responsibility. Passed to it with the sheet |
| 13 | Real-time help during the call | Speeds up one step of the as-is process without removing any wait. Redundant with cases 1 and 2 |
| 14 | Contact reason analysis | No effect on the charter's indicators. Feasible, but not the question asked |

The decision left open by the charter is thereby settled: the scope stays focused on technical incidents. Extension to change requests is deferred; extension to complaints and billing is not retained.

## 6. Roadmap in waves

The waves here describe the widening of scope and autonomy. They precede and encompass the three regional roll-out waves. Two phases prepare them: Reinvent (W10 to W13) and Design (W14 to W17).

| Use case | Wave 1 — Prototype (W18 to W21) | Wave 2 — Nantes pilot (W22 to W29) | Wave 3 — Roll-out (W30 to W39) |
| --- | --- | --- | --- |
| 1. Qualification | One issue type end to end | All incidents on the site | All regions, checked by sampling |
| 2. Diagnosis | The same issue type, read-only | The 12 recurring issue types | All regions |
| 3. Resolution | The same issue type, every action approved | Shadow mode, then low-risk actions from a restricted catalogue, extended on evidence | The 12 issue types; any other action subject to approval |
| 4. Communication | Status messages for the issue type | Status messages for all pilot cases | All regions; commercial gestures always subject to approval |
| 5. Tier-2 assistant | — | File prepared at every escalation | All regions |
| **Proof expected at the end of the wave** | Evaluation thresholds met on the issue type | Gate G5 criteria: resolution time, quality, usage, no inappropriate action | Indicators stable from one region to the next; Voxalis team self-sufficient |

Issue type envisaged for the prototype: “access line loss of sync”, frequent and fully documented. To be confirmed in the Design phase.

## 7. Dependencies

| Item | Depends on | Owner | Due | If the dependency is not cleared |
| --- | --- | --- | --- | --- |
| Case 2 | Articles for the 12 issue types reviewed and validated | Sophie Lambert | W17 | Diagnosis limited to the issue types whose articles are up to date |
| Case 2 | Programmatic access to the applications needed for diagnosis, including those without an API | Karim Haddad | W17 | Prototype on the applications already open only |
| Case 3 | Remediation catalogue classified by risk, validated by the Network Department | Sophie Lambert, Karim Haddad | W16 | Resolution kept under systematic approval |
| Case 3 | Diagnosis correctness at threshold on the reference case set | Thomas Nguyen | W21 | No autonomous action; the pilot starts without case 3 |
| Case 4 | Message templates validated by Customer Relations and by Élise Martin (DPO) | Sophie Lambert | W17 | Status messages limited to the acknowledgement of receipt |
| All | Reference case set annotated by the tier-2 experts | Thomas Nguyen | W16 | No move to prototype |
| All | Position on jobs agreed with the HR director and employee representatives | Isabelle Moreau | W13 | No communication to the sites, pilot postponed |

## 8. Capacity

Period from W10 to W29, i.e. 20 weeks, 16 of them for design and build (W14 to W29).

| Resource | Available capacity | Estimated workload | Load | Comment |
| --- | --- | --- | --- | --- |
| Engineering: Léo, Inès, seconded IT architect and data engineer (3 days a week each) | 51 FTE-weeks over W14 to W29 | 49: common foundation 12, case 1: 5, case 2: 11, case 3: 12, case 4: 5, case 5: 4 | 96% | A sixth case (6 to 8 FTE-weeks) does not fit |
| Seconded tier-2 experts (2 half-time) | 20 FTE-weeks over W10 to W29 | 19: target process workshops 3, reference case annotation 6, article review 3, remediation catalogue 2, pilot reviews 5 | 95% | The mission's bottleneck |
| Strategy, product, change: Hugo, product owner, change management expert | 50 FTE-weeks over W10 to W29 | 42 | 84% | Margin used for employee relations and training |

**Bottleneck**: the tier-2 experts. Proposed countermeasure: temporary reinforcement of two experts for annotation, from W12 to W15, to be decided by Sophie Lambert before 20 March.

## 9. Decisions requested and next steps

| Decision requested | Recommendation | If no decision |
| --- | --- | --- |
| Keep the five cases 1 to 5 out of the fourteen identified and defer predictive fault detection | Yes: the five cases reinforce each other on the same flow; predictive detection does not have the data (feasibility of 2.0) | The Reinvent phase does not start in W10 |
| Keep the scope on technical incidents until the end of the roll-out | Yes: capacity covers five cases, not a sixth | The scope drifts, the tier-2 experts become overloaded |
| Reinforce annotation with two tier-2 experts from W12 to W15 | Yes: it is the bottleneck | Reference case set late, prototype pushed back |
