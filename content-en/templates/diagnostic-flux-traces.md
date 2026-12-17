---
id: "diagnostic-flux-traces"
titre: "Trace-based flow diagnosis"
resume: "The real flow rebuilt from event logs: paths, waits, rework loops, a value sort of every step, then a verdict per segment. The document that replaces the workshop write-up and frames the build."
effort: "4 to 6 days after the data extraction, then 1 day for the verdicts"
---

<!-- section: mode-emploi -->
## What it is for

This diagnosis establishes, from the traces left in the applications, how the process actually runs: which paths, which waits, which rework. It then classifies every step by its value to the customer and gives a verdict per segment: eliminate, re-engineer, automate, agentify. It complements the [as-is process sheet](/templates/fiche-processus-existant), which describes the process; this document measures it and decides.

## When to use it

In the Diagnose phase, as soon as an application timestamps the status changes of cases. Sections 1 to 6 are presented at gate G1. Sections 7 and 8 are completed in the Target phase, for gate G2. Without usable traces, stick to the process sheet and observation, and say so in writing.

## How to fill it in

1. Write the decision question before extracting anything.
2. Have the log extracted by the FDE Build or the client's data engineer, with people pseudonymised.
3. Document the log's defects: a reader must know what the figures do not say.
4. Rebuild the paths, then the waits and the loops. Segment before concluding.
5. Classify every step with two front-line people.
6. Give a verdict per segment, backed by a measured fact.
7. Write down what the build must take from it.

## Quality criteria

- [ ] The decision question fits in one sentence.
- [ ] The case, the start and the end of the clock are defined.
- [ ] The log's defects and their countermeasures are written down.
- [ ] Every path has a share of the volume and a lead time.
- [ ] Every step is classified, and every form of waste is named.
- [ ] Every verdict rests on a measured fact.
- [ ] The value of eliminations is kept separate from the value of agents.
- [ ] No result is about an individual.

<!-- section: template -->
# Trace-based flow diagnosis — {{client}}

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Process studied** | _[Levels L1 to L3 of the process architecture; trigger and outcome]_ |
| **Process owner** | _[Name, job title]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |
| **Sources** | _[Applications, period, volume; observation and interviews used for cross-checking]_ |
| **Validation** | _[Who reviewed, who signs off the baseline, at which gate]_ |

## In short

_[Three findings, each with its figure. The first answers the decision question.]_

## 1. Question and scope

**Decision question**: _[What the diagnosis must make it possible to decide]_

| Definition | Content |
| --- | --- |
| A case | _[The unit tracked: a ticket, an order, a file]_ |
| Clock start | _[Event]_ |
| Clock end | _[Event]_ |
| Period and volume | _[From… to…; number of complete cases]_ |
| Out of scope | _[Cases excluded and why]_ |

## 2. Event log

| Field | Source | Remark |
| --- | --- | --- |
| Case identifier | | |
| Activity | | _[Statuses or steps retained]_ |
| Timestamp | | |
| Team or role | | _[Never a person's name]_ |
| Segmentation attributes | | _[Issue type, segment, channel]_ |

**Log quality**

| Defect | Effect on the analysis | Countermeasure adopted |
| --- | --- | --- |
| | | |

## 3. Actual paths

| Path | Share of cases | Average lead time | Reading |
| --- | --- | --- | --- |
| | | | |

_[Number of paths needed to cover 80% of the volume. What the long tail contains.]_

## 4. Waits and bottlenecks

| Transition | Share of cases affected | Average wait across all cases | Wait per case affected | Established or assumed cause |
| --- | --- | --- | --- | --- |
| | | | | |

## 5. Rework loops and compliance gaps

| Finding | Measurement | Source | Reading |
| --- | --- | --- | --- |
| _[Loop, skipped step, workaround]_ | | _[Traces, case file review, observation]_ | |

## 6. Value sort

| No. | Step or wait | Duration | Category | Type of waste | Justification |
| --- | --- | --- | --- | --- | --- |
| | | | _[Value-adding / Necessary but non-value-adding / Waste]_ | | |
| **Total** | | | | | |

**Flow efficiency**: _[Value-adding time ÷ end-to-end lead time]_

## 7. Verdicts per segment

| Segment | Measured fact | Verdict | Value at stake | Next step |
| --- | --- | --- | --- | --- |
| | | _[Eliminate / Re-engineer / Automate / Agentify / Keep human]_ | | |

**Value gained without AI**: _[Eliminations and re-engineering]_
**Value expected from automation and agents**: _[To be quantified in the business case]_

## 8. What the diagnosis hands over to the build

| Item | Content |
| --- | --- |
| Case segmentation | _[Case families and their shares: the basis for the lanes of the target process]_ |
| Drawing the evaluation cases | _[Strata, exceptions to over-represent, where to find the cases]_ |
| Baseline | _[Indicators, values, period; who signs off]_ |
| Applications and interfaces | _[What each step reads or changes; missing interfaces]_ |
| What we do not build | _[Steps eliminated, requests turned down]_ |

## 9. Limits and next steps

_[What the traces do not show, what remains to be confirmed, by whom and by when.]_

<!-- section: exemple -->
# Trace-based flow diagnosis — Voxalis

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Process studied** | Manage customer service; Business Support & After-Sales; handling an SME technical incident, from report to confirmed restoration |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **Version** | 1.0 of 18 February 2026 (sections 1 to 6, gate G1); 2.0 of 10 March 2026 (sections 7 and 8, gate G2) |
| **Author** | Hugo and Léo, FDE, with the seconded data engineer |
| **Sources** | 12 months of tickets: 260,000 technical incidents, timestamped status changes. Cross-checked against 3 days of observation in Nantes, 22 interviews and a review of 50 transferred tickets |
| **Validation** | Baseline signed off by Sophie Lambert and Julien Faure at gate G1 on 19 February. Verdicts presented to the steering committee on 12 March |

## In short

1. **The 31 h average lead time is decided on fewer than half the incidents.** The 46% of incidents transferred to tier 2 take 66 h on average; the others are closed in under an hour.
2. **Two thirds of the lead time is waste.** Queues between tiers, waiting on the customer, checks done twice: 20.8 h out of 31.
3. **Agents are not the first answer.** Of eleven segments, four call for elimination or re-engineering, two for a simple rule.

## 1. Question and scope

**Decision question**: where do the 31 h of average lead time go, and what removes them?

| Definition | Content |
| --- | --- |
| A case | A technical incident reported by an SME customer |
| Clock start | Ticket opened |
| Clock end | Closure after confirmation of restoration |
| Period and volume | 12 months, about 260,000 incidents, i.e. 62% of the domain's 420,000 tickets |
| Out of scope | Change requests, complaints and billing; key accounts; carrying out on-site interventions |

## 2. Event log

| Field | Source | Remark |
| --- | --- | --- |
| Case identifier | Ticket number, CRM and ticketing | A reopened ticket keeps its number, which makes it possible to count reopenings |
| Activity | Ticket statuses, mapped to the 9 steps of the process sheet | Mapping validated with the two seconded tier-2 experts |
| Timestamp | Status change | In clock hours, nights and weekends included |
| Team or role | Assignment queue: tier 1, tier 2, back office | No personal identifier is extracted |
| Segmentation attributes | Issue type, service affected, region | Issue type corrected on a sample, see below |

**Log quality**

| Defect | Effect on the analysis | Countermeasure adopted |
| --- | --- | --- |
| The “in progress” status does not measure work: one person handles several cases at once | Handling time is overestimated | Recalibrated against the timing done on 3 to 5 February; workload is measured separately |
| 9% qualification errors | Shares per issue type are skewed | Issue types corrected on a sample reviewed by the tier-2 experts |
| Duplicate tickets for the same incident | Volume slightly overestimated | Not corrected, not measured: flagged |
| Customer callbacks are not linked to tickets | Part of the wait on the customer remains invisible | Excluded from the analysis; to be instrumented in the target |
| Cases opened before the period or not closed by its end | Truncated lead times | Excluded |

## 3. Actual paths

| Path | Share of cases | Average lead time | Reading |
| --- | --- | --- | --- |
| Resolved at first contact: steps 1, 2, 3, 4 and 9 | 54% | Under an hour | The process works when there is no handoff |
| Transferred to tier 2, no return to the customer | 23% | About 47 h | Two queues, information gathered twice |
| Transferred to tier 2, with a request to the customer for more information | 23% | About 84 h | Four handoffs, two waits on the customer |

Three paths describe most of the volume. Transferred incidents take 66 h on average. The long tail comes from on-site interventions and collective incidents, which are not isolated in the data.

## 4. Waits and bottlenecks

| Transition | Share of cases affected | Average wait across all cases | Wait per case affected | Established or assumed cause |
| --- | --- | --- | --- | --- |
| Tier 1 to tier 2, first transfer | 46% | 6.9 h | 15 h | Single tier-2 queue, no priority by issue type |
| Tier 2 to tier 1, request for more information | 23% | 1.5 h | 6.5 h | Back into the tier-1 queue |
| Waiting for the customer's answer | 23% | 3.8 h | 16.5 h | The advisor calls back without knowing what the expert is looking for |
| Tier 1 to tier 2, information returned | 23% | 3.1 h | 13.5 h | The ticket goes back in line like a new ticket |
| Tier 2 to tier 1, before closure | 46% | 1.2 h | 2.6 h | Status change with no alert |
| Waiting for the customer's confirmation | 46%, mostly transferred cases | 1.8 h | About 3.9 h | The customer has heard nothing since the transfer |

Queues between tier 1 and tier 2 add up to 12.7 h, i.e. 41% of the lead time. Waiting on the customer accounts for 5.6 h, i.e. 18%.

## 5. Rework loops and compliance gaps

| Finding | Measurement | Source | Reading |
| --- | --- | --- | --- |
| Loop back to the customer for more information | 23% of incidents; 8.5 h out of the 31 h | Traces | The information was missing from the initial report |
| Reopening after closure | 14% of closed tickets | Traces | Restoration not verified, or underlying cause not addressed |
| Tier-1 checks redone at tier 2 | 41 of the 50 transferred tickets reviewed | Case file review | Handing over through a free-text comment loses the results |
| Ticket returning from the customer handled as a new ticket | 13.5 h per ticket affected | Traces | The queue ignores age |
| Collective incident not recognised by the ticketing system | Not measured | Observation | Monitoring sees it, the advisor does not |

## 6. Value sort

| No. | Step or wait | Duration | Category | Type of waste | Justification |
| --- | --- | --- | --- | --- | --- |
| 1 | Ticket opened | 0.1 h | Necessary but non-value-adding | — | A case file is needed; the customer gains nothing from it |
| 2 | Qualification | 0.2 h | Necessary but non-value-adding | — | Used to route the case |
| 3 | Information gathering and first diagnosis | 0.6 h | Necessary but non-value-adding | — | Forced by information being scattered across tools |
| 4 | Resolution at first contact, or writing up the transfer | 0.2 h | Value-adding | — | Counted in full: the two parts are not isolated |
| 5 | Rework and information gathered again at tier 2 | 2.4 h | Waste | Rework | Checks already done at tier 1 |
| 6 | In-depth diagnosis | 3.9 h | Value-adding | — | Moves restoration forward |
| 7 | Request to the customer for more information | 0.1 h | Waste | Rework | Information not gathered at the start |
| 8 | Remediation | 4.7 h | Value-adding | — | The outcome the customer expects |
| 9 | Verification, informing the customer, closure | 0.5 h | Value-adding | — | The customer knows the service is restored |
| — | Queues between tier 1 and tier 2 | 12.7 h | Waste | Waiting | No work during that time |
| — | Waiting on the customer | 5.6 h | Waste | Waiting | Reducible through complete, proactive information |
| **Total** | | **31.0 h** | | | |

**Flow efficiency**: 9.3 h of value-adding time out of 31 h, i.e. 30% at most. The necessary but non-value-adding share weighs 0.9 h, waste 20.8 h. Reopenings, 14% of closed tickets, are rework on top of this count.

## 7. Verdicts per segment

| Segment | Measured fact | Verdict | Value at stake | Next step |
| --- | --- | --- | --- | --- |
| Queues between tier 1 and tier 2 | 12.7 h, 41% of the lead time | Re-engineer | Largest lead-time item | Target process in lanes, Reinvent phase |
| Information gathered again at tier 2 | 2.4 h; 41 tickets out of 50 | Eliminate | Expert time freed up | Complete case file handed over from the outset |
| Writing up the transfer | Exists only because of the tiers | Eliminate | Low on lead time, high on quality | Disappears with the tiers |
| Request to the customer for more information | 23% of cases, 8.5 h | Re-engineer | More than a quarter of the lead time | Information gathered at the initial report |
| Qualification | 9% errors, free text | Agentify | Fewer misrouted tickets | “Qualification and routing” use case |
| Choice of lane | Written criteria | Automate | Zero routing delay | Entry rules, Reinvent phase |
| Information gathering and diagnosis, excluding rework | 4.5 h across 4 tools | Agentify | Core of the useful lead time | “Technical diagnosis” use case |
| Remediation of the recurring issue types | 12 issue types, 58% of incidents | Agentify, within an action catalogue | Resolution with no wait | “Autonomous resolution” use case |
| Verification of restoration | One check, one expected result | Automate | Reopenings avoided | Closure rule |
| Commercial gesture | Commits the company | Keep human | — | Advisor's decision |
| Front-door chatbot | Ticket opening weighs 0.1 h | Rejected | None | Answer to the initial request, argued at the steering committee |

**Value gained without AI**: removing the queues between tiers and the information-request loop targets the two largest lead-time items. It depends on the target process, not on an agent.
**Value expected from automation and agents**: quantified in the [business case](/templates/business-case) presented on 12 March.

## 8. What the diagnosis hands over to the build

| Item | Content |
| --- | --- |
| Case segmentation | 12 recurring issue types with documented resolution: 58% of incidents. The rest is split between rare issue types and complex cases. The basis for the lanes of the target process |
| Drawing the evaluation cases | Three proposed strata: the 12 recurring issue types, the long tail, the difficult cases identified by the experts. Collective incidents and repeat incidents to be over-represented. All drawn from the 12 months analysed |
| Baseline | Average lead time 31 h, first contact resolution 54%, reopening 14%, qualification error 9%, cost per ticket €41 |
| Applications and interfaces | 6 applications, 4 with an API. Three interfaces are missing: running a line test programmatically, searching a reliable knowledge base, executing a remote action within a controlled framework |
| What we do not build | The front-door chatbot; any tool to help write up transfers; a priority queue for tier 2 |

## 9. Limits and next steps

- The timestamps give the waits. The share of actual work in each step rests on three days of timing on a single site.
- The finding on checks done twice comes from 50 tickets from the Nantes site. To be confirmed on a second site before design.
- Collective incidents and on-site interventions are not isolated in the data: their weight in the long tail remains unknown.
- No result is produced per advisor or per expert. The analysis framework was validated by Élise Martin.
- The target system will have to emit an event for every status change, with the lane followed, so that this diagnosis can be rerun in production.
