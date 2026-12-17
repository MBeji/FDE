---
id: "revue-donnees-si"
titre: "Data and IT readiness review"
resume: "The grid that says, use case by use case, whether the data, the applications, security and the platform make it possible to build: ready, to prepare or blocking, with the remediation plan."
effort: "3 to 5 days, with the client's architect and data engineer"
---

<!-- section: mode-emploi -->
## What it is for

The review answers a simple question: can we build, and if not, what needs to be prepared and who takes care of it? It avoids discovering in the Build phase that an application has no API or that a piece of data is unusable. It underpins the feasibility score of each use case and gives the IT department, the CISO and the DPO a list of dated actions rather than a surprise.

## When to use it

In the [Diagnose](/methode/diagnostiquer) phase for the inventory and the mapping, then in the Target phase for the verdicts, which feed the [use case canvas](/templates/canevas-cas-usage) and the [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite). To be updated until gate G4.

## How to fill it in

1. Inventory the sources with the data engineer. Score quality on a sample, not on what people say.
2. Map the applications with the architect: read API, write API, events, test environment.
3. Collect the CISO's and the DPO's requirements in writing, following the principles of [agent security](/frameworks/securite-agents).
4. Compare the existing platform with the [reference architecture](/frameworks/architecture-reference).
5. Give a verdict per use case, with the condition for lifting it.
6. Turn each “to prepare” into an action: owner, deadline, effort.

## Quality criteria

- [ ] Every source has a named owner and a sensitivity level.
- [ ] Quality is observed on a sample, with the source of the measurement stated.
- [ ] Read and write are distinguished for each application.
- [ ] Every “to prepare” verdict points to a dated action in the remediation plan.
- [ ] Every “blocking” verdict says why, and what would reopen it.
- [ ] The CISO and the DPO have reviewed their requirements.

<!-- section: template -->
# Data and IT readiness review — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |
| **Client-side contributors** | _[Architect, data engineer, CISO, DPO, application owners]_ |

## 1. Summary

**Overall verdict**: _[Can we build? How many use cases are ready, to prepare, blocking.]_

**Three findings**

1.
2.
3.

**Decisions requested**: _[Remediation actions to launch, workload to include in the business case.]_

## 2. Data source inventory

_[Quality scored from 1 to 5: 5 reliable and complete, 4 reliable with known defects, 3 usable with care, 2 patchy or unreliable, 1 unusable. State the finding behind the score.]_

| Source | Content | Application | Quality | Freshness | Access | Owner | Sensitivity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | _[Volume, depth, structured or free text]_ | | _[Score and finding]_ | _[Real time, daily, on demand]_ | _[API, export, screen only]_ | _[Name or department]_ | _[Personal, financial, internal data]_ |

## 3. Application map

| Application | Role in the process | Read API | Write API | Events | Test environment | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| | | _[Yes, no, documented or not, limits]_ | _[Which actions, under what conditions]_ | _[Publishes, consumes, none]_ | | |

**Assessment**: _[Number of applications reachable by API. Event mechanism. What is missing for the target process.]_

## 4. Security and compliance constraints

| Requirement | Origin | Consequence for design | Contact | Status |
| --- | --- | --- | --- | --- |
| _[Personal data]_ | _[Text, internal policy, decision]_ | | | _[Settled / To be assessed / Open]_ |
| _[Hosting and subcontracting]_ | | | | |
| _[Access rights and technical accounts]_ | | | | |
| _[Write actions]_ | | | | |
| _[Logging and retention]_ | | | | |
| _[Risks specific to language models]_ | | | | |
| _[Sector and AI regulation]_ | | | | |

## 5. Existing AI platform

| Capability | Current state at the client | Gap for the target set-up |
| --- | --- | --- |
| Access to models | | |
| Document search | | |
| Model access to IT tools | | |
| Evaluation | | |
| Observability and traces | | |
| Cost tracking | | |
| Environments | | |
| Skills | | |

## 6. Verdict per use case

_[Ready: can be built with what exists. To prepare: remediation identified, with an owner, achievable before the date it is needed. Blocking: no realistic remediation within the mission's horizon, or a decision that falls outside it.]_

| Use case | Data | Applications | Security and compliance | Platform | Verdict | Condition for lifting |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | _[Ready / To prepare / Blocking]_ | _[Plan action numbers]_ |

## 7. Remediation plan

| No. | Action | Use cases unblocked | Owner | Deadline | Estimated effort | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | _[Date, and for which need]_ | | |

**Critical path**: _[The action whose delay pushes back the build.]_

## 8. What the review does not cover

_[Accepted limits, topics referred to the IT roadmap, measurements still to be made.]_

<!-- section: exemple -->
# Data and IT readiness review — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 2.0 of 6 March 2026. Version 1.0 of 18 February (inventory and mapping) was presented at gate G1; version 2.0 adds the verdicts per use case and the remediation plan |
| **Author** | Léo and Inès, FDE |
| **Voxalis-side contributors** | Seconded IT architect and data engineer, Marc Dubois (CISO), Élise Martin (DPO), Thomas Nguyen (Data & AI), Network Department |

## 1. Summary

**Overall verdict**: Voxalis's information system makes it possible to build. Of the eight use cases assessed, three are ready, two are to prepare with remediations compatible with a prototype in W18, and three are blocking within the mission's horizon.

**Three findings**

1. **Four applications out of six expose APIs.** The two that do not, line testing and the knowledge base, are precisely the ones an incident diagnosis needs.
2. **There is no event bus.** No application knows what changes in another. Periodic polling of the ticketing system is enough to start; something better will be needed before roll-out.
3. **Knowledge is the first quality risk.** 35% of the 2,300 articles in the base are out of date. An automated system would apply an obsolete procedure without questioning it.

**Decisions requested from the steering committee of 12 March**: launch actions 1, 2 and 6 of the remediation plan now, without waiting for gate G4; include the workload of the IT department and the Network Department in the business case; extend retention of the alarm history to 24 months.

## 2. Data source inventory

Quality from 1 (unusable) to 5 (reliable and complete), observed on the 12 months of tickets and on samples reviewed with the tier-2 experts.

| Source | Content | Application | Quality | Freshness | Access | Owner | Sensitivity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tickets and statuses | 420,000 tickets over 12 months, timestamped statuses, description and report in free text | CRM and ticketing | 4: timestamps complete; wrong issue type on 9% of tickets; reports often reduced to one line | Real time | API, read and write | Customer Relations for the data, IT department for the application | Personal data: identity and contact details of contacts |
| Customer file | 38,000 SME customers: contacts, offers, service commitments | CRM and ticketing | 4 | Real time | API, read | Business Market | Personal and contractual data |
| Installed base | Equipment, access lines and configuration by site | Asset inventory | 3: discrepancies with the field reported by the tier-2 experts, not measured | At each intervention or offer change; update delay to be measured | API, read | IT department | Site addresses, technical data |
| Service status and alarms | Status of access lines and equipment, ongoing alarms | Network monitoring | 4 | Real time | API, read | Network Department | Internal, sensitive: network topology |
| Collective incidents | Declared area outages, scope, expected restoration time | Network monitoring | 3: declared manually by operations, sometimes late | From declaration | API, read | Network Department | Internal |
| Alarm history | Past alarms | Network monitoring | 2 for predictive use: 3 months of depth | Not applicable | API, read | Network Department | Internal |
| Line test results | Sync, throughput, errors | Line testing | 2: not kept by the tool, copied by hand into tickets | On demand | Screen only | Network Department | Internal; a test can cause a brief outage for the customer |
| Account status | Invoices, unpaid bills, suspensions | Billing | 5 | Daily | API, read; write under dual approval | Finance department | Financial, high |
| Procedures | 2,300 diagnosis and resolution articles | Knowledge base | 2: 35% of articles out of date; no owner or validation date per article | Review not organised | Screen only; full export possible | Customer Relations | Internal |

## 3. Application map

| Application | Role in handling an incident | Read API | Write API | Events | Test environment | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| CRM and ticketing | Customer file, tickets, exchanges with the customer | Yes, documented | Yes: ticket update, sending a message to the customer | None; periodic polling possible | Yes | IT department |
| Network monitoring | Service status, alarms, collective incidents, remote actions | Yes; load handling at peak hours to be checked | Not exposed: remote actions are performed in the operations interface, reserved for tier-2 experts and operations | None | Network Department test lines | Network Department |
| Asset inventory | Equipment and offers by customer | Yes | Not applicable for the mission | None | Yes | IT department |
| Billing | Account status | Yes | Yes, under dual human approval | None | Yes | Finance department for the data, IT department for the application |
| Line testing | Sync and throughput test | No | No | None | No | Network Department |
| Knowledge base | Diagnosis and resolution procedures | No; full export possible | No | None | Not applicable | Customer Relations |

**Assessment**: 4 applications out of 6 expose APIs. No event bus. To handle an incident end to end, three things are missing: running a line test programmatically, searching a reliable knowledge base, executing a remote action within a controlled framework.

## 4. Security and compliance constraints

| Requirement | Origin | Consequence for design | Contact | Status |
| --- | --- | --- | --- | --- |
| Minimise and protect the personal data of customer contacts: identity, contact details, site address | GDPR | Impact assessment before the pilot; masking in the traces; retention period set | Élise Martin | To be assessed, action 8 |
| No access to the content of communications or to customers' traffic data | Confidentiality of communications, internal policy | The tools expose only service status, never traffic | Élise Martin, Marc Dubois | Settled |
| Process data in the European Union, with no reuse to train third-party models | Voxalis security policy | Criterion for choosing the model provider; contractual clauses to check | Marc Dubois | Compliant for current access; to be rechecked if the provider changes |
| Apply least privilege: one technical identity per use, rights per action, no generic account | Voxalis security policy | Access to IT systems through a single gateway; read and write separated | Marc Dubois | To be assessed, action 5 |
| Control any write on the network: traceable, reversible, limited to a closed list | Network Department, CISO | Catalogue of authorised actions; human approval beyond it | Marc Dubois, Network Department | To be assessed, action 6 |
| Address the risks specific to applications built on language models: prompt injection through a customer's text, excessive agency, information disclosure | OWASP Top 10 for LLM applications | Customer text treated as data; adversarial case set; action limits per case | Marc Dubois, Inès | Built into the risk analysis of the Design phase |
| Qualify the set-up and the transparency obligations towards customers who receive messages produced by an AI system | EU AI Act | Qualification and applicable timeline to be established by Voxalis's legal team | Élise Martin, legal department | Open, action 10 |
| Maintain dual human approval of any accounting entry | Internal financial control | No automated write in billing | Julien Faure | Settled |

## 5. Existing AI platform

| Capability | Current state at Voxalis | Gap for the target set-up |
| --- | --- | --- |
| Access to models | In place: controlled access to language models, approved by security, used by the consumer FAQ | Check quotas and plan a fallback in case of unavailability |
| Document search | In place on a public corpus, for the FAQ | To be built on the internal base, limited to validated articles |
| Model access to IT tools | None | Tool gateway to be built, on an open standard such as MCP |
| Evaluation | None: no test set, none of the 7 POCs measured | Evaluation set annotated by the tier-2 experts, replayed at every change |
| Observability and traces | Standard application logging | Trace per case: tool calls, results, costs, following an open standard such as OpenTelemetry |
| Cost tracking | No tracking by use | Budget per case and cost per ticket |
| Environments | Development and production for the FAQ | Sandbox with anonymised tickets, test APIs and test lines |
| Skills | Data & AI team: data science and data engineering; no experience with agents | Upskilling through pairs, from the Design phase |

## 6. Verdict per use case

Verdicts for the eight use cases assessed in detail among the fourteen identified. They feed the feasibility score of the portfolio presented on 12 March.

| Use case | Data | Applications | Security and compliance | Platform | Verdict | Condition for lifting |
| --- | --- | --- | --- | --- | --- | --- |
| Automatic ticket qualification and routing | 12 months of tickets; issue types to correct on the reference sample | Ticketing API, read and write | Masking of personal data in the traces | Evaluation set to be built | **Ready** | — |
| Tier-2 expert assistant | Tickets and installed base reachable; knowledge base limited to validated articles | Read API | Read-only | Document search to be extended | **Ready** | Search in the base opened as actions 2 and 3 progress |
| Proactive customer communication | Ticket statuses | Ticketing message-sending API | Transparency towards the customer to be qualified; any commercial gesture stays human | No events: periodic polling | **Ready** | Notification by the ticketing system before roll-out (action 4); legal qualification (action 10) |
| Automated technical diagnosis | Monitoring and installed base reachable; line testing unreachable; unreliable procedures | 3 of the 5 applications needed are reachable; line testing and the knowledge base are missing | Read-only, but a line test can cut the service | Tool gateway to be built | **To prepare** | Actions 1, 2, 3, 5 and 7 before the prototype (W18) |
| Autonomous resolution of the 12 recurring issue types | Procedures for the 12 issue types to be validated | No remote action exposed to an automated system | Writes on the network: closed list, rights, traceability, approval | Gateway and guardrails | **To prepare** | Actions 2, 5 and 6; CISO's opinion at gate G4 |
| Predictive fault detection | 3-month alarm history, line tests not kept | Monitoring API sufficient | No particular difficulty | Not applicable | **Blocking** | None within the mission's horizon. Keep the history from now on (action 11) to reopen the topic in a year |
| First-line voicebot | Phone exchanges neither transcribed nor linked to tickets | None of the six applications covers voice | Voice processing: specific impact assessment | No voice component | **Blocking** | Beyond the mission's reach; to be re-examined after roll-out |
| Automatic credit note generation | Reliable account status | Write in billing under dual approval | Any accounting entry requires two human approvals | Not applicable | **Blocking** | Decision of the finance department, outside the mission |

Three use cases ready, two to prepare, three blocking.

## 7. Remediation plan

| No. | Action | Use cases unblocked | Owner | Deadline | Estimated effort | Status on 6 March |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Expose line testing through an API: launch, reading the result, keeping the results | Diagnosis | Karim Haddad, with the Network Department | 30 April (W16), for the prototype in W18 | 6 to 8 weeks, to be confirmed by the IT department | Scoping in progress |
| 2 | Review the articles for the 12 recurring issue types; date and assign each validated article; archive the obsolete ones | Diagnosis, Resolution, Tier-2 assistant | Sophie Lambert, with the tier-2 experts | Timed trial on two issue types on 20 March; 12 issue types reviewed by 7 May (W17) | Under six weeks if the trial confirms it | Trial scheduled |
| 3 | Build a search index on validated articles only | Diagnosis, Tier-2 assistant | Thomas Nguyen | 7 May (W17) | 3 weeks | To start after the trial |
| 4 | Detect ticket status changes: periodic polling for the prototype, notification by the ticketing system afterwards | Proactive communication, then all | Karim Haddad | Polling: W18. Notification: before the first wave (W30) | To be costed by the IT department | Open |
| 5 | Create the technical identities and the rights matrix per tool; route all access through a single gateway | All | Marc Dubois, security lead, IT architect | 6 May (W17) | 2 weeks | Principle accepted by the CISO |
| 6 | Define with the Network Department the closed list of authorised remote actions, their conditions and their reversibility | Resolution | Network Department, Marc Dubois | Gate G4 (7 May) | 4 workshops | To be started |
| 7 | Check that monitoring holds the load at peak hours | Diagnosis | Karim Haddad | 3 April | One load test | Scheduled |
| 8 | Carry out the personal data impact assessment | All | Élise Martin | Start in W10, conclusion before the pilot (W22) | To be specified by the DPO | To be started |
| 9 | Provide a sandbox: anonymised tickets, test APIs, test lines | All | Thomas Nguyen, data engineer | 10 April (W13) | 3 weeks | To be started |
| 10 | Have Voxalis's legal team qualify the set-up under the EU AI Act | Proactive communication, then all | Élise Martin | Gate G4 (7 May) | To be specified | Open |
| 11 | Extend retention of the alarm history to 24 months | Predictive detection, later | Network Department | Decision at the steering committee of 12 March | Low | Proposed |

**Critical path**: action 1. Diagnosing an access incident requires a line test; without an API, there is no prototype in W18. Next come actions 2 and 6, which depend on the availability of the tier-2 experts and the Network Department.

## 8. What the review does not cover

- **The event bus.** Setting it up belongs to the IT roadmap, not to the mission. The set-up is designed to do without it.
- **Discrepancies in the asset inventory.** Reported by the experts, not measured. They will be during the prototype, by comparing the inventory with the test results.
- **The six other use cases identified.** They have not been assessed in detail at this stage and remain in the portfolio marked “not assessed”.
- **The cost of the remediations.** The efforts are estimates. They are costed by the IT department for the business case of 12 March.
