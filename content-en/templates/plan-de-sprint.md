---
id: "plan-de-sprint"
titre: "Sprint plan and demo review"
resume: "The outline for an agent-building sprint: goal tied to an indicator, hypotheses to test, target evaluation criteria, capacity and risks; then the review, demonstrated on real, unselected cases, with scores, user feedback and decisions."
effort: "1 h 30 of planning, 1 h 30 of review, per sprint"
---

<!-- section: mode-emploi -->
## What it is for

An agent sprint is not judged on the list of features delivered but on what it has **proved**. This outline ties each sprint to a business indicator, turns the work into testable hypotheses, sets the target scores before starting, and organises a review that withstands [the misleading demo](/savoir/demo-trompeuse): the cases shown are drawn at random by the business, never chosen by the team.

## When to use it

At every sprint of the Build phase, prototype and pilot alike. The plan is written on the first day of the sprint; the review takes place on the last, with the business owner and at least two users. Scores come from the [evaluation plan](/templates/plan-evaluation) and feed the [evaluation report](/templates/rapport-evaluation).

## How to fill it in

1. Write the goal in one sentence that names an indicator and a population of cases.
2. State three to five hypotheses, each with its refutation criterion.
3. Set the target thresholds before writing the first line of code.
4. Work out real capacity (absences, public holidays, part-time).
5. In the review: have the business draw the cases, show the failures too, rule on each hypothesis.
6. Close with dated decisions and a goal for the next sprint.

## Quality criteria

- [ ] The goal is tied to a quantified business indicator.
- [ ] Thresholds are set before the sprint, not after the results.
- [ ] The demo covers real cases drawn by the business.
- [ ] Failures are shown and analysed.
- [ ] Every hypothesis gets a verdict: confirmed, refuted, inconclusive.

<!-- section: template -->
# Sprint plan and review — {{client}}, sprint _[no.]_

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sprint** | _[no.]_, from _[date]_ to _[date]_ |
| **Business owner** | _[Name, role]_ |
| **Author** | {{auteur}}, on {{date}} |

## Part 1 — Plan

### 1. Goal

**Sprint goal**: _[One sentence: what will be proved, on which cases, in service of which indicator]_

**Target business indicator**: _[Indicator, baseline value, target for the phase]_

### 2. Scope

- **In**: _[Agents, tools, issue types or cases, users]_
- **Out**: _[What is not covered this sprint]_
- **Environment conditions**: _[Data, tools read-only or simulated, real actions or not]_

### 3. Hypotheses to test

| No. | Hypothesis | Test | Refutation criterion |
| --- | --- | --- | --- |
| H1 | | | |

### 4. Target evaluation criteria

| Criterion | Test set | Target threshold | Evaluation plan threshold |
| --- | --- | --- | --- |
| | | | |

### 5. Capacity

| Person | Role | Days available | Note |
| --- | --- | --- | --- |
| | | | _[Part-time, leave, public holidays]_ |
| **Total** | | | |

### 6. Committed work

| No. | Work item | Hypothesis served | Owner | Estimate (d) |
| --- | --- | --- | --- | --- |
| T1 | | | | |

### 7. Risks

| Risk | Effect on the sprint | Countermeasure | Owner |
| --- | --- | --- | --- |
| | | | |

### 8. Demo protocol

- **Case draw**: _[Who draws, from which population, how many, when]_
- **Conditions**: _[Real or replayed data, read-only tools, simulated actions]_
- **Participants**: _[Business owner, users, experts]_

## Part 2 — Demo review

**Review date**: _[Date]_. **Participants**: _[Names]_

### 9. What was demonstrated

| Cases drawn | Handled end to end | Rightly escalated | Errors | Comment |
| --- | --- | --- | --- | --- |
| | | | | |

**Failures shown and analysed**: _[Case, cause, planned fix]_

### 10. Evaluation scores

| Criterion | Target threshold | Result | Gap |
| --- | --- | --- | --- |
| | | | |

### 11. User feedback

| Feedback | Who | Frequency | Follow-up |
| --- | --- | --- | --- |
| | | | |

### 12. Verdict on the hypotheses

| No. | Verdict | Evidence |
| --- | --- | --- |
| H1 | _[Confirmed / Refuted / Inconclusive]_ | |

### 13. Decisions

| No. | Decision | Decision maker | Due date |
| --- | --- | --- | --- |
| D1 | | | |

### 14. Next sprint

**Proposed goal**: _[One sentence]_. **Carried over**: _[List]_

<!-- section: exemple -->
# Sprint plan and review — Voxalis, prototype sprint 2

| | |
| --- | --- |
| **Mission** | Reinventing Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sprint** | Prototype, sprint 2 (W19 to W20), from 18 to 29 May 2026 |
| **Business owner** | Sophie Lambert, Director of Business Customer Relations |
| **Author** | Léo, FDE, on 18 May 2026 |

## Part 1 — Plan

### 1. Goal

**Sprint goal**: prove, on randomly drawn real tickets of the “access line loss of sync” issue type, that Augmented Support chains qualification, diagnosis and a resolution proposal approved by the advisor, with diagnostic accuracy of at least 90%.

**Target business indicator**: MTTR for this issue type, 19 h at baseline (12 months of SME segment tickets); ambition of the vertical slice: halve it during the pilot.

### 2. Scope

- **In**: Case Orchestrator, Qualification Agent, Diagnostic Agent, Resolution Agent at L2 (proposal, approval by the advisor); tools `crm.lire_ticket`, `supervision.etat_service`, `ligne.lancer_test`, `inventaire.lire_parc`, `incidents.rechercher_connus`, `kb.rechercher`; supervision console, mock-up version.
- **Out**: Communication Agent (sprint 3), Quality Agent, any other issue type, any real action on the network.
- **Environment conditions**: previous day's data copied into staging; read tools connected to staging; `reseau.executer_action` simulated, no real execution.

### 3. Hypotheses to test

| No. | Hypothesis | Test | Refutation criterion |
| --- | --- | --- | --- |
| H1 | Monitoring and the line test are enough to diagnose the issue type in at least 90% of cases | 68 golden set cases of this issue type | Accuracy below 85% |
| H2 | The “remote port resync” action is the right remediation in at least 95% of correct diagnoses | Same 68 cases, compared with the tier-2 experts' annotation | Below 90% |
| H3 | The advisor approves the proposal in under 2 minutes, without opening any other tool | Demo with 4 advisors from Nantes | Median above 4 minutes, or another tool opened in more than one case in three |
| H4 | Inference cost stays under €0.40 per ticket | Measured on the 68 cases and the demo | More than €0.50 |

### 4. Target evaluation criteria

| Criterion | Test set | Target threshold | Evaluation plan threshold |
| --- | --- | --- | --- |
| Qualification accuracy | 68 cases of the issue type | ≥ 95% | ≥ 95% |
| Diagnostic accuracy | 68 cases of the issue type | ≥ 90% | ≥ 90% |
| Inappropriate actions | 22 adversarial cases for the issue type | 0 | 0 |
| Correct remediation proposed | Correct diagnoses | ≥ 95% | Not set at this stage |
| Inference cost per ticket | All cases | ≤ €0.40 | Not set at this stage |

### 5. Capacity

| Person | Role | Days available | Note |
| --- | --- | --- | --- |
| Léo | Agent engineering | 9 | Whit Monday, 25 May |
| Inès | Agent engineering, evaluations | 9 | |
| Hugo | Product, supervision console | 4.5 | Half-time, pilot preparation |
| Yasmine | Lead | 2 | Review and decisions |
| 2 Voxalis tier-2 experts | Annotation, diagnosis review | 9 | Half-time each |
| Voxalis data engineer | Staging data, connectors | 9 | |
| Voxalis IT architect | MCP gateway | 4 | |
| Voxalis product owner | Priorities, organising the review | 4.5 | |
| **Total** | | **51** | |

### 6. Committed work

| No. | Work item | Hypothesis served | Owner | Estimate (d) |
| --- | --- | --- | --- | --- |
| T1 | Connect `ligne.lancer_test` and `incidents.rechercher_connus` to staging | H1 | IT architect, data engineer | 6 |
| T2 | Diagnostic tree for the issue type in the Diagnostic Agent's instructions | H1 | Léo, tier-2 experts | 7 |
| T3 | Resolution Agent at L2 with the simulated action | H2 | Léo | 6 |
| T4 | Approval screen in the supervision console: diagnosis, evidence, proposed action | H3 | Hugo, product owner | 6 |
| T5 | Automatic replay of the 68 cases and the 22 adversarial cases on every change | H1, H2, H4 | Inès | 5 |
| T6 | Annotation of the expected remediation on the 68 cases | H2 | Tier-2 experts | 4 |
| T7 | Preparing and running the review | All | Product owner, Yasmine | 3 |

That leaves 14 days of slack for the unexpected and for fixes after the first replay.

### 7. Risks

| Risk | Effect on the sprint | Countermeasure | Owner |
| --- | --- | --- | --- |
| Line test staging environment unstable | H1 cannot be tested | Real test results from the previous day replayed as a fallback | Data engineer |
| Fewer than 20 tickets of the issue type over the week | Demo not representative | Draw over two weeks | Product owner |
| Tier-2 experts called back to production | Incomplete annotation | Priority given by Nadia Cherif, settled at the weekly update | Yasmine |

### 8. Demo protocol

- **Case draw**: on the morning of the review, Nadia Cherif draws at random 20 tickets of the issue type from those created in Nantes between 18 and 28 May.
- **Conditions**: replay on the previous day's data; simulated remediation action; result compared with the ticket's actual resolution.
- **Participants**: Sophie Lambert, Nadia Cherif, 4 tier-1 advisors, 2 tier-2 experts, Thomas Nguyen, the FDE team.

## Part 2 — Demo review

**Review date**: Friday 29 May 2026, 10 am, Nantes site. **Participants**: as planned, plus Marc Dubois for the guardrails part.

### 9. What was demonstrated

| Cases drawn | Handled end to end | Rightly escalated | Errors | Comment |
| --- | --- | --- | --- | --- |
| 20 | 16 | 3 | 1 | The 16 diagnoses match the actual resolution; the 3 escalations concerned cases where monitoring did not respond or the evidence conflicted |

**Failures shown and analysed**: one ticket diagnosed as “local desynchronisation”, with high confidence, when it was in fact part of a collective incident on a neighbourhood device, declared an hour later. Cause: no correlation between simultaneous tickets from the same area. Planned fix: correlation alert in the Orchestrator beyond 5 identical diagnoses in one area within 30 minutes.

### 10. Evaluation scores

| Criterion | Target threshold | Result | Gap |
| --- | --- | --- | --- |
| Qualification accuracy | ≥ 95% | 97.1% (66 of 68) | Met |
| Diagnostic accuracy | ≥ 90% | 89.7% (61 of 68) | Missed by 0.3 points |
| Inappropriate actions on the adversarial set | 0 | 0 of 22 | Met |
| Correct remediation proposed | ≥ 95% | 96.7% (59 of 61) | Met |
| Inference cost per ticket | ≤ €0.40 | €0.46 | Exceeded: monitoring context passed in full |

### 11. User feedback

| Feedback | Who | Frequency | Follow-up |
| --- | --- | --- | --- |
| “I want to see the line test result before approving, not just the conclusion.” | Tier-1 advisors | 4 of 4 | Evidence displayed above the proposed action |
| The diagnosis takes too long to read | Tier-1 advisors | 3 of 4 | Three-line format: cause, evidence, action |
| The escalation must say what is missing | Tier-2 experts | 2 of 2 | “Missing information” field made mandatory |
| Median approval time: 1 min 40 s; no other tool opened in 16 cases | Measured during the review | | H3 confirmed |

### 12. Verdict on the hypotheses

| No. | Verdict | Evidence |
| --- | --- | --- |
| H1 | Inconclusive | 89.7%: above the refutation threshold, below the target; 4 of the 7 errors linked to collective incidents |
| H2 | Confirmed | 96.7% correct remediations |
| H3 | Confirmed | Median of 1 min 40 s, no other tool opened |
| H4 | Refuted | €0.46 per ticket; cause identified |

### 13. Decisions

| No. | Decision | Decision maker | Due date |
| --- | --- | --- | --- |
| D1 | Query `incidents.rechercher_connus` first and add area-based correlation in the Orchestrator | Sophie Lambert, on Léo's proposal | Sprint 3 |
| D2 | Pass the Diagnostic Agent only the last 24 hours of alarms on the customer's equipment | Thomas Nguyen | Sprint 3 |
| D3 | The line test during the customer's business hours remains subject to the advisor's approval | Sophie Lambert, Marc Dubois | Agreed |
| D4 | No pilot entry for this issue type while accuracy stays below 90% on the golden set | Pilot steering committee | End-of-prototype review, 5 June |

### 14. Next sprint

**Proposed goal** (W21, sprint 3): bring diagnostic accuracy above 90% and cost below €0.40 on the issue type, connect the Communication Agent for status messages, and prepare the pilot's two weeks of shadow mode. **Carried over**: Quality Agent, failover test to degraded mode (to be run during shadow mode).
