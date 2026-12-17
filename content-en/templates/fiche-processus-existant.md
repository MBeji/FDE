---
id: "fiche-processus-existant"
titre: "As-is process sheet"
resume: "The measured description of a process as it actually runs: steps, actors, tools, handling and waiting times, handoffs, pain points and exceptions. The baseline against which the target will be measured."
effort: "2 days per process, after interviews and observation"
---

<!-- section: mode-emploi -->
## What it is for

The sheet pins down what really happens between the trigger and the outcome: who does what, with which tool, in how much time, and where the case waits. It answers one question: where does the time go? Once signed, it becomes the mission's baseline and the starting point of the [target process](/templates/processus-cible-ai-native).

## When to use it

In the [Diagnose](/methode/diagnostiquer) phase, once the logs are extracted and the observation done. One sheet per process in scope. The method is described in [Mapping and measuring the as-is process](/frameworks/cartographie-processus).

## How to fill it in

1. Bound the process with SIPOC: trigger, end, unit of work.
2. List the real steps, not those in the procedure. Five to ten are enough.
3. Separate handling time from waiting time, averaged over all cases, with the share of cases each step applies to.
4. Describe each handoff: what is passed on, what gets lost.
5. Check that the step times add up to the total lead time. If not, a step or a wait is missing.
6. Write “not measured” rather than an estimate.
7. Have the front line correct it, then have it signed by the process owner and finance.

## Quality criteria

- [ ] The clock has a defined start and end, and a source.
- [ ] The step times add up to the end-to-end lead time.
- [ ] Every figure carries its source: logs, observation or statement.
- [ ] Every handoff says what gets lost.
- [ ] Exceptions are listed with their frequency, even approximate.
- [ ] Operational staff have reviewed and corrected the sheet.

<!-- section: template -->
# As-is process sheet — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Process** | _[Name of the process, phrased from trigger to outcome]_ |
| **Process owner** | _[Name, role]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |
| **Sources** | _[Logs: period and volume. Observation: place and duration. Interviews: number]_ |
| **Validation** | _[Who reviewed it in the field. Who signs off the baseline, and on what date]_ |

## In short

_[Three quantified findings, conclusion first. These are what the committee will remember.]_

1.
2.
3.

## 1. Process identity

| Item | Content |
| --- | --- |
| Expected outcome | _[From the point of view of whoever receives it]_ |
| Trigger | _[The event that starts the clock]_ |
| End | _[The event that stops the clock]_ |
| Unit of work | _[A file, a ticket, an order]_ |
| Annual volume | |
| End-to-end lead time | _[Mean, and median if available. Specify: clock hours or business hours]_ |
| Key figures | _[Number of steps, handoffs, tools]_ |

## 2. SIPOC

| Suppliers | Inputs | Process | Outputs | Customers |
| --- | --- | --- | --- | --- |
| _[Who supplies]_ | _[What comes in]_ | _[5 to 7 macro-steps]_ | _[What comes out]_ | _[Who receives]_ |

## 3. Steps

_[Handling time: the time during which an actor has the case in hand. Waiting time: the time during which the case does not move, queued before the step or waiting on a third party. Both as elapsed time, averaged over all cases. Workload, in minutes actually spent, is measured separately for the cost calculation.]_

| No. | Step | Actor | Tools | Share of cases and annual volume | Handling time | Waiting time | Error or rework rate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | |
| 2 | | | | | | | |
| **Total** | | | | | | | |

## 4. Handoffs

| No. | From, to | Share of cases | What is passed on | Means of transmission | Average wait | What gets lost |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | _[Queue, message, call, meeting]_ | | _[Information, priority, context]_ |

## 5. Lead time breakdown

| Item | Steps or handoffs concerned | Duration | Share of lead time |
| --- | --- | --- | --- |
| Actual handling | | | |
| Information gathering | | | |
| Internal waiting (queues, handoffs) | | | |
| External waiting (customer, third parties) | | | |
| **Total** | | | 100% |

**Reading**: _[What the breakdown changes in our understanding of the problem. Segment if the mean blends different populations.]_

## 6. Pain points

| Pain point | Steps | Who suffers it | Frequency | Measured effect | Evidence |
| --- | --- | --- | --- | --- | --- |
| | | | | | _[Logs / Observation / Interviews]_ |

## 7. Exceptions and variants

| Case | Frequency | Current handling | Point of attention for the target |
| --- | --- | --- | --- |
| | _[Quantified, or “not measured”]_ | | |

## 8. Data produced and consumed

| Data | Steps | Produced or consumed | System | Observed quality | Access |
| --- | --- | --- | --- | --- | --- |
| | | | | | _[API, export, screen only]_ |

## 9. Indicators

| Indicator | Definition | Baseline value | Source | Reliability |
| --- | --- | --- | --- | --- |
| | | | | _[Good / Fair / Poor, and why]_ |

## 10. Limits of the measurement

_[What the sheet does not measure, what rests on a sample, what remains to be confirmed and by whom.]_

<!-- section: exemple -->
# As-is process sheet — Voxalis

| | |
| --- | --- |
| **Mission** | Reinventing Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Process** | Handling an SME technical incident, from report to confirmed restoration |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **Version** | 1.2 of 18 February 2026 |
| **Author** | Hugo, FDE, with Léo and the two seconded tier-2 experts |
| **Sources** | 12 months of tickets with timestamped status changes. 3 days of observation on the Nantes site, 3 to 5 February. 22 interviews |
| **Validation** | Reviewed by the seconded tier-2 experts and played back to the Nantes site on 17 February. Baseline submitted for signature by Sophie Lambert and Julien Faure at gate G1 on 19 February |

## In short

1. **Of the 31 h average lead time, only 18% is handling.** Waiting between tier 1 and tier 2 accounts for 41%, manual gathering and diagnosis for 23%, waiting on the customer for 18%.
2. **The mean hides two populations.** An incident resolved at first contact (54%) is closed in under an hour. An incident transferred to tier 2 (46%) takes 66 h on average, nearly three days.
3. **Information gathering is done twice.** The file reaches tier 2 incomplete, and tier 2 redoes tier 1's checks: observed on 41 of the 50 transferred tickets reviewed.

## 1. Process identity

| Item | Content |
| --- | --- |
| Expected outcome | The customer's service is restored and the customer knows it |
| Trigger | An SME customer reports an incident; the clock starts when the ticket is opened |
| End | Ticket closed after restoration is confirmed |
| Unit of work | One technical incident |
| Annual volume | About 260,000 incidents, i.e. 62% of the domain's 420,000 tickets |
| End-to-end lead time | 31 h on average, in clock hours, nights and weekends included |
| Key figures | 9 steps, 4 handoffs, 6 tools |

## 2. SIPOC

| Suppliers | Inputs | Process | Outputs | Customers |
| --- | --- | --- | --- | --- |
| SME customer | Report: service affected, symptoms | Open and qualify | Service restored | SME customer |
| IT department | Contract, installed base, account status | Gather and diagnose at tier 1 | Customer informed of the restoration | Business Market account manager |
| Network Department | Service status, alarms, line test result | Resolve at tier 1 or transfer | Ticket closed and documented | Customer Relations Department, for its indicators |
| Customer Relations | Knowledge base procedures | Diagnose and remediate at tier 2 | On-site intervention request, where needed | Back office |
| | | Check, inform, close | Collective incident report | Network Department |

## 3. Steps

Times are elapsed times, in hours, averaged over all incidents: a step that only applies to 46% of incidents counts for 46% of its own duration. Handling time is the time during which the ticket is in progress with an actor, who works several files at once; it is not their workload. Sources: status timestamps, adjusted against the timings taken during observation.

```mermaid
flowchart LR
  E1["1. Ticket opening - tier 1"] --> E2["2. Qualification - tier 1"]
  E2 --> E3["3. Gathering and first diagnosis - tier 1"]
  E3 --> E4["4. Resolution or transfer - tier 1"]
  E4 -->|Resolved at first contact| E9["9. Check and closure - tier 1"]
  E4 -->|Handoff 1| E5["5. Pick-up and new gathering - tier 2"]
  E5 --> E6["6. In-depth diagnosis - tier 2"]
  E6 -->|Handoff 2| E7["7. Follow-up with the customer - tier 1"]
  E7 -->|Handoff 3| E8["8. Remediation - tier 2"]
  E6 --> E8
  E8 -->|Handoff 4| E9
```

| No. | Step | Actor | Tools | Share of incidents and annual volume | Handling time | Waiting time | Error or rework rate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Receiving the report and opening the ticket | Tier-1 advisor | CRM and ticketing | 100%, 260,000 | 0.1 h | — | Not measured: duplicate tickets for the same incident |
| 2 | Qualification: customer, service, issue type, urgency, account status | Tier-1 advisor | CRM and ticketing, asset inventory, billing | 100%, 260,000 | 0.2 h | — | 9% qualification errors |
| 3 | Information gathering and first diagnosis | Tier-1 advisor | Network monitoring, line testing, asset inventory, knowledge base | 100%, 260,000 | 0.6 h | — | Not measured: test results copied into the ticket by hand |
| 4 | Resolution at first contact, or writing up the transfer | Tier-1 advisor | CRM and ticketing, line testing | 100%, 260,000 | 0.2 h | — | Incomplete transfer file: at least one check redone at tier 2 on 41 of the 50 tickets reviewed |
| 5 | Pick-up by tier 2 and new gathering | Tier-2 expert | Network monitoring, line testing, asset inventory | 46%, 120,000 | 2.4 h | 6.9 h in the tier-2 queue (handoff 1) | See step 4 |
| 6 | In-depth diagnosis | Tier-2 expert | Network monitoring, line testing, knowledge base | 46%, 120,000 | 3.9 h | — | Not measured |
| 7 | Follow-up with the customer: missing information, manipulation, time slot | Tier-1 advisor | CRM and ticketing | 23%, 60,000 | 0.1 h | 1.5 h in the tier-1 queue (handoff 2), then 3.8 h waiting on the customer | Not measured: number of call-back attempts |
| 8 | Remediation: remote action, or intervention request | Tier-2 expert | Network monitoring, CRM and ticketing | 46%, 120,000 | 4.7 h | 3.1 h in the tier-2 queue on return from the follow-up (handoff 3) | Not measured |
| 9 | Checking restoration, informing the customer and closing | Tier-1 advisor | CRM and ticketing, line testing | 100%, 260,000 | 0.5 h | 1.2 h in the tier-1 queue (handoff 4), then 1.8 h waiting on the customer | 14% reopened |
| **Total** | | | 6 tools | | **12.7 h** | **18.3 h** | **31.0 h end to end** |

## 4. Handoffs

| No. | From, to | Share of incidents | What is passed on | Means of transmission | Average wait | What gets lost |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tier 1 to tier 2 | 46% | The ticket, with a free-text comment | Reassignment to the tier-2 queue, with no spoken exchange | 6.9 h, i.e. 15 h per transferred ticket | The results of the checks already done, what the customer was told |
| 2 | Tier 2 to tier 1 | 23% | A request for more information | Comment in the ticket, back to the tier-1 queue | 1.5 h, i.e. 6.5 h per ticket concerned | The expert's reasoning: the advisor calls the customer back without knowing what is being looked for |
| 3 | Tier 1 to tier 2 | 23% | The customer's answer | Back to the tier-2 queue, ranked as a new ticket | 3.1 h, i.e. 13.5 h per ticket concerned | The ticket's age |
| 4 | Tier 2 to tier 1 | 46% | The action taken, to be confirmed with the customer | Status change | 1.2 h, i.e. 2.6 h per transferred ticket | Nothing, but the customer has heard nothing since the transfer |
| **Total** | | | | | **12.7 h** | |

All four handoffs take place between tier 1 and tier 2, in both directions. None involves a spoken exchange.

## 5. Lead time breakdown

| Item | Steps or handoffs concerned | Duration | Share of lead time |
| --- | --- | --- | --- |
| Waiting between tier 1 and tier 2 | Handoffs 1 to 4 | 12.7 h | 41% |
| Information gathering and manual diagnosis across 6 tools | Steps 2, 3, 5 and 6 | 7.1 h | 23% |
| Waiting on the customer | Steps 7 and 9 | 5.6 h | 18% |
| Actual handling | Steps 1, 4, 7, 8 and 9 | 5.6 h | 18% |
| **Total** | | **31.0 h** | **100%** |

**Reading**

- Speeding up handling can only act on 18% of the lead time. The first two items, 64% of the lead time, stem from the tiered organisation and from information scattered across six tools.
- The 31 h mean describes no real customer. The 54% of incidents resolved at first contact are closed in under an hour; the 46% transferred carry almost all of the lead time, at 66 h on average.
- The flow is concentrated: 58% of incidents fall into 12 recurring issue types whose resolution is documented.
- The hypothesis set out on 14 January is confirmed. Opening the ticket takes 0.1 h: the initial chatbot request targeted the only point in the process with no time to gain.

## 6. Pain points

| Pain point | Steps | Who suffers it | Frequency | Measured effect | Evidence |
| --- | --- | --- | --- | --- | --- |
| The file reaches tier 2 incomplete, and tier 2 redoes the checks | 4 and 5 | Tier-2 expert, customer | 41 of the 50 transferred tickets reviewed | 2.4 h of new gathering on average | Ticket review with a tier-2 expert |
| Six unconnected applications, results copied by hand | 2, 3, 5 and 6 | Tier-1 advisor, tier-2 expert | Every incident | 7.1 h of gathering and diagnosis | Observation |
| After the transfer, the advisor no longer knows where the ticket stands | 5 to 8 | Tier-1 advisor, customer | Every transfer | The customer calls back and gets no answer; not quantified, as call-backs are not linked to tickets | Observation, interviews |
| A ticket returning from a follow-up rejoins the queue with no priority | 7 and 8 | Customer | 23% of incidents | 13.5 h of waiting on return, per ticket concerned | Logs |
| The knowledge base cannot be trusted | 3 and 6 | Mainly tier-1 advisors | 35% of the 2,300 articles are out of date | Personal crib sheets, precautionary transfers | Knowledge base audit, observation |
| The customer is only informed at closure | 5 to 9 | Customer | Every transfer | Satisfaction of 3.6 out of 5, 14% reopened | Surveys, logs |
| A collective incident is handled ticket by ticket | 3 and 6 | Tier-1 advisor, tier-2 expert | Not measured | Needless individual diagnoses during an area outage | Observation: no event links monitoring to ticketing |

## 7. Exceptions and variants

| Case | Frequency | Current handling | Point of attention for the target |
| --- | --- | --- | --- |
| Collective incident across an area | Not measured | Monitoring detects it, ticketing ignores it: each advisor discovers it alone | A known collective incident must take precedence over any individual diagnosis |
| On-site intervention or equipment swap | Not isolated in the data | Tier 2 raises a request to the back office, which schedules it | Long lead times, counted within remediation (step 8); outside the mission's scope |
| Account suspended for non-payment | Rare | Detected at qualification through billing, sent to collections | Not a technical incident: take it out of the flow at qualification |
| Line test during the customer's business hours | Frequent during the day | The advisor warns the customer; the test causes a micro-outage | Explicit rule to set for the customer's business hours |
| Suspected security incident | Rare | Escalated to the CISO, outside the process | Keep outside any automated handling |
| Reopening | 14% of closed tickets | Back into the tier-1 queue, with no systematic review of the history | Link the reopened ticket to its original file |
| Request for a commercial gesture after a long incident | Not measured | Back office, manual approval | Decision reserved for humans |

## 8. Data produced and consumed

| Data | Steps | Produced or consumed | System | Observed quality | Access |
| --- | --- | --- | --- | --- | --- |
| Ticket: issue type, description, timestamped statuses | 1 to 9 | Produced | CRM and ticketing | Reliable timestamps; wrong issue type in 9% of cases; free-text description | API |
| Customer's contract, installed base and offers | 2, 3 and 5 | Consumed | Asset inventory | Discrepancies with the field reported by the experts, not measured | API |
| Account status | 2 | Consumed | Billing | Reliable | API |
| Service status and alarms | 3, 5, 6 and 8 | Consumed | Network monitoring | Reliable, real time | API |
| Line test result | 3, 5, 6 and 9 | Produced, then copied | Line testing | Not kept by the tool; copied into the ticket by hand | Screen only |
| Diagnostic and resolution procedures | 3 and 6 | Consumed | Knowledge base | 35% of the 2,300 articles out of date | Screen only, export possible |
| Resolution report | 8 and 9 | Produced | CRM and ticketing | Free text, often one line | API |

## 9. Indicators

| Indicator | Definition | Baseline value | Source | Reliability |
| --- | --- | --- | --- | --- |
| Mean time to resolution (MTTR) | From opening to closure, in clock hours | 31 h | Ticketing | Good |
| First contact resolution (FCR) | Incidents closed with no transfer or call-back | 54% | Ticketing | Good |
| Reopen rate | Tickets reopened after closure | 14% | Ticketing | Good |
| Qualification error | Issue type corrected during handling | 9% | Ticketing, checked on a sample with the tier-2 experts | Fair |
| Issue type concentration | Share of incidents in the top 12 issue types | 58% | Ticketing | Good after issue types were corrected |
| Customer satisfaction | Score out of 5 in the post-closure survey | 3.6 | Surveys | Fair: not all customers respond |
| Fully loaded cost per ticket | Cost of the domain divided by the 420,000 tickets, all types combined | €41 | Management control | Good for the mean; no cost per tier or per issue type |

## 10. Limits of the measurement

- Timestamps give the waits. The split between gathering and handling rests on three days of timings on a single site.
- Workload per step, in minutes actually spent, is not measured here. It is measured with management control, for the cost per path expected in W8.
- Customer call-backs are not linked to tickets: their volume remains unknown.
- The finding on the 50 reviewed tickets comes from the Nantes site alone. It needs confirming on a second site before design.
- Rates marked “not measured” stay that way until data supports them: no estimate has been substituted.
