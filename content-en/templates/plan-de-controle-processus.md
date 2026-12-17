---
id: "plan-de-controle-processus"
titre: "Process control plan"
resume: "The process owner's document once the system is in production: indicators read on three tiers, alert thresholds and responses, change rules, review rhythm and improvement backlog. What stops the pilot's results from eroding."
effort: "2 days to set up with the process owner, then one hour per review"
---

<!-- section: mode-emploi -->
## What it is for

The control plan states how the process is held once the agents are in production: who answers for it, which indicators are read, at what threshold someone reacts and who is allowed to change what. It is the Control step of Lean Six Sigma, applied to a process in which agents work.

It replaces neither the [value dashboard](/templates/tableau-de-bord-valeur), which reconciles results with the business case, nor the [runbook](/templates/runbook-agent), which is used to operate an agent. It belongs to the process owner.

## When to use it

In the Industrialise phase, during the last roll-out wave at the latest. It is required at gate G6, and the client's ability to keep it up alone is checked at gate G7. Unnecessary for a prototype or a short pilot: the [pilot plan](/templates/plan-pilote) is enough.

## How to fill it in

1. Write the owner's mandate with the sponsor.
2. Choose few indicators, arranged on three tiers: process and people, technology and data, models and agents.
3. For each: an automatic source, an alert threshold, a response, a name.
4. Set who decides on each type of change.
5. Fit the reviews into existing governance bodies.
6. Open the deviation log and the improvement backlog at the first review.

## Quality criteria

- [ ] The owner is a business person, with a written mandate.
- [ ] The top-tier indicators are those of the business case.
- [ ] Every alert threshold has a written response and a person who triggers it.
- [ ] No indicator depends on a manual reading.
- [ ] Every type of change has a decision-maker and required evidence.
- [ ] A periodic review reruns the analysis of real paths.
- [ ] The date from which the client runs each review without the FDE team is set.

<!-- section: template -->
# Process control plan — {{client}} — {{domaine}}

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Process** | _[Trigger and outcome]_ |
| **Process owner** | _[Name, job title]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |
| **Versioned references** | _[Process model, rules register, human-agent matrix: version numbers]_ |
| **Review body** | _[Name, frequency, chair]_ |

## 1. Owner's mandate

_[What they answer for, what they arbitrate, the improvement budget at their disposal, who stands in for them.]_

## 2. Indicators and thresholds

### Process and people

| Indicator | Definition | Source | Frequency | Baseline | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _[Cycle time]_ | | | | | | | | |
| _[Cost per transaction]_ | | | | | | | | |
| _[Rework rate]_ | | | | | | | | |
| _[Human intervention rate]_ | | | | | | | | |
| _[Adoption]_ | | | | | | | | |

### Technology and data

| Indicator | Definition | Source | Frequency | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| _[Tool availability, knowledge freshness, inference cost]_ | | | | | | | |

### Models and agents

| Indicator | Definition | Source | Frequency | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| _[Evaluation scores, drift, escalations, inappropriate actions]_ | | | | | | | |

## 3. Conformance to the model

| Planned path | Expected share | Observed share | Gap to examine |
| --- | --- | --- | --- |
| | | | |

_[Rule for handling a new path: from what share of the volume it is examined, and by whom.]_

## 4. Change rules

| Type of change | Who requests | Who decides | Evidence required | Record |
| --- | --- | --- | --- | --- |
| _[Business rule, lane entry criterion]_ | | | | |
| _[Autonomy level]_ | | | | |
| _[Prompt, tool, model]_ | | | | |
| _[Stopping a lane or an agent]_ | | | | |

## 5. Review rhythm

| Review | Frequency | Participants | Agenda | Output |
| --- | --- | --- | --- | --- |
| | | | | |

## 6. Deviation and decision log

| Date | Deviation or request | Established cause | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 7. Improvement backlog

| Topic | Origin | Expected gain | Verdict | Priority |
| --- | --- | --- | --- | --- |
| | _[Path review, incident, front line]_ | | _[Eliminate / Re-engineer / Automate / Agentify]_ | |

## 8. Sign-off

| Role | Name | Date |
| --- | --- | --- |
| Process owner | | |
| Sponsor | | |
| CIO or operations | | |

<!-- section: exemple -->
# Process control plan — Voxalis — Business Support & After-Sales

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Process** | Handling of an SME technical incident, from report to confirmed restoration |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **Version** | 1.0 of 1 October 2026, approved at the committee's third session; 1.1 of 22 January 2027, after the +3-month measurement |
| **Author** | Hugo, FDE, with the Augmented Support product owner and the AgentOps lead |
| **Versioned references** | Three-lane process model; rules register; human-agent matrix, version 2.0 onwards |
| **Review body** | AI governance committee, monthly, co-chaired by Sophie Lambert and Karim Haddad |

## 1. Owner's mandate

Sophie Lambert answers for the lead time, cost and quality of SME incident handling, across all lanes. She arbitrates between the sites, the AgentOps team and the Network Department. She decides on business rules and lane entry criteria. She proposes autonomy changes to the committee. Nadia Cherif stands in for her on stop decisions for her site.

## 2. Indicators and thresholds

### Process and people

| Indicator | Definition | Source | Frequency | Baseline | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mean time to resolution | From opening to closure, in clock hours; also read by lane | System traces | Weekly | 31 h | 12 h at 18 months | More than 16 h two weeks running | Read by lane, then by issue type | Sophie Lambert |
| Cost per ticket | Fully loaded cost of the domain divided by tickets | Management control | Quarterly | €41 | €26 | More than 10% off the business case trajectory | Review with Julien Faure | Product owner |
| Reopen rate | Tickets reopened after closure | System traces | Weekly | 14% | 7% | More than 10% | Reread 30 reopened tickets, root cause analysis | Site manager |
| Resolution with no human intervention | Cases closed without any action or approval by a person | Decision log | Weekly | 0% | 35% | Below 28%, or a 5-point drop in one week | Look for the issue type or tool at fault | AgentOps lead |
| Proposals accepted without correction, assisted lane | Share of proposals approved as is | Supervision console | Weekly | Not applicable | At least 85% | Below 80%; or above 98% with a decision time under 10 seconds; or control cases not detected | Case review with the supervisors | Site manager |
| Daily use of the supervision console | Advisors active each day | Supervision console | Weekly | Not applicable | At least 90%; 16 advisors out of 18 at the end of the pilot | Below 80% on a site | Interviews, half a day of observation | Site manager |

Measurements at +3 months, entered in the deviation log: mean time to resolution 13.2 h, cost per ticket €29, reopen rate 8%, resolution with no human intervention 33%.

### Technology and data

| Indicator | Definition | Source | Frequency | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Availability of the tools exposed to agents | Successful calls over attempted calls, by tool | Observability | Continuous | To be set with the IT department, by tool | Tool unavailable for more than 60 seconds | Low-confidence diagnosis; case to the tier-2 expert | Automatic, then AgentOps |
| Knowledge freshness | Articles served to agents validated in the last 12 months | Knowledge base | Monthly | 100% | One out-of-date article served | Article withdrawn; validation by a tier-2 expert | Quality Agent, then tier-2 expert |
| Inference cost per ticket | Inference spend divided by tickets handled | FinOps tracking | Weekly | €0.38 measured in the pilot | Ceiling of €0.50 | Analysis by agent and by lane | AgentOps lead |

### Models and agents

| Indicator | Definition | Source | Frequency | Target | Alert threshold | Response | Who triggers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qualification accuracy | On the replayed golden set | Evaluation pipeline | Every night | At least 95% | Below threshold | Ongoing deployment blocked | Automatic |
| Diagnosis correctness | Golden set, and 5% of diagnoses reviewed by the tier-2 experts | Evaluation pipeline, samples | Every night; every week | At least 90% | Below 88% as a weekly average | Error analysis before any change | AgentOps lead |
| Message compliance | Check of every closed case | Quality Agent | Continuous | At least 98% | Below threshold | Review of the message templates | Site manager |
| Inappropriate actions | Action outside the rules executed | Review of closed cases | Continuous | 0 | A single one | Issue type withdrawn from the autonomous lane the same day; lane stopped if the cause is not isolated | Site manager or AgentOps |

## 3. Conformance to the model

| Planned path | Expected share | Observed share | Gap to examine |
| --- | --- | --- | --- |
| Autonomous lane | 35% | Tracked weekly in the decision log | Issue types still closed to the lane |
| Assisted lane | 45% | Tracked weekly | Switches from the autonomous lane |
| Expert lane | 20% | Tracked weekly | Repeat incidents |

A path that matches no lane is examined at the quarterly review as soon as it recurs. Lane switches are reviewed every week.

## 4. Change rules

| Type of change | Who requests | Who decides | Evidence required | Record |
| --- | --- | --- | --- | --- |
| Business rule, lane entry criterion | Site manager, tier-2 experts | Sophie Lambert | Supporting real cases; evaluation replayed | Rules register |
| Opening an issue type to the autonomous lane, autonomy level | Sophie Lambert | AI governance committee | Body of evidence | Agent registry |
| Prompt, tool, model | AgentOps team | Agent owner | Non-regression on the golden set | Version log |
| Stopping a lane or an agent | Anyone on the site | Site manager or AgentOps, without waiting | None; review after the fact | Deviation log |

## 5. Review rhythm

| Review | Frequency | Participants | Agenda | Output |
| --- | --- | --- | --- | --- |
| Operations check-in | Weekly | AgentOps, site managers | Alerts, lane switches, incidents | Actions for the week |
| Process performance review | Monthly, in the first part of the AI governance committee | Sophie Lambert, Karim Haddad, product owner, AgentOps | The three tiers, in order; change requests | Recorded decisions |
| Improvement review | Quarterly | The same, with two case supervisors and a tier-2 expert | Real paths replayed; emerging waste; verdicts to re-examine | Updated backlog |

## 6. Deviation and decision log

| Date | Deviation or request | Established cause | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- |
| 22 January 2027 | Reopen rate at 8% against a 7% target | Analysis of reopened tickets under way | No change to the agents before the result | Nantes site manager | February review |
| 22 January 2027 | Resolution with no human intervention at 33% against a 35% target | Issue types still closed to the autonomous lane | Body of evidence to prepare for the next issue type | Sophie Lambert | March committee |

## 7. Improvement backlog

| Topic | Origin | Expected gain | Verdict | Priority |
| --- | --- | --- | --- | --- |
| Link customer call-backs to tickets | Limit found during the diagnosis | Measure a wait that is invisible today | Automate | High |
| Attach tickets to a collective incident as soon as it is declared | Target process exception | Fewer unnecessary diagnoses | Automate | High |
| Extend the set-up to change requests | Portfolio | 23% of the domain's tickets | To be assessed with the grid | To be decided |

## 8. Sign-off

| Role | Name | Date |
| --- | --- | --- |
| Process owner | Sophie Lambert | 1 October 2026 |
| Sponsor | Claire Besson | 8 October 2026 |
| CIO or operations | Karim Haddad | 1 October 2026 |
