---
id: "registre-raid"
titre: "RAID log: risks, assumptions, issues, decisions"
resume: "The single log of what could derail the mission and of what has been decided: one table per type, each row with an owner, a deadline and a status, and the upkeep rules that keep it alive."
effort: "1 h to set up, then 15 min a week"
---

<!-- section: mode-emploi -->
## What it is for

The RAID log brings together four things that missions scatter across meeting minutes: risks (what could happen), assumptions (what we hold to be true without proof), issues (what has happened and is not resolved) and decisions (what has been decided, by whom, why). It stops people from reopening a decision already taken and from discovering a risk that was already known.

## When to use it

From the [Frame](/methode/cadrer) phase, starting with the risks in the [charter](/templates/charte-de-mission), until handover. It is reviewed every week for the [weekly update](/templates/point-hebdo); its top three risks go up to the [steering committee](/templates/support-copil). Every agent incident goes into it.

## How to fill it in

1. Write a risk in three parts: cause, event, effect. “Delay” is not a risk.
2. Classify correctly: a risk that materialises becomes an issue; an invalidated assumption becomes a risk or a decision to be taken.
3. Give each row a named owner, a dated deadline and a status.
4. Write each decision with its reason: the reason is what people will be looking for in six months.
5. Close, never delete.

## Quality criteria

- [ ] Each row has a named owner, a deadline and an up-to-date status.
- [ ] Each risk has a countermeasure under way, not an intention.
- [ ] Each assumption states what depends on it and how to validate it.
- [ ] Each decision carries its date, its decision-maker and its reason.
- [ ] No deadline has passed without a comment.
- [ ] The log has been reviewed in the last seven days.

<!-- section: template -->
# RAID log — {{client}} — {{mission}}

| | |
| --- | --- |
| **Sponsor** | {{sponsor}} |
| **Kept by** | {{auteur}} |
| **Updated on** | {{date}} |
| **Review** | _[Day and forum of the weekly review]_ |

## Upkeep rules

1. **Four types, four tables.** Risk: an uncertain event. Assumption: held to be true without proof. Issue: an established fact, not resolved. Decision: a ruling made by a named person.
2. **One owner, one deadline, one status** per row. The owner is a person, not a team.
3. **Weekly review**, overdue rows first. Ten minutes are enough if the log is kept up to date.
4. **Reclassify**: a risk that materialises becomes an issue; an invalidated assumption becomes a risk or calls for a decision.
5. **Escalate**: the top three risks go to the steering committee; an issue more than a week overdue goes to the sponsor check-in.
6. **Close, do not delete**: the closure date and reason remain readable.

| Type | Statuses |
| --- | --- |
| Risk | Open / Under control / Materialised / Closed |
| Assumption | To be validated / Validated / Invalidated |
| Issue | Open / In progress / Closed |
| Decision | Taken / Applied / Revised |

## 1. Risks

| Ref. | Risk: cause, event, effect | Probability | Impact | Countermeasure under way | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | | _[Low / Medium / High]_ | _[Low / Medium / High]_ | | | | |

## 2. Assumptions

| Ref. | Assumption | What depends on it | How to validate it | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- |
| H-01 | _[“We assume that…”]_ | _[Figure, decision or gate]_ | _[Test, measurement, date]_ | | | |

## 3. Issues

| Ref. | Issue | Effect if not resolved | Action | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P-01 | | | | | | |

## 4. Decisions

| Ref. | Date | Decision | Taken by, in which forum | Reason | What it entails | Status |
| --- | --- | --- | --- | --- | --- | --- |
| D-01 | | | | | | |

<!-- section: exemple -->
# RAID log — Voxalis — Reinventing Business Support & After-Sales

| | |
| --- | --- |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Kept by** | Yasmine, FDE lead, with the product owner |
| **Updated on** | Friday 26 June 2026 (W24, third week of the pilot) |
| **Review** | Every Tuesday, at the weekly update with Sophie Lambert |

Extract: the rows that are active or structuring at this date. The full log holds 12 risks, 7 assumptions, 19 issues of which 15 are closed, and 11 decisions.

## Upkeep rules

The six rules of the template apply. Two clarifications specific to the mission: every agent incident goes into the log the same day, then becomes an evaluation case; any request to reopen a discarded use case refers back to decision D-02.

## 1. Risks

| Ref. | Risk: cause, event, effect | Probability | Impact | Countermeasure under way | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | Departures are replaced out of habit and overflow outsourcing is kept on: the capacity gains are not captured, and the business case loses up to €2.8M over 3 years | Medium | High | Headcount trajectory written into the target operating model; quarterly value review with finance and the HR director | Claire Besson | Gate G5, 30 July, then every quarter | Under control |
| R-02 | An instruction slipped into a ticket description or a customer's reply leads an agent to an inappropriate action on a customer's service | Low | High | Customer text treated as data; 120 adversarial cases replayed every night, no inappropriate action; the agent that reads customer text has no write rights on the network | Marc Dubois | Security review every two weeks | Under control |
| R-03 | The two seconded tier-2 experts combine the daily review of discrepancies, the weekly sample and annotation: reviews fall behind or lose quality, and the evidence needed for extension is missing | High | Medium | A third expert as back-up two days a week until W27 | Sophie Lambert | 30 June | Open |
| R-04 | The supervision console does not take hold in daily work: fewer than two thirds of advisors use it every day at the end of the pilot, and stop criterion no. 3 is reached. Measured in W24: 11 out of 18 | Medium | High | One-to-one meetings with the seven non-users; exchange history added to the console (P-02); two hours freed up per advisor; daily huddle on the site | Nadia Cherif | Review on 3 July | Open |

## 2. Assumptions

| Ref. | Assumption | What depends on it | How to validate it | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- |
| H-01 | Halving resolution time brings SME churn down from 11.5% to 10.0% | €1.6M of margin a year, i.e. 30% of the business case value | Cohort tracking of customers who experienced an incident; leading indicators in the meantime: satisfaction, reopens, NPS | Julien Faure | Measured 12 months after roll-out | To be validated |
| H-02 | The issue type mix in the West SME segment is comparable to that of the other regions | Transposing the Nantes results, and the 35% share of the autonomous lane | Comparison of the issue type mix by region over the 12 months of tickets | Thomas Nguyen | 10 July, before the pilot review | To be validated |
| H-03 | Inference cost stays below €0.50 per ticket once the autonomous lane is open | The €0.55M a year of inference and platform costs in the business case | Weekly measurement per ticket and per agent. W24: €0.41, autonomous lane not open | Thomas Nguyen | Gate G5, 30 July | To be validated, favourable trend |

## 3. Issues

| Ref. | Issue | Effect if not resolved | Action | Owner | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P-01 | Status messages sent twice on 23 and 24 June: 23 customers affected. Cause: `client.envoyer_message` called again after a timeout, although the first send had gone through | Loss of trust from customers and the site; no damage found | Idempotency key deployed on 25 June; both cases added to the test set replayed every night; closure after one week with no recurrence | Léo | 3 July | In progress: fixed, under observation |
| P-02 | The supervision console does not show the history of exchanges with the customer: advisors reopen the CRM | Main obstacle to daily use (R-04) | History added to the console | Product owner | 29 June | In progress |
| P-03 | Agent proposals corrected too often on business telephony: 71% accepted without correction, against 88% on internet access and a threshold of 85% | The autonomous lane cannot open on 6 July | Review of corrections with tier-2 experts; articles and instructions corrected; new measurement over five days | Léo | 1 July | Open |

## 4. Decisions

| Ref. | Date | Decision | Taken by, in which forum | Reason | What it entails | Status |
| --- | --- | --- | --- | --- | --- | --- |
| D-01 | 22 January 2026 | The mission does not deploy a chatbot. It answers a question: how to halve the resolution time of SME incidents while cutting the cost per ticket by a third. Scope: SME segment, technical incidents first | Claire Besson, kick-off steering committee | A chatbot acts on first contact; nothing showed that the delay was lost there | Charter signed; three stop criteria | Applied |
| D-02 | 12 March 2026 | Five use cases selected out of fourteen; predictive fault detection deferred; €3.1M committed; business case rerun at gate G5 before any roll-out | Claire Besson, steering committee no. 3 | Value × feasibility scoring; business case validated by Julien Faure; team capacity limited to five cases | Scope stays focused on technical incidents until the end of the roll-out | Applied |
| D-03 | 9 April 2026 | No job cuts. Gains are captured by not replacing departures and by reducing overflow outsourcing; part of the capacity freed up goes to proactive customer support | Claire Besson and Isabelle Moreau, steering committee no. 4, after presentation to staff representatives on 1 April | Condition for the sites' buy-in; consistent with a 60% capture rate | Trajectory from 310 to 265 FTE over three years; quarterly tracking | Applied |
| D-04 | 19 June 2026 | Exit from shadow mode and opening of the assisted lane on 22 June. The restricted autonomous lane will open on 6 July at the earliest, if 85% of proposals are accepted without correction and with no major incident | Sophie Lambert, weekly pilot review | Shadow mode exit criteria met; a stage is not passed because the calendar says so | Stage decision on 3 July | Applied |
