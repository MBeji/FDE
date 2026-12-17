---
id: "business-case"
titre: "Business case"
resume: "The domain's investment case, validated by finance: sourced assumptions, benefits by lever, one-off and recurring costs, 3-year cash flows, ROI, scenarios, sensitivity and measurement arrangements."
effort: "3 to 5 days, including two sessions with finance"
---

<!-- section: mode-emploi -->
## What it is for

The business case underpins the investment decision at gate G2 and becomes the baseline against which value will be measured. It is not there to convince: it is there to make the assumptions open to challenge, one by one, by the CFO. It is quantified at domain level, never use case by use case.

## When to use it

In the [Target](/methode/cibler) phase, once the baseline is established and the [portfolio](/templates/portefeuille-priorise) has settled. It is rerun at gate G5 with the pilot's measurements. The calculation can be done in the [Business case](/outils/business-case) tool; the approach is described in [Quantifying the value](/guides/chiffrer-la-valeur).

## How to fill it in

1. Have finance sign off the baseline (volume, unit cost, period).
2. Write down every assumption with its source, its confidence level and who validated it.
3. Quantify two levers at most: value = volume × unit gain × capture rate. Count revenue as margin.
4. Include every recurring cost: inference, operations, maintenance.
5. Set out an explicit ramp-up, then three scenarios and the sensitivity.
6. Write down how, by whom and when each gain will be measured.

## Quality criteria

- [ ] The baseline is signed off by finance, with its source and period.
- [ ] Every assumption has a source and a named validator.
- [ ] The capture mechanism and the person who decides it are written down.
- [ ] No gain is counted twice; revenue is counted as margin.
- [ ] Recurring costs appear across all three years.
- [ ] The prudent scenario and the break-even point are shown.
- [ ] Every gain has an indicator, a measurement source and a date.

<!-- section: template -->
# Business case — {{client}} — {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Validated by** | _[Name of the CFO or their representative, date]_ |
| **Decision requested** | _[Body, date]_ |

## 1. Summary

_[Five lines: what we propose to invest, for what annual value, with what return, under which main assumptions, and what is being asked for.]_

| Key figure | Value |
| --- | --- |
| Annual value at steady state | |
| One-off investment | |
| Annual recurring cost | |
| 3-year net gain | |
| 3-year ROI | |
| Payback period | |

## 2. Scope and baseline

| Item | Value | Source and period | Signed off by |
| --- | --- | --- | --- |
| _[Annual volume]_ | | | |
| _[Fully loaded cost and unit cost]_ | | | |
| _[Revenue or risk indicator concerned]_ | | | |

**What the business case covers and does not cover**: _[Scope, use cases included, exclusions]_

## 3. Assumptions

| No. | Assumption | Value used | Source | Confidence | Validated by |
| --- | --- | --- | --- | --- | --- |
| H1 | | | | _[High / Medium / Low]_ | |

## 4. Benefits by lever

**Lever 1 — _[Name]_**

- Calculation: _[Volume × unit gain × capture rate]_
- Capture mechanism: _[The decision that turns the gain into euros, and who takes it]_
- Annual value at steady state: _[Amount]_

**Lever 2 — _[Name]_**

- Calculation: _[Count the margin, not the revenue]_
- Annual value at steady state: _[Amount]_

**Benefits tracked but not valued**: _[Indicators tracked without conversion into euros, and why]_

## 5. Costs

| Item | Amount | Content | Calculation assumption |
| --- | --- | --- | --- |
| **One-off investment** | | | |
| _[Team]_ | | | |
| _[Platform and integration]_ | | | |
| _[Change and training]_ | | | |
| **Annual recurring cost** | | | |
| _[Inference and platform]_ | | | |
| _[Operations]_ | | | |
| _[Evolutive maintenance]_ | | | |

## 6. 3-year cash flows

| | Year 1 | Year 2 | Year 3 | Total |
| --- | --- | --- | --- | --- |
| Ramp-up | _[% of steady state]_ | | | |
| Benefits, lever 1 | | | | |
| Benefits, lever 2 | | | | |
| **Total benefits** | | | | |
| One-off investment | | | | |
| Recurring cost | | | | |
| **Total costs** | | | | |
| **Net cash flow** | | | | |
| **Cumulative** | | | | |

_[State when year 1 starts and whether the cash flows are discounted.]_

## 7. ROI and payback period

- **3-year net gain**: _[Benefits − costs]_
- **3-year ROI**: _[Net gain ÷ costs]_
- **Payback period**: _[Month in which the cumulative figure turns positive]_

## 8. Scenarios

| Assumption | Prudent | Central | Ambitious |
| --- | --- | --- | --- |
| _[Assumption that varies]_ | | | |
| **Annual value at steady state** | | | |
| **3-year benefits** | | | |
| **3-year costs** | | | |
| **3-year net gain** | | | |
| **3-year ROI** | | | |
| **Payback period** | | | |

## 9. Sensitivity

| Variable | Unfavourable variation | Effect on the 3-year net gain | Favourable variation | Effect |
| --- | --- | --- | --- | --- |
| | | | | |

**Break-even point**: _[Value of the most fragile assumption below which the 3-year net gain falls to zero]_

## 10. Risks to the value

| Risk | Effect on the value | Countermeasure | Owner |
| --- | --- | --- | --- |
| | | | |

## 11. Measurement arrangements

| Indicator | Definition | Source | Frequency | Responsible |
| --- | --- | --- | --- | --- |
| | | | | |

**Measurement milestones**: _[Dates on which actuals are compared with plan, and the body that takes note]_

**Attribution method**: _[Control group, before-and-after comparison, cohort]_

<!-- section: exemple -->
# Business case — Voxalis — Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.0 of 9 March 2026 |
| **Author** | Hugo, FDE, with management control |
| **Validated by** | Julien Faure, CFO, on 9 March 2026 |
| **Decision requested** | Steering committee of 12 March 2026 (gate G2) |

## 1. Summary

We propose to invest €3.1M to rebuild SME incident handling around five use cases. At steady state, the value is €5.4M a year: €3.8M of captured efficiency gains and €1.6M of margin preserved by lower churn. The recurring cost is €1.2M a year. The investment pays back in month 21. Two assumptions carry the result: the share of the efficiency gain actually captured (60%) and the effect of resolution time on churn.

| Key figure | Value |
| --- | --- |
| Annual value at steady state | €5.4M |
| One-off investment | €3.1M |
| Annual recurring cost | €1.2M |
| 3-year net gain | €5.0M |
| 3-year ROI | 85% |
| Payback period | Month 21 |

## 2. Scope and baseline

| Item | Value | Source and period | Signed off by |
| --- | --- | --- | --- |
| Volume | 420,000 tickets a year | Ticketing, baseline year | Julien Faure, 5 March 2026 |
| Fully loaded cost of the domain | €17.2M a year, i.e. €41 per ticket | Management control, baseline year | Julien Faure, 5 March 2026 |
| Recurring revenue of the SME segment | €240M, 38,000 customers | Finance department | Julien Faure, 5 March 2026 |
| Annual SME churn | 11.5% | Finance department | Julien Faure, 5 March 2026 |

**What the business case covers and does not cover**: the five use cases selected in the portfolio, on technical incidents in the SME segment. Gains are expressed against all 420,000 tickets, because finance calculates the cost per ticket over the whole domain. Value is quantified once only, at domain level: the five cases share a single envelope. The cost per ticket excludes the solution's recurring cost, which is counted separately in section 5.

## 3. Assumptions

| No. | Assumption | Value used | Source | Confidence | Validated by |
| --- | --- | --- | --- | --- | --- |
| H1 | Ticket volume stable over 3 years | 420,000 a year | Ticketing, last three years | High | Julien Faure |
| H2 | Cost per ticket at steady state | €26, against €41 | Task decomposition from the diagnosis; consistent with the charter's ambition (a third lower) | Medium | Sophie Lambert, Julien Faure |
| H3 | Share of the efficiency gain captured | 60% | Management decision. Order of magnitude: 45 natural departures not replaced over 3 years and less overflow outsourcing | Medium | Julien Faure; arrangements to be settled with Isabelle Moreau in the Reinvent phase |
| H4 | SME churn at steady state | 10.0%, against 11.5% | The sponsor's conviction, supported by cancellation reasons; causal link not demonstrated | Low | Claire Besson, Julien Faure |
| H5 | Margin rate on recurring revenue | 45% | Finance department | High | Julien Faure |
| H6 | Ramp-up of the efficiency gain | 32%, 87%, 100% of steady state | Mission calendar: pilot in W22, roll-out from W30 to W39 | Medium | Julien Faure |
| H7 | Effect on churn | None in year 1, 10.6% in year 2, 10.0% in year 3 | Contracts renew over time; prudence | Low | Julien Faure |
| H8 | Inference cost | €0.50 per ticket at most | Estimate to be confirmed at prototype and pilot | Medium | Thomas Nguyen |
| H9 | Stability of the 12 recurring issue types | 58% of incidents | Analysis of 12 months of tickets | High | Sophie Lambert |

## 4. Benefits by lever

**Lever 1 — Efficiency**

- Calculation: (€41 − €26) × 420,000 tickets = €6.3M a year of potential gain. This figure is a ceiling, not the value.
- Capture mechanism: a time saving only becomes a financial gain if a decision turns it into one. Two mechanisms are adopted: not replacing natural departures, around 45 over 3 years, i.e. about €2.0M a year at an average fully loaded cost of €44k per FTE; and reducing overflow outsourcing, for about €1.8M a year. No job cuts are assumed. The exact split will be settled by Claire Besson and Isabelle Moreau in the Reinvent phase.
- Annual value at steady state: €6.3M × 60% = €3.8M. The remaining 40% is not lost: it funds service quality and proactive customer support, without being counted here.

**Lever 2 — Retention**

- Calculation: churn from 11.5% to 10.0%, i.e. 1.5 points on €240M of recurring revenue = €3.6M of revenue preserved a year. At a 45% margin: €1.6M.
- Annual value at steady state: €1.6M of margin.

**Annual value at steady state: €3.8M + €1.6M = €5.4M.**

**Benefits tracked but not valued**: Business NPS (+8 today), whose economic effect is already counted in churn; resolution time, FCR and the reopen rate, which are the causes of the two levers, not additional gains; reuse of the platform by other domains.

## 5. Costs

| Item | Amount | Content | Calculation assumption |
| --- | --- | --- | --- |
| **One-off investment** | **€3.1M** | | |
| Joint team | €1.9M | FDE team over 39 weeks and time of the six people seconded by Voxalis | Mission plan |
| Platform and integration | €0.7M | Programmatic access to the six applications, evaluation environment, tracing, supervision console | IT department estimate, reviewed by Karim Haddad |
| Change and training | €0.5M | Training for the 190 advisors and management, training time included, communication | Estimate with HR |
| **Annual recurring cost** | **€1.2M** | | |
| Inference and platform | €0.55M | Inference: €0.50 × 420,000 tickets = €0.21M. Platform: €0.34M (hosting, tracing, licences) | H8 |
| AgentOps team | €0.35M | 3 FTE: operations, evaluation, evolution of the agents | Fully loaded cost |
| Evolutive maintenance | €0.3M | Changes to the agents, tools and evaluations | Annual flat fee |

The recurring cost in year 1 is €0.4M, i.e. a third of a full year, as the solution ramps up from the pilot onwards.

## 6. 3-year cash flows

In €M. Year 1 starts at the launch of the mission, in January 2026. Cash flows undiscounted, by convention with the finance department for a 3-year horizon.

| | Year 1 | Year 2 | Year 3 | Total |
| --- | --- | --- | --- | --- |
| Share of the efficiency potential realised | 32% | 87% | 100% | |
| Average cost per ticket over the year | €36 | €28 | €26 | |
| SME churn | 11.5% | 10.6% | 10.0% | |
| Benefits, efficiency captured at 60% | 1.2 | 3.3 | 3.8 | 8.3 |
| Benefits, retention | 0.0 | 1.0 | 1.6 | 2.6 |
| **Total benefits** | **1.2** | **4.3** | **5.4** | **10.9** |
| One-off investment | 3.1 | — | — | 3.1 |
| Recurring cost | 0.4 | 1.2 | 1.2 | 2.8 |
| **Total costs** | **3.5** | **1.2** | **1.2** | **5.9** |
| **Net cash flow** | **−2.3** | **+3.1** | **+4.2** | **+5.0** |
| **Cumulative** | −2.3 | +0.8 | +5.0 | |

## 7. ROI and payback period

- **3-year net gain**: €10.9M − €5.9M = €5.0M.
- **3-year ROI**: €5.0M ÷ €5.9M = 85%.
- **Payback period**: the cumulative figure stands at −€2.3M at the end of year 1 and rises by €3.1M over year 2, i.e. about €0.26M a month. It turns positive during month 21, in September 2027.

Both thresholds of stop criterion no. 1 in the charter are met: annual value of €5.4M against a minimum of €3M, payback in month 21 against a maximum of 30.

## 8. Scenarios

Costs are identical in all three scenarios, to isolate the effect of the benefit assumptions. Their variation is dealt with in section 9.

| Assumption | Prudent | Central | Ambitious |
| --- | --- | --- | --- |
| Efficiency gain capture rate | 40% | 60% | 80% |
| SME churn at steady state | 10.75% | 10.0% | 9.5% |
| Efficiency ramp-up | 20%, 80%, 100% (about two months' delay) | 32%, 87%, 100% | 32%, 87%, 100% |
| Efficiency gain captured at steady state | €2.5M | €3.8M | €5.0M |
| Margin preserved at steady state | €0.8M | €1.6M | €2.2M |
| **Annual value at steady state** | **€3.3M** | **€5.4M** | **€7.2M** |
| Benefits by year | 0.5, then 2.4, then 3.3 | 1.2, then 4.3, then 5.4 | 1.6, then 5.7, then 7.2 |
| **3-year benefits** | **€6.2M** | **€10.9M** | **€14.5M** |
| **3-year costs** | €5.9M | €5.9M | €5.9M |
| **3-year net gain** | **+€0.3M** | **+€5.0M** | **+€8.6M** |
| **3-year ROI** | 5% | 85% | 146% |
| **Payback period** | Month 35 | Month 21 | Month 18 |

**Reading.** The prudent scenario stays positive over 3 years, but only just, and its payback period exceeds the 30-month threshold set by the charter. Today's decision is based on the central scenario, validated by the finance department. The business case will be rerun at gate G5 with the pilot's measurements: if they put the mission on the prudent trajectory, the roll-out will be re-examined.

## 9. Sensitivity

Effect of each variable taken on its own on the central scenario's 3-year net gain (€5.0M).

| Variable | Unfavourable variation | Effect on the 3-year net gain | Favourable variation | Effect |
| --- | --- | --- | --- | --- |
| Capture rate | 40% instead of 60% | −€2.8M, i.e. €2.2M | 80% | +€2.8M, i.e. €7.8M |
| Churn at steady state | No effect: 11.5% | −€2.6M, i.e. €2.4M | 9.5% | +€0.9M, i.e. €5.9M |
| Ramp-up | One quarter's delay on both levers | −€1.4M, i.e. €3.6M | — | — |
| Inference and platform | Cost doubled: €1.1M a year | −€1.3M, i.e. €3.7M | Inference at €0.25 per ticket | +€0.2M, i.e. €5.2M |
| Cost per ticket at steady state | €28 instead of €26 | −€1.1M, i.e. €3.9M | €24 | +€1.1M, i.e. €6.1M |
| One-off investment | +20% | −€0.6M, i.e. €4.4M | −10% | +€0.3M, i.e. €5.3M |

**Break-even point.** All else being equal, the 3-year net gain falls to zero at a capture rate of 24%. With no effect on churn at all, it falls to zero at 43%. No single variable on its own makes the net gain negative. A 40% capture rate combined with unchanged churn brings it down to −€0.4M: these are the two assumptions to watch, and they are a matter for management, not technology.

## 10. Risks to the value

| Risk | Effect on the value | Countermeasure | Owner |
| --- | --- | --- | --- |
| Capacity gains are not captured: departures replaced, outsourcing kept | Up to −€2.8M over 3 years | Mechanisms and headcount trajectory settled in the Reinvent phase; quarterly review with finance and HR | Claire Besson |
| Churn does not fall, or the fall cannot be attributed | Up to −€2.6M over 3 years | Cohort tracking of customers who experienced an incident; leading indicators: NPS, satisfaction, reopenings | Julien Faure |
| The roll-out falls behind | −€1.4M per quarter | Pilot with written decision criteria; regional waves made conditional | Yasmine |
| Inference cost drifts with volume or case complexity | Up to −€1.3M over 3 years | Cost ceiling per case, measured from the prototype onwards, tracked per ticket and per agent | Thomas Nguyen |
| Quality deteriorates: reopenings rise, gains eaten up by rework | Cost per ticket above target | Reopen rate as a guardrail; no target is met by degrading a guardrail | Sophie Lambert |

## 11. Measurement arrangements

| Indicator | Definition | Source | Frequency | Responsible |
| --- | --- | --- | --- | --- |
| Cost per ticket | Fully loaded cost of the domain, excluding the solution's recurring cost, divided by the number of tickets closed | Management control | Quarterly | Julien Faure |
| Efficiency gain captured | Difference in the domain's payroll and outsourcing against the baseline, at comparable volume | Management control, HR | Quarterly | Julien Faure |
| Annual SME churn | Share of SME customers who cancelled over a rolling 12 months; read by cohort, depending on whether or not they experienced an incident | Finance department | Quarterly, conclusive at 12 months | Julien Faure |
| MTTR, FCR, reopen rate | Definitions from the diagnosis, unchanged | Ticketing | Weekly | Sophie Lambert |
| Business NPS | Customer barometer | Barometer | Every six months | Claire Besson |
| Inference cost per ticket | Total inference cost divided by the number of tickets handled | Platform traces | Weekly | Thomas Nguyen |

**Measurement milestones**: pilot review at gate G5 (W29), where the business case is rerun with actual measurements; measurements at +3 and +6 months after the roll-out; churn at 12 months; targets at 18 months. The steering committee takes note of each measurement, then the committee that succeeds it.

**Attribution method**: during the pilot, the Nantes site is compared with its own baseline and with a control scope without the system, over the same period. After the roll-out, comparison with the signed-off baseline, at comparable volume and issue-type mix. All the assumptions in this document are recorded in the value register, with their owner.
