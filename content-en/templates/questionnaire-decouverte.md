---
id: "questionnaire-decouverte"
titre: "Client discovery questionnaire"
resume: "The questionnaire sent to the domain owner before the interviews: strategy, processes, volumes, systems, AI initiatives, constraints and expectations, as closed, quantified questions. It frees the interviews for the why and the how."
effort: "2 h to adapt, 1 h 30 for the client to fill in"
---

<!-- section: mode-emploi -->
## What it is for

A diagnostic interview costs an executive an hour. Wasting it on asking for volumes or the list of applications is a mistake. The questionnaire collects up front the facts the client knows or can look up; the [interviews](/templates/guide-entretien) are then spent on causes, trade-offs and tensions. The answers also give a first maturity signal: a domain that does not know its resolution time is not ready to measure value.

## When to use it

At the end of framing, sent to the process owner with a week to reply. One questionnaire per domain, not per person.

## How to fill it in

1. Remove the questions whose answer is already known; aim for 40 questions at most.
2. Keep the reason for each block: it gets more serious answers.
3. Prefer closed, quantified questions; ask for the source of every figure.
4. Accept “don't know”: it is information. Record it as a point to measure.
5. On receipt, annotate each answer (verified, declared, contradictory) and derive the interview questions from them.

## Quality criteria

- [ ] Each block states why it is asked.
- [ ] At least two thirds of the questions call for a figure, a list or a choice.
- [ ] Each figure received has a source and a reference period.
- [ ] The “don't know” answers are turned into measurements to carry out.
- [ ] The questionnaire can be filled in in under 90 minutes.

<!-- section: template -->
# Discovery questionnaire — {{client}}, {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Recipient** | _[Process owner, name and role]_ |
| **Sent on** | {{date}} |
| **Reply requested by** | _[Date, at least 2 days before the first interviews]_ |
| **Contact** | {{auteur}} |

_[Covering message: this questionnaire prepares the interviews; answer with the figures available and state their source; “don't know” is a useful answer; no personal data is requested.]_

For each figure, state: the value, the reference period, the source (tool, report, estimate).

## A. Strategy and priorities

_Why: link the diagnosis to what management really expects, and know what will be decided first._

| No. | Question | Answer |
| --- | --- | --- |
| A1 | What are the domain's three objectives for the next 18 months, in order of priority? | |
| A2 | Which indicators are used to judge the domain at executive committee? | |
| A3 | Which quantified targets are already set for these indicators? | |
| A4 | Rank from 1 to 4: cut costs, improve the customer experience, cut lead times, absorb growth without hiring | |
| A5 | Which ongoing projects affect the domain (IT, organisation, offering)? | |

## B. Organisation and processes

_Why: understand who does what, where the handoffs are, and prepare the field observation._

| No. | Question | Answer |
| --- | --- | --- |
| B1 | Domain headcount in FTE, by role and by tier | |
| B2 | Number of sites, and headcount per site | |
| B3 | Share of the activity outsourced, and for which flows | |
| B4 | Main steps of the process, from first contact to closure | |
| B5 | Number of support tiers or teams a complex case goes through | |
| B6 | Are there written, up-to-date procedures? _[Yes / Partly / No]_ | |
| B7 | Annual staff turnover and training time for a new joiner | |

## C. Volumes and indicators

_Why: establish the baseline without which no value can be measured._

| No. | Question | Answer |
| --- | --- | --- |
| C1 | Annual volume of requests or cases, and seasonality | |
| C2 | Breakdown by main request family, in % | |
| C3 | Mean end-to-end handling time, and spread if known | |
| C4 | First contact resolution rate | |
| C5 | Reopen or callback rate | |
| C6 | Customer satisfaction (NPS, CSAT) and measurement frequency | |
| C7 | Fully loaded annual cost of the domain, and calculation method | |
| C8 | Share of cases that fall into recurring issue types with a known resolution | |

## D. Systems and data

_Why: know what an agent will be able to read and do, and what is missing._

| No. | Question | Answer |
| --- | --- | --- |
| D1 | Applications used in the process, with their owner | |
| D2 | Which ones expose documented APIs? | |
| D3 | How many applications does an employee consult to handle a typical case? | |
| D4 | Available case history: depth, fields, quality of free text | |
| D5 | Knowledge base: number of articles, share up to date, owner | |
| D6 | Categories of personal or sensitive data present in the cases | |

## E. AI initiatives

_Why: build on what exists and understand the failures, so as not to repeat them._

| No. | Question | Answer |
| --- | --- | --- |
| E1 | AI projects run over the last two years: number, purpose, status | |
| E2 | How many are in production, and with what measured results? | |
| E3 | Reasons they were stopped | |
| E4 | Existing AI platform, team or policy in the company | |
| E5 | Use of AI tools by employees, authorised or not | |

## F. Constraints

_Why: identify early what could block go-live._

| No. | Question | Answer |
| --- | --- | --- |
| F1 | Applicable security requirements (classification, hosting, accreditation) | |
| F2 | Sector-specific regulatory constraints | |
| F3 | Labour agreements or commitments made to employee representatives | |
| F4 | Budget constraints and decision calendar | |
| F5 | Planned change freezes (busy periods, migrations) | |

## G. Expectations

_Why: make the definition of success and the concerns explicit._

| No. | Question | Answer |
| --- | --- | --- |
| G1 | How will you know, in 12 months, that the mission has succeeded? | |
| G2 | What would make it fail? | |
| G3 | Who in the domain must we absolutely meet? | |
| G4 | Which questions would you like us to address first? | |

<!-- section: exemple -->
# Discovery questionnaire — Voxalis, Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Recipient** | Sophie Lambert, Director of Business Customer Relations |
| **Sent on** | 22 January 2026 |
| **Reply requested by** | 28 January 2026 (received on 27 January) |
| **Contact** | Hugo, FDE strategy and product |

FDE team annotations in square brackets: **[V]** verified against evidence, **[D]** declared, to be verified, **[M]** to be measured during the diagnosis.

## A. Strategy and priorities

| No. | Question | Answer |
| --- | --- | --- |
| A1 | Three objectives at 18 months | 1. Sharply reduce repair time for SME incidents. 2. Bring SME churn down. 3. Absorb the growth of the installed base without increasing headcount. **[D]** |
| A2 | Indicators at executive committee | Mean time to resolution, Business NPS, SME churn, domain cost. **[V]** monthly dashboard |
| A3 | Targets already set | No quantified target on resolution time; NPS objective “positive and rising”. **[V]** |
| A4 | Ranking | 1. Lead times. 2. Customer experience. 3. Costs. 4. Growth without hiring. |
| A5 | Ongoing projects | Migration of the network monitoring tool planned for 2027; redesign of the SME customer portal. **[D]** to be confirmed with Karim Haddad |

## B. Organisation and processes

| No. | Question | Answer |
| --- | --- | --- |
| B1 | Headcount by role | 310 FTE: 190 tier-1 advisors, 85 tier-2 experts, 35 back office. **[V]** HR file |
| B2 | Sites | Five regional sites (West, North, East, Île-de-France, South), including Nantes for the West. **[V]** |
| B3 | Outsourcing | Overflow handed to a contractor during peaks, tier-1 phone flows only. Volume “variable”. **[M]** |
| B4 | Process steps | Intake, qualification, first tier-1 diagnosis, escalation to tier 2, in-depth diagnosis, network action or field intervention, customer information, closure, check. **[D]** 9 steps, observation in Nantes in W4 |
| B5 | Tiers a complex case goes through | Two to three (tier 1, tier 2, sometimes back office or the Network Department). **[D]** |
| B6 | Up-to-date procedures | Partly. **[M]** |
| B7 | Turnover and training | Tier-1 turnover “around 15%”; 6 weeks of training. **[D]** to be obtained from Isabelle Moreau |

## C. Volumes and indicators

| No. | Question | Answer |
| --- | --- | --- |
| C1 | Annual volume | 420,000 tickets over the baseline year; peak in September. **[V]** ticketing extract |
| C2 | Breakdown | 62% technical incidents, 23% change requests, 15% complaints and billing. **[V]** |
| C3 | End-to-end time | 31 h on average. Spread not tracked. **[V]** average; **[M]** breakdown by step |
| C4 | First contact resolution | 54%. **[V]** |
| C5 | Reopening | 14%. **[V]** |
| C6 | Satisfaction | Business NPS +8, measured quarterly; post-closure CSAT out of 5. **[V]** |
| C7 | Fully loaded cost | €17.2M a year, i.e. €41 per ticket, finance department method. **[V]** confirmed by Julien Faure on 15 January |
| C8 | Recurring issue types | “More than half of incidents, probably.” **[M]** Pareto on 12 months of tickets |

## D. Systems and data

| No. | Question | Answer |
| --- | --- | --- |
| D1 | Applications | CRM and ticketing, network monitoring, asset inventory, line testing, billing, knowledge base. **[V]** |
| D2 | APIs | “Most of them.” **[M]** later confirmed: 4 out of 6, no event bus |
| D3 | Applications per typical case | All 6 on a complex incident. **[D]** to be observed |
| D4 | History | 3 years in the ticketing tool; free-text descriptions entered by advisors, of uneven quality. **[D]** |
| D5 | Knowledge base | 2,300 articles; share up to date unknown, “lots of old articles”. **[M]** review of a sample |
| D6 | Personal data | Name, phone and email of SME contacts; site addresses. **[V]** |

## E. AI initiatives

| No. | Question | Answer |
| --- | --- | --- |
| E1 | Projects over two years | 7 POCs, 2 of them in Business After-Sales (email classification, call summaries). **[V]** list supplied by Thomas Nguyen |
| E2 | In production | Only one, a consumer FAQ. No measured result. **[V]** |
| E3 | Reasons for stopping | “No budget to industrialise”, “no business sponsor”. **[D]** to dig into in interviews |
| E4 | Platform and policy | Group cloud sandbox; no approved AI usage policy. **[V]** |
| E5 | Use by employees | Not authorised, informal use likely. **[D]** |

## F. Constraints

| No. | Question | Answer |
| --- | --- | --- |
| F1 | Security | Customer data classified “Confidential”, hosting in the European Union required. **[V]** confirmed by Marc Dubois |
| F2 | Sector regulation | Obligations of an electronic communications operator; to be specified by Legal. **[D]** |
| F3 | Labour commitments | No specific agreement; concern expressed by employee representatives. **[D]** to be handled with Isabelle Moreau |
| F4 | Budget and decision | Budget to be decided at steering committee on a business case; approval by Julien Faure. **[V]** |
| F5 | Change freezes | September (business back-to-work season) and December. **[D]** |

## G. Expectations

| No. | Question | Answer |
| --- | --- | --- |
| G1 | Sign of success | “Repair time halved, and advisors who no longer spend their day hunting for information.” |
| G2 | Cause of failure | “Yet another POC that goes nowhere.” “A tool the advisors work around.” |
| G3 | People to meet | Nadia Cherif (Nantes), two lead tier-2 experts, the knowledge base manager. |
| G4 | Priority questions | Where is time lost? What can we automate with no risk to the customer? |

**FDE summary (28 January)**: 18 answers verified against evidence, 12 declared and to be verified, 6 points to measure. Three measurement workstreams opened for the diagnosis: breakdown of the 31 h by step, Pareto of incident issue types, freshness review of the knowledge base. Questions added to the interviews: real reasons for stopping the POCs, cost of overflow outsourcing, tier-1 ownership of procedures.
