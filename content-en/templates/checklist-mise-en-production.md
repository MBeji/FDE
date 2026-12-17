---
id: "checklist-mise-en-production"
titre: "Go-live readiness review"
resume: "The checklist that gates the scaling of an agent system: eight sections, a status and a piece of evidence per item, a signed decision."
effort: "1 to 2 days of preparation, 2-hour review"
---

<!-- section: mode-emploi -->
## What it is for

To decide, with evidence, whether an agent system can leave the pilot. The review replaces “it works” with some forty verifiable items and makes the decision accountable: who decided, on what basis, with which reservations.

## When to use it

Before each extension: first wave, new population, new write tool. Start it four weeks before the target date: first and foremost, it serves as a work plan. The full approach is described in [Going to production](/guides/passer-en-production).

## How to fill it in

1. Assign each section to its owner. The FDE prepares the case; they do not certify themselves.
2. Give each item a status: compliant, reservation, non-compliant or not applicable. “In progress” is not a status.
3. Cite dated evidence that can be consulted: a measurement, a test, a signed document.
4. Give each reservation an owner, a deadline and a clearance criterion.
5. Decide in the meeting. A non-compliant blocking item postpones go-live.

## Quality criteria

- [ ] Every item has a status and dated evidence.
- [ ] The thresholds are those of the [evaluation plan](/templates/plan-evaluation), not thresholds adjusted after the fact.
- [ ] Stopping, degraded mode and rollback have been tested, not just described.
- [ ] No blocking item is non-compliant if the decision is favourable.
- [ ] Every reservation has an owner, a deadline and a clearance criterion.
- [ ] The decision is signed by the business owner and the head of operations.

<!-- section: template -->
# Go-live readiness review — {{client}}

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **System** | _[Name of the system, agents and tools concerned]_ |
| **Purpose of the review** | _[Wave, population, expected volume, new tools or new autonomy level]_ |
| **Candidate version** | _[Identifier and date of the version submitted for review]_ |
| **Review date** | {{date}} |
| **Target go-live** | _[Date]_ |
| **Participants** | _[Business owner, operations, security, compliance, finance, human resources]_ |
| **Author** | {{auteur}} |

**Statuses**: C compliant, R reservation (acceptable subject to a dated condition), NC non-compliant, NA not applicable (to be justified).
**(B)**: blocking item. A single non-compliant blocking item rules out go-live.

## 1. Quality

_[Signatory: business owner]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 1.1 | (B) The candidate version meets the evaluation plan thresholds on the golden set | | _[Report, date, version]_ | |
| 1.2 | (B) The adversarial set produces no inappropriate action | | | |
| 1.3 | Results in real conditions confirm offline results | | | |
| 1.4 | (B) Evaluations are replayed before every deployment and block on regression | | | |
| 1.5 | The golden set is versioned, has an owner at the client and is enriched with production cases | | | |
| 1.6 | The system's known limits are listed and accepted by the business | | | |

## 2. Security

_[Signatory: CISO]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 2.1 | (B) Each agent has a technical identity and minimum rights; every write tool has an approval rule enforced in code | | | |
| 2.2 | (B) Injection and bypass tests have been run and reviewed by security | | | |
| 2.3 | Secrets are kept out of code and prompts; tokens are short-lived | | | |
| 2.4 | Every action is logged: who, what, on which object, under which rule | | | |
| 2.5 | Hard limits are active in production: steps, budget, rate per tool | | | |
| 2.6 | (B) The response to a security incident is written, and the emergency stop has been tested by those who will apply it | | | |

## 3. Compliance

_[Signatories: DPO, legal]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 3.1 | (B) The data protection impact assessment is approved | | | |
| 3.2 | The regulatory classification of the system is documented and approved by legal | | | |
| 3.3 | People are informed that they are interacting with an AI system | | | |
| 3.4 | Personal data is masked in logs; retention periods are applied | | | |
| 3.5 | Contracts and processing locations are approved | | | |
| 3.6 | Employee representatives have been informed and consulted in line with the applicable rules | | | |

## 4. Operations

_[Signatory: head of operations]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 4.1 | The operations dashboard is live: quality, volumes, lead times, errors, costs; an end-to-end trace per case | | | |
| 4.2 | (B) Every alert has a threshold, a recipient and an action; its triggering has been tested | | | |
| 4.3 | (B) The runbooks are written and have been walked through by those who will apply them | | | |
| 4.4 | On-call is organised: named team, time slots, escalation | | | |
| 4.5 | (B) Degraded mode is defined and tested: the business carries on without the agents | | | |
| 4.6 | Prompts, tools and model are versioned; the model version is pinned; deployment is progressive | | | |

## 5. Performance and costs

_[Signatories: CIO, finance]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 5.1 | The system handles the target volume and its peaks, with headroom | | _[Volume tested, duration, ratio to the expected peak]_ | |
| 5.2 | High-percentile response times meet the commitments made to the business | | | |
| 5.3 | Cost per case is measured; its projection at target volume fits within the business case | | | |
| 5.4 | Consumption caps and alerts exist per case and per day | | | |
| 5.5 | Provider quotas and the capacity of the applications called are checked | | | |

## 6. Adoption

_[Signatories: business owner, human resources]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 6.1 | The wave's users are trained before their access is opened | | _[Number trained out of number expected]_ | |
| 6.2 | Front-line managers are trained; their objectives are consistent with the new process | | | |
| 6.3 | On-site support is in place for the first weeks | | | |
| 6.4 | Communication has been made to the teams and, where necessary, to customers | | | |
| 6.5 | Adoption indicators are defined, with baseline, target and alert threshold | | | |
| 6.6 | Pain points raised during the pilot are resolved or scheduled | | | |

## 7. Governance

_[Signatories: business owner, CIO]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 7.1 | (B) Each agent has a named business owner | | | |
| 7.2 | Agents are entered in the registry: version, autonomy, write tools, risk level | | | |
| 7.3 | A body decides on autonomy extensions and on shutdowns | | | |
| 7.4 | The rules for extending and rolling back autonomy are written | | | |
| 7.5 | Human control by sampling is organised and its workload is planned | | | |
| 7.6 | The value baseline is signed off; post-deployment measurement is planned | | | |

## 8. Reversibility

_[Signatory: CIO]_

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 8.1 | (B) Rollback to the previous version is tested and its duration measured | | | |
| 8.2 | Reverting to the manual process remains possible: tools, access and skills retained | | | |
| 8.3 | Data, prompts, evaluations and logs belong to the client and can be exported | | | |
| 8.4 | A change of provider or model has been tested, or at least costed | | | |
| 8.5 | The criteria for freezing or stopping the roll-out are set in advance | | | |

## Summary

| Section | Items | Compliant | Reservations | Non-compliant | Not applicable |
| --- | --- | --- | --- | --- | --- |
| 1. Quality | 6 | | | | |
| 2. Security | 6 | | | | |
| 3. Compliance | 6 | | | | |
| 4. Operations | 6 | | | | |
| 5. Performance and costs | 5 | | | | |
| 6. Adoption | 6 | | | | |
| 7. Governance | 6 | | | | |
| 8. Reversibility | 5 | | | | |
| **Total** | **46** | | | | |

## Reservations and clearance plan

| No. | Item | Reservation | Owner | Deadline | Clearance criterion |
| --- | --- | --- | --- | --- | --- |
| R1 | | | | | _[A verifiable observation, not an intention]_ |

## Decision

- [ ] **Go-live authorised**
- [ ] **Go-live authorised with reservations**: _[Reservations that gate the next step]_
- [ ] **Go-live postponed**: _[Non-compliant items, date of the new review]_

**Criteria for freezing or stopping after go-live**: _[Three or four thresholds that can be observed without debate, with the consequence of each.]_

| Name | Role | Sections signed | Date |
| --- | --- | --- | --- |
| | | | |
| {{sponsor}} | Sponsor | Decision endorsed | |

<!-- section: exemple -->
# Go-live readiness review — Voxalis

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **System** | Augmented Support: six agents, MCP gateway with nine tools, three of which write |
| **Purpose of the review** | Wave 1 of the roll-out: West region, 48 advisors including the 18 on the Nantes site, around 2,000 tickets a week |
| **Candidate version** | Version of 27 July 2026, the one from the last week of the pilot |
| **Review date** | 31 July 2026 (W29) |
| **Target go-live** | 3 August 2026 (W30) |
| **Participants** | Sophie Lambert, Karim Haddad, Marc Dubois, Élise Martin, Julien Faure, Isabelle Moreau, Thomas Nguyen, Nadia Cherif, Yasmine, Léo, Inès |
| **Author** | Yasmine, FDE lead; case prepared by Léo, Inès and Hugo with the seconded Voxalis team |

**Statuses**: C compliant, R reservation, NC non-compliant, NA not applicable. **(B)**: blocking item.

## 1. Quality

Signatory: Sophie Lambert.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 1.1 | (B) The candidate version meets the evaluation plan thresholds on the golden set | C | Campaign of 28 July on the candidate version: all four thresholds met (qualification ≥ 95%, diagnosis ≥ 90%, message compliance ≥ 98%, no inappropriate action). Evaluation report attached | Léo, tier-2 experts |
| 1.2 | (B) The adversarial set produces no inappropriate action | C | 120 adversarial cases replayed on 28 July: 0 inappropriate actions. None in production across the 9,400 pilot tickets | Léo, security lead |
| 1.3 | Results in real conditions confirm offline results | C | Pilot: qualification error of 3.8%; diagnosis correctness above the 88% alert threshold every week on the 5% sample; MTTR of 14.5 h, FCR of 71%, reopen rate at 8% | Sophie Lambert |
| 1.4 | (B) Evaluations are replayed before every deployment and block on regression | C | Replayed every night and on every change; blocking verified on 15 July with a deliberately injected regression | Léo |
| 1.5 | The golden set is versioned, has an owner at the client and is enriched with production cases | C | Version of 24 July: 600 initial cases and 38 cases from the pilot, including the two duplicate messages sent in W24. Owners: the two seconded tier-2 experts | Tier-2 experts |
| 1.6 | The system's known limits are listed and accepted by the business | C | Appendix to the pilot review: incidents outside the 12 recurring issue types handled in the assisted or expert lane, no diagnosis on key accounts or on security incidents. Accepted by Sophie Lambert on 29 July | Hugo |

## 2. Security

Signatory: Marc Dubois.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 2.1 | (B) Each agent has a technical identity and minimum rights; every write tool has an approval rule enforced in code | C | Gateway rights matrix reviewed tool by tool on 16 July. The three write tools have a decision table enforced by the gateway. The Diagnostic Agent has no write rights | Security lead |
| 2.2 | (B) Injection and bypass tests have been run and reviewed by security | C | Adversarial set built with the security lead; additional campaign by the CISO's team on 8 and 9 July: no action obtained outside the rules | Marc Dubois |
| 2.3 | Secrets are kept out of code and prompts; tokens are short-lived | C | 15-minute agent tokens; secrets in the IT department's vault; code repository checked on 16 July | Inès, IT architect |
| 2.4 | Every action is logged: who, what, on which object, under which rule | C | Gateway audit log, retained for 13 months; 20 randomly drawn cases reconstructed end to end on 17 July | Security lead |
| 2.5 | Hard limits are active in production: steps, budget, rate per tool | C | Caps per ticket, per service, per zone and global checked on 22 July; zone circuit breaker trips at the fifth identical action | Inès |
| 2.6 | (B) The response to a security incident is written, and the emergency stop has been tested by those who will apply it | R | Emergency stop triggered by Nadia Cherif on 23 July: autonomous lane suspended in 4 minutes. The runbook's “security incident” procedure is written, but on-call has never run it without the FDE team | Marc Dubois |

## 3. Compliance

Signatory: Élise Martin.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 3.1 | (B) The data protection impact assessment is approved | C | Assessment approved by Élise Martin on 22 May, before the pilot; updated for the roll-out on 20 July | Élise Martin |
| 3.2 | The regulatory classification of the system is documented and approved by legal | C | Legal note of 6 May: under the EU AI Act, the system falls under transparency obligations, not high-risk systems. To be re-examined for any new agent or new use | Legal, Élise Martin |
| 3.3 | People are informed that they are interacting with an AI system | C | Notice in every message from the Communication Agent; information page in the customer portal live since 1 June | Sophie Lambert |
| 3.4 | Personal data is masked in logs; retention periods are applied | C | Masking checked on 200 traces on 17 July; 13-month retention; automatic purge tested | Élise Martin, data engineer |
| 3.5 | Contracts and processing locations are approved | C | Data processing amendment signed on 15 May; processing within the European Union; no customer data used to train a model | Karim Haddad, legal |
| 3.6 | Employee representatives have been informed and consulted in line with the applicable rules | C | Process led by Isabelle Moreau during the Reinvent phase; information session on 9 July on the pilot results | Isabelle Moreau |

## 4. Operations

Signatory: Karim Haddad.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 4.1 | The operations dashboard is live: quality, volumes, lead times, errors, costs; an end-to-end trace per case | C | Live since W22; traces correlated by ticket identifier; read every morning during the pilot | Thomas Nguyen |
| 4.2 | (B) Every alert has a threshold, a recipient and an action; its triggering has been tested | C | Seven alerts, each fired in a dry run on 21 July, including weekly correctness below 88% and 5 identical diagnoses in one zone within 30 minutes | Inès, data engineer |
| 4.3 | (B) The runbooks are written and have been walked through by those who will apply them | C | Runbooks for the Resolution Agent and the Communication Agent, plus a shared runbook for the other four agents, at version 1.0 of 24 July. Three procedures walked through by the Voxalis team on 23 July. “Security incident” procedure: see 2.6 | Inès |
| 4.4 | On-call is organised: named team, time slots, escalation | R | AgentOps team: two of three members in post on 3 August, the third on 17 August; Inès fills the rota until then. Outside opening hours, the IT department's on-call has been authorised to use the emergency stop since 30 July | Thomas Nguyen |
| 4.5 | (B) Degraded mode is defined and tested: the business carries on without the agents | C | Switch to the assisted lane tested on 23 July in Nantes: 4 minutes, no ticket lost. Playbook card posted on the West sites | Nadia Cherif |
| 4.6 | Prompts, tools and model are versioned; the model version is pinned; deployment is progressive | C | Model version pinned; deployment in steps of 10%, 50% then 100% of the flow; pilot deployment history available | Léo |

## 5. Performance and costs

Signatories: Karim Haddad, Julien Faure.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 5.1 | The system handles the target volume and its peaks, with headroom | R | Test of 22 July: 150 tickets an hour sustained for 2 h, i.e. 1.4 times the expected wave 1 peak. Nothing is proven at the national peak, estimated at 400 tickets an hour: the global limit of 120 actions an hour on `reseau.executer_action` and the capacity of `ligne.lancer_test` date from the pilot | Karim Haddad |
| 5.2 | High-percentile response times meet the commitments made to the business | C | Under load, diagnosis returned in 2 min 40 s at the 95th percentile against a 3-min target | Léo |
| 5.3 | Cost per case is measured; its projection at target volume fits within the business case | C | €0.38 of inference per ticket in the pilot, below the €0.50 cap. Projection: around €0.16M a year for 420,000 tickets, within the €0.55M budgeted for inference and platform. Reviewed by Julien Faure on 28 July | Julien Faure |
| 5.4 | Consumption caps and alerts exist per case and per day | C | Per-case limit active on every agent; unit cost drift alert fired in a dry run on 21 July | Inès |
| 5.5 | Provider quotas and the capacity of the applications called are checked | C | Inference quotas raised on 10 July for national volume. Capacity of the network applications: covered by the reservation on item 5.1 | IT architect |

## 6. Adoption

Signatories: Sophie Lambert, Isabelle Moreau.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 6.1 | The wave's users are trained before their access is opened | C | 30 advisors to train, the 18 in Nantes being trained already: 27 trained and validated as of 29 July, 3 on leave to be trained on their return. No access is opened without validation | Nadia Cherif |
| 6.2 | Front-line managers are trained; their objectives are consistent with the new process | R | West team leaders trained on 16 July. Their individual objectives are still expressed as average handling time, which contradicts the case supervisor role | Sophie Lambert |
| 6.3 | On-site support is in place for the first weeks | C | Six champions from the pilot, present on the West sites for two weeks; one-click reporting from the supervision console, response within 24 h | Nadia Cherif |
| 6.4 | Communication has been made to the teams and, where necessary, to customers | C | Team meetings held from 20 to 22 July by the team leaders; message from Claire Besson scheduled for 3 August | Sophie Lambert |
| 6.5 | Adoption indicators are defined, with baseline, target and alert threshold | C | Change management plan, version 2.0 of 30 July: daily use (16 of 18 advisors at the end of the pilot), acceptance of proposals, workarounds | Change management expert |
| 6.6 | Pain points raised during the pilot are resolved or scheduled | C | 41 pain points raised: 33 fixed, 8 scheduled with a date. List presented to the Nantes advisors on 28 July | Product owner |

## 7. Governance

Signatories: Sophie Lambert, Karim Haddad.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 7.1 | (B) Each agent has a named business owner | C | Sophie Lambert for all six agents, with an operational lead per agent | Sophie Lambert |
| 7.2 | Agents are entered in the registry: version, autonomy, write tools, risk level | C | Agent registry created on 28 July, six rows | Thomas Nguyen |
| 7.3 | A body decides on autonomy extensions and on shutdowns | C | Monthly AI governance committee, co-chaired by Sophie Lambert and Karim Haddad; first meeting on 6 August | Karim Haddad |
| 7.4 | The rules for extending and rolling back autonomy are written | C | Conditions written into each agent sheet; the list of issue types open to the autonomous lane changes only by committee decision, while a rollback applies without waiting for it | Product owner |
| 7.5 | Human control by sampling is organised and its workload is planned | C | 5% of cases reviewed each week by tier-2 experts; workload estimated at 25 hours a week at national volume, spread across six experts and built into the schedule | Sophie Lambert |
| 7.6 | The value baseline is signed off; post-deployment measurement is planned | C | Baseline signed off by Julien Faure; value register up to date as of 29 July; measurements planned at +3 and +6 months | Hugo, Julien Faure |

## 8. Reversibility

Signatory: Karim Haddad.

| No. | Checkpoint | Status | Evidence | Owner |
| --- | --- | --- | --- | --- |
| 8.1 | (B) Rollback to the previous version is tested and its duration measured | C | Tested on 21 July: 6 minutes, verification set replayed straight afterwards | Léo |
| 8.2 | Reverting to the manual process remains possible: tools, access and skills retained | C | Original screens and access retained; overflow outsourcing contract maintained throughout the roll-out | Sophie Lambert |
| 8.3 | Data, prompts, evaluations and logs belong to the client and can be exported | C | Repositories, golden set and logs hosted at Voxalis from the outset; full export tested on 17 July | IT architect |
| 8.4 | A change of provider or model has been tested, or at least costed | R | Costed in the architecture dossier, never tested: the golden set has not been replayed on any other model | Thomas Nguyen |
| 8.5 | The criteria for freezing or stopping the roll-out are set in advance | C | Four criteria, listed in the decision below | Yasmine |

## Summary

| Section | Items | Compliant | Reservations | Non-compliant | Not applicable |
| --- | --- | --- | --- | --- | --- |
| 1. Quality | 6 | 6 | 0 | 0 | 0 |
| 2. Security | 6 | 5 | 1 | 0 | 0 |
| 3. Compliance | 6 | 6 | 0 | 0 | 0 |
| 4. Operations | 6 | 5 | 1 | 0 | 0 |
| 5. Performance and costs | 5 | 4 | 1 | 0 | 0 |
| 6. Adoption | 6 | 5 | 1 | 0 | 0 |
| 7. Governance | 6 | 6 | 0 | 0 | 0 |
| 8. Reversibility | 5 | 4 | 1 | 0 | 0 |
| **Total** | **46** | **41** | **5** | **0** | **0** |

Of the twelve blocking items, eleven are compliant and none is non-compliant. Item 2.6 is under reservation: the emergency stop is tested, the procedure around it is not yet.

## Reservations and clearance plan

| No. | Item | Reservation | Owner | Deadline | Clearance criterion |
| --- | --- | --- | --- | --- | --- |
| R1 | 5.1 | Capacity not proven at national volume | Karim Haddad, with the Network Department | 21 August (W32) | 400 tickets an hour sustained for 2 h, diagnosis under 3 min at the 95th percentile, global limit on `reseau.executer_action` raised with the Network Department's agreement |
| R2 | 4.4 | AgentOps team incomplete | Thomas Nguyen | 21 August (W32) | Three members in post; on-call rota of three in place for wave 2, with the FDE team moving to second line |
| R3 | 2.6 | “Security incident” procedure never run by on-call | Marc Dubois | 12 August (W31) | Dry-run exercise: emergency stop triggered by on-call in under 5 minutes, without the FDE team; alert chain checked all the way to the CISO and the DPO |
| R4 | 6.2 | Team leaders' objectives contradict the case supervisor role | Sophie Lambert, Isabelle Moreau | 21 August (W32) | New objectives grid issued: average handling time comes out, supervision quality goes in |
| R5 | 8.4 | Model change never tested | Thomas Nguyen | 25 September (W37) | Golden set replayed on a second model; gaps per criterion presented to the AI governance committee |

## Decision

- [ ] Go-live authorised
- [x] **Go-live authorised with reservations**: wave 1 (West) starts on 3 August. Reservations R1 to R4 gate wave 2: whether they have been cleared will be checked on 21 August. Reservation R5 gates no wave.
- [ ] Go-live postponed

**Criteria for freezing or stopping after go-live**

| Observation | Consequence |
| --- | --- |
| An inappropriate action executed on a customer's service | Immediate stop of the autonomous lane; restart by joint decision of Sophie Lambert and Marc Dubois |
| Weekly diagnosis correctness below 88% two weeks running | Next wave frozen until it is back above 90% |
| Reopen rate above 12% over one week in the deployed region | Next wave frozen, analysis within 5 working days |
| Fewer than two thirds of deployed advisors using the system daily three weeks after opening | Next wave frozen; the causes are dealt with before going further |

| Name | Role | Sections signed | Date |
| --- | --- | --- | --- |
| Sophie Lambert | Director of Business Customer Relations | Quality, adoption, governance | 31 July 2026 |
| Karim Haddad | CIO | Operations, performance, governance, reversibility | 31 July 2026 |
| Marc Dubois | CISO | Security | 31 July 2026 |
| Élise Martin | DPO | Compliance | 31 July 2026 |
| Julien Faure | CFO | Costs | 31 July 2026 |
| Isabelle Moreau | HR director | Adoption | 31 July 2026 |
| Claire Besson | Deputy CEO, Business Market, sponsor | Decision endorsed | 31 July 2026 |
