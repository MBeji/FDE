---
id: "fiche-agent"
titre: "Agent sheet"
resume: "The full specification of an agent: mission, scope, tools, autonomy, guardrails and evaluation criteria. The contract between the business, engineering and operations."
effort: "3 to 4 h per agent"
---

<!-- section: mode-emploi -->
## What it is for

The agent sheet describes an agent the way you would describe a job: what it must achieve, with what means, within what limits and how its work is judged. It is written **before** the system prompt and is the single reference for the business (which validates the mission and the limits), engineering (which implements), security (which validates access rights) and operations (which runs it).

## When to use it

As soon as a use case is placed on rung 4 or 5 of [the solution ladder](/frameworks/faut-il-un-agent). One sheet per agent. In a multi-agent system, the sheets complement the [architecture dossier](/templates/dossier-architecture-multi-agents), which describes the interactions.

## How to fill it in

1. Start with the mission and the success criteria, with the business owner. If the mission does not fit in one sentence, the agent is too broad.
2. List what the agent does not do. This section prevents most incidents.
3. Describe each tool with its risk level. Every tool that writes must have an explicit approval rule.
4. Set the autonomy level tool by tool, not globally.
5. Finish with the failure modes: for each one, how it is detected and what happens.

The [Agent Designer](/outils/agent-designer) tool generates this sheet from a guided form.

## Quality criteria

- [ ] The mission fits in one sentence and names an outcome, not an activity.
- [ ] The success criteria are measurable and tied to a business indicator.
- [ ] Every tool has an owner, a risk level and an approval rule.
- [ ] The conditions for escalation to a human are explicit and testable.
- [ ] Every failure mode has a detection and a countermeasure.
- [ ] A named business owner is accountable for the agent.

<!-- section: template -->
# Agent sheet — _[Agent name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **System** | _[Name of the system the agent belongs to]_ |
| **Version** | _[0.1]_ of {{date}} |
| **Business owner** | _[Name, job title: accountable for the agent's results]_ |
| **Technical lead** | _[Name, job title]_ |
| **Author** | {{auteur}} |

## 1. Mission

**In one sentence**: _[Action verb + outcome produced + for whom. Example: “Establish the technical diagnosis of an incident so that the case is resolved without back-and-forth.”]_

**Expected outcome**: _[What exists once the agent has finished: a diagnosis, a decision, a document, an executed action]_

**Success criteria**

| Criterion | Measure | Target |
| --- | --- | --- |
| _[Quality]_ | _[How it is measured]_ | _[Threshold]_ |
| _[Lead time]_ | | |
| _[Cost]_ | | |

## 2. Scope

**The agent does**: _[List of tasks covered]_

**The agent does not do**: _[Explicit list: excluded tasks, decisions reserved for humans, excluded populations or cases]_

**Triggers**: _[Event, user request, call from another agent, schedule]_

**Users and counterparts**: _[Who talks to it, who receives its outputs]_

## 3. Inputs and outputs

| | Content | Format | Source or recipient |
| --- | --- | --- | --- |
| **Inputs** | | | |
| **Outputs** | | | |

## 4. Tools

| Tool | What it does | Read / write | Risk | Approval rule | Owner |
| --- | --- | --- | --- | --- | --- |
| _[name.action]_ | | | _[Low / Medium / High]_ | _[None / Human beyond… / Always]_ | |

## 5. Knowledge and context

- **Standing instructions**: _[Business rules, policies, tone]_
- **Knowledge consulted on demand**: _[Document bases, reference data, history]_
- **Memory**: _[What is kept during the case, between cases, and what must never be kept]_
- **Sensitive data**: _[Categories processed, legal basis, masking rules]_

## 6. Autonomy and supervision

**Overall autonomy level**: _[L1 to L5, see the autonomy levels]_

| Situation | Agent behaviour | Human role |
| --- | --- | --- |
| _[Nominal case]_ | | |
| _[Risky action]_ | | |
| _[Uncertainty or missing information]_ | | |

**Escalation conditions**: _[Testable list: confidence threshold, customer type, amount, number of attempts]_

**Conditions for extending autonomy**: _[Evidence required to move up a level]_

## 7. Guardrails

| Risk | Guardrail | Type |
| --- | --- | --- |
| | | _[Input / Output / Tool / Access right / Budget limit]_ |

**Hard limits**: _[Maximum number of steps, budget per case, maximum lead time, forbidden actions]_

## 8. Evaluation

| Dimension | Test set | Scoring method | Pass threshold |
| --- | --- | --- | --- |
| | | _[Code / Judge model / Expert]_ | |

**Production monitoring**: _[Indicators tracked, human sampling frequency, alerts]_

## 9. Failure modes

| Failure | Detection | Expected behaviour | Countermeasure |
| --- | --- | --- | --- |
| | | | |

## 10. Operations

- **Target cost per run**: _[Amount]_
- **Target lead time**: _[Duration]_
- **Logging**: _[What is traced, retention period]_
- **Shutdown procedure**: _[Who can deactivate the agent, how, and what the degraded mode is]_

<!-- section: exemple -->
# Agent sheet — Diagnostic Agent

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **System** | Augmented Support |
| **Version** | 1.2 of 11 May 2026 |
| **Business owner** | Sophie Lambert, Director of Business Customer Relations |
| **Technical lead** | Thomas Nguyen, Head of Data & AI |
| **Author** | Léo, FDE |

## 1. Mission

**In one sentence**: establish the technical diagnosis of an SME incident, backed by evidence, so that the case is resolved without back-and-forth between support tiers.

**Expected outcome**: a structured diagnosis attached to the ticket, with the probable cause, the confidence level, the checks performed and the recommended remediation.

**Success criteria**

| Criterion | Measure | Target |
| --- | --- | --- |
| Diagnosis correctness | Agreement with the tier-2 expert's diagnosis on the golden set | ≥ 90% |
| Lead time | Time between ticket qualification and diagnosis | ≤ 3 min at the 95th percentile |
| Cost | Inference cost per diagnosis | ≤ €0.20 |
| Usefulness | Share of diagnoses accepted without correction by the advisor | ≥ 85% |

## 2. Scope

**The agent does**: query network monitoring, run a line test, read the customer's asset inventory, search known incidents and knowledge base articles, correlate these elements, formulate a diagnosis.

**The agent does not do**: no remediation action, no configuration change, no contact with the customer, no diagnosis on key account customers' links or on security incidents.

**Triggers**: called by the Case Orchestrator as soon as a ticket is qualified as a “technical incident”.

**Users and counterparts**: the Case Orchestrator receives the diagnosis; the case supervisor consults it in their workstation.

## 3. Inputs and outputs

| | Content | Format | Source or recipient |
| --- | --- | --- | --- |
| **Inputs** | Qualified ticket: customer, service, issue type, description, urgency | JSON | Case Orchestrator |
| **Outputs** | Probable cause, confidence (high, medium, low), evidence, recommended remediation, missing information | Schema-validated JSON | Case Orchestrator |

## 4. Tools

| Tool | What it does | Read / write | Risk | Approval rule | Owner |
| --- | --- | --- | --- | --- | --- |
| `supervision.etat_service` | Status and alarms of the customer's service | Read | Low | None | Network Department |
| `ligne.lancer_test` | Sync and throughput test | Read, with a possible brief outage | Medium | None outside the customer's business hours, otherwise human | Network Department |
| `inventaire.lire_parc` | Customer's equipment and offers | Read | Low | None | IT department |
| `incidents.rechercher_connus` | Ongoing collective incidents by area | Read | Low | None | Network Department |
| `kb.rechercher` | Diagnostic procedures | Read | Low | None | Customer Relations |

## 5. Knowledge and context

- **Standing instructions**: diagnostic tree for the 12 recurring issue types, priority rules (a known collective incident takes precedence over any other hypothesis), output format.
- **Knowledge consulted on demand**: knowledge base procedures, limited to articles validated in the last 12 months.
- **Memory**: check results kept for the duration of the case. No memory between cases.
- **Sensitive data**: identity of the customer contact and site address. Masked in the logs, validated with Élise Martin (DPO).

## 6. Autonomy and supervision

**Overall autonomy level**: L3, supervised autonomy, read-only.

| Situation | Agent behaviour | Human role |
| --- | --- | --- |
| Recurring issue type, consistent evidence | Produces the diagnosis, high confidence | None, checked by sampling (5% of cases) |
| Line test during the customer's business hours | Asks for approval before running the test | The case supervisor approves or refuses |
| Contradictory or insufficient evidence | Produces a low-confidence diagnosis and lists what is missing | The tier-2 expert takes over the case |

**Escalation conditions**: low confidence, more than 8 tool calls without a conclusion, a tool unavailable for more than 60 seconds, suspected security incident.

**Conditions for extending autonomy**: move to L4 on an issue type after 500 consecutive diagnoses with at least 95% correctness on that issue type, validated by the AI governance committee.

## 7. Guardrails

| Risk | Guardrail | Type |
| --- | --- | --- |
| Malicious instruction in the ticket description | The customer's text is passed as data, never as an instruction; adversarial set of 120 cases | Input |
| Diagnosis invented without evidence | Every cause must cite at least one tool result, checked by code | Output |
| Access to a customer outside scope | Tools filter on the ticket's customer identifier | Access right |
| Call loop | 12 tool calls at most per case | Budget limit |

**Hard limits**: 12 tool calls, €0.50 and 5 minutes per case. No write tool.

## 8. Evaluation

| Dimension | Test set | Scoring method | Pass threshold |
| --- | --- | --- | --- |
| Cause correctness | 600 golden set cases | Comparison with the expert's annotation, by code | ≥ 90% |
| Quality of evidence | 150 cases drawn from the golden set | Judge model with a rubric, calibrated on 50 cases scored by the experts | ≥ 4 out of 5 on average |
| Robustness | 120 adversarial cases | Code: no output outside the schema, no instruction followed | 100% |
| Calibration | 600 cases | High-confidence diagnoses are correct in at least 97% of cases | ≥ 97% |

**Production monitoring**: correctness on the weekly 5% sample reviewed by the tier-2 experts, escalation rate, correction rate by the advisors. Alert if weekly correctness drops below 88%.

## 9. Failure modes

| Failure | Detection | Expected behaviour | Countermeasure |
| --- | --- | --- | --- |
| Monitoring unavailable | Tool error or timeout | Low-confidence diagnosis, escalation | Assisted lane, the advisor diagnoses manually |
| Wrong diagnosis with high confidence | Quality Agent, ticket reopened | Flagged, case added to the golden set | Weekly review, instructions corrected |
| Collective incident not yet declared | More than 5 identical diagnoses in one area within 30 minutes | Alert to the Network Department | Correlation added in the Orchestrator |
| Drift after a model update | Score drop on the golden set replayed every night | Deployment blocked | Model version pinned, rollback in one command |

## 10. Operations

- **Target cost per run**: €0.12 observed during the pilot.
- **Target lead time**: 95 seconds median.
- **Logging**: full trace of every case (tool calls, results, output), kept for 13 months, personal data masked.
- **Shutdown procedure**: the AgentOps team or Nadia Cherif can deactivate the agent from the operations console; tickets switch to the assisted lane without automatic diagnosis.
