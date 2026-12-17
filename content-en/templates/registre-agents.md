---
id: "registre-agents"
titre: "Agent registry"
resume: "The up-to-date inventory of the agents in service: who is accountable for them, what they are allowed to do, at what risk level, in which version and with what results."
effort: "30 min per agent at creation, then 1 h a month"
---

<!-- section: mode-emploi -->
## What it is for

Answering in one minute the three questions an executive, an auditor or the on-call engineer will ask: which agents are running, who is accountable for them, what can they change. Without a registry, agents multiply with no owner and autonomy widens with no decision.

## When to use it

Create it before the first go-live: it is an item of the [readiness review](/templates/checklist-mise-en-production). After that, update it at every deployment and at every meeting of the [governance](/frameworks/gouvernance-ia) body.

## How to fill it in

1. One row per agent, drawn from its [agent sheet](/templates/fiche-agent). The registry summarises; it does not replace.
2. Name a business owner: a person, not a team and not the IT department.
3. Write down the [autonomy](/frameworks/niveaux-autonomie) per tool and per situation, and list every write tool.
4. Rate the risk with the grid: it sets the review frequency.
5. Date every review and record every change: who decided, on what evidence.

## Quality criteria

- [ ] Every agent in service has a row, a named business owner and a named operations lead.
- [ ] Every write tool appears in the registry.
- [ ] The autonomy recorded is the one configured in production.
- [ ] No review is overdue against the frequency set by the risk level.
- [ ] Every change of autonomy points to a dated decision and its evidence.
- [ ] Retired agents stay in the registry, with their retirement date.

<!-- section: template -->
# Agent registry — {{client}}

| | |
| --- | --- |
| **Scope** | _[Domain or company: {{domaine}}]_ |
| **Maintained by** | _[Role and team that update the registry]_ |
| **Review body** | _[Committee, chair, frequency]_ |
| **Updated** | {{date}} by {{auteur}} |
| **Next review** | _[Date of the next meeting]_ |

## 1. Overview

| Ref. | Agent | Mission | Business owner | Autonomy level | Write tools | Risk | Status | Version | Last review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _[XX-01]_ | | _[One sentence: an outcome, not an activity]_ | _[Name, job title]_ | _[L1 to L5, per tool and per situation]_ | _[Tool names, or “None”]_ | _[Low / Medium / High / Critical]_ | _[See the statuses, section 5]_ | | _[Date]_ |

## 2. Key indicators

_[Two or three indicators per agent, those of the agent sheet. Always a quality indicator; a safety indicator for any agent that writes.]_

| Ref. | Indicator | Target | Latest reading | Trend | Alert or open incident |
| --- | --- | --- | --- | --- | --- |
| | | | _[Value and period]_ | _[Rising / Stable / Falling]_ | |

## 3. Operations and compliance

| Ref. | Operations lead | Operational contact | Reference documents | Personal data | Next review |
| --- | --- | --- | --- | --- | --- |
| | | _[Business-side person who knows the agent day to day]_ | _[Agent sheet, runbook, tool specifications]_ | _[Categories processed, masking]_ | |

## 4. Change log

_[Every entry into service, every change of major version, autonomy, tool or owner, every suspension. Refusals to widen autonomy are recorded too.]_

| Date | Ref. | Change | Decided by | Evidence |
| --- | --- | --- | --- | --- |
| | | | | _[Measurement, file, minutes]_ |

## 5. Registry rules

- **Entry**: _[Condition for an agent to enter service: row in the registry, owner, regulatory qualification.]_
- **Update**: _[Events that require an update, deadline, person responsible.]_
- **Change of autonomy**: _[Content of the widening request, body that decides; rollback rule.]_
- **Consistency check**: _[How you verify that the registry reflects production.]_
- **Exit**: _[A retired agent stays in the registry, with its date and reason.]_
- **Access**: _[Who reads, who writes.]_

**Risk grid and review frequency**

| Level | Criteria | Review frequency | Minimum requirements |
| --- | --- | --- | --- |
| Low | Read-only; no output to a customer; errors caught before any effect | Every six months | Agent sheet, evaluations |
| Medium | Writes to an internal application reversibly, or steers the work of other agents and of humans | Quarterly | The above, sample-based checks, runbook |
| High | Acts on a customer's service, writes to the customer, or makes a financial commitment | Monthly | The above, approval rule enforced in code, dedicated runbook, tested emergency stop |
| Critical | Irreversible effect, sensitive data, decision about people | At every meeting | The above, systematic human approval, explicit consent of the governance body |

**Statuses**: in design; in shadow mode; in pilot; in service; suspended; retired.

<!-- section: exemple -->
# Agent registry — Voxalis

| | |
| --- | --- |
| **Scope** | Business Support & After-Sales: Augmented Support system, six agents |
| **Maintained by** | AgentOps team (AgentOps lead), under the authority of Thomas Nguyen, Head of Data & AI |
| **Review body** | AI governance committee, monthly, co-chaired by Sophie Lambert and Karim Haddad |
| **Updated** | 1 October 2026, by the AgentOps lead, after the committee's third meeting |
| **Next review** | 5 November 2026 |

## 1. Overview

| Ref. | Agent | Mission | Business owner | Autonomy level | Write tools | Risk | Status | Version | Last review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SAV-01 | Case Orchestrator | Keep track of the case state, choose the lane, trigger escalations | Sophie Lambert | L3 | `crm.mettre_a_jour_ticket` | Medium | In service | 1.6 | 3 September 2026 |
| SAV-02 | Qualification Agent | Classify the ticket, extract the information, enrich it from the CRM | Sophie Lambert | L4, sample-based checks | None: the qualification is written to the ticket by the Orchestrator | Medium | In service | 2.1 | 3 September 2026 |
| SAV-03 | Diagnostic Agent | Establish the technical diagnosis of an incident, with supporting evidence | Sophie Lambert | L3, read-only; line test under approval during the customer's business hours | None | Medium | In service | 1.8 | 1 October 2026 |
| SAV-04 | Resolution Agent | Execute the actions in the remediation catalogue and verify the service is restored | Sophie Lambert | L3 on the 6 low-risk actions and the 12 issue types open to the autonomous lane; L2 beyond that | `reseau.executer_action` | High | In service | 1.5 | 1 October 2026 |
| SAV-05 | Communication Agent | Keep the customer informed at every step | Sophie Lambert | L3 for status messages; L2 for any commercial gesture | `client.envoyer_message` | High | In service | 1.7 | 1 October 2026 |
| SAV-06 | Quality Agent | Check every closed case, feed the evaluations and the knowledge base | Sophie Lambert | L3 | None: its proposed test cases and articles are validated by the tier-2 experts | Low | In service | 1.2 | 6 August 2026 |

The six agents are in service in the West, North and East regions. Île-de-France and the South receive them during wave 3, until 9 October.

## 2. Key indicators

Latest reading: week of 21 to 27 September 2026, deployed regions.

| Ref. | Indicator | Target | Latest reading | Trend | Alert or open incident |
| --- | --- | --- | --- | --- | --- |
| SAV-01 | Cases routed to the right lane, according to the Quality Agent and the expert sample | ≥ 95% | 96% | Stable | None |
| SAV-01 | Tickets resolved with no human intervention | 35% | 32% | Rising | None |
| SAV-02 | Qualification accuracy | ≥ 95% | 96.3% | Stable | None |
| SAV-03 | Diagnosis accuracy on the weekly 5% sample | ≥ 90%, alert below 88% | 91.4% | Stable | None |
| SAV-03 | Diagnoses accepted by the advisor without correction | ≥ 85% | 88% | Stable | None |
| SAV-04 | Service restoration verified after action | ≥ 92% | 93.1% | Stable | Incident on 29 September: tool unavailable for 47 minutes, post-mortem due by 6 October |
| SAV-04 | Inappropriate actions | 0 | 0 since entry into service | Stable | None |
| SAV-05 | Compliance of customer messages | ≥ 98% | 98.6% | Stable | None |
| SAV-05 | Duplicate messages sent | 0 | 0 since 25 June | Stable | None |
| SAV-06 | Agreement with the tier-2 expert review on the sample | ≥ 90% | 92% | Rising | None |

## 3. Operations and compliance

| Ref. | Operations lead | Operational contact | Reference documents | Personal data | Next review |
| --- | --- | --- | --- | --- | --- |
| SAV-01 | AgentOps team | Product owner | Agent sheet, shared runbook | Customer contact's identity, masked in the logs | 3 December 2026 |
| SAV-02 | AgentOps team | Nadia Cherif | Agent sheet, shared runbook | Customer's free text, masked in the logs | 3 December 2026 |
| SAV-03 | AgentOps team | Lead tier-2 expert | Agent sheet, shared runbook | Contact's identity and site address, masked | 5 November 2026, re-examination of the request to move to L4 |
| SAV-04 | AgentOps team | Lead tier-2 expert | Agent sheet, dedicated runbook version 1.3, specification of `reseau.executer_action` | Contact's identity, masked in the audit log | 5 November 2026 |
| SAV-05 | AgentOps team | Nadia Cherif | Agent sheet, dedicated runbook, specification of `client.envoyer_message` | Contact details, used for sending and masked in the logs | 5 November 2026 |
| SAV-06 | AgentOps team | Evaluation analyst in the AgentOps team | Agent sheet, shared runbook | Traces already masked | 4 February 2027 |

**Excluded use, all agents**: supervision console data is never used to assess the individual performance of advisors. Steering committee decision following the [AI Act analysis](/frameworks/eu-ai-act) in W8; any request to the contrary reopens the qualification.

## 4. Change log

| Date | Ref. | Change | Decided by | Evidence |
| --- | --- | --- | --- | --- |
| 22 June 2026 | SAV-04, SAV-05 | End of shadow mode: first real actions and first real messages; autonomous lane opened on 4 issue types | Sophie Lambert, on the advice of Marc Dubois | Two weeks of shadow mode: thresholds held on the live flow, no inappropriate action proposed, stop tested |
| 25 June 2026 | SAV-05 | Version 1.3: idempotency key on `client.envoyer_message`, after two duplicate sends | Thomas Nguyen | Analysis of the two incidents; cases added to the test set |
| 13 July 2026 | SAV-04 | Autonomous lane extended from 4 to 9 issue types | Sophie Lambert and Karim Haddad | For each issue type: 200 actions under approval, 95% approved without modification, verified restoration of at least 92%, no inappropriate action |
| 31 July 2026 | All | Go-live of wave 1 authorised subject to five conditions | Sophie Lambert and Karim Haddad, decision endorsed by Claire Besson | Readiness review of 31 July |
| 6 August 2026 | All | Registry adopted; risk grid and review frequencies set | AI governance committee | Minutes of the first meeting |
| 20 August 2026 | SAV-04 | Global limit on `reseau.executer_action` raised from 120 to 300 actions an hour | Karim Haddad, with the Network Department's agreement | Load test at national volume |
| 3 September 2026 | SAV-04 | Autonomous lane extended from 9 to 12 issue types | AI governance committee | Widening request prepared by the AgentOps team, same criteria as on 13 July |
| 1 October 2026 | SAV-03 | Move to L4 on the “access line loss of sync” issue type: refused | AI governance committee | Of the last 500 diagnoses for this issue type, 471 correct, i.e. 94.2% against a 95% threshold; re-examination on 5 November |

## 5. Registry rules

- **Entry**: no agent enters service without a row in the registry, a named business owner and the legal team's opinion on its regulatory qualification. The MCP gateway issues a technical identity only to registered agents.
- **Update**: within two working days of any deployment, any change of autonomy or of the list of issue types, any SEV1 or SEV2 incident (see the [runbook](/templates/runbook-agent)), any change of owner. Responsible: the AgentOps lead.
- **Change of autonomy**: a widening is requested through a file (scope, evidence, residual risk, planned monitoring, rollback condition) and decided in committee. A rollback applies immediately, without waiting for the committee, and is reported to it at the next meeting.
- **Consistency check**: every month, before the committee, the registry is reconciled with the gateway's technical identities and the production configuration. Any discrepancy is handled as an incident.
- **Exit**: a retired agent stays in the registry with its retirement date and reason; its technical identity is revoked the same day.
- **Access**: read access for everyone working in the domain; write access reserved for the AgentOps team.

**Risk grid and review frequency**, adopted on 6 August 2026

| Level | Criteria | Review frequency | Agents concerned |
| --- | --- | --- | --- |
| Low | Read-only; no output to a customer; errors caught before any effect | Every six months | Quality Agent |
| Medium | Writes to an internal application reversibly, or steers the work of other agents and of advisors | Quarterly | Case Orchestrator, Qualification Agent, Diagnostic Agent |
| High | Acts on a customer's service or writes to the customer | Monthly | Resolution Agent, Communication Agent |
| Critical | Irreversible effect or financial commitment without approval | Not applicable | None: actions with a lasting effect and commercial gestures stay at L2 |

**Statuses**: in design; in shadow mode; in pilot; in service; suspended; retired.
