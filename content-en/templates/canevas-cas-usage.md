---
id: "canevas-cas-usage"
titre: "Use case canvas"
resume: "One page per use case: the measured problem, the simplest solution that will do, the value against a baseline, the feasibility and the assumptions to clear. The raw material for prioritisation."
effort: "1 to 2 h per use case"
---

<!-- section: mode-emploi -->
## What it is for

The canvas describes a use case on one page, in the same form from one case to the next: same headings, same scoring scales. It forces you to write the problem before the solution, to quantify the value against a measured baseline and to name the rung of [the solution ladder](/frameworks/faut-il-un-agent). It feeds straight into the [prioritised portfolio](/templates/portefeuille-priorise).

## When to use it

In the [Target](/methode/cibler) phase, in the week after the [ideation workshop](/templates/atelier-ideation): one canvas per use case that came out of the workshop. For a case that is clearly out of scope, fill in sections 1, 3 and 7 only.

## How to fill it in

1. Start from the problem and how it is measured, with a front-line user. If there is no quantified baseline, go and get one before going further.
2. Describe the solution at the lowest rung that will do. Any rung 4 or 5 must be justified, and the rung below ruled out with an argument.
3. Quantify the value: one lever, one indicator, its baseline, its target.
4. Score each criterion of the mission's [value × feasibility grid](/frameworks/matrice-valeur-faisabilite), with a supporting fact.
5. Phrase the assumptions so they can be tested, and put a date on the next step.

## Quality criteria

- [ ] The problem is described without naming the solution and rests on a sourced measurement.
- [ ] The value has an indicator, a baseline and a target.
- [ ] The chosen rung is justified, and the rung below explicitly ruled out.
- [ ] Every score rests on a fact, not an opinion.
- [ ] Every assumption has a test, an owner and a deadline.
- [ ] The canvas fits on one page and names a business owner.

<!-- section: template -->
# Use case canvas — _[Name of the use case: an outcome, not a technology]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Version** | _[0.1]_ of {{date}} |
| **Business owner** | _[Name, job title: the person who will own the outcome]_ |
| **Author** | {{auteur}} |
| **Status** | _[Idea / Qualified / Selected / Deferred / Rejected]_ |

## 1. Problem

- **Observation**: _[What does not work today, as seen by the person who suffers from it. Do not mention the solution.]_
- **Measurement**: _[Figure, unit, period, source. Example: “7.1 h per ticket, analysis of 12 months of tickets”.]_
- **Main cause**: _[The cause the solution acts on]_
- **If we do nothing**: _[Consequence at 12 months]_

## 2. Users and beneficiaries

| Who | How many | What changes for them |
| --- | --- | --- |
| _[Direct user]_ | | |
| _[End beneficiary]_ | | |

## 3. Proposed solution

- **In one sentence**: _[Who or what does what, to produce what outcome]_
- **Rung of the solution ladder**: _[1 rule / 2 single model call / 3 workflow / 4 agent / 5 multi-agent system]_ — _[Justification in one sentence]_
- **Rung below ruled out because**: _[Factual argument, or “to be checked by a test” with the test]_
- **Autonomy level at start**: _[L1 to L4, and what the human validates]_
- **What the solution does not do**: _[Explicit exclusions]_

## 4. Value

| Lever | Indicator | Baseline (source) | Target |
| --- | --- | --- | --- |
| _[Cost / Lead time / Quality / Revenue / Risk / Experience]_ | | | |

**Reading the value**: _[Value specific to the case, or contribution to a domain objective. Do not add up gains already counted in another case.]_

## 5. Data and integrations

| Need | Source or application | Availability | Watch point |
| --- | --- | --- | --- |
| | | _[API / Export / Manual entry / Non-existent]_ | _[Quality, access rights, personal data]_ |

## 6. Risks

| Risk | Severity | Planned countermeasure |
| --- | --- | --- |
| | _[Low / Medium / High]_ | |

## 7. Scoring

| Criterion | Weight | Score (1 to 5) | Supporting fact |
| --- | --- | --- | --- |
| _[Value criterion 1]_ | _[%]_ | | |
| _[Value criterion 2]_ | | | |
| **Value** | 100% | **_[Weighted score]_** | |
| _[Feasibility criterion 1]_ | _[%]_ | | |
| _[Feasibility criterion 2]_ | | | |
| **Feasibility** | 100% | **_[Weighted score]_** | |

**Position in the matrix**: _[Quick win / Core or structural bet / To incubate / To reject]_

## 8. Assumptions to validate

| Assumption | Test that validates or invalidates it | Owner | Deadline |
| --- | --- | --- | --- |
| _[“We assume that…”]_ | | | |

## 9. Next step

- **Proposed decision**: _[Select / Defer until… / Reject, and why]_
- **Next action**: _[One action, one owner, one date]_

<!-- section: exemple -->
# Use case canvas — Automated technical diagnosis

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Version** | 1.0 of 3 March 2026 |
| **Business owner** | Sophie Lambert, Director of Business Customer Relations |
| **Author** | Hugo, FDE, with the two seconded tier-2 experts |
| **Status** | Qualified, put to the steering committee of 12 March 2026 |

## 1. Problem

- **Observation**: to understand an incident, the tier-1 advisor checks up to six applications, in an order that depends on what they find there. When they get nowhere, they pass tier 2 a ticket with no diagnosis, and the ticket waits.
- **Measurement**: information gathering and manual diagnosis account for 23% of the 31 h mean time to resolution (MTTR), i.e. 7.1 h per ticket. Waiting between tier 1 and tier 2 accounts for 41%, i.e. 12.7 h. Source: analysis of 12 months of tickets and three days of observation in Nantes.
- **Main cause**: the information exists but is scattered, and the diagnostic procedures sit in a knowledge base where 35% of the 2,300 articles are out of date.
- **If we do nothing**: MTTR stays at 31 h and SME churn at 11.5%, whatever effort goes into the other steps.

## 2. Users and beneficiaries

| Who | How many | What changes for them |
| --- | --- | --- |
| Tier-1 advisors | 190 | Receive a substantiated diagnosis instead of piecing it together across six applications |
| Tier-2 experts | 85 | Receive complete files; fewer escalations for lack of a diagnosis |
| SME customers | 38,000 | No longer repeat the same information; faster restoration |

## 3. Proposed solution

- **In one sentence**: as soon as a ticket is qualified as a “technical incident”, an agent queries monitoring, the line test, the inventory, known incidents and the knowledge base, then attaches to the ticket a diagnosis with its evidence and a recommended remediation.
- **Rung of the solution ladder**: 4, agent. The order of the checks depends on what monitoring and the line test reveal; the customer's description is free text.
- **Rung below ruled out because**: a fixed-step workflow would cover the simple issue types but would need more than ten branches for the 12 recurring issue types. To be checked during design: compare a workflow and an agent on the same annotated cases before settling the architecture.
- **Autonomy level at start**: shadow mode, then L3 read-only. The agent produces the diagnosis on its own; it executes no remediation.
- **What the solution does not do**: no action on the network, no contact with the customer, no diagnosis for key accounts or for security incidents.

## 4. Value

| Lever | Indicator | Baseline (source) | Target |
| --- | --- | --- | --- |
| Lead time | Information gathering and diagnosis time per ticket | 7.1 h (ticket analysis, 12 months) | Under 5 min on the 12 recurring issue types |
| Lead time | Waiting between tier 1 and tier 2 | 12.7 h (same source) | Contributes to the domain MTTR target: 12 h |
| Quality | Diagnosis accuracy | Not measured today | At least 90% agreement with the tier-2 expert |
| Cost | Cost per ticket | €41 (management control) | Contributes to the domain target: €26 |

**Reading the value**: the case has no stand-alone value. It is the precondition for autonomous resolution of the recurring issue types and removes the leading cause of escalation. Its value is counted once only, in the domain business case.

## 5. Data and integrations

| Need | Source or application | Availability | Watch point |
| --- | --- | --- | --- |
| Service status and alarms | Network monitoring | To be confirmed by the data and IT systems review | Holding up under load at peak hours |
| Sync and throughput test | Line test | To be confirmed | Possible micro-outage during the test: rule to be set for the customer's business hours |
| Customer's equipment and plans | Asset inventory | To be confirmed | Data freshness after a plan change |
| Ongoing collective incidents | Network monitoring | To be confirmed | A collective incident must take precedence over any other hypothesis |
| Diagnostic procedures | Knowledge base | Search to be built | 35% of articles out of date: review of the articles for the 12 issue types as a prerequisite |
| Ticket and customer history | CRM and ticketing | To be confirmed | Contact's identity and site address: masking to be validated with Élise Martin (DPO) |

Four of the domain's six applications expose an API and there is no event bus. Missing access is being worked through with the seconded IT architect in the [data and IT systems review](/templates/revue-donnees-si).

## 6. Risks

| Risk | Severity | Planned countermeasure |
| --- | --- | --- |
| Wrong diagnosis presented with confidence | High | Every cause cites at least one check result; confidence level displayed; sample reviewed by the tier-2 experts |
| Line test run while the customer is working | Medium | Human approval during the customer's business hours |
| Malicious instruction in the ticket description | Medium | Customer text handled as data; adversarial set before any entry into service |
| Out-of-date procedure followed by the agent | Medium | Search restricted to articles validated in the last 12 months |

## 7. Scoring

| Criterion | Weight | Score (1 to 5) | Supporting fact |
| --- | --- | --- | --- |
| Resolution time | 30% | 5 | Acts directly on 23% of MTTR, and on part of the 41% waiting between tiers |
| Cost per ticket | 30% | 5 | Removes manual information gathering on 62% of tickets (technical incidents) |
| Customer experience and retention | 20% | 3 | Indirect effect: the customer does not see the diagnosis, they see the lead time |
| Knock-on effect | 20% | 5 | Prerequisite for autonomous resolution and for the tier-2 expert's assistant |
| **Value** | 100% | **4.6** | |
| Data and knowledge | 30% | 3 | Knowledge base to be cleaned up on the 12 issue types |
| IT integration | 30% | 3 | Two applications out of six without an API, no event bus |
| Risk control | 20% | 5 | Read-only: an error can be caught before any action |
| Acceptability and change effort | 20% | 4 | Tier-2 experts asking for it; tier-1 advisors to be reassured about their role |
| **Feasibility** | 100% | **3.6** | |

**Position in the matrix**: high value, medium feasibility. Core of the system.

## 8. Assumptions to validate

| Assumption | Test that validates or invalidates it | Owner | Deadline |
| --- | --- | --- | --- |
| An accuracy of at least 90% is achievable on the 12 recurring issue types | First set of 100 cases annotated by the tier-2 experts on 3 issue types, replayed by a prototype | Inès, FDE | 27 March 2026 |
| The articles for the 12 issue types can be reviewed in under six weeks | Timed review of the articles for two issue types | Sophie Lambert | 20 March 2026 |
| Monitoring can handle the additional queries at peak hours | Load test with the IT department | Karim Haddad | 3 April 2026 |
| Advisors trust a diagnosis they did not build themselves | Ten diagnoses presented blind to six advisors in Nantes | Nadia Cherif | 27 March 2026 |

## 9. Next step

- **Proposed decision**: select. The case carries the domain's value and comes before autonomous resolution in the roadmap.
- **Next action**: start annotating the first 100 cases during the Reinvent phase, without waiting for design. Inès and the two tier-2 experts, by 27 March 2026.
