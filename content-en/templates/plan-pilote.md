---
id: "plan-pilote"
titre: "Pilot plan"
resume: "The protocol for a pilot in real conditions: hypotheses to prove, scope, autonomy stages, measurement method with baseline and control group, decision and stop criteria written before day one."
effort: "2 to 3 days, including half a day with the pilot site manager"
---

<!-- section: mode-emploi -->
## What it is for

The pilot plan turns the pilot into an experiment that ends with a decision: roll out, adjust or stop. It sets in advance what we are trying to prove, how we measure it and which result triggers which decision. Without it, a pilot becomes an extended demo: see [from POC to production](/frameworks/poc-pilote-production).

## When to use it

During the prototype, for sign-off before the first real ticket. It builds on the [evaluation plan](/templates/plan-evaluation) and prepares the [pilot review](/templates/bilan-pilote). Approach: [Running a successful pilot in real conditions](/guides/reussir-le-pilote).

## How to fill it in

1. State the hypotheses to prove, each with its indicator and threshold.
2. Choose a representative site and a whole team, not volunteers.
3. Set the baseline, the control group and the measurement window with finance.
4. Describe the stages, from [shadow mode](/savoir/mode-fantome) to extension, with the evidence required for each step up and the way back.
5. Write the decision rule and the stop criteria, taking over those of the charter.
6. Organise the rituals with the front line and the communication.

## Quality criteria

- [ ] Each hypothesis has an indicator, a source and a threshold.
- [ ] The baseline is measured on a comparable scope and validated by finance.
- [ ] A control group is defined, or its absence is acknowledged in writing.
- [ ] Each stage has an entry condition and a tested rollback.
- [ ] The decision rule covers all three outcomes.
- [ ] The immediate stop criteria have a trigger and an owner.
- [ ] The plan is approved by the sponsor before the start.

<!-- section: template -->
# Pilot plan — _[System name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[1.0]_ of {{date}} |
| **Pilot lead** | _[Process owner]_ |
| **Site manager** | _[Name, position]_ |
| **Author** | {{auteur}} |
| **Status** | _[Draft / Approved on… by…]_ |

## 1. Purpose and decision expected

_[What the pilot must prove, in two lines. The decision it prepares, its date and the forum that takes it.]_

## 2. Hypotheses to prove

| No. | Hypothesis | Indicator | Success threshold |
| --- | --- | --- | --- |
| H1 | _[Stated so that it can be refuted]_ | | |

## 3. Scope

| Dimension | Choice | Rationale |
| --- | --- | --- |
| Site | | _[Representativeness, management, knowledge of the ground]_ |
| Population | _[Whole team, headcount]_ | |
| Flow | _[Case types, segment]_ | |
| Expected volume | | _[Enough to conclude?]_ |
| Duration | _[Start and end dates]_ | |
| System | _[Agents, tools, version]_ | |

**Out of scope**: _[Cases, populations and functions excluded.]_

## 4. Set-up

| Stage | Weeks | What is opened | Condition for moving to the next | Decision-maker |
| --- | --- | --- | --- | --- |
| Shadow | | _[Nothing is executed or sent]_ | | |
| Assisted | | | | |
| Restricted autonomous | | | | |
| Extension | | | | |

- **Evidence required to extend**: _[Volume, rate, absence of incidents, who validates.]_
- **Rollback**: _[How, how fast, tested when. What automatically brings things back to the previous stage.]_

## 5. Indicators and measurement method

| Indicator | Definition | Source | Baseline | Success threshold |
| --- | --- | --- | --- | --- |
| | | | | |

- **Baseline**: _[Where the values come from, on what scope, validated by whom.]_
- **Control group**: _[Comparable population without the system, same period. Failing that, the substitute method and its limits.]_
- **Measurement window**: _[Weeks used for the verdict, and why.]_
- **Rules set in advance**: _[Handling of exceptional events, missing data, cases still open.]_

## 6. Decision and stop criteria

| Decision | Conditions |
| --- | --- |
| Roll out | |
| Adjust | _[Time-boxed extension, with a precise objective]_ |
| Stop | _[Criteria from the charter]_ |

**Immediate stop or rollback during the pilot**

| Trigger | Response | Owner | Restart |
| --- | --- | --- | --- |
| | | | |

## 7. Organisation

| Role | Person | Responsibility during the pilot |
| --- | --- | --- |
| | | |

| Ritual | Participants | Frequency | Purpose |
| --- | --- | --- | --- |
| | | | |

**Incident handling**: _[Severity levels, response, informing the sponsor.]_

## 8. Pilot risks

| Risk | Countermeasure | Owner |
| --- | --- | --- |
| | | |

## 9. Communication

| Audience | Message | Channel | Date | Sender |
| --- | --- | --- | --- | --- |
| | | | | |

## 10. Calendar

| Week | Dates | Stage and events |
| --- | --- | --- |
| | | |

## 11. Prerequisites for the start

- [ ] _[Evaluation thresholds met]_
- [ ] _[Baseline validated by finance]_
- [ ] _[Team trained]_
- [ ] _[Stop procedure tested]_
- [ ] _[Opinion from security and the DPO]_

<!-- section: exemple -->
# Pilot plan — Augmented Support

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinventing Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.0 of 28 May 2026 |
| **Pilot lead** | Sophie Lambert, Director of Business Customer Relations |
| **Site manager** | Nadia Cherif, Nantes site manager |
| **Author** | Hugo, FDE, with Yasmine and Nadia Cherif |
| **Status** | Approved at the W21 steering committee, with the end-of-prototype evaluation report |

## 1. Purpose and decision expected

Prove in real conditions that Augmented Support halves the resolution time of SME incidents without degrading service quality or network security. The pilot prepares the decision of the W29 steering committee (gate G5): roll out in three waves from W30, adjust, or stop.

## 2. Hypotheses to prove

| No. | Hypothesis | Indicator | Success threshold |
| --- | --- | --- | --- |
| H1 | The delay comes from waiting between tier 1 and tier 2 and from manual information gathering: the system halves it | MTTR | 16 h at most |
| H2 | At least a quarter of incidents are resolved with no human intervention and no inappropriate action | Share of tickets resolved without intervention; inappropriate actions executed | At least 25%; 0 |
| H3 | Quality as perceived by the customer improves | FCR; reopen rate; CSAT | At least 68%; 10% at most; at least 4.0 |
| H4 | The quality measured on the golden set holds on the real flow | Qualification error; diagnostic accuracy | 5% at most; at least 90% |
| H5 | Advisors take on the case supervisor role | Daily use of the supervision console; diagnoses accepted without correction | 15 advisors out of 18; at least 85% |
| H6 | Running costs stay within the business case | Inference cost per ticket | €0.50 at most |

## 3. Scope

| Dimension | Choice | Rationale |
| --- | --- | --- |
| Site | Nantes site | Observed for three days during the diagnosis; manager available every day; neither the best site nor the one struggling most |
| Population | The site's 18 advisors, the whole team; the segment's tier-2 experts, including the two seconded experts as referents | Volunteers would lead us to overestimate adoption |
| Flow | All technical incident tickets from the West SME segment | The 12 recurring issue types are present in the same proportions as across the domain |
| Expected volume | Around 1,150 tickets a week based on the last 12 months, i.e. 9,000 to 9,500 over the period | Enough to read MTTR to the nearest hour and each recurring issue type separately |
| Duration | 8 weeks, from W22 to W29: 8 June to 31 July 2026 | Two weeks of shadow mode, three of ramp-up, three of measurement |
| System | The Case Orchestrator and the five agents, the gateway and its nine tools, in the version evaluated in W21 | Architecture document 1.1 |

**Out of scope**: change requests, complaints and billing, sent back to the usual flow after qualification; key accounts; other regions; any automatic commercial gesture.

## 4. Set-up

| Stage | Weeks | What is opened | Condition for moving to the next | Decision-maker |
| --- | --- | --- | --- | --- |
| Shadow | W22 and W23 | The agents process every ticket. Nothing is executed or sent. Their outputs are compared with what the advisors do | Evaluation plan thresholds met on the real flow; no inappropriate action proposed; stop procedure tested | Sophie Lambert and Marc Dubois, review on 19 June |
| Assisted | W24 | Automatic qualification. Diagnosis and proposal submitted to the advisor, who decides. Status messages sent automatically | Diagnoses accepted without correction in at least 85% of cases; no major incident | Sophie Lambert, review on 26 June |
| Restricted autonomous | W25 | Resolution without intervention on the “access line loss of sync” issue type, with two low-risk actions: `resynchroniser_acces` and `redemarrer_equipement` | No inappropriate action; reopens for the issue type below the 14% baseline | Sophie Lambert and Network Department, review on 3 July |
| Extension | W26 to W29 | Issue types added one at a time, two a week at most. Ambition: 8 issue types open by the end of the pilot | Evidence per issue type | Sophie Lambert and Network Department, at the weekly review |

**Evidence required to open an issue type to the autonomous lane**: at least 50 cases of the issue type handled in the assisted lane; Resolution Agent proposal approved without change in at least 95% of cases; no proposal judged inappropriate by the referent tier-2 expert; diagnostic accuracy of at least 90% on the issue type. An action joins the open catalogue only after it has proven itself under human approval.

**Shadow mode specifics**: read tools are real, except `ligne.lancer_test`, which the agents do not run as long as no real action is allowed, because of the micro-outage it causes. They state that they would have run it and use the test result when the advisor has run it. The referent experts review the discrepancies every day; each well-founded discrepancy becomes a test case.

**Rollback**: each stage closes in under 2 minutes through the gateway's switches (per issue type, per write tool, per agent). Dry run in W21 and W23. An incident brings things back to the previous stage without waiting for the review. Extension, on the other hand, is never automatic.

## 5. Indicators and measurement method

| Indicator | Definition | Source | Baseline | Success threshold |
| --- | --- | --- | --- | --- |
| MTTR | Mean time from opening to closure, for tickets closed in the window | Ticketing | 31 h | 16 h at most |
| FCR | Share of tickets resolved at first contact | Ticketing | 54% | At least 68% |
| Reopen rate | Share of tickets reopened within 7 days of closure | Ticketing | 14% | 10% at most |
| CSAT | Score out of 5 in the survey sent after closure | Customer survey | 3.6 | At least 4.0 |
| Resolution with no human intervention | Share of tickets closed without any human action | Traces | 0% | At least 25% |
| Qualification error | Share of tickets wrongly qualified in a 5% sample reviewed by tier-2 experts | Sample | 9% (manual) | 5% at most |
| Diagnostic accuracy | Agreement with the tier-2 expert on the same sample | Sample | Not applicable | At least 90% |
| Inappropriate actions executed | Found by the Quality Agent, the experts or a report | Traces, reports | Not applicable | 0 |
| Inference cost per ticket | Cost of model calls divided by the number of tickets | Traces | Not applicable | €0.50 at most |
| Daily use of the supervision console | Advisors present who handled their cases in the console, each day of the last week | Console logs | Not applicable | 15 out of 18 |
| Diagnosis time | 95th percentile of the time between qualification and diagnosis | Traces | Not applicable | 3 minutes at most |
| Diagnoses accepted without correction | Share of diagnoses not changed by the advisor | Supervision console | Not applicable | At least 85% |

- **Baseline**: the domain values, signed off by Julien Faure. Checked against the pilot scope: over the 12 months analysed, the West SME segment differs from them by less than 5% (MTTR of 30.2 h, FCR of 55%). The domain baseline is therefore kept, with his agreement. The two weeks of shadow mode, during which the process is unchanged, give a fresh measurement of it.
- **Control group**: the Lille site, North SME segment, which only gets the system in wave 2. Same indicators, same weeks. The pilot's gap is read after deducting the control group's variation: this neutralises the effect of summer and of any network incident.
- **Measurement window**: the last three weeks, W27 to W29, for outcome indicators. Weeks W24 to W26 show the trajectory but do not ground the verdict: the system does not yet have its full scope. Qualification error and accuracy are measured over the whole period.
- **Rules set in advance**: tickets linked to a declared collective incident are counted separately in the MTTR calculation, for the pilot as for the control group. The reopen rate is calculated only on tickets observed for 7 full days. No indicator is added or redefined after 8 June.

## 6. Decision and stop criteria

| Decision | Conditions |
| --- | --- |
| Roll out | No stop criterion reached; no inappropriate action executed; reopen rate and CSAT at threshold; MTTR of 16 h at most; inference cost within budget; daily use at threshold |
| Adjust | No stop criterion reached, but MTTR between 16 h and 21.7 h, or a missed quality threshold whose cause has been identified. Extension of 4 weeks at most, with a written objective |
| Stop | Stop criterion no. 3 of the mission charter: MTTR of the pilot scope above 21.7 h; an inappropriate automated action whose cause has not been corrected and verified; fewer than two thirds of the advisors, i.e. fewer than 12 out of 18, using the system every day |

A missed threshold on a secondary indicator (diagnosis time, number of issue types opened) does not prevent roll-out, but becomes a condition of the roll-out.

**Immediate stop or rollback during the pilot**

| Trigger | Response | Owner | Restart |
| --- | --- | --- | --- |
| Inappropriate action executed on a customer's service | Autonomous lane stopped; Claire Besson informed within the hour | Nadia Cherif or the operations cell | After analysis, verified fix and agreement from Sophie Lambert and Marc Dubois |
| Personal data or another customer's data exposed | Message sending stopped; Élise Martin informed | Operations cell | After Élise Martin's agreement |
| Weekly diagnostic accuracy below 88% | Issue types concerned back to the assisted lane | Sophie Lambert | After an error review and the threshold being met again |
| Weekly CSAT below 3.6 two weeks running, or reopens above 14% | Back to the assisted stage | Sophie Lambert | On a decision at the weekly review |
| Five identical actions in one area within 30 minutes | Automatic suspension of autonomy in the area | Gateway circuit breaker | By the Network Department |

## 7. Organisation

| Role | Person | Responsibility during the pilot |
| --- | --- | --- |
| Pilot lead | Sophie Lambert | Decides on the stages; takes the results to the steering committee |
| Site manager | Nadia Cherif | Runs the daily huddle; triggers the emergency stop; reports pain points |
| Referent tier-2 experts | The two seconded experts | Daily review of discrepancies in shadow mode; weekly 5% sample; evidence per issue type |
| Operations cell | Inès, Léo, data engineer, security lead, product owner | Monitors, fixes, provides on-call cover during service hours. Prefigures the AgentOps team |
| Measurement | Hugo, with management control | Indicator table, control group, value review |
| Change | Change management expert | Training, listening to the site, link with Isabelle Moreau |
| Network contact | Network Department | Action catalogue, circuit breaker, test lines |
| Lead | Yasmine | Relationship with the sponsor; trade-offs |

An FDE is on site every day from W22 to W25, then three days a week. The Voxalis product owner presents the results to the steering committee.

| Ritual | Participants | Frequency | Purpose |
| --- | --- | --- | --- |
| Site huddle | Nadia Cherif, two or three advisors, an FDE | Every day, 15 minutes | Where the agent saved time, where it cost time, which case would have been handled differently |
| One-click reporting | All advisors | Continuous, answer within 24 h | Errors and pain points, from the supervision console |
| Error review | Referent experts, Léo, product owner | Every Thursday | The week's sample and all reports |
| Value and stage review | Sophie Lambert, Nadia Cherif, Hugo, Yasmine, Network Department | Every Friday | Indicators against baseline and control group; stage decision; value register |
| Steering committee | Usual membership, with Marc Dubois and Élise Martin in W29 | W25 and W29 | Progress review, then decision |

**Incident handling**

| Severity | Definition | Response |
| --- | --- | --- |
| Major | Inappropriate action executed, data exposed, customer harmed | Immediate stop of the lane concerned; sponsor informed within the hour; restart after analysis |
| Minor | Defect with no lasting damage | Fix within 48 h; case added to the test set |
| Pain point | Usability annoyance | Answer to the report; prioritised in the backlog |

Each incident is analysed without looking for someone to blame, recorded in the RAID log and turned into an evaluation case.

## 8. Pilot risks

| Risk | Countermeasure | Owner |
| --- | --- | --- |
| Fear for jobs on the site | Commitment made with staff representatives restated by Isabelle Moreau before the start: no job cuts | Isabelle Moreau |
| Pilot teams outperform because they are being observed | Whole team, control group, measurement window at the end of the pilot | Hugo |
| Summer period: holidays, unusual volumes | Control group on the same weeks; referents' holidays planned; no stage opened without a referent present | Nadia Cherif |
| Major collective incident during the measurement window | Tickets concerned counted separately, rule written in advance | Hugo |
| Tier-2 experts called back to production | Reserved time written into the workload plan; alert at the Friday review | Sophie Lambert |
| Source applications slower under real load | Latencies measured in shadow mode; quota reserved for the gateway | Karim Haddad |
| Rubber-stamp approval in the assisted lane | Time per approval and refusal rate tracked every week | Nadia Cherif |
| Calendar pushing to open a stage without evidence | Evidence per issue type is written down; a stage not opened is a result, not a failure | Sophie Lambert |

## 9. Communication

| Audience | Message | Channel | Date | Sender |
| --- | --- | --- | --- | --- |
| Staff representatives | Set-up, traced data, no individual use, commitment on jobs | Information meeting | 26 May | Isabelle Moreau |
| Site advisors | What changes and what does not; the case supervisor role; how to report; how to stop | Site meeting, then two half-day training sessions on real cases | 2 and 4 June | Sophie Lambert, Nadia Cherif |
| Tier-2 experts | Referent role; review of discrepancies; evidence per issue type | Workshop | 3 June | Sophie Lambert |
| Network Department | Automatic actions, circuit breaker, designated contact | Note and stop drill | W21 | Karim Haddad |
| Other sites | What the pilot is; when they will be involved | Note | 8 June | Sophie Lambert |
| West SME segment sales staff | Customers will receive automatic messages; what to tell them | Note | 19 June | Sophie Lambert |
| Customers | No campaign. Each message states that it is generated automatically and how to reach an advisor | Status messages | From 22 June | Communication Agent |
| Steering committee | Progress, incidents, decision | W25 and W29 meetings | — | Product owner, Yasmine |

## 10. Calendar

| Week | Dates | Stage and events |
| --- | --- | --- |
| W21 | 1 to 5 June | End-of-prototype evaluation campaign; training; stop dry run; steering committee |
| W22 | 8 to 12 June | Shadow mode |
| W23 | 15 to 19 June | Shadow mode; second stop drill; exit review on 19 June |
| W24 | 22 to 26 June | Assisted stage: first real actions, under approval |
| W25 | 29 June to 3 July | Restricted autonomous on one issue type; progress steering committee |
| W26 | 6 to 10 July | Extension |
| W27 | 13 to 17 July | Extension; start of the measurement window |
| W28 | 20 to 24 July | Extension; draft version of the review |
| W29 | 27 to 31 July | Measurement; decision steering committee (gate G5); final review |

## 11. Prerequisites for the start

Status at 28 May 2026.

- [x] Baseline and measurement method validated by Julien Faure.
- [x] Control group accepted by the Lille site manager.
- [x] Data protection impact assessment completed by Élise Martin.
- [x] Knowledge base articles reviewed for the 12 recurring issue types.
- [ ] Four evaluation plan thresholds met: campaign on 2 June.
- [ ] The 18 advisors trained: 2 and 4 June.
- [ ] Stop procedure dry-run tested with Nadia Cherif.
- [ ] Half-day of manual attack testing led by the security lead.
- [ ] Approval queue and one-click reporting signed off in acceptance testing by three advisors.
