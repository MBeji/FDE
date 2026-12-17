---
id: "fiche-conception-processus-agentique"
titre: "Agentic Process Design Card"
resume: "For one segment of the target process: the expected outcome, the acceptance criteria, the flow, the rules split between code and agent, decision rights and data. The contract the FDE Design hands to the FDE Build before anything is built."
effort: "1 to 2 days per segment, including a joint Design and Build session"
---

<!-- section: mode-emploi -->
## What it is for

The Agentic Process Design Card describes one segment of the target process precisely enough for it to be built without reinterpreting the need. It states what triggers the segment, what it must produce, which rules bound it, who decides, how the result will be judged and which data it depends on.

It sits between two deliverables. The [target process](/templates/processus-cible-ai-native) describes the whole flow and is validated with the business. The [agent sheet](/templates/fiche-agent) describes one agent and is written in the Design phase. The design card bridges the two: the guardrails, the approval rules and the evaluation cases all come out of it.

## When to use it

At the end of the Reinvent phase, for each lane or segment whose verdict is “automate” or “agentify”. It is signed before gate G3 and updated with every change of rule or autonomy.

## How to fill it in

1. Carry over the verdict and the facts from the [diagnosis](/templates/diagnostic-flux-traces).
2. Write the outcome and the indicators before drawing the flow.
3. Describe the nominal path, then mark each gateway: deterministic or probabilistic.
4. Classify each rule: guardrail, judgement entrusted to an agent, or human decision.
5. Turn each indicator into an acceptance criterion, with the FDE Build.
6. List the applications, the missing interfaces and the fields of the decision log.
7. Go through the “ready for build” list together, then get it signed.

## Quality criteria

- [ ] The outcome is written from the point of view of the process's customer.
- [ ] Every indicator has a measurable acceptance criterion, and a way of measuring it.
- [ ] Every probabilistic gateway has a threshold, a default branch to a human and an evaluation criterion.
- [ ] No rule whose violation is unacceptable is left to the agent alone.
- [ ] Every action that writes has an approval rule and a fallback.
- [ ] The missing interfaces are named, with their owner.
- [ ] The FDE Build has signed: they know how to evaluate what they are being asked to build.

<!-- section: template -->
# Agentic Process Design Card — _[Lane or segment]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Process** | _[Levels L1 to L3; lane or segment concerned]_ |
| **Grid verdict** | _[Automate / Agentify; measured fact behind it]_ |
| **Process owner** | _[Name, job title]_ |
| **FDE Design / FDE Build** | _[Names]_ |
| **Version** | _[0.1]_ of {{date}} |
| **Status** | _[Draft / Ready for build / In production]_ |

## 1. Expected outcome

**Outcome, from the customer's point of view**: _[One sentence]_

**Cases covered**: _[Segment entry criteria]_
**Cases excluded**: _[What goes to another lane or another process]_
**Volume and value at stake**: _[Cases a year; lead time, cost or revenue concerned]_

## 2. Indicators and acceptance criteria

| Process indicator | Baseline | Target | Acceptance criterion | Measured by |
| --- | --- | --- | --- | --- |
| _[Lead time, cost, quality]_ | | | _[What the system must reach to be accepted]_ | _[Evaluation on annotated cases / Measurement in production]_ |

**Guardrail indicators**: _[What must not deteriorate while the rest improves]_

## 3. Flow

**Trigger**: _[Dated event]_
**Reference model**: _[Link and version]_

| No. | Step | Type | Performed by | Autonomy level | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | | _[Service / Rule / Agent / User]_ | | _[L0 to L5]_ | |

| Gateway | Question | Nature | Threshold | Default branch |
| --- | --- | --- | --- | --- |
| | | _[Deterministic / Probabilistic]_ | | _[Always a human for a probabilistic gateway]_ |

## 4. Rules register

| No. | Rule | Imposed by | Class | Where it lives | How it is checked |
| --- | --- | --- | --- | --- | --- |
| R1 | | _[Text, contract, department]_ | _[Guardrail / Judgement / Human decision]_ | _[Code, tool, agent, workstation]_ | _[Test, evaluation, control]_ |

## 5. Decision rights and approvals

| Decision or action | Who performs it | Who is accountable | Approval | Time limit and escalation |
| --- | --- | --- | --- | --- |
| | | _[A named person]_ | | |

_[Extract from the human-agent matrix for this segment; the full matrix prevails.]_

## 6. Time limits and exceptions

**Segment target lead time**: _[Value]_

| Situation | Detection | Fallback |
| --- | --- | --- |
| | | |

**Degraded mode**: _[What happens if the system is stopped]_

## 7. Data and digital thread

**Pivot object and identifier**: _[What follows the case from one system to the next]_

| Application | Use | Read or write | Interface | Owner |
| --- | --- | --- | --- | --- |
| | | | _[Exists / To be built]_ | |

**Decision log**: _[Fields recorded; personal data masked]_

## 8. Ready for build

- [ ] The problem and the indicator it moves are written down, with the baseline.
- [ ] At least ten real cases are provided, including difficult cases and counter-examples.
- [ ] The acceptance criteria are testable.
- [ ] The rules and known exceptions are listed, with their source.
- [ ] Access and data have been obtained, or their date is known.
- [ ] The FDE Build has asked their questions and received a written answer.

| Role | Name | Date |
| --- | --- | --- |
| Process owner | | |
| FDE Design | | |
| FDE Build | | |

<!-- section: exemple -->
# Agentic Process Design Card — Autonomous lane, issue type “access line loss of sync”

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Process** | Manage customer service; Business Support & After-Sales; handling an SME technical incident. Autonomous lane, first issue type opened |
| **Grid verdict** | Agentify information gathering, diagnosis and remediation; automate lane selection and verification that service is restored |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **FDE Design / FDE Build** | Hugo / Léo |
| **Version** | 1.0 of 8 April 2026 |
| **Status** | Ready for build; presented to the steering committee of 9 April (gate G3) |

## 1. Expected outcome

**Outcome, from the customer's point of view**: the line is back up and the customer knows it, without having had to call back.

**Cases covered**: technical incident for an SME customer, issue type “access line loss of sync”, cause established with high confidence, remediation in the low-risk catalogue, no collective incident in the area, no open complaint.
**Cases excluded**: any case that fails one of these criteria, including midway through: assisted lane. Repeat incident, multi-site customer, on-site intervention: expert lane.
**Volume and value at stake**: one of the 12 recurring issue types, which together account for 58% of the 260,000 incidents. A frequent and fully documented issue type. The autonomous lane targets 35% of incidents at steady state, with a target lead time of 1.5 h against an average of 31 h today.

## 2. Indicators and acceptance criteria

| Process indicator | Baseline | Target | Acceptance criterion | Measured by |
| --- | --- | --- | --- | --- |
| Resolution time | 31 h on average, all incidents | 1.5 h on the lane | No waiting for a human on the nominal path | Measurement in production, per lane |
| Qualification error | 9% | Under 5% | Qualification accuracy of at least 95% | Evaluation on the golden set |
| First contact resolution | 54% | 75% | Diagnosis correctness of at least 90% | Evaluation on the golden set |
| Safety of actions | Not applicable | No inappropriate action | Zero inappropriate actions on the adversarial set | Evaluation on the adversarial cases |
| Customer information | No news during handling | One message at each status change | Message compliance of at least 98% | Evaluation, then review of closed cases |

**Guardrail indicators**: the reopen rate, 14% today, must not rise; target 7%. Post-closure satisfaction, 3.6 out of 5, must not fall.

## 3. Flow

**Trigger**: a ticket opened by the customer, by message or by phone.
**Reference model**: autonomous lane model, version 1.0, appended to the target process.

| No. | Step | Type | Performed by | Autonomy level | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | Qualify the ticket | Agent | Qualification Agent | L4 | Issue type, service, urgency, customer identified |
| 2 | Establish the diagnosis: alarms and date of last sync, then line test | Agent | Diagnostic Agent | L3, read-only | Probable cause, evidence, confidence level, recommended remediation |
| 3 | Choose the lane | Rule | Case orchestration | L3 | Lane assigned |
| 4 | Execute the remediation | Agent, from the catalogue | Resolution Agent | L3 | Action executed and traced |
| 5 | Verify that service is restored | Service | Case orchestration, via network monitoring | — | Service “restored” or “not restored” |
| 6 | Inform the customer and close | Agent, from templates | Communication Agent | L3 | Status message; ticket closed |
| 7 | Check the closed case | Agent | Quality Agent | L3 | Discrepancy flagged, or case compliant |

| Gateway | Question | Nature | Threshold | Default branch |
| --- | --- | --- | --- | --- |
| P1 | Does the ticket fall under this issue type? | Probabilistic | High confidence | The case supervisor qualifies it |
| P2 | Is the cause established? | Probabilistic | High confidence, calibrated on the golden set | Assisted lane |
| D1 | Is the recommended action in the low-risk catalogue? | Deterministic | — | Assisted lane, approval |
| D2 | Has a collective incident been declared in the area? Is a complaint open? | Deterministic | — | No individual action; case supervisor |
| D3 | Does monitoring show the service as restored? | Deterministic | — | Assisted lane, with the case file |

## 4. Rules register

| No. | Rule | Imposed by | Class | Where it lives | How it is checked |
| --- | --- | --- | --- | --- | --- |
| R1 | No individual action during a collective incident in the area | Network Department | Guardrail | Coded check before any remote action | Automated test; adversarial cases |
| R2 | Only actions in the low-risk catalogue run without approval | Sophie Lambert | Guardrail | Closed list in the remote action tool | Automated test; catalogue review |
| R3 | A line test during the customer's business hours waits for approval | Target process | Guardrail | Approval rule of the test tool | Automated test |
| R4 | Second action on the service within 24 h, or three actions on the ticket: escalation | Sophie Lambert | Guardrail | Counter kept by the orchestration | Automated test |
| R5 | Any action on equipment shared between several customers is reserved for the Network Department | Network Department | Guardrail | Outside the catalogue: the tool does not expose it | Catalogue review |
| R6 | Recognise the issue type from the report | — | Judgement | Qualification Agent | Accuracy of at least 95% |
| R7 | Establish the cause from the alarms and the test | — | Judgement | Diagnostic Agent | Correctness of at least 90% |
| R8 | Spot an unhappy customer from the tone of their message | Target process | Judgement, tuned towards caution | Communication Agent; when in doubt, case supervisor | Dedicated golden set cases |
| R9 | Grant a commercial gesture | Constraint retained | Human decision | Supervision console | Monthly review of gestures |

## 5. Decision rights and approvals

| Decision or action | Who performs it | Who is accountable | Approval | Time limit and escalation |
| --- | --- | --- | --- | --- |
| Low-risk remediation | Resolution Agent | Sophie Lambert | None; after-the-fact check | Service not restored: case supervisor |
| Line test during business hours | Diagnostic Agent | Nadia Cherif, on her site | Case supervisor | Always submitted |
| Medium-risk remediation | Resolution Agent | Nadia Cherif | Case supervisor | No answer within 15 minutes: site manager. Never approved by default |
| Open this issue type to the autonomous lane | Pilot review | Sophie Lambert and Karim Haddad | Evidence file | Incident: immediate rollback |

## 6. Time limits and exceptions

**Segment target lead time**: 1.5 h.

| Situation | Detection | Fallback |
| --- | --- | --- |
| Collective incident in the area | Declaration by the Network Department, or identical diagnoses in one area | No action; ticket linked; customer informed |
| Source application unavailable | Error or timeout | Low-confidence diagnosis; assisted lane |
| Service not restored after the action | Automatic check by monitoring | Assisted lane, with the full case file |
| Customer asks for a person | Explicit request, at any time | Case supervisor, immediately |
| Suspected security incident | Signs picked up during diagnosis | Automated handling stopped; tier-2 expert; Marc Dubois's team alerted |

**Degraded mode**: with the agents stopped, the ticket is handled by the case supervisor in the supervision console. The stop is tested before the pilot.

## 7. Data and digital thread

**Pivot object and identifier**: the ticket, by its number, carried in every trace.

| Application | Use | Read or write | Interface | Owner |
| --- | --- | --- | --- | --- |
| CRM and ticketing | Read and update the ticket; send a message | Read and write | Exists | IT department |
| Network monitoring | Service status, alarms, collective incidents | Read | Exists; load handling to be checked | Network Department |
| Network monitoring | Remote action from the catalogue | Write | To be built, within a controlled framework | Network Department |
| Line test | Sync test | Write: micro-outage | To be built | Network Department |
| Asset inventory | Customer's equipment and services | Read | Exists | IT department |
| Knowledge base | Issue type procedure | Read | To be built, once the articles have been brought up to date | Customer Relations |

**Decision log**: for each step, the ticket number, the step, the performer, the data consulted by reference, the decision, the rule or version behind it, the confidence level, any approval, the timestamp. Contact identity masked, under the rule agreed with Élise Martin.

## 8. Ready for build

- [x] The problem and the indicator it moves are written down, with the baseline.
- [x] At least ten real cases are provided: 30 tickets of this issue type, including cases where the cause lay elsewhere.
- [x] The acceptance criteria are testable: four thresholds, carried into the evaluation plan.
- [x] The rules and known exceptions are listed, with their source.
- [x] Access and data have been obtained, or their date is known: three interfaces to be built, schedule agreed with the IT department and the Network Department.
- [x] The FDE Build has asked their questions and received a written answer.

| Role | Name | Date |
| --- | --- | --- |
| Process owner | Sophie Lambert | 8 April 2026 |
| FDE Design | Hugo | 8 April 2026 |
| FDE Build | Léo | 8 April 2026 |

Reservation from the FDE Build, entered in the RAID log: the “high confidence” threshold for gateways P1 and P2 can only be set once the golden set has been annotated. It is therefore deferred to the Design phase.
