---
id: "processus-cible-ai-native"
titre: "AI-Native target process"
resume: "The description of the process rebuilt around the agents: expected outcome, lanes and entry criteria, steps with who performs them and at what autonomy level, comparison with the as-is, exceptions, prerequisites and transition path. The deliverable the business validates at gate G3."
effort: "3 to 4 weeks of workshops, 3 to 5 days of writing"
---

<!-- section: mode-emploi -->
## What it is for

This document describes the process as it will work, not as it will be built. It sets what the business validates before any technical design: the outcome owed to the customer, the handling lanes, who does what and with what autonomy, and the path to get there. The Design phase derives the agents from it; the reverse does not work.

## When to use it

In the [Reinvent](/methode/reinventer) phase, starting from the [as-is process sheet](/templates/fiche-processus-existant). It goes through gate G3 together with the [human-agent matrix](/templates/matrice-humain-agent) and the [target operating model](/templates/modele-operationnel-cible). The approach is described in [Redesigning a process as AI-Native](/guides/repenser-un-processus); the [Process redesign](/outils/redesign-processus) tool keeps the before-and-after comparison.

## How to fill it in

1. Write the outcome from the point of view of whoever receives it, with the map closed.
2. Define the lanes by the risk and predictability of the cases, with a testable entry criterion and a share of volume drawn from the data.
3. Describe the steps by function (“diagnostic agent”), without freezing the architecture.
4. Count: steps, handoffs, lead time by item. If the target does not remove any, start again.
5. Replay twenty to thirty real cases with operational staff, correct, then get it validated.

## Quality criteria

- [ ] The outcome fits in one sentence and mentions neither tickets nor tools.
- [ ] Every lane has a testable entry criterion, a share of the volume and a switching rule.
- [ ] Every step names who performs it and its autonomy level.
- [ ] The steps, handoffs and lead time removed are quantified.
- [ ] Exceptions have a handling, degraded mode included.
- [ ] Real cases have been replayed; the corrections are recorded.

<!-- section: template -->
# AI-Native target process — {{client}} — {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Process owner** | _[Name, job title]_ |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Validation** | _[Body, date]_ |

## 1. Expected outcome

**Outcome, from the customer's point of view**: _[One sentence. Example: “a customer back up and running, and kept informed”.]_

**Scope**: _[Event that opens the process, event that closes it, excluded cases]_

**What the outcome changes compared with the as-is**: _[What we stop optimising]_

## 2. Design principles

| Principle | Application to the process |
| --- | --- |
| Event-triggered flows | _[What starts the handling without waiting in a queue]_ |
| Parallel processing | _[What runs at the same time]_ |
| Humans on exceptions and decisions | _[What stays human, and why]_ |
| Lanes differentiated by risk | _[Differentiation criterion]_ |
| Built-in learning loop | _[What each closed case feeds]_ |

**Real constraints kept**: _[Regulatory, contractual, physical obligations. Cite the text or the commitment.]_

## 3. Target flow

_[A simple diagram, fewer than 15 nodes: trigger, qualification, lane choice, lanes, switches, outcome. Skeleton to put in a `mermaid` block and adapt.]_

```text
flowchart TD
  E["Triggering event"] --> Q["Qualification and analysis"]
  Q --> V["Lane choice"]
  V --> A["Lane 1"]
  V --> B["Lane 2"]
  V --> C["Lane 3"]
  A -->|Exception| B
  B -->|Complex case| C
  A --> R["Expected outcome"]
  B --> R
  C --> R
```

## 4. Lanes

| Lane | Entry criterion | Share of volume | Collaboration mode | Switching rule | Target lead time |
| --- | --- | --- | --- | --- | --- |
| _[Name]_ | _[Testable rule on the case]_ | _[%, source]_ | _[After-the-fact check / Approval / Delegation by the expert]_ | _[What moves the case to the next lane up]_ | |

## 5. Target steps

| No. | Step | Who performs it | Autonomy level | Tools or applications | What comes out of the step |
| --- | --- | --- | --- | --- | --- |
| 1 | | _[… agent / Human role]_ | _[L0 to L5]_ | | |

## 6. Before / after comparison

| | As-is | Target | Gap |
| --- | --- | --- | --- |
| Number of steps | | | |
| Handoffs between people | | | |
| Tools handled by the operator | | | |
| End-to-end lead time | | | |

**Lead time by item**

| Item | As-is | Target | What explains the gap |
| --- | --- | --- | --- |
| Internal waiting | | | |
| Information gathering | | | |
| External waiting | | | |
| Actual handling | | | |

## 7. Target indicators

| Indicator | Baseline | Target | Deadline | Source |
| --- | --- | --- | --- | --- |
| | | | | |

## 8. Exceptions

| Situation | Detection | Handling | Lane |
| --- | --- | --- | --- |
| | | | |

**Degraded mode**: _[What happens if the agents are stopped or unavailable]_

## 9. Prerequisites

| Prerequisite | Owner | Deadline | Status |
| --- | --- | --- | --- |
| _[Data, access, rules, agreement with employee representatives, training]_ | | | |

## 10. Transition path

| Stage | Period | What is opened | Condition for moving to the next stage |
| --- | --- | --- | --- |
| | | | |

## 11. Testing and validation

**Real cases replayed**: _[Number, participants, date]_

| Replay finding | Correction made to the target |
| --- | --- |
| | |

| Validated by | Job title | Date |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# AI-Native target process — Voxalis — Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **Version** | 1.0 of 7 April 2026 |
| **Author** | Hugo, FDE, with the two seconded tier-2 experts and the product owner |
| **Validation** | Steering committee of 9 April 2026 (gate G3) |

## 1. Expected outcome

**Outcome, from the customer's point of view**: a customer back up and running, and kept informed.

**Scope**: from an SME customer reporting a technical incident to confirmation that service is restored. Out of scope: key accounts, change requests, complaints and billing, carrying out on-site interventions.

**What the outcome changes compared with the as-is**: the current process produces closed tickets. It optimises the passage from one tier to the next, not restoration. The target keeps neither tier 1 and tier 2 as steps, nor the queue between them, which accounts for 41% of the lead time.

## 2. Design principles

| Principle | Application to the process |
| --- | --- |
| Event-triggered flows | The report immediately triggers qualification and diagnosis. No ticket waits to be picked up from a queue any more |
| Parallel processing | Monitoring, line test, inventory and known incidents are queried at the same time, not one after the other by an advisor |
| Humans on exceptions and decisions | The advisor, now a case supervisor, decides on proposals, takes over exceptions and owns the relationship. The tier-2 expert leads novel cases |
| Lanes differentiated by risk | Three lanes: autonomous, assisted, expert. The lane depends on the issue type, the diagnosis confidence and the risk of the action |
| Built-in learning loop | Every closed case is checked; deviations feed the evaluation cases and the knowledge base |
| A person reachable at any time | A Voxalis-specific principle: a customer who asks for a person gets one, with the file already prepared |

**Real constraints kept**: any action on equipment shared between several customers remains reserved for the Network Department. Any commercial gesture is decided by a person. The contact's identity data is masked in the traces, under the rules set with Élise Martin (DPO).

## 3. Target flow

```mermaid
flowchart TD
  T["Customer report"] --> Q["Qualification and diagnosis by the agents"]
  Q --> V["Lane choice"]
  V --> A["Autonomous lane: the agents resolve"]
  V --> B["Assisted lane: the case supervisor decides"]
  V --> C["Expert lane: the tier-2 expert leads the case"]
  A -->|Exception| B
  B -->|Complex case| C
  A --> R["Restoration verified, customer informed"]
  B --> R
  C --> R
  R --> K["Closed case check and learning"]
```

The customer is informed at every change of status, whatever the lane.

## 4. Lanes

| Lane | Entry criterion | Share of volume | Collaboration mode | Switching rule | Target lead time |
| --- | --- | --- | --- | --- | --- |
| Autonomous | Issue type open to the autonomous lane, high-confidence diagnosis, low-risk remediation (reversible, limited to the customer's service, brief interruption), no collective incident in the area, no open complaint | 35% | After-the-fact check by sampling | Service not restored after the action, or an entry criterion no longer met along the way: assisted lane | 1.5 h |
| Assisted | Diagnosis concluded, but one autonomous-lane criterion is missing: issue type not open, medium confidence, medium-risk action | 45% | Approval: the agents qualify, diagnose and propose, the case supervisor decides | Low-confidence diagnosis, repeat incident, high-risk action: expert lane | 10 h |
| Expert | Novel issue type, low-confidence diagnosis, third incident in 30 days on the same service, multi-site customer, on-site intervention | 20% | Delegation: the tier-2 expert leads the case, the agents prepare the file and execute on request | Not applicable | 35 h |

The shares come from the diagnosis data. Twelve recurring issue types with documented resolution account for 58% of incidents; the autonomous lane takes about six in ten of them, those whose remediation is low-risk. The lane is anticipated at qualification and confirmed after the diagnosis.

## 5. Target steps

The agent roles describe functions. The split into agents will be decided in the Design phase.

| No. | Step | Who performs it | Autonomy level | Tools or applications | What comes out of the step |
| --- | --- | --- | --- | --- | --- |
| 1 | Intake and qualification | Qualification agent | L4, checked by sampling | CRM and ticketing | Ticket classified, information extracted, customer and service identified |
| 2 | Diagnosis | Diagnostic agent | L3, read-only. Line test subject to approval during the customer's business hours | Network monitoring, line test, asset inventory, knowledge base | Probable cause, evidence, confidence level, recommended remediation |
| 3 | Lane choice and case tracking | Case orchestration | L3 | Lane entry rules | Lane assigned; a single case status, visible to all |
| 4a | Resolution, autonomous lane | Resolution agent | L3 on the catalogue of low-risk actions | Network monitoring | Action executed and traced |
| 4b | Resolution, assisted lane | The case supervisor decides; the resolution agent prepares, then executes | L2 | Supervision console | Decision recorded: approved, modified or refused with a reason |
| 4c | Resolution, expert lane | The tier-2 expert leads; the agents execute on request | L1 for assistance, L2 for actions | Supervision console | Case resolved, or on-site intervention requested from the back office |
| 5 | Verification and closure | Case orchestration in the autonomous lane; case supervisor or expert otherwise | L3 | Network monitoring, CRM and ticketing | Service verified as “restored”; closure confirmed to the customer |
| 6 | Checking and learning | Quality control agent; the tier-2 experts validate | L3 for checking, L2 for any publication to the knowledge base | Knowledge base, evaluation cases | Deviations flagged, cases added to the evaluations, articles proposed |
| Continuous | Customer communication | Communication agent | L3 for status messages, L2 for any commercial gesture | CRM and ticketing, messaging channels | Customer informed at every change of status |

## 6. Before / after comparison

| | As-is | Target | Gap |
| --- | --- | --- | --- |
| Number of steps | 9 | 6, plus continuous customer communication | −3 |
| Handoffs between people | 4 | None in the autonomous and assisted lanes, 1 at most in the expert lane | −3 to −4 |
| Tools handled by the advisor | 6 | 1 supervision console | −5 |
| Flow organisation | Three tiers in a queue: tier 1, tier 2, back office | Three lanes by risk | — |
| Mean time to resolution | 31 h | 12 h | −61% |

**Lead time by item**

| Item | As-is | Target | What explains the gap |
| --- | --- | --- | --- |
| Waiting between tiers | 12.7 h | 3.0 h | No more queue between tier 1 and tier 2; what remains is waiting for an expert in the expert lane and for an approval in the assisted lane |
| Gathering and diagnosis | 7.1 h | 0.5 h | Diagnosis produced in a few minutes; the supervisor's reading and decision time |
| Waiting on the customer | 5.6 h | 4.0 h | Customer informed without having to call back; fewer requests for clarification |
| Actual handling | 5.6 h | 4.5 h | Low-risk actions executed without delay; on-site interventions do not change |
| **Total** | **31.0 h** | **12.0 h** | |

**Lead time by lane**, estimated by reallocating the 12 months of tickets to the target lanes

| Lane | Share | Current lead time for the same cases | Target lead time |
| --- | --- | --- | --- |
| Autonomous | 35% | 16 h | 1.5 h |
| Assisted | 45% | 28 h | 10 h |
| Expert | 20% | 64 h | 35 h |
| **Overall** | 100% | **31 h** | **12 h** |

## 7. Target indicators

| Indicator | Baseline | Target | Deadline | Source |
| --- | --- | --- | --- | --- |
| Mean time to resolution (MTTR) | 31 h | 12 h | 18 months | Ticketing |
| First contact resolution (FCR) | 54% | 75% | 18 months | Ticketing |
| Reopen rate (guardrail) | 14% | 7% | 18 months | Ticketing |
| Resolution with no human intervention | 0% | 35% | 18 months | System traces |
| Cost per ticket | €41 | €26 | 18 months | Management control |
| Business NPS | +8 | +30 | 18 months | Customer survey |
| Proposals accepted without correction in the assisted lane | Not applicable | At least 85% | From the pilot | Supervision console |

## 8. Exceptions

| Situation | Detection | Handling | Lane |
| --- | --- | --- | --- |
| Collective incident in an area | Incident declared by the Network Department, or several identical diagnoses in an area within a short time | No individual action; tickets attached to the incident, customers informed, Network Department alerted | Outside the lanes |
| Customer asks for a person | Explicit request, at any time | Immediate transfer to the case supervisor, with the file | Assisted |
| Repeat incident | Third incident in 30 days on the same service | Taken over by a tier-2 expert, search for the underlying cause | Expert |
| Suspected security incident | Signs found during the diagnosis | Automatic handling stopped, tier-2 expert, alert to Marc Dubois's team | Expert |
| Source application unavailable | Error or timeout | Low-confidence diagnosis, manual takeover by the supervisor | Assisted |
| On-site intervention needed | Equipment unreachable or physical fault | Request to the back office; customer informed of the time slot | Expert |
| Open complaint or unhappy customer | Complaint on file, tone of the message | No automatic message other than the acknowledgement; case supervisor | Assisted |

**Degraded mode**: if the agents are stopped, by decision or because of a failure, tickets are handled by the case supervisors and the tier-2 experts under the current process, in the supervision console. The site manager and operations can both call for the stop. It is tested before the pilot.

## 9. Prerequisites

| Prerequisite | Owner | Deadline | Status |
| --- | --- | --- | --- |
| Employment commitment formalised with the HR director and the employee representatives | Isabelle Moreau | Before any communication to the sites | Done, see the target operating model |
| Knowledge base articles reviewed for the 12 issue types | Sophie Lambert | W17 | In progress |
| Catalogue of remediation actions classified by risk, validated by the Network Department | Sophie Lambert, Karim Haddad | W16 | In progress |
| 600 reference cases annotated by the tier-2 experts | Thomas Nguyen | 17 April 2026 | In progress, first 100 cases delivered on 27 March |
| Programmatic access to the applications, including the two that do not expose an API | Karim Haddad | W17 | To be started |
| Supervision console mocked up and tested with six Nantes advisors | Product owner | W16 | Mock-up in progress |
| Rules for masking personal data in the traces | Élise Martin | W15 | To be started |

## 10. Transition path

No stage is crossed by the calendar. Every stage is reversible.

| Stage | Period | What is opened | Condition for moving to the next stage |
| --- | --- | --- | --- |
| Prototype | W18 to W21 | One issue type end to end, outside production | Evaluation plan thresholds met on that issue type |
| Shadow mode | First two weeks of the pilot, from W22 | The agents handle real tickets; nothing is executed or sent | Thresholds met on the real flow, no inappropriate action proposed, stop tested |
| Assisted lane only | Pilot | Qualification, diagnosis and proposals submitted to the case supervisor; status messages | At least 85% of proposals accepted without correction, no major incident |
| Restricted autonomous lane | Pilot | Resolution without intervention on a reduced catalogue of low-risk actions | No inappropriate action, reopens below the baseline |
| Extension | Pilot, then roll-out | Issue types and actions added one at a time | Evidence per issue type, validated with the business |
| Roll-out | W30 to W39 | Three regional waves | Gate G5 criteria met at the pilot review |

## 11. Testing and validation

**Real cases replayed**: 24 closed cases drawn from the 12 months of tickets, including 8 that had ended badly, replayed on paper on 31 March and 1 April 2026 with the two seconded tier-2 experts and four advisors from the Nantes site.

| Replay finding | Correction made to the target |
| --- | --- |
| Two seemingly simple cases were repeat incidents | Repeat rule added: third incident in 30 days, expert lane |
| The lane chosen at qualification was wrong in 4 cases out of 24 | Lane anticipated at qualification, confirmed after the diagnosis |
| An unhappy customer received, on paper, three automatic messages | Open complaint: acknowledgement only, then supervisor |
| The advisors wanted to be able to take back a case from the autonomous lane | Takeover possible at any time from the supervision console |
| One case depended on a collective incident not yet declared | Detection through identical diagnoses in an area, added to the exceptions |

| Validated by | Job title | Date |
| --- | --- | --- |
| Sophie Lambert | Process owner | 7 April 2026 |
| Isabelle Moreau | HR director, for the evolution of roles | 8 April 2026 |
| Claire Besson | Sponsor, at the steering committee | 9 April 2026 |
