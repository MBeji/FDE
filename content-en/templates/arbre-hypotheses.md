---
id: "arbre-hypotheses"
titre: "Hypothesis tree and analysis plan"
resume: "The problem broken down into questions, an answer put forward from the outset, and the plan of analyses that will confirm it or kill it. It tells the team what to look for, in what order, and when to stop looking."
effort: "2 to 3 h, then 30 min a week"
---

<!-- section: mode-emploi -->
## What it is for

The hypothesis tree is the mission's intellectual work plan. It prevents two drifts: executing the requested solution without checking the problem, and diagnosing for weeks without concluding. Every interview, every data extraction, every observation ties back to a hypothesis, or drops out of the plan.

## When to use it

From the third day of [framing](/methode/cadrer), then every week until gate G1. It applies the [hypothesis-driven problem solving](/frameworks/probleme-hypotheses) method and feeds the [mission charter](/templates/charte-de-mission) as well as the [interview guides](/templates/guide-entretien).

## How to fill it in

1. Write the problem statement with the sponsor. If the key question names a technology, go up one level.
2. Break the question into three to five branches with no overlap and no gap (MECE).
3. Put down the most likely answer, in writing, before the evidence.
4. Write one analysis line per hypothesis, with the result that would bring it down. Set that threshold before looking at the data.
5. Every week, give a verdict: confirmed, qualified or killed. Record the evidence and the date in the log.
6. If the initial answer falls, rewrite the key question.

## Quality criteria

- [ ] The key question contains a quantified result and no solution name.
- [ ] The branches are MECE: if all of them were resolved, the problem would be.
- [ ] Every hypothesis is falsifiable, with a threshold written in advance.
- [ ] Every analysis has a source, an owner and a due date.
- [ ] At least one hypothesis tests the assumption behind the initial request.
- [ ] Killed hypotheses appear in the log, with their evidence.

<!-- section: template -->
# Hypothesis tree and analysis plan — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Review cadence** | _[Every week, at the weekly update]_ |

## 1. Problem statement

| Item | Content |
| --- | --- |
| Initial request | _[The request as it was worded, in quotation marks]_ |
| Context | _[Three quantified facts that make the subject urgent]_ |
| Decision-maker | _[One named person: the one who will decide]_ |
| Success criteria | _[Two or three indicators, with baseline and target]_ |
| Constraints | _[What is not negotiable: budget, timeline, labour-relations and regulatory framework, existing information system]_ |
| Scope | _[What is in, what is out]_ |
| Sources of truth | _[The data and the people that will be authoritative]_ |

## 2. Key question

> _[A single question. It starts with “how”, contains a quantified result and names no solution.]_

## 3. Question tree

_[Three to five MECE branches, each broken down until an analysis can answer it. Break down by the mechanics of the result (a lead time into steps, a cost into volume × unit cost) or by the journey.]_

- **A.** _[Sub-question]_
  - A1. _[Question an analysis can answer]_
  - A2.
- **B.** _[Sub-question]_
  - B1.
  - B2.
- **C.** _[Sub-question]_
  - C1.
  - C2.

**Completeness test**: _[If all the branches were resolved, would the problem be? If not, which branch is missing?]_

## 4. Initial hypothesis

**Set on**: _[Date, at the latest by the end of the first week]_

**Answer**: _[The most likely answer to the key question, in one or two sentences.]_

**It rests on**:

1. _[Supporting hypothesis, tied to a branch]_
2. _[Supporting hypothesis]_
3. _[Supporting hypothesis]_

**If it is true**: _[What the mission will do.]_

**If it is false**: _[What the mission will do instead.]_

## 5. Analysis plan

| No. | Branch | Hypothesis | Analysis | Data and source | What would bring it down | Owner | Due | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | | _[Falsifiable statement]_ | _[The calculation or observation that settles it]_ | | _[Threshold set before the analysis]_ | | | _[To test / In progress / Confirmed / Qualified / Killed]_ |
| H2 | | | | | | | | |

**Results**

| No. | Verdict | Evidence | Consequence for the mission |
| --- | --- | --- | --- |
| H1 | | _[Figure and source]_ | |

## 6. Hypothesis log

| Date | What happened | Effect on the tree |
| --- | --- | --- |
| | _[Interview, analysis, decision]_ | _[Hypothesis added, refined, confirmed or killed]_ |

## 7. Answer to date

_[The answer to the key question as the evidence supports it today, in three sentences. What remains open.]_

<!-- section: exemple -->
# Hypothesis tree and analysis plan — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 6 of 20 February 2026, close of the diagnosis (version 1 of 14 January) |
| **Author** | Hugo, FDE |
| **Review cadence** | Every Friday, at the weekly update |

## 1. Problem statement

| Item | Content |
| --- | --- |
| Initial request | “Deploy a chatbot for after-sales support” |
| Context | 38,000 SMEs for €240M in recurring revenue; annual churn of 11.5%; average resolution time of 31 h, which the sponsor names as the cause of departures |
| Decision-maker | Claire Besson |
| Success criteria | MTTR for SME incidents: from 31 h to 15.5 h at most. Cost per ticket: from €41 to €27 at most. Guardrails: the reopen rate (14%) and the NPS (+8) do not deteriorate |
| Constraints | Support workstation applications kept. No headcount decision taken within the mission. Network security and customers' personal data. 18-month horizon |
| Scope | SME segment, technical incidents first (62% of the 420,000 tickets a year). Out of scope: key accounts, consumer market, redesign of the offers, network operations |
| Sources of truth | Ticketing for lead times and volumes, management control for costs, 22 interviews, 3 days of observation on the Nantes site |

## 2. Key question

> How do we halve the resolution time for SME incidents while cutting the cost per ticket by a third?

## 3. Question tree

Two diagnostic branches (A and B), broken down by the mechanics of the result, and two condition branches (C and D).

```mermaid
flowchart LR
  Q["How do we halve the lead time and cut the cost by a third?"]
  Q --> A["A. Where do the 31 h build up?"]
  Q --> B["B. Where does the €41 per ticket build up?"]
  Q --> C["C. Which levers can be pulled?"]
  Q --> D["D. Under what conditions will the value materialise?"]
  A --> A1["A1. At first contact"]
  A --> A2["A2. In the waits between tiers"]
  A --> A3["A3. In collection, diagnosis and handling"]
  A --> A4["A4. In waiting for the customer"]
  C --> C1["C1. Do incidents recur?"]
  C --> C2["C2. Is the knowledge reliable?"]
  C --> C3["C3. Does the information system give access to the data?"]
  D --> D1["D1. Does the organisation know how to scale?"]
  D --> D2["D2. Does the lead time weigh on churn?"]
```

| Branch | Question an analysis answers | Hypothesis |
| --- | --- | --- |
| A1 | What share of the lead time elapses before the ticket is qualified? | H5 |
| A2 | What share of the lead time is waiting between tier 1 and tier 2? | H1 |
| A3 | Within working time, does collection weigh more than handling? | H2 |
| A4 | What share of the lead time is waiting for the customer? | H6 |
| B1 | What share of the volume is avoidable: reopenings, customers calling back for news? | None at this stage: callbacks are not linked to tickets |
| B2 | What drives the cost of a ticket: the tier that handles it, the time spent? | H10 |
| C1 | How many issue types cover half of the incidents? | H3 |
| C2 | What share of the knowledge base is up to date? | H4 |
| C3 | Are the applications needed for diagnosis accessible through an API? | H7 |
| D1 | Why were past experiments not rolled out? | H8 |
| D2 | Did customers who cancelled suffer more long incidents than the others? | H9 |

**Completeness test**: if we know where the lead time and the cost build up, which levers can be pulled and under what conditions the value materialises, the key question has its answer. Branch B1 has no hypothesis for lack of data: it is flagged as such, not deleted.

## 4. Initial hypothesis

**Set on**: 14 January 2026, the third day of the mission, and shared with the sponsor the same day.

**Answer**: most of the lead time comes from waits between support tiers and from manual information gathering, not from handling time.

**It rests on**:

1. The lead time is mostly waiting between tier 1 and tier 2 (H1).
2. Within working time, information gathering weighs more than handling (H2).
3. Incidents are too varied to be standardised (H3): as a precaution, the team does not count on repetition to act.

**If it is true**: the lever is rebuilding the flow between tier 1 and tier 2 and automating collection, not the customer's first contact. The chatbot request is set aside, with evidence.

**If it is false**: if the lead time is decided at first contact or in handling, the mission turns back to automating first contact or equipping the experts, and the key question is rewritten.

## 5. Analysis plan

| No. | Branch | Hypothesis | Analysis | Data and source | What would bring it down | Owner | Due | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | A2 | The lead time is mostly waiting between tier 1 and tier 2 | Breakdown of the MTTR by ticket status | 12 months of tickets, time-stamped status changes | Waiting between tiers accounts for less than 25% of the lead time | Hugo | W4 | Confirmed |
| H2 | A3 | Information gathering weighs more than handling | Timing of cases followed end to end, to split the time the ticket is “in progress” | 3 days of observation on the Nantes site; review of 50 transferred tickets with a tier-2 expert | Actual handling weighs more than collection | Léo | W5 | Confirmed |
| H3 | C1 | Incidents are too varied to be standardised | Pareto of issue types, reviewed with the tier-2 experts | Closure codes over 12 months, existing procedures | Fewer than 15 issue types cover more than half of the incidents | Inès | W4 | Killed |
| H4 | C2 | The knowledge base is usable as it stands | Audit of the 2,300 articles: revision date, then review of a sample by the tier-2 experts | Knowledge base | More than 20% of articles out of date | Inès | W5 | Killed |
| H5 | A1 | The lead time is decided at first contact: this is the assumption behind the chatbot request | Share of the lead time elapsed before the ticket is qualified | Opening and qualification timestamps | Less than 10% of the lead time before qualification | Hugo | W4 | Killed |
| H6 | A4 | Waiting for the customer weighs more than internal waiting: an opinion heard on the site | Cumulative duration of customer-waiting statuses | Ticketing | Waiting for the customer weighs less than waiting between tiers | Hugo | W4 | Killed |
| H7 | C3 | The applications give API access to the data needed for diagnosis | Application map with the IT architect | The six workstation applications | An application needed for diagnosis exposes no API | Léo | W5 | Qualified |
| H8 | D1 | Past POCs failed for lack of measurement and business ownership, not because of technology | Review of each POC with Thomas Nguyen: objective, owner, measurement, reason for stopping | POC files, interviews | A POC was stopped because of a demonstrated technical impossibility | Yasmine | W5 | Confirmed |
| H9 | D2 | Resolution time weighs on SME churn | Comparison of the incident history of customers who cancelled and of those who stayed | Ticketing, cancellations over 12 months | Customers who cancelled did not suffer more long incidents than the others | Hugo, with management control | W6 | Qualified |
| H10 | B2 | The cost per ticket is driven by incidents transferred to tier 2 | Cost by tier and by journey | Cost accounting, time spent by tier | A transferred incident does not cost at least twice as much as an incident resolved at first contact | Yasmine, with management control | W8 | In progress |

**Results**

| No. | Verdict | Evidence | Consequence for the mission |
| --- | --- | --- | --- |
| H1 | Confirmed | Waiting between tier 1 and tier 2 accounts for 41% of the MTTR, i.e. 12.7 h out of 31 h | The lever is the flow between tiers, not the speed of the experts |
| H2 | Confirmed | Collection and manual diagnosis across 6 tools: 23% of the lead time (7.1 h), against 18% for actual handling (5.6 h) | Collection is the first work to take off advisors' hands |
| H3 | Killed | 58% of incidents fall under 12 recurring issue types whose resolution is documented | Opens the way to standardised handling of these issue types, which the team had not considered |
| H4 | Killed | 35% of the 2,300 articles are out of date | Clean up before any use, starting with the articles for the 12 issue types |
| H5 | Killed | Opening the ticket takes a few minutes out of 31 h; 64% of the lead time is spent in internal waits and collection | A chatbot would have acted on customer contact and missed the lead time |
| H6 | Killed | Waiting for the customer: 18% of the lead time (5.6 h), against 41% for internal waiting | Keeping the customer better informed is still useful; it is not the first lever |
| H7 | Qualified | 4 applications out of 6 expose APIs; the line test and the knowledge base do not; no event bus | Feasible, with two access workstreams to open before the build |
| H8 | Confirmed | 7 POCs in two years, only one in production (a consumer FAQ), none measured | Signed-off baseline and gate criteria set before any development |
| H9 | Qualified | Customers who cancelled suffered more long incidents than the others; the association is clear, causality is not established | Cautious assumption in the business case; effect on churn measured at 12 months |
| H10 | In progress | Cost by tier is not tracked today; method agreed with management control | Result expected in W8, for the business case |

At gate G1, nine hypotheses out of ten have a verdict. Four are killed, including one of the three on which the initial answer rested.

## 6. Hypothesis log

| Date | What happened | Effect on the tree |
| --- | --- | --- |
| 14 January | Initial hypothesis set after two days of discussions and half a day on a site | Version 1: branches A and C, hypotheses H1 to H4 |
| 16 January | Discussions with the IT department, finance, the CISO and the HR director | Branches B and D added, hypotheses H7 to H10 |
| 21 January | Review of the charter: the sponsor asks for the chatbot option to be settled by the data, not dismissed on principle | H5 added |
| 30 January | W3 interviews: on the site, the delay is blamed on unreachable customers and on slow tier 2 | H6 added. H1 refined: separate waiting in the queue from the experts' working time |
| 6 February | Breakdown by status: 41% waiting between tiers, 18% waiting for the customer. Pareto of issue types | H1 confirmed; H3, H5 and H6 killed. 41% of “in progress” time still to split between collection and handling |
| 13 February | Timing from the observation: 23% collection and diagnosis, 18% handling. Knowledge base audit, application map, POC review | H2 and H8 confirmed, H4 killed, H7 qualified |
| 19 February | Diagnosis steering committee | Revised answer validated. H9 qualified, H10 postponed to the Target phase |

## 7. Answer to date

The lead time is halved by removing the waits between tier 1 and tier 2 and by taking manual collection and diagnosis off advisors' hands, which together make up 64% of the 31 h. The 12 recurring issue types, 58% of incidents, are the starting point. Customer contact is not the issue.

Two conditions must be met before building: clean up the knowledge base and open access to the line test. The cost side of the question remains open (H10) and will be settled with the business case.
