---
id: "carte-opportunites"
titre: "AI opportunity map"
resume: "The overview of a domain's opportunities, link by link: measured pain points, opportunities, rung of solution considered, estimated value and prerequisites. It prepares the detailed scoring and avoids scoring ideas in isolation."
effort: "1 to 2 days, including a 3-hour workshop"
---

<!-- section: mode-emploi -->
## What it is for

Scoring fifteen use cases one by one means losing sight of the flow. The map first lays out the domain's [value chain](/frameworks/chaine-de-valeur) or journey, places on each link the pain points **measured** during the diagnosis, then the opportunities that address them. You can then see where the value is concentrated, which opportunities reinforce each other and which links are left without an answer. It is the direct application of [the domain approach](/frameworks/approche-par-domaine).

## When to use it

At the start of targeting, after the diagnosis has been validated and before the [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite). The map feeds the [use case canvases](/templates/canevas-cas-usage) and the [prioritised portfolio](/templates/portefeuille-priorise).

## How to fill it in

1. Break the journey into 5 to 8 links, from the trigger to the customer outcome.
2. For each link, carry over the quantified pain points from the diagnosis, with their source. No figure, no pain point.
3. Place the opportunities that came out of the interviews and the [ideation workshop](/templates/atelier-ideation).
4. For each one, choose the lowest rung that suffices, using [the decision tree](/frameworks/faut-il-un-agent).
5. Estimate the value as an order of magnitude, naming the mechanism.
6. Read the overview: concentrations, synergies, orphan links.

## Quality criteria

- [ ] Every pain point carries a figure and a source from the diagnosis.
- [ ] Every opportunity is tied to a measured pain point.
- [ ] The rung considered is justified; non-AI solutions appear on the map.
- [ ] Value is expressed as a mechanism, not a promise.
- [ ] The overview names the synergies and the links with no answer.

<!-- section: template -->
# AI opportunity map — {{client}}, {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Sources** | _[Diagnosis, interviews, data analysis, field observation, workshop]_ |

## 1. Scope

- **Domain and expected outcome**: _[The customer outcome the domain produces, in one sentence]_
- **Included**: _[Segments, flows, channels]_
- **Excluded**: _[What is not mapped, and why]_
- **Baseline**: _[The domain's starting indicators: volumes, lead times, quality, costs]_

## 2. Links and measured pain points

| Link | What happens there | Measured pain point | Value | Source |
| --- | --- | --- | --- | --- |
| M1 _[Trigger]_ | | _[Indicator]_ | _[Figure]_ | _[Analysis, observation, interview]_ |
| M2 | | | | |
| M3 | | | | |
| M4 | | | | |
| M5 | | | | |
| M6 _[Outcome]_ | | | | |

## 3. Opportunity map

**Rungs**: 1 rule or automation; 2 single model call; 3 workflow; 4 agent; 5 multi-agent system.

| No. | Link | Opportunity | Pain point addressed | Rung considered | Estimated value (mechanism and order of magnitude) | Prerequisites | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| O1 | | _[Verb + object + beneficiary]_ | | _[1 to 5, justification]_ | _[E.g.: cuts the wait between tiers, by around x h]_ | _[Data, API, decision, agreement]_ | _[High / Medium / Low]_ |
| O2 | | | | | | | |

## 4. Overview

| Link | Weight of the pain point | Opportunities | Estimated cumulative value | Reading |
| --- | --- | --- | --- | --- |
| M1 | _[Share of lead time, cost or defects]_ | _[O1, O4]_ | _[High / Medium / Low]_ | |

- **Concentration**: _[Where most of the value lies]_
- **Synergies**: _[Opportunities that share data, tools or flows and reinforce each other]_
- **Orphan links**: _[Major pain points with no credible opportunity]_
- **Non-AI solutions**: _[What can be fixed by a rule, a process change or a policy change]_

## 5. Next steps

| Opportunity | Decision | Rationale | Next step |
| --- | --- | --- | --- |
| | _[To be scored / Merged with… / Out of scope / Dropped]_ | | _[Use case canvas, workshop, additional measurement]_ |

<!-- section: exemple -->
# AI opportunity map — Voxalis, Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.1 of 13 March 2026 (version 1.0 of 26 February, updated after scoring) |
| **Author** | Hugo, FDE strategy and product |
| **Sources** | Diagnosis approved by the steering committee, 22 interviews, 3 days of observation in Nantes, 12 months of tickets, ideation workshop of 24 February |

## 1. Scope

- **Domain and expected outcome**: an SME customer back up and running, and kept informed.
- **Included**: technical incidents in the SME segment (62% of the 420,000 annual tickets, i.e. around 260,000), all channels.
- **Excluded from scoring**: change requests (23%) and complaints and billing (15%), kept on the map for later; key accounts.
- **Baseline**: MTTR 31 h, FCR 54%, reopen rate 14%, €41 per ticket, NPS +8, SME churn 11.5%.

## 2. Links and measured pain points

| Link | What happens there | Measured pain point | Value | Source |
| --- | --- | --- | --- | --- |
| M1 Reporting | Call, email or customer portal; ticket created by tier 1 | Customer waiting, often because information was not requested at first contact | 18% of MTTR, i.e. 5.6 h | Timestamps, 12 months |
| M2 Qualification and routing | Choice of issue type and team | Manual qualification error | 9% of tickets | Re-check of 1,000 tickets by tier-2 experts |
| M3 Diagnosis | Gathering data across tools, tests, escalation to tier 2 | Information gathering and manual diagnosis across 6 tools | 23% of MTTR, i.e. 7.1 h | Timestamps, observation |
| M3 Diagnosis | Same | Waiting between tier 1 and tier 2 | 41% of MTTR, i.e. 12.7 h | Timestamps |
| M4 Resolution | Network action, configuration, field intervention | Actual handling of issue types that are nonetheless documented | 18% of MTTR; 58% of incidents fall into 12 issue types | Pareto of closure reasons |
| M5 Customer information | Follow-ups, status, closure | Customer not informed, inbound callbacks | Callbacks not tracked: to be measured | Tier-1 interviews |
| M6 Closure and capitalisation | Check, knowledge update | Reopening; out-of-date knowledge base | 14%; 35% of the 2,300 articles | Ticketing; sample review |

## 3. Opportunity map

| No. | Link | Opportunity | Pain point addressed | Rung considered | Estimated value (mechanism and order of magnitude) | Prerequisites | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| O1 | M2 | Qualify and route tickets automatically | 9% error rate, misrouting | 2: single model call with structured output; CRM enrichment is done by the Orchestrator | Removes part of the reassignments; prerequisite for the other opportunities | CRM API, 12 months of annotated tickets | High |
| O2 | M3 | Automate technical diagnosis | 7.1 h of information gathering and part of the 12.7 h waiting for tier 2 | 4: the diagnostic path varies with the tool results | The biggest lever on MTTR, several hours per incident | Monitoring, line test and inventory APIs; agreement of the Network Department | Medium |
| O3 | M4 | Resolve the 12 recurring issue types end to end | 58% of incidents handled manually | 4 to 5: combines O1, O2 and a network action | Removes waiting and handling on the lane concerned; main lever on cost per ticket | Catalogue of remediation actions, controlled write permissions | Medium |
| O4 | M5 | Keep the customer informed proactively at every step | Customer waiting, inbound callbacks | 3: messages triggered by status changes | Reduces callbacks and customer waiting; effect on satisfaction | Ticketing status events, approved message templates | High |
| O5 | M3 | Assist the tier-2 expert: case search and summary | Time for tier 2 to take over the case | 3: search then summary | Tier-2 time saved on expert cases | Read access to CRM and knowledge base | High |
| O6 | Upstream | Detect faults before the customer calls | Avoidable incidents | Outside the agent ladder: predictive model on monitoring data | Potentially high, cannot be quantified without reliable history | 2 years of monitoring history, currently incomplete | Low |
| O7 | M1 | First-line voicebot | Wait to get through | 4 | Low on MTTR: the delay is not in answering the call | Voice platform, overhaul of the IVR | Low |
| O8 | M5 | Generate credit notes automatically | Delay on commercial gestures | 3 | Low; financial risk | Compensation rules, management control | Low |
| O9 | M6 | Propose knowledge base updates from closed cases | 35% of articles out of date | 3 | Indirect: a quality condition for O2 and O3 | Named knowledge base owner | Medium |
| O10 | M6 | Automatically check the quality of closed cases | 14% reopen rate | 2: one model call per case, fixed grid | Early detection of fragile closures | Tier-2 experts' review grid | Medium |
| O11 | M1 | Guide reporting in the customer portal (dynamic questions) | Missing information at first contact | 2 | Medium on customer waiting | Customer portal overhaul under way | Medium |
| O12 | M1 | Summarise calls automatically | Typing up descriptions | 2 | Low: already tested as a POC, no measured effect | Call recording, consent | Medium |
| O13 | M4 | Optimise scheduling of on-site interventions | Intervention lead times | 1: rules and optimisation | Low within scope: fewer than 10% of incidents require a site visit | Field service provider's data | Low |
| O14 | Out of scope | Sort and pre-process complaints and billing | 15% of ticket volume | 3 | To be assessed in a second phase | Access to billing | Low |

## 4. Overview

| Link | Weight of the pain point | Opportunities | Estimated cumulative value | Reading |
| --- | --- | --- | --- | --- |
| M1 Reporting | 18% of MTTR, shared with M5 | O7, O11, O12 | Low | The delay is not in answering the call: a voicebot does not address the problem |
| M2 Qualification | 9% errors | O1 | Medium, but a condition for everything else | First link to address |
| M3 Diagnosis | 64% of MTTR (41% + 23%) | O2, O5 | High | Core of the value |
| M4 Resolution | 18% of MTTR, 58% of incidents concentrated | O3, O13 | High | Structural bet, depends on O1 and O2 |
| M5 Information | 18% of MTTR, shared with M1 | O4, O8 | Medium | Effect mainly on satisfaction and callbacks |
| M6 Closure | 14% reopen rate, 35% of articles out of date | O9, O10 | Medium, indirect | The system's quality loop |

- **Concentration**: M3 and M4 carry most of the value. The initial request (a chatbot, link M1) targeted the link that creates the least value.
- **Synergies**: O1, O2, O3 and O4 share the same ticket flow and the same tools; together, they form a single system rather than four projects. O9 and O10 form a quality loop brought together in a single agent.
- **Orphan links**: inbound callbacks (M5) are not measured; measurement launched in W8.
- **Non-AI solutions**: make three fields mandatory at reporting; set a maximum tier-2 pick-up time; name a knowledge base owner.

## 5. Next steps

Decisions taken after detailed scoring, settled by the steering committee on 12 March 2026.

| Opportunity | Decision | Rationale | Next step |
| --- | --- | --- | --- |
| O1 | Kept (4.2; 4.5) | Quick win | Canvas, then design |
| O2 | Kept (4.6; 3.6) | Core of the system | Canvas, then design |
| O3 | Kept (4.8; 3.0) | Structural bet | Canvas; low-risk action catalogue |
| O4 | Kept (3.6; 4.2) | Quick win | Canvas, then design |
| O5 | Kept (3.4; 4.4) | Quick win | Canvas, then design |
| O6 | Deferred (4.4; 2.0) | Insufficient data | Plan to collect monitoring history |
| O7 | Dropped (3.0; 2.4) | Does not address the cause of the delay | None |
| O8 | Dropped (2.8; 2.6) | Financial risk | None |
| O9, O10 | Merged | Folded into the mission of a quality control agent within the system | Taken up in design |
| O11 | Deferred | Depends on the customer portal overhaul | Requirements passed to the overhaul project |
| O12 | Dropped | Low value, already tested | None |
| O13 | Out of scope | Low volume, external provider | None |
| O14 | Out of scope | Outside the incident segment | Second phase |
