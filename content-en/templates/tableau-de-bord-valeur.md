---
id: "tableau-de-bord-valeur"
titre: "Value dashboard"
resume: "The value register measured at fixed intervals, the financial summary reconciled with the business case and the decisions that follow. The document that proves, or disproves, the original promise."
effort: "1 day to set up, then half a day per measurement point"
---

<!-- section: mode-emploi -->
## What it is for

Compare, on fixed dates, what was promised, what is measured and what is actually captured in the accounts. The dashboard extends the [value register](/frameworks/registre-de-valeur) beyond go-live and proves, or disproves, the [business case](/templates/business-case).

## When to use it

Structure set up in the Target phase, with the signed baseline. First values at the pilot, then measurements at +3, +6 and +12 months after roll-out, presented to the sponsor and to finance.

## How to fill it in

1. Take each lever from the business case: one indicator, one signed baseline, one dated target, one owner.
2. Measure with the baseline's method and source. Any change of method means recalculating the baseline.
3. Deal with attribution: seasonality, other projects, a control group where one exists ([Measuring real impact](/frameworks/mesure-impact)).
4. Separate potential gain from captured gain; have the latter validated by finance.
5. Write “too early to conclude” rather than extrapolate.
6. End with decisions.

## Quality criteria

- [ ] Each indicator has a signed baseline, a dated target, a source and an owner.
- [ ] The measurement method is the baseline's, or the difference is explained.
- [ ] Captured gain is distinguished from potential and validated by finance.
- [ ] Inconclusive indicators are marked as such, with their measurement date.
- [ ] The financial summary reconciles line by line with the business case.
- [ ] Each significant gap leads to a decision, an owner and a deadline.

<!-- section: template -->
# Value dashboard — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Measurement point** | _[Pilot / +3 months / +6 months / +12 months after roll-out]_ |
| **Period measured** | _[From … to …, duration, scope]_ |
| **Baseline** | _[Period, signatory, date signed]_ |
| **Targets** | _[Source: business case of …; deadline]_ |
| **Kept by** | {{auteur}} |
| **Validated by** | _[Finance: name, date. Without this line, the document is a draft.]_ |
| **Version** | {{date}} |

## 1. Summary

_[Four sentences at most, conclusion first: where value stands against the promise, what is proven, what is not yet, what we are asking to be decided.]_

## 2. Value register

| Lever | Indicator | Baseline | Target | Achieved | Measurement method | Source | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _[Efficiency]_ | | | _[Value and deadline]_ | | _[Formula, scope, period: identical to the baseline]_ | _[System or department]_ | _[Name]_ | |
| _[Service quality]_ | | | | | | | | |
| _[Revenue or retention]_ | | | | | | | | |
| _[Adoption, a condition for value]_ | | | | | | | | |

**Statuses**: Achieved; On track (the gap is closing at the pace the deadline requires); At risk (the gap has stopped closing); Too early to conclude (with the measurement date).

## 3. Attribution and reliability

| Question | Finding | Treatment |
| --- | --- | --- |
| _[Seasonality]_ | | |
| _[Other changes over the period]_ | | |
| _[Control group available]_ | | |
| _[Indicator that can improve for the wrong reasons]_ | | _[Guardrail tracked in parallel]_ |

## 4. Financial summary

### 4.1 From potential to captured

| Item | Business case, steady state | Observed, annualised | Reading |
| --- | --- | --- | --- |
| Potential gain | _[Volume × target unit gain]_ | _[Volume × measured unit gain]_ | |
| Capture rate | _[Assumption]_ | _[Observed in the accounts]_ | |
| Captured gain | | | |
| _[of which mechanism 1]_ | | | |
| _[of which mechanism 2]_ | | | |
| Capacity freed up but not captured | | | _[What becomes of it]_ |
| _[Revenue or retention, as margin]_ | | | |
| **Annual value** | | | |

### 4.2 Costs

| Item | Business case | Actual | Variance and comment |
| --- | --- | --- | --- |
| Initial investment | | | |
| Annual recurring cost | | | |
| _[Unit inference cost]_ | | | |

### 4.3 Trajectory

| | Business case | Updated projection | Variance |
| --- | --- | --- | --- |
| Year 1 benefits | | _[Actual]_ | |
| Year 2 benefits | | | |
| Year 3 benefits | | | |
| Cumulative benefits | | | |
| Cumulative costs | | | |
| Net gain | | | |
| ROI | | | |
| Payback | | | |

## 5. Comments

_[What explains the gaps; what remains uncertain and when we will know; the value observed but not quantified. No justification: facts.]_

## 6. Decisions

| No. | Decision requested | Reason | Owner | Deadline |
| --- | --- | --- | --- | --- |
| 1 | | | | |

## 7. Next measurement points

| Point | Date | What we will know in addition |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# Value dashboard — Voxalis

| | |
| --- | --- |
| **Mission** | Reinventing Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Measurement point** | +3 months after roll-out, completed on 9 October 2026 |
| **Period measured** | From 12 October 2026 to 10 January 2027: 13 weeks, national scope |
| **Baseline** | Year preceding the mission; values and method for calculating the cost per ticket signed off by Julien Faure |
| **Targets** | Business case decided in W9; deadline 18 months after launch, i.e. July 2027 |
| **Kept by** | Augmented Support product owner, with management control |
| **Validated by** | Julien Faure, CFO, on 19 January 2027 |
| **Version** | 21 January 2027, presented at the value review chaired by Claire Besson; Hugo and Yasmine present for the measurement point provided for in the charter |

## 1. Summary

Three months after roll-out, the pilot's results hold at national scale: resolution time has gone from 31 h to 13.2 h and one ticket in three is resolved with no human intervention. The cost per ticket is €29 against a target of €26: 80% of the targeted efficiency gain is there, and €2.8M a year is already captured in the accounts out of the €3.8M expected. The effect on churn, which carries €1.6M of the €5.4M annual value, will not be measurable before October 2027. The three-year projection moves from €5.0M to €4.7M of net gain, with payback in month 22 instead of month 21: we ask you to take note of this and to decide on three actions.

## 2. Value register

| Lever | Indicator | Baseline | 18-month target | Achieved at +3 months | Measurement method | Source | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Service quality | Mean time to resolution (MTTR) | 31 h | 12 h | 13.2 h | From opening to closure, all tickets closed over the period; baseline query | Ticketing | Sophie Lambert | On track |
| Service quality | First contact resolution (FCR) | 54% | 75% | 73% | Tickets resolved with no transfer or callback, over closed tickets | Ticketing | Sophie Lambert | On track |
| Service quality | Reopen rate | 14% | 7% | 8% | Tickets reopened over closed tickets, whoever closed them | Ticketing | Sophie Lambert | On track |
| Efficiency | Cost per ticket | €41 | €26 | €29 | Fully loaded cost of resources devoted to handling tickets, divided by closed tickets; baseline method, Augmented Support costs tracked separately | Management control | Julien Faure | On track |
| Efficiency | Resolution with no human intervention | 0% | 35% | 33% | Tickets closed in the autonomous lane with no advisor action, over closed tickets | Case Orchestrator logs | Thomas Nguyen | On track |
| Efficiency | Captured gain, annualised | 0 | €3.8M | €2.8M | Observed reduction in overflow outsourcing and posts not replaced, valued at fully loaded cost | Accounts, validated by management control | Julien Faure | On track |
| Satisfaction | Business NPS | +8 | +30 | +22 | Customer survey, December 2026 wave, questionnaire unchanged | Customer survey | Claire Besson | On track |
| Retention | Annual SME churn | 11.5% | 10.0% | Not measured | Cancellations over a rolling 12 months, divided by the SME customer base | Finance department | Julien Faure | Too early to conclude, measured at 12 months |
| Adoption | Daily use of the supervision console | Not applicable | ≥ 85% | 87% of advisors in post | Advisors handling at least one case a day in the console, by team | Supervision console logs | Sophie Lambert | Achieved |

**Statuses**: Achieved; On track; At risk; Too early to conclude.

## 3. Attribution and reliability

| Question | Finding | Treatment |
| --- | --- | --- |
| Seasonality | The period covers autumn and early winter, which have more incidents | Baseline recalculated on the same weeks a year earlier: less than an hour's difference in MTTR, not significant |
| Control group | The roll-out in waves provided one: from W30 to W35, regions not yet deployed stayed at the baseline level while the West went below 15 h | The effect on MTTR, FCR and reopens is attributed to Augmented Support without reservation |
| Other changes over the period | No change to offers or to how sites are organised. A sales loyalty campaign took place in November | NPS is read with caution; churn will be measured on the cohort of customers who had an incident, compared with the others |
| Indicator that can improve for the wrong reasons | MTTR can fall through hasty closures | The reopen rate serves as a guardrail: it stands at 8%, against 14% at baseline |
| Cost per ticket | Capacity freed up and reassigned to other activities leaves the calculation base | The gap between potential and captured gain is tracked line by line in section 4.1 |

## 4. Financial summary

### 4.1 From potential to captured

| Item | Business case, steady state | Observed at +3 months, annualised | Reading |
| --- | --- | --- | --- |
| Potential efficiency gain | (€41 − €26) × 420,000 tickets = €6.3M | (€41 − €29) × 420,000 tickets = €5.0M | 80% of the targeted potential |
| Capture rate | 60% | 56% | Observed in the accounts, not applied as an assumption |
| Captured efficiency gain | €3.8M | €2.8M | 74% of the target |
| of which overflow outsourcing | | €1.9M | Volumes ordered falling since wave 1 |
| of which departures not replaced | | €0.9M | 20 posts since the start of the roll-out |
| Capacity freed up but not captured | €2.5M | €2.2M | 24 advisors moved to proactive customer support; the rest in training, annotation and planning margin |
| Retention, as margin | €1.6M | Not counted | Churn measurable at 12 months |
| **Annual value** | **€5.4M** | **€2.8M observed** | Retention carries 30% of the expected value and remains to be proven |

### 4.2 Costs

| Item | Business case | Actual | Variance and comment |
| --- | --- | --- | --- |
| Initial investment | €3.1M | €3.1M | In line. Mixed team €1.9M, platform and integration €0.7M, change and training €0.5M; closed on 9 October 2026 |
| Annual recurring cost | €1.2M | €1.2M annualised | In line. Inference and platform €0.55M, AgentOps team of 3 FTE €0.35M, evolutive maintenance €0.3M |
| Inference cost per ticket | €0.38 at the pilot, ceiling of €0.50 | €0.36 | Around €0.15M a year at national volume, within the “inference and platform” line |

### 4.3 Trajectory

Year 1 covers the first twelve months of the mission, from 12 January 2026 to 11 January 2027.

| | Business case | Updated projection | Variance |
| --- | --- | --- | --- |
| Year 1 benefits | €1.2M | €1.0M, actual | −€0.2M: capture follows the pace of natural departures, slower than the freeing up of capacity |
| Year 2 benefits | €4.3M | €4.2M | −€0.1M: capture delay carried over into the first half; retention assumption unchanged, not confirmed |
| Year 3 benefits | €5.4M | €5.4M | Maintained, subject to the churn measurement |
| Benefits over 3 years | €10.9M | €10.6M | −€0.3M |
| Costs over 3 years | €3.5M + €1.2M + €1.2M = €5.9M | €5.9M | None |
| Net gain | €5.0M | €4.7M | −€0.3M |
| 3-year ROI | 85% | 80% | −5 points |
| Payback | Month 21 | Month 22 | One month |

Sensitivity: with no effect at all on churn, annual value at steady state would be €3.8M instead of €5.4M. It would still be more than three times the recurring cost of €1.2M, but the 3-year ROI would need recalculating. Decision no. 3 prepares this measurement.

## 5. Comments

1. **The pilot is confirmed at scale.** Between the end of the pilot and the national measurement, MTTR goes from 14.5 h to 13.2 h, FCR from 71% to 73%, resolution with no human intervention from 31% to 33%; reopens stay at 8%.
2. **The autonomous lane is nearing its ceiling.** The 12 recurring issue types account for 58% of incidents, which are themselves 62% of tickets: the autonomous lane cannot exceed 36% of tickets on a constant scope. At 33%, most of it is taken. The three euros still separating us from the target cost will come from the time spent in the assisted lane and from opening new issue types, not from tuning the agents.
3. **Capture is behind by choice.** The commitment to cut no jobs ties capture to the pace of natural departures. Speeding it up would mean going back on that commitment: this is not proposed.
4. **Churn remains the main uncertainty.** NPS, up from +8 to +22, is moving in the right direction, but an NPS is not a cancellation rate and SME contracts unwind over twelve months or more.
5. **Value observed, not quantified.** The 24 advisors in the proactive support unit call customers back after an incident; the expected effect works through churn and is not counted twice.

## 6. Decisions

| No. | Decision requested | Reason | Owner | Deadline |
| --- | --- | --- | --- | --- |
| 1 | Take note of the updated projection: net gain of €4.7M, ROI of 80%, payback in month 22 | Transparency on the variance from the business case; 2027 budget trajectory adjusted by €0.1M | Julien Faure | 21 January 2027 |
| 2 | Open two new issue types to the assisted lane, then to the autonomous lane on evidence, and set a decision-time objective for the assisted lane | The only way to go from €29 to €26 per ticket | Sophie Lambert, AI governance committee | Measurement at +6 months |
| 3 | Settle the churn measurement method: cohort of customers who had an incident handled by Augmented Support, compared with other SME customers | Avoid a debate on method in October 2027 | Julien Faure, Business Market management | 26 February 2027 |
| 4 | Prepare the extension to change requests, i.e. 23% of tickets | The autonomous lane's ceiling on incidents is close | Sophie Lambert, product owner | File presented at the April 2027 value review |

## 7. Next measurement points

| Point | Date | What we will know in addition |
| --- | --- | --- |
| +6 months | April 2027 | Cost per ticket after the new issue types are opened; capture rate after six months of natural departures |
| Target deadline | July 2027 | Whether the 18-month targets are met |
| +12 months | October 2027 | First measurement of churn over a rolling 12 months; confirmation or revision of the €1.6M from retention |
