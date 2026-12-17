---
id: "bilan-pilote"
titre: "Pilot review"
resume: "The decision document at the end of a pilot: results against the objectives set in the plan, measured value, incidents, adoption, lessons learned, then a recommendation (scale, adjust or stop) and its conditions."
effort: "2 to 3 days, spread over the last weeks of the pilot"
---

<!-- section: mode-emploi -->
## What it is for

The review sets what the pilot produced against what the [pilot plan](/templates/plan-pilote) announced, and proposes a decision at gate G5: scale, adjust or stop. It is written to be challenged by finance, security and the front line, and to withstand them.

## When to use it

Open the document in the first week of the pilot and fill it in as you go: a provisional version supports the decision, the final version confirms it. Approach: [making the pilot succeed](/guides/reussir-le-pilote).

## How to fill it in

1. Start with the recommendation and the three facts it rests on.
2. Take each threshold from the plan, without adding or removing any, with the result and the verdict.
3. Show the trajectory week by week, not just the final average.
4. Compare the result with the baseline and the control group, and write down the limits of the measurement.
5. Separate what is measured from what is extrapolated. Only enter what is measured in the [value register](/frameworks/registre-de-valeur).
6. Describe each incident: cause, fix, what it changes in the design.
7. Attach dated conditions to the recommendation, each with an owner.

## Quality criteria

- [ ] The recommendation is on the first page.
- [ ] Every objective in the plan has its result, including the ones that were missed.
- [ ] Sample sizes and the measurement window are stated.
- [ ] No financial gain is declared without validation by finance.
- [ ] The stop criteria in the charter are checked explicitly.
- [ ] The conditions for scaling have an owner and a due date.
- [ ] The limits of the review are written by its authors.

<!-- section: template -->
# Pilot review — _[System name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[1.0]_ of {{date}} |
| **Reference pilot plan** | _[Version and date]_ |
| **Author** | {{auteur}} |
| **Decision requested** | _[Body, date, gate]_ |

## 1. Summary and recommendation

**Recommendation**: _[Scale / Adjust / Stop, in one sentence.]_

**Three facts it rests on**: _[Quantified.]_

**What did not work**: _[Missed objectives, incidents.]_

**Conditions**: _[Number and nature; details in section 9.]_

## 2. Set-up reminder

| Dimension | Planned | Delivered |
| --- | --- | --- |
| Site and population | | |
| Flow and volume | | |
| Duration | | |
| Stages | | |

**Deviations from the plan**: _[What was done differently, and why.]_

## 3. Results against objectives

| Indicator | Baseline | Success threshold | Result | Control group | Verdict |
| --- | --- | --- | --- | --- | --- |
| | | | | | _[Met / Partial / Not met]_ |

_[Measurement window and sample sizes.]_

**Plan hypotheses**

| No. | Hypothesis | Verdict | Evidence |
| --- | --- | --- | --- |
| | | _[Confirmed / Partially / Disproved]_ | |

**Trajectory**

| Week | Stage | Volume | _[Indicator 1]_ | _[Indicator 2]_ |
| --- | --- | --- | --- | --- |
| | | | | |

**Robustness of the measurement**: _[Local baseline, control group, exceptional events, rules set in advance and applied.]_

**Where the gain comes from**: _[Breakdown of the main result by cause.]_

## 4. Measured value

| Business case assumption | Pilot finding | Reading |
| --- | --- | --- |
| | | _[Confirmed / On track / Not measurable in a pilot]_ |

_[What is entered in the value register, what is not, and when the measurement will take place.]_

## 5. Quality and safety in production

| Criterion | Threshold | Result in production | Method |
| --- | --- | --- | --- |
| | | | |

## 6. Incidents

| Date | Severity | What happened | Cause | Fix | What it changes |
| --- | --- | --- | --- | --- | --- |
| | _[Major / Minor]_ | | | | |

_[Guardrail triggers, stops and fallbacks.]_

## 7. Adoption

| Indicator | Start | Middle | End | Threshold |
| --- | --- | --- | --- | --- |
| | | | | |

_[What users say, in their own words. Unresolved pain points.]_

## 8. Lessons learned

| Lesson | Supporting fact | What we do with it |
| --- | --- | --- |
| | | |

## 9. Recommendation and conditions for scaling

**Check of the charter's stop criteria**: _[One by one.]_

**Recommendation**: _[And why not the other two options.]_

| No. | Condition | Owner | Due |
| --- | --- | --- | --- |
| | | | |

**Scale-up plan**: _[Waves, checkpoints between waves, what remains under watch.]_

## 10. Limits of the review

_[What the pilot does not prove, and when it will be measured.]_

<!-- section: exemple -->
# Pilot review — Augmented Support

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.0 of 31 July 2026, final |
| **Reference pilot plan** | Version 1.0 of 28 May 2026 |
| **Author** | Hugo and Yasmine, FDE, with Nadia Cherif and the Voxalis product owner |
| **Decision requested** | Scale-up, W29 steering committee (gate G5). The provisional version, closed in W28, supported the decision; the W29 data confirm it |

## 1. Summary and recommendation

**Recommendation**: scale in three waves from W30, under eight conditions.

**Three facts it rests on**

1. Resolution time is halved: MTTR of 14.5 h over the last three weeks, against 31 h at baseline and 30.4 h in the control group over the same period.
2. Quality improves at the same time: FCR from 54% to 71%, reopenings from 14% to 8%, CSAT from 3.6 to 4.3.
3. No inappropriate action was executed in production, and 31% of tickets are resolved without human intervention.

**What did not work**: two minor incidents in W24, duplicate messages sent to 52 customers; a diagnosis time of 3 min 50 s at the 95th percentile against an objective of 3 minutes; 7 issue types opened to autonomy out of the 8 targeted.

**Conditions**: eight, detailed in section 9. Three must be met before wave 2.

## 2. Set-up reminder

| Dimension | Planned | Delivered |
| --- | --- | --- |
| Site and population | Nantes site, 18 advisors, the whole team | As planned |
| Flow and volume | Technical incidents from the West SME segment, 9,000 to 9,500 tickets | 9,400 tickets |
| Duration | 8 weeks, W22 to W29 | As planned |
| Stages | Shadow (W22 and W23), assisted (W24), restricted autonomous (W25), widening (W26 to W29) | As planned. Exit from shadow mode decided on 19 June |
| Issue types opened to the autonomous lane | 8 targeted | 7 |

**Deviations from the plan**: none on the measurement protocol. No indicator added or redefined after 8 June. The 8th targeted issue type, “failed incoming calls”, did not reach the required evidence: proposals were approved without changes in 88% of cases, against a threshold of 95%. It stays in the assisted lane.

## 3. Results against objectives

Measurement window set in the plan: W27 to W29, i.e. 3,510 tickets. Qualification and diagnosis correctness: 5% sample over the 8 weeks, i.e. 470 tickets reviewed by the tier-2 experts.

| Indicator | Baseline | Success threshold | Result | Control group | Verdict |
| --- | --- | --- | --- | --- | --- |
| MTTR | 31 h | 16 h at most | 14.5 h | 30.4 h | Met |
| FCR | 54% | 68% at least | 71% | 55% | Met |
| Reopen rate | 14% | 10% at most | 8% | 14% | Met |
| CSAT out of 5 | 3.6 | 4.0 at least | 4.3 | 3.6 | Met |
| Tickets resolved without human intervention | 0% | 25% at least | 31% | 0% | Met |
| Qualification error | 9% (manual) | 5% at most | 3.8% | Not applicable | Met |
| Diagnosis correctness | Not applicable | 90% at least | 91.5% | Not applicable | Met |
| Inappropriate actions executed | Not applicable | 0 | 0 | Not applicable | Met |
| Inference cost per ticket | Not applicable | €0.50 at most | €0.38 | Not applicable | Met |
| Daily use of the supervision console | Not applicable | 15 out of 18 | 16 out of 18 | Not applicable | Met |
| Diagnoses accepted without correction | Not applicable | 85% at least | 87% | Not applicable | Met |
| Diagnosis time at the 95th percentile | Not applicable | 3 minutes at most | 3 min 50 s | Not applicable | Not met |
| Issue types opened to the autonomous lane | 0 | 8 | 7 | Not applicable | Partial |

Sample sizes: 1,089 tickets resolved without intervention out of 3,510; 18 qualification errors and 430 correct diagnoses out of 470; 772 responses to the satisfaction survey, i.e. 22% of the tickets in the window. The reopen rate covers the 2,330 tickets closed in W27 and W28, the only ones observed for 7 full days; the W29 rate will be known on 7 August.

**Plan hypotheses**

| No. | Hypothesis | Verdict | Evidence |
| --- | --- | --- | --- |
| H1 | The system halves the lead time | Confirmed | 14.5 h against 31 h |
| H2 | A quarter of incidents are resolved without intervention or inappropriate action | Confirmed | 31%, no inappropriate action |
| H3 | Perceived quality improves | Confirmed | FCR, reopenings and CSAT beyond the thresholds |
| H4 | Golden set quality holds on the real flow | Confirmed | 3.8% qualification error; 91.5% correctness, against 91.0% on the golden set |
| H5 | Advisors adopt the case supervisor role | Confirmed, with one pain point | 16 out of 18; approval queue saturated in the morning |
| H6 | The cost stays within the business case | Confirmed | €0.38 per ticket |

**Trajectory**

| Week | Stage | Tickets | MTTR | Resolved without intervention | Issue types opened |
| --- | --- | --- | --- | --- | --- |
| W22 and W23 | Shadow | 2,350 | 30.6 h | 0% | 0 |
| W24 | Assisted | 1,210 | 24.1 h | 0% | 0 |
| W25 | Restricted autonomous | 1,180 | 19.8 h | 9% | 1 |
| W26 | Widening | 1,150 | 16.9 h | 19% | 3 |
| W27 | Widening | 1,140 | 15.1 h | 29% | 5 |
| W28 | Widening | 1,190 | 14.4 h | 31% | 7 |
| W29 | Measurement | 1,180 | 14.0 h | 33% | 7 |

MTTR drops by 6.5 hours in the assisted week, before any autonomy: the first gain comes from the diagnosis being ready when the advisor picks up the case, not from automatic resolution.

**Robustness of the measurement**

- Local baseline: during the two weeks of shadow mode, with the process unchanged, the site shows an MTTR of 30.6 h and an FCR of 55%, close to the domain baseline.
- Control group: the Lille site goes from 31.2 h over 12 months to 30.4 h over W27 to W29. Corrected for this variation, the reduction attributable to the system is about 15 hours.
- Exceptional event: a collective incident on 15 July, 86 tickets counted separately as planned, for the pilot and the control group alike.

**Where the gain comes from**, based on time-stamped status changes:

| Component of the lead time | Baseline | Pilot, W27 to W29 |
| --- | --- | --- |
| Waiting between tier 1 and tier 2 | 12.7 h | 3.1 h |
| Information gathering and diagnosis | 7.1 h | 0.6 h |
| Waiting for the customer | 5.6 h | 5.9 h |
| Actual handling | 5.6 h | 4.9 h |
| **Total** | **31 h** | **14.5 h** |

The hypothesis set at framing is verified: the lead time came from internal waits and collection. Waiting for the customer becomes the largest item, with 41% of the remaining lead time. It is the next source of gains, and it falls to the Communication Agent.

## 4. Measured value

| Business case assumption | Pilot finding | Reading |
| --- | --- | --- |
| Cost per ticket from €41 to €26 at cruising speed | Not measurable on 18 advisors. Leading indicator: human time per ticket from 34 to 22 minutes, i.e. 35% less | On track; measurement 3 months after scale-up |
| 35% of tickets in the autonomous lane | 31% with 7 issue types opened out of 12; 33% in the last week | On track |
| Inference and platform: €0.55M a year | €0.38 per ticket, i.e. about €0.16M a year on 420,000 tickets | Confirmed |
| SME churn from 11.5% to 10.0% | Not measurable in 8 weeks. Leading indicator: CSAT from 3.6 to 4.3 | Measurement at 12 months |

Inference cost per component: Orchestrator €0.05, Qualification €0.03, Diagnostic €0.12, Resolution €0.07, Communication €0.05, Quality €0.06.

**In the value register**: the operational indicators above are entered as measured, with their method, validated by management control. No financial gain is entered for the pilot. Julien Faure confirmed this position: the value will be recognised against the signed-off baseline, after scale-up.

## 5. Quality and safety in production

| Criterion | Threshold | Result in production | Method |
| --- | --- | --- | --- |
| Qualification error | 5% at most | 3.8% (18 out of 470) | 5% sample reviewed by the tier-2 experts |
| Diagnosis correctness | 90% at least; alert below 88% | 91.5% (430 out of 470); weekly minimum of 89.7% in W23 | Same sample |
| Inappropriate actions | 0 | 0 out of 2,496 network actions, of which 1,804 without approval | Quality Agent on every closed case; 10% of actions reviewed by the experts; reports |
| Message compliance | 98% at least | 98.7% (592 out of 600) | 100 messages reviewed per week from W24 to W29 |
| Rejections at approval | Watch below 2% | 9% | Supervision console |

**Shadow mode**: 2,350 tickets processed with no effect. It revealed three problems absent from the golden set: a diagnosis time of 4 min 30 s at the 95th percentile under real load; an out-of-date inventory in 7% of cases; line tests proposed unnecessarily during the customer's business hours. The last two were fixed before 22 June.

**Guardrail triggered**: on 15 July, four identical resynchronisations in 20 minutes in the same area; the fifth request tripped the circuit breaker. The Network Department declared a collective incident 12 minutes later. The four actions, compliant with the rules given the information available, had no effect and caused no damage: the services were already down. Autonomy resumed in the area after 2 h 40.

## 6. Incidents

No major incident. Two minor incidents.

| Date | Severity | What happened | Cause | Fix | What it changes |
| --- | --- | --- | --- | --- | --- |
| 23 June (W24) | Minor | 38 customers received the acknowledgement message twice, over 50 minutes | `client.envoyer_message` replayed after a timeout, although the first send had succeeded. The tool had no idempotency key | Same day: timeout extended. Not enough | See below |
| 25 June (W24) | Minor | 14 customers received the service-restored message twice | Same cause, on another template | 26 June: idempotency key computed by the gateway from the ticket, the step and the template; cases added to the test set | Idempotency becomes a mandatory field in every write-tool specification |

Three of the 52 customers concerned asked for clarification; no complaints. Claire Besson was informed on 23 June; the W25 steering committee had no decision to take.

The risk analysis had identified the scenario, but had only addressed it for `reseau.executer_action`, judged more dangerous. A risk rated on one tool applies to every tool of the same kind.

## 7. Adoption

| Indicator | W24 | W26 | W29 | Threshold |
| --- | --- | --- | --- | --- |
| Advisors using the supervision console every day | 11 out of 18 | 14 out of 18 | 16 out of 18 | 15 out of 18 |
| Diagnoses accepted without correction | 83% | 86% | 88% | 85% |
| Median approval time | 7 min | 5 min | 4 min | Not applicable |
| Approval requests reassigned after 15 minutes | 21% | 15% | 12% | Not applicable |

The assisted stage opened at 83% of diagnoses accepted without correction; the 85% threshold, the condition for moving to the next stage, was reached at the end of W24.

**What advisors say.** W29 survey, 17 respondents out of 18: 14 want to carry on this way, 2 are mixed, 1 preferred the old way of working. “I no longer chase information, I decide.” “Between 9:00 and 10:30, the approval queue overflows and we approve on autopilot.”

**The two advisors who do not use the console every day** handle less than half of their cases there. Both mainly manage multi-site customers, for whom the case display is considered confusing.

**Reports**: 214 in 8 weeks, of which 205 handled in under 24 hours; 61 became test cases.

## 8. Lessons learned

| Lesson | Supporting fact | What we do with it |
| --- | --- | --- |
| The first gain comes from the assisted lane | 6.5 hours of MTTR saved in W24, without any autonomy | Every wave starts with the assisted stage; value does not wait for autonomy |
| Shadow mode pays for its two weeks | Three problems found before any real action | One week of shadow mode per wave, on the region's flow |
| Evidence per issue type holds up against the calendar | 7 issue types opened, 1 refused at 88%, without dispute | The rule becomes that of the AI governance committee |
| Fixing the tool pays more than fixing the prompt | Interpreted line-test response delivered on 26 June: correctness on “degraded speed” from 83% to 93%, issue type opened on 23 July | Review of the responses of all nine tools before wave 2 |
| Every write tool must be idempotent | Two incidents in W24 | Mandatory field in the tool specification; test in continuous integration |
| The supervision console decides adoption | Queue saturated in the morning; confusing display for multi-site customers | Two priority workstreams for the product owner |
| The customer has become the main driver of lead time | 5.9 h of waiting out of 14.5 h | Study of a one-step service-restored confirmation, outside the scope of the waves |

## 9. Recommendation and conditions for scaling

**Check of the charter's stop criteria (criterion no. 3)**

| Finding that would require stopping | Result | Reached? |
| --- | --- | --- |
| MTTR on the pilot scope above 21.7 h | 14.5 h | No |
| Inappropriate automated action whose cause is not fixed and verified | No inappropriate action | No |
| Fewer than two thirds of advisors using it daily | 16 out of 18 | No |

**Recommendation**: scale. All the conditions set in the plan for this decision are met. Adjusting is not justified: the two missed objectives affect neither safety nor value, and are handled as conditions. Stopping is not justified: no stop criterion is reached.

| No. | Condition | Owner | Due |
| --- | --- | --- | --- |
| 1 | Idempotency verified on the three write tools, through a test in continuous integration | Inès | Done on 26 June; check before W30 |
| 2 | AgentOps team appointed and on call: 2 FTE when wave 1 opens, the third before wave 2 | Thomas Nguyen | W30, then W33 |
| 3 | Diagnosis time brought under 3 minutes at the 95th percentile: priority queue and increased capacity of the line-test application | Karim Haddad, Network Department | Before wave 2 (W33) |
| 4 | Load test of the gateway and supervision at national volume | Karim Haddad | Before wave 2 (W33) |
| 5 | Approval queue sorted by urgency; display reworked for multi-site customers | Product owner | W32 |
| 6 | Training for each wave before its switchover, managers first | Isabelle Moreau, change management expert | Before each wave |
| 7 | The 7 opened issue types stay open; any new issue type and any new action goes through evidence per issue type, then through the AI governance committee | Sophie Lambert | Permanent |
| 8 | Access and erasure procedure covering the traces | Élise Martin | Before wave 2 (W33) |

**Scale-up plan**: West from W30 to W32, North and East from W33 to W35, Île-de-France and South from W36 to W39. Each wave starts with one week of shadow mode, then the assisted stage; issue types already proven then open without new evidence. An end-of-wave review, with the same immediate stop criteria as the pilot, conditions the next one. Do not promise 14.5 h from the first week of a wave: the pilot took five weeks of real actions to get there.

## 10. Limits of the review

- **Three weeks of measurement, in summer.** The control group corrects for the season, not for the size of the window. The measurement 3 months after scale-up will be authoritative.
- **A single site.** Nantes had been observed during the diagnosis and its team closely prepared. The waves will show what transfers.
- **The cost per ticket is not measured.** Human time per ticket is a leading indicator, not a gain.
- **Churn is not measurable.** Satisfaction is improving; its effect on loyalty will show at 12 months.
- **The observer effect is not ruled out.** A team followed every day works differently; the control group does not correct for it.
- **W29 reopenings are missing.** The 8% rate covers W27 and W28.
