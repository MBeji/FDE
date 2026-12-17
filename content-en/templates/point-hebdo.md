---
id: "point-hebdo"
titre: "Weekly progress update"
resume: "One page a week for the sponsor and the process owner: status, highlights, progress against plan, value, risks and blockers, decisions needed, next week."
effort: "30 to 45 min a week"
---

<!-- section: mode-emploi -->
## What it is for

The weekly update keeps the mission on course between two steering committees. On one page it says where things stand, what has been measured and what is expected of the reader. It is also a record: if things drift, the last three updates show when the alarm was raised.

## When to use it

Every week, from framing to handover, on the same day at the same time. It draws on the [RAID log](/templates/registre-raid) for risks and on the [weekly value review](/savoir/revue-de-valeur-hebdo) for the figures. Decisions beyond this circle go up to the [steering committee](/templates/support-copil).

## How to fill it in

1. Start with the message of the week: one sentence, conclusion first.
2. Set the status against thresholds written in advance. The overall status is never better than the worst dimension.
3. Limit highlights to four: what changes the trajectory, not the list of meetings.
4. Give each value indicator against its baseline and its target, with the source.
5. Write each decision needed with a name, a date and a recommendation.

## Quality criteria

- [ ] The document fits on one page and reads in two minutes.
- [ ] The message of the week stands on its own.
- [ ] Bad news appears in plain terms, and the sponsor already knew about it.
- [ ] Each indicator has a baseline, a value for the week and a target.
- [ ] Each risk points to a line in the RAID log.
- [ ] Each decision needed has a named decision-maker and a deadline.

<!-- section: template -->
# Weekly progress update — {{client}} — _[Week Wxx]_

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Period** | _[From … to …]_ |
| **Phase and next gate** | _[Phase, gate, date]_ |
| **Author** | {{auteur}}, on {{date}} |
| **Recipients** | {{sponsor}}, _[process owner, others]_ |

**Message of the week**: _[One sentence. What the reader must remember if they read nothing else.]_

## Status

| Dimension | Status | Trend | In one line |
| --- | --- | --- | --- |
| **Overall** | _[Green / Amber / Red]_ | _[Up / Stable / Down]_ | |
| Schedule | | | |
| Value | | | |
| Trust | | | _[Quality, security, compliance]_ |
| Adoption | | | |
| Budget | | | |

_[Green: on track. Amber: gap recoverable without a sponsor decision. Red: gate, value or security at risk, decision required.]_

## Highlights

1. _[Four at most. A fact, its consequence.]_

## Progress against plan

| Gate or deliverable | Planned | Status | Comment |
| --- | --- | --- | --- |
| | | _[Done / In progress / At risk / Late]_ | |

## Value

| Indicator | Baseline | Previous week | This week | Target or threshold |
| --- | --- | --- | --- | --- |
| | | | | |

_[Source of the measurements, scope, comparison with the control scope if there is one.]_

## Risks and blockers

| RAID ref. | Risk or blocker | Action under way | Owner | Due |
| --- | --- | --- | --- | --- |
| | | | | |

## Decisions needed

| Decision | From whom | By when | Recommendation | If no decision |
| --- | --- | --- | --- | --- |
| | | | | |

## Next week

- _[Three to five priorities, dated.]_

<!-- section: exemple -->
# Weekly progress update — Voxalis — Week W24

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Period** | From 22 to 26 June 2026 |
| **Phase and next gate** | Build, Nantes pilot, week 3 of 8. Mid-pilot steering committee on 2 July; gate G5 on 30 July |
| **Author** | Yasmine, FDE lead, on Friday 26 June 2026 |
| **Recipients** | Claire Besson, Sophie Lambert, Karim Haddad, Thomas Nguyen, Nadia Cherif. Reviewed at the weekly update on Friday 26 June |

**Message of the week**: the assisted lane opened on schedule and the site's resolution time is down from 31 h to 20.4 h; two minor incidents of duplicate messages have been fixed, and two conditions must still be met before the autonomous lane opens on 6 July.

## Status

| Dimension | Status | Trend | In one line |
| --- | --- | --- | --- |
| **Overall** | Amber | Stable | Pilot on time; two points to address before the next stage |
| Schedule | Green | Stable | Exit from shadow mode and opening of the assisted lane on the planned dates |
| Value | Green | Up | First measured effects on resolution time and first contact resolution |
| Trust | Amber | Up | Two minor incidents, cause fixed on 25 June; no inappropriate action |
| Adoption | Amber | Up | 11 advisors out of 18 using it daily, below the threshold of 12 in stop criterion no. 3 |
| Budget | Green | Stable | €1.8M spent out of €3.1M, in line with plan |

Green: on track. Amber: gap recoverable without a sponsor decision. Red: gate, value or security at risk, decision required.

## Highlights

1. **Assisted lane opened on Monday 22 June**, after two weeks of shadow mode. All three exit criteria were met: evaluation thresholds on live traffic, no inappropriate action proposed, shutdown tested on 18 June. Since Monday, agents qualify, diagnose and propose; advisors decide; status messages go out on their own.
2. **Two minor incidents: status messages sent twice.** On Tuesday 23 June, 14 customers received “diagnosis in progress” twice; on Wednesday 24 June, 9 customers received a service-restored message twice. Cause: `client.envoyer_message` was called again after a timeout, although the first send had gone through. Fix deployed on Thursday 25 June: an idempotency key on the tool; both cases added to the test set replayed every night. No incorrect content, no complaint, no action on the network. Claire Besson was informed on Tuesday evening.
3. **1,190 tickets handled** (3,520 cumulative out of 9,400 expected). 83% of proposals are accepted without correction, against a threshold of 85%. The gap comes from business telephony: 71% acceptance, against 88% on internet access.
4. **Seven advisors do not use the supervision console every day.** Nadia Cherif and Inès sat down next to each of them. The main reason: the history of exchanges with the customer is not shown, so they have to reopen the CRM.

## Progress against plan

| Gate or deliverable | Planned | Status | Comment |
| --- | --- | --- | --- |
| Exit from shadow mode | 19 June | Done | Criteria met |
| Opening of the assisted lane | 22 June | Done | — |
| Mid-pilot steering committee | 2 July | In progress | Deck sent on 30 June; both incidents presented |
| Opening of the restricted autonomous lane | 6 July | At risk | Two conditions: 85% of proposals accepted without correction, no major incident |
| Extension issue type by issue type | From W28 | Not started | On evidence, not by the calendar |
| Pilot review, gate G5 | 30 July | Maintained | — |

## Value

| Indicator | Baseline | W23, shadow mode | W24 | Target or threshold |
| --- | --- | --- | --- | --- |
| Mean time to resolution | 31 h | 30.4 h | 20.4 h | 12 h at 18 months; 21.7 h at most by the end of the pilot |
| First contact resolution | 54% | 55% | 61% | 75% at 18 months |
| Qualification error | 9% | Not applicable | 4.2% | 5% at most |
| Proposals accepted without correction | Not applicable | Not applicable | 83% | 85% at least |
| Tickets resolved with no human intervention | 0% | 0% | 0% | Stage not open; 35% at 18 months |
| Customer satisfaction (out of 5) | 3.6 | 3.6 | 3.9 | Rising |
| Inference cost per ticket | Not applicable | €0.43 | €0.41 | €0.50 at most |
| Daily use of the supervision console | Not applicable | 9 out of 18 | 11 out of 18 | 12 out of 18 at least |

Source: ticketing and system traces, tickets closed during the week on the Nantes site. Over the same week, the control scope stands at 30.6 h mean resolution time. The reopen rate (baseline: 14%) will only be readable from W26, two weeks after the first closures.

## Risks and blockers

| RAID ref. | Risk or blocker | Action under way | Owner | Due |
| --- | --- | --- | --- | --- |
| R-04, P-02 | Adoption below the threshold of stop criterion no. 3 | Exchange history added to the supervision console; side-by-side work with the seven advisors | Nadia Cherif, product owner | 29 June |
| P-03 | Proposals corrected too often on business telephony | Review of the week's corrections with the tier-2 experts; articles and instructions corrected | Léo, tier-2 experts | 1 July |
| R-03 | Tier-2 experts overloaded by the daily review of discrepancies | A third expert added two days a week until W27 | Sophie Lambert | 30 June |
| P-01 | Duplicate messages sent | Fixed on 25 June; closed after one week with no recurrence | Léo | 3 July |

No blocker requires a decision from the sponsor this week.

## Decisions needed

| Decision | From whom | By when | Recommendation | If no decision |
| --- | --- | --- | --- | --- |
| Open the restricted autonomous lane on 6 July, on four issue types including access line loss of sync | Sophie Lambert | Friday 3 July | Yes if both conditions are met over five rolling days; otherwise, one more week in the assisted lane. Do not open just to hold the calendar | The assisted lane continues by default |
| Free up two hours per advisor not yet using it daily, deducted from volume targets | Nadia Cherif | Tuesday 30 June | Yes: time to get up to speed has to be decided, it is never found | Daily use stuck below the threshold |
| Make a double-call test mandatory for every tool that writes, before it goes live | Thomas Nguyen | Friday 3 July | Yes; check `crm.mettre_a_jour_ticket` this week | Same defect possible on another tool |

## Next week

- Monday 29 June: exchange history delivered in the supervision console.
- Wednesday 1 July: review of telephony corrections with the tier-2 experts.
- Thursday 2 July: mid-pilot steering committee; no decision requested on the incidents, calendar maintained.
- Friday 3 July: stage decision with Sophie Lambert, on the measurements of the last five days.
- Ongoing: 15-minute daily check-in on the site; one FDE on site in Nantes every day.
