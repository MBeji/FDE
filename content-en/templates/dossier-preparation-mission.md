---
id: "dossier-preparation-mission"
titre: "Mission preparation file"
resume: "The checklist of everything that must be ready before day one at the client: context, stakeholders, access, security constraints, logistics, hypotheses, open questions and entry risks. For the FDE team and its mission lead."
effort: "1 to 2 days, the week before the start"
---

<!-- section: mode-emploi -->
## What it is for

A mission is often won or lost in its first ten days: a team with no accounts, no test data and no meetings spends the first week waiting. This file gathers everything that must be settled **before** day 1, with a status and an owner on every line. It is also a first test of the client: how fast access arrives says a lot about its ability to industrialise later.

## When to use it

From signature, and at the latest five working days before the start. Daily review in the final week. It comes before the [mission charter](/templates/charte-de-mission) and feeds the [stakeholder map](/templates/carte-parties-prenantes).

## How to fill it in

1. Summarise the context from public sources and the sales discussions, without speculating.
2. List the known stakeholders, then the gaps: who is missing to decide, validate, operate?
3. Request access in writing, line by line, with a named contact on the client side.
4. Have the CISO and the DPO classify the data the team will be able to handle.
5. Write three to five starting hypotheses that can be falsified.
6. Finish with the entry risks and the decision: start, start with conditions, postpone.

## Quality criteria

- [ ] Every line has a status, a named owner and a date.
- [ ] No client data is handled without written classification and authorisation.
- [ ] Hypotheses are worded so they can be refuted within two weeks.
- [ ] Every open question has a named recipient.
- [ ] Blocked lines are escalated to the sponsor before day 1.

<!-- section: template -->
# Mission preparation file — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Domain** | {{domaine}} |
| **Start date** | _[Date of day 1]_ |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |

**Statuses**: Done / In progress / Blocked / To do. **Start decision**: _[Start / Start with conditions / Postpone]_

## 1. Understanding the context

| Item | What we know | Source | Status | Owner |
| --- | --- | --- | --- | --- |
| Business and business model | _[Business lines, customers, revenue, headcount]_ | _[Annual report, sales discussions]_ | | |
| Domain stakes | _[What costs money, what loses customers, what worries the sponsor]_ | | | |
| Client's initial request | _[Exact wording, in quotation marks]_ | | | |
| Past AI initiatives | _[POCs, results, reasons they stopped]_ | | | |
| Social and organisational context | _[Reorganisations, ongoing plans, climate]_ | | | |

## 2. Known stakeholders

| Role | Name and position | Met? | First meeting | FDE owner |
| --- | --- | --- | --- | --- |
| Sponsor | {{sponsor}} | | | |
| Process owner | | | | |
| CIO | | | | |
| CISO | | | | |
| DPO | | | | |
| Finance | | | | |
| HR | | | | |
| Front line (team manager) | | | | |

**Gaps identified**: _[Roles with no name, unidentified decision-makers]_

## 3. Access and environments

| Need | Detail | Requested on | Client contact | Status | Owner |
| --- | --- | --- | --- | --- | --- |
| Named accounts | _[Email, directory, collaboration tools]_ | | | | |
| Workstations | _[Client workstations or authorised FDE laptops]_ | | | | |
| Network | _[Remote access, badge, guest Wi-Fi]_ | | | | |
| Development environment | _[Sandbox, cloud, permissions]_ | | | | |
| Authorised test data | _[Type, volume, anonymisation, retention period]_ | | | | |
| Documentation | _[Processes, architecture, indicators]_ | | | | |

## 4. Security and compliance

| Point | Requirement | Validated by | Status | Owner |
| --- | --- | --- | --- | --- |
| Classification of accessible data | _[Public / Internal / Confidential / Secret]_ | _[CISO]_ | | |
| Personal data | _[Categories, legal basis, minimisation]_ | _[DPO]_ | | |
| Contract clauses | _[Confidentiality, intellectual property, subcontracting]_ | _[Legal]_ | | |
| Clearances and mandatory training | _[IT charter, security awareness]_ | | | |
| Use of AI tools by the team | _[What is allowed on client data]_ | _[CISO]_ | | |

## 5. Logistics

| Item | Detail | Status | Owner |
| --- | --- | --- | --- |
| Locations and days on site | | | |
| Project room | | | |
| Rituals and calendar | _[Weekly update, steering committee, project committee]_ | | |
| Sharing tools | _[Document space, project messaging]_ | | |

## 6. Starting hypotheses

| No. | Hypothesis | How to test it in two weeks | What would refute it |
| --- | --- | --- | --- |
| H1 | _[Falsifiable hypothesis]_ | | |

## 7. Open questions

| No. | Question | Recipient | Due date | Answer |
| --- | --- | --- | --- | --- |
| Q1 | | | | |

## 8. Entry risks

| Risk | Probability | Impact | Countermeasure | Owner |
| --- | --- | --- | --- | --- |
| | _[Low / Medium / High]_ | | | |

## 9. Programme for the first ten days

| Day | Objective | Meetings | Deliverable |
| --- | --- | --- | --- |
| D1 | | | |

Detailed run-through: [Getting the first ten days right](/guides/premiers-jours).

<!-- section: exemple -->
# Mission preparation file — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Domain** | Business Support & After-Sales (technical support and incidents for SME customers) |
| **Start date** | Monday 12 January 2026 |
| **Version** | 0.4 of 9 January 2026 |
| **Author** | Yasmine, FDE lead |

**Statuses**: Done / In progress / Blocked / To do. **Start decision**: start with conditions (test data expected by 16 January at the latest, see R1).

## 1. Understanding the context

| Item | What we know | Source | Status | Owner |
| --- | --- | --- | --- | --- |
| Business and business model | European converged telecoms operator: 6.5 million customers, 4,800 employees, €2.1bn revenue. Business Market: 38,000 SMEs, €240M recurring revenue | Annual report, sales kick-off meeting | Done | Hugo |
| Domain stakes | Repair time judged too long by the sponsor; she draws a direct link with SME customer churn | Sales interview with Claire Besson on 15 December 2025 | Done | Yasmine |
| Client's initial request | “Deploy a chatbot for after-sales” | Specification | Done. To be reframed as a business problem before committing to any solution | Yasmine |
| Past AI initiatives | Several POCs in two years, only one in production (a consumer FAQ), none measured according to the IT department. Exact number and reasons for stopping to be confirmed | Discussion with Thomas Nguyen | In progress | Hugo |
| Social and organisational context | Employee representatives worried about automating after-sales, flagged by the HR director. Overflow work outsourced | Discussion with Isabelle Moreau | Done | Hugo |

## 2. Known stakeholders

| Role | Name and position | Met? | First meeting | FDE owner |
| --- | --- | --- | --- | --- |
| Sponsor | Claire Besson, Deputy CEO, Business Market | Yes | Monday 12 January, 9 am, kick-off | Yasmine |
| Process owner | Sophie Lambert, Director of Business Customer Relations | No | Monday 12 January, 2 pm | Yasmine |
| CIO | Karim Haddad | No | Tuesday 13 January | Léo |
| Head of Data & AI | Thomas Nguyen | Yes | Tuesday 13 January | Inès |
| CISO | Marc Dubois | No (written exchanges) | Thursday 15 January, access and data | Léo |
| DPO | Élise Martin | No (written exchanges) | Thursday 15 January | Inès |
| Finance | Julien Faure, CFO | No | Thursday 15 January, method for the cost baseline | Hugo |
| HR | Isabelle Moreau, HR director | Yes | Friday 16 January | Hugo |
| Front line | Nadia Cherif, Nantes site manager | No | Tuesday 13 January, half a day on the site | Yasmine |

**Gaps identified**: no named contact in the Network Department, which owns network monitoring and line tests; employee representatives not identified; product owner and security lead of the seconded Voxalis team not yet appointed.

## 3. Access and environments

| Need | Detail | Requested on | Client contact | Status | Owner |
| --- | --- | --- | --- | --- | --- |
| Named accounts | 5 directory and email accounts (Yasmine, Léo, Inès, Hugo, change management expert) | 5 January | IT department, user support | Done, delivered on 8 January | Léo |
| Workstations | 4 Voxalis workstations; FDE laptops authorised on the guest network only | 5 January | IT department | In progress, delivery announced for 12 January at 11 am | Léo |
| Network | VPN remote access for 5 people; badges for head office and the Nantes site | 5 January | IT department, facilities | VPN done; Nantes badges to be collected on site on 13 January | Hugo |
| Development environment | Group cloud sandbox, EU region, with no connection to the production information system | 6 January | Thomas Nguyen | In progress, opening planned in W2 | Inès |
| Authorised test data | Extract of 12 months of tickets (about 420,000), free-text fields pseudonymised, no customer contact details; use limited to the diagnosis, deleted at the end of the mission | 6 January | Thomas Nguyen, Élise Martin | Blocked: DPO opinion awaited on pseudonymisation of free-text descriptions | Inès |
| Documentation | After-sales application map, tier-1 and tier-2 procedures, monthly dashboards | 6 January | Sophie Lambert | In progress, dashboards received | Hugo |

## 4. Security and compliance

| Point | Requirement | Validated by | Status | Owner |
| --- | --- | --- | --- | --- |
| Classification of accessible data | Tickets and customer installed base classified “Confidential”. No copy outside the sandbox | Marc Dubois | In progress, written confirmation expected on 13 January | Léo |
| Personal data | SME contacts (name, phone, email) excluded from the extract; free-text descriptions pseudonymised by script before transfer | Élise Martin | Blocked, see R1 | Inès |
| Contract clauses | Confidentiality, deliverables owned by the client, reuse by the pool of anonymised patterns only | Voxalis legal department | Done, contract signed on 18 December 2025 | Yasmine |
| Clearances and training | IT charter signed, 45-minute security awareness module | CISO | To do on 12 January, before workstations are handed over | Léo |
| Use of AI tools by the team | No external AI service on Voxalis data; only the services opened in the sandbox | Marc Dubois | Done, written agreement of 7 January | Léo |

## 5. Logistics

| Item | Detail | Status | Owner |
| --- | --- | --- | --- |
| Locations and days on site | Head office Monday to Thursday; Nantes site one day a week from W3 | Done | Yasmine |
| Project room | Dedicated room at head office for W1 to W9 | Done | Hugo |
| Rituals and calendar | Weekly update on Fridays at 11 am with Sophie Lambert; monthly steering committee chaired by Claire Besson, the first on 5 February | In progress, steering committee invitation to be sent | Hugo |
| Sharing tools | Voxalis document space, read and write access for the team | Done | Hugo |

## 6. Starting hypotheses

| No. | Hypothesis | How to test it in two weeks | What would refute it |
| --- | --- | --- | --- |
| H1 | Resolution time comes mostly from waiting between support tiers, not from handling | Timestamps on a sample of 500 tickets; 2 interviews with tier 1 and tier 2 | Actual handling time above 40% of total time |
| H2 | Most incidents fall under a small number of issue types with a documented resolution | Pareto of closure reasons over 3 months | Less than 40% of incidents in the top 15 issue types |
| H3 | A customer chatbot would not address the cause of the delay | Cross H1 with the entry channels | Delay concentrated before the ticket is created |
| H4 | The data needed for an automated diagnosis is accessible through APIs | Application map and interview with the CIO | Less than half of the diagnostic tools exposed |

## 7. Open questions

| No. | Question | Recipient | Due date | Answer |
| --- | --- | --- | --- | --- |
| Q1 | Who in the Network Department can decide to open line tests to an automated system? | Karim Haddad | 13 January | |
| Q2 | Does finance have a fully loaded cost per ticket, and using what method? | Julien Faure | 15 January | |
| Q3 | What commitments have been made to employee representatives about automation? | Isabelle Moreau | 16 January | |
| Q4 | Why did the previous POCs stop? | Thomas Nguyen | 13 January | |

## 8. Entry risks

| Risk | Probability | Impact | Countermeasure | Owner |
| --- | --- | --- | --- | --- |
| R1. Test data blocked by pseudonymisation of free-text fields | High | Diagnosis delayed by one to two weeks | Start on the structured fields; offer Élise Martin the pseudonymisation script and a test on 1,000 tickets | Inès |
| R2. Sponsor attached to the “chatbot” solution | Medium | Mission steered towards a tool rather than the problem | Present the reframed problem and hypothesis H1 from D3, backed by figures | Yasmine |
| R3. Front-line resistance to a mission seen as a headcount reduction plan | Medium | Low-quality interviews and observation | Joint message from the sponsor and the HR director before the observation in Nantes (W4) | Hugo |
| R4. Network Department absent from governance | High | Diagnostic tools inaccessible during design | Have a Network lead appointed at the 5 February steering committee | Yasmine |

## 9. Programme for the first ten days

| Day | Objective | Meetings | Deliverable |
| --- | --- | --- | --- |
| D1 (12 January) | Kick off, obtain access | Sponsor, process owner | Kick-off minutes, list of requests chased up |
| D3 (14 January) | Share the initial hypothesis | Sponsor (20 min) | Reframed problem, hypotheses H1 to H4 |
| D6 to D10 (W2, 19 to 23 January) | Write the charter and get it signed | Site managers, prospective seconded team, sponsor and process owner separately, kick-off meeting | Mission charter signed on 23 January, discovery questionnaire sent |

Detailed run-through: [Getting the first ten days right](/guides/premiers-jours). Reference calendar: [mission plan](/templates/plan-de-mission), weeks W1 and W2.
