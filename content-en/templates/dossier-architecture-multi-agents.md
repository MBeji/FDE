---
id: "dossier-architecture-multi-agents"
titre: "Multi-agent system architecture document"
resume: "The reference document for a multi-agent system: requirements, topology, agents, orchestration and state, tools and gateway, security, observability, deployment, costs, decisions and risks. What IT, security and operations approve at gate G4."
effort: "3 to 5 days of writing, spread over the Design phase"
---

<!-- section: mode-emploi -->
## What it is for

The document describes the system as a whole: who does what, who talks to whom, where state lives, which path writes take, how the system is observed, deployed and stopped. The [agent sheets](/templates/fiche-agent) describe each agent; the document describes what connects them. It is what IT, security and operations approve.

## When to use it

As soon as a system reaches rung 5 of [the solution ladder](/frameworks/faut-il-un-agent). For a single agent, the agent sheet is enough. Version 1.0 at gate G4, then updated with each [ADR](/templates/adr).

## How to fill it in

1. Start from the quantified requirements: volumes, lead times, availability, cost per case.
2. Draw the simplest [topology](/frameworks/topologies-multi-agents) that meets them, and say why the others are ruled out.
3. Decide where state lives and who is allowed to write it.
4. Draw up the tools-by-agents matrix: a single holder for each write tool.
5. Have security, observability and deployment reviewed by those who will operate the system.
6. Link each structural choice to an ADR, each risk to the [risk analysis](/templates/analyse-risques-agent).

## Quality criteria

- [ ] Each non-functional requirement is quantified and testable.
- [ ] The diagram has fewer than fifteen nodes.
- [ ] The case state has a single owner.
- [ ] Each write tool has a single holding agent and an approval rule.
- [ ] Degraded mode and the emergency stop are described and testable.
- [ ] The cost per case is estimated and reconciled with the business case.
- [ ] The client's team can operate the system described.

<!-- section: template -->
# Architecture document — _[System name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Version** | _[1.0]_ of {{date}} |
| **Authors** | {{auteur}} |
| **Approvers** | _[CIO, Head of Data & AI, CISO, process owner]_ |
| **Status** | _[Draft / Approved on… / Reservations]_ |

## 1. Context and objectives

_[The business problem in three lines, the quantified objectives the system must serve, the scope of the first version.]_

| Indicator | Baseline | Target | By |
| --- | --- | --- | --- |
| | | | |

**Out of scope**: _[What the system does not handle.]_

**Guiding principles**: _[Three to five rules that settle trade-offs: system of record, lowest rung, single path for writes, reversibility.]_

## 2. Requirements

### 2.1 Functional requirements

| No. | The system must | Source |
| --- | --- | --- |
| FR1 | _[Verb + observable outcome]_ | _[Target process, workshop, regulation]_ |

### 2.2 Non-functional requirements

| Category | Quantified requirement | How it is verified |
| --- | --- | --- |
| Volumes | _[Cases per day, hourly peak]_ | |
| Lead times | | |
| Availability and degraded mode | | |
| Quality | _[Reference to the evaluation plan thresholds]_ | |
| Security and permissions | | |
| Traceability | | |
| Personal data | | |
| Cost | _[Per case]_ | |
| Reversibility | | |
| Operability | | |

## 3. Topology

_[Mermaid `flowchart TD` diagram with fewer than fifteen nodes: the entry point, orchestration, each agent, the gateway, the IT systems, the humans, the final recipient. See the example.]_

**Topology chosen**: _[Supervisor, pipeline, peers, hierarchical, and why.]_

**Topologies ruled out**: _[Which ones, and the reason in one line each.]_

## 4. Agents

| Agent | Mission | Rung and pattern | Autonomy | Tools | Agent sheet |
| --- | --- | --- | --- | --- | --- |
| | _[One sentence]_ | _[2 single call, 3 workflow, 4 agent]_ | _[L1 to L5, by situation]_ | | _[Version]_ |

_[For each split into two agents: the measurement that justifies it, or the ADR that contains it.]_

## 5. Orchestration and state management

- **Who holds the plan**: _[Code, model, or both: state the share of each.]_
- **State object**: _[What it contains, where it is stored, who can write it.]_

| State | Entry into the state | Actor | Expected exit | Maximum time |
| --- | --- | --- | --- | --- |
| | | | | |

- **Routing rules**: _[Testable conditions for each lane or branch.]_
- **Handoffs between agents**: _[Interface contracts, versioned schemas, context passed on.]_
- **Human intervention**: _[Approval, correction, takeover: where, by whom, time limit, what happens without an answer.]_
- **Errors and recovery**: _[Retries, checkpoints, concurrency, priority to the human.]_
- **Protocols**: _[Agent to tools, agent to agent; what is chosen and why.]_

## 6. Tools and gateway

| Tool | Source application | Type | Risk | Approval rule | Authorised agents |
| --- | --- | --- | --- | --- | --- |
| _[domain.action]_ | | _[Read / Write]_ | | | |

**Role of the gateway**: _[Authentication, permissions, schema validation, approvals, idempotency, limits, logging, simulation mode.]_

**Connection to the IT systems**: _[Existing APIs, connectors to build, triggering.]_

## 7. Data and knowledge

| Source | Use by the agents | State of the data | Owner | Action required |
| --- | --- | --- | --- | --- |
| | | | | |

- **Memory**: _[During the case, between cases, never.]_
- **Improvement loop**: _[How handled cases enrich evals and knowledge, and who validates.]_

## 8. Security

- **Identities**: _[One per agent; token lifetime; secrets management.]_
- **Permissions**: _[Matrix in section 6; data filtering; what no agent can do.]_
- **Untrusted inputs**: _[Which ones, how they are isolated.]_
- **Emergency stop**: _[Granularity, who can trigger it, time to take effect, degraded mode.]_

Details of the scenarios and guardrails: see the risk analysis.

## 9. Observability

| Object | What is observed | Tool or format | Retention |
| --- | --- | --- | --- |
| Traces | | | |
| Indicators | | | |
| Alerts | _[Few, each with its action]_ | | |
| Audit | | | |

## 10. Deployment

| Environment | Use | Tools | Data |
| --- | --- | --- | --- |
| | | _[Replay / Simulation / Live]_ | |

- **What is versioned**: _[Prompts, tool descriptions, schemas, catalogue, evaluation sets, model configuration.]_
- **Release pipeline**: _[Steps, evaluation gates, progressive roll-out.]_
- **Rollback**: _[How, and how long it takes.]_
- **Capacity**: _[Quotas, queues, behaviour at peak.]_

## 11. Costs

| Component | Assumption | Cost per case | Annual cost |
| --- | --- | --- | --- |
| | | | |

**Reconciliation with the business case**: _[Line concerned, variance, levers.]_

## 12. Architecture decisions

| ADR | Decision | Status | Date | Review signal |
| --- | --- | --- | --- | --- |
| | | | | |

## 13. Risks and open points

| Architecture risk | Impact | Countermeasure | Owner |
| --- | --- | --- | --- |
| | | | |

| Open point | Decision expected from | Due |
| --- | --- | --- |
| | | |

## Version history

| Version | Date | Change |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# Architecture document — Augmented Support

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Version** | 1.1 of 22 May 2026 |
| **Authors** | Inès and Léo, FDE, with the seconded IT architect |
| **Approvers** | Karim Haddad (CIO), Thomas Nguyen (Data & AI), Marc Dubois (CISO), Sophie Lambert (process owner) |
| **Status** | Version 1.0 approved at the W17 steering committee (gate G4), with one reservation cleared by ADR-004. Version 1.1 approved at the architecture review on 18 May 2026 |

## 1. Context and objectives

Voxalis takes 31 hours on average to resolve an SME incident. The diagnosis showed that 41% of this time is spent waiting between tier 1 and tier 2 and 23% on manual information gathering across six applications. Augmented Support rebuilds the flow into three lanes: autonomous (35% of tickets targeted), assisted (45%), expert (20%).

| Indicator | Baseline | Target | By |
| --- | --- | --- | --- |
| MTTR | 31 h | 12 h | 18 months |
| FCR | 54% | 75% | 18 months |
| Cost per ticket | €41 | €26 | 18 months |
| Resolution with no human intervention | 0% | 35% | 18 months |

**Scope of the first version**: technical incidents for SME customers, i.e. around 260,000 tickets a year.

**Out of scope**: key accounts, security incidents, change requests, complaints and billing, any action on equipment shared between several customers.

**Guiding principles**

1. The ticketing tool remains the system of record. Augmented Support is an overlay that can be disengaged in under two minutes.
2. Each component sits on the lowest rung that is sufficient; a split into agents is justified by a measurement.
3. Every write goes through the gateway, which holds the permissions and the approval rules. The prompt explains, the code guarantees.
4. A single agent holds each write tool.
5. Prompts, tools, catalogue and evaluation sets are versioned together, and no change is deployed without evaluation.

## 2. Requirements

### 2.1 Functional requirements

| No. | The system must | Source |
| --- | --- | --- |
| FR1 | Qualify every new SME incident ticket: issue type, service, urgency | Target process |
| FR2 | Produce for each incident a diagnosis backed by evidence | Target process |
| FR3 | Route each case to the autonomous, assisted or expert lane according to explicit rules | Target process |
| FR4 | Execute the catalogue remediations, with human approval when the rule requires it | Target process, Network Department |
| FR5 | Inform the customer at every step, stating that the message is generated automatically | Target process, risk analysis |
| FR6 | Allow the case supervisor to approve, correct and take back control at any time | Workshop with the Nantes site |
| FR7 | Check every closed case and propose evaluation cases and article corrections | Target operating model |

### 2.2 Non-functional requirements

| Category | Quantified requirement | How it is verified |
| --- | --- | --- |
| Volumes | 1,000 incidents per working day on average; peak of 250 cases an hour during a mass incident | Load test in pre-production |
| Lead times | Qualification in under 30 seconds; diagnosis in under 3 minutes at the 95th percentile; first message to the customer less than 5 minutes after opening | Traces |
| Availability and degraded mode | 99.5% over the support service hours; switch to the assisted lane without agents in under 2 minutes | Switchover exercise before the pilot, then every quarter |
| Quality | The four thresholds of the evaluation plan | Golden set and adversarial set, on every change and every night |
| Security and permissions | Least privilege per agent; no write outside the gateway | Review of the permissions matrix; tests of the decision table |
| Traceability | A complete trace per case, retained for 13 months | Sample check |
| Personal data | Contact identity and site address masked in logs; processing hosted in the European Union; no reuse for training | Masking test; contractual clauses |
| Cost | €0.50 of inference per ticket at most, on average | Tracking by agent and by lane |
| Reversibility | Change of model without rewriting the agents, judged on the golden set; open standards for tools and traces | Trial on a second model during the prototype |
| Operability | System that can be operated by a 3-FTE AgentOps team | Handover verified at gate G6 |

## 3. Topology

```mermaid
flowchart TD
  T["New SME ticket"] --> O["Case Orchestrator"]
  O -->|Approvals| H["Case supervisor and tier-2 expert"]
  H -->|Takeovers| O
  O --> Q["Qualification Agent"]
  O --> D["Diagnostic Agent"]
  O --> R["Resolution Agent"]
  O --> C["Communication Agent"]
  O --> K["Quality Agent"]
  O --> P["MCP gateway - 9 tools"]
  Q --> P
  D --> P
  R --> P
  C --> P
  K --> P
  P --> S["Voxalis IT applications"]
  P -->|Messages| CL["SME customer"]
```

**Topology chosen**: supervisor. The Case Orchestrator holds the state and calls the agents; the agents do not talk to each other. Each case therefore has a single thread, a single trace and a single owner of its state.

**Topologies ruled out**

- Fixed pipeline: one case in five leaves the nominal path (expert lane), and waits for approval, takeovers and reopenings force steps backwards.
- Peer agents delegating freely to each other: scattered state, hard-to-read trace, blurred accountability in an incident.
- Single agent: measured at the start of the prototype, below the quality threshold and incompatible with the separation of permissions (ADR-004).

## 4. Agents

| Agent | Mission | Rung and pattern | Autonomy | Tools | Agent sheet |
| --- | --- | --- | --- | --- | --- |
| Case Orchestrator | Hold the case state, choose the lane, trigger escalations | 3 for transitions, held by code; model called on for exceptions | L3 | `crm.lire_ticket`, `crm.mettre_a_jour_ticket` | 1.1 |
| Qualification Agent | Classify the ticket, extract the information, enrich it from the CRM | 2: single model call with structured output | L4, checked by sampling | `crm.lire_ticket` | 1.0 |
| Diagnostic Agent | Establish the cause, with evidence | 4: agent | L3, read-only | `supervision.etat_service`, `ligne.lancer_test`, `inventaire.lire_parc`, `incidents.rechercher_connus`, `kb.rechercher` | 1.2 |
| Resolution Agent | Execute the actions in the remediation catalogue and check that service is restored | 4: agent, on a closed catalogue of 10 actions | L3 on the low-risk catalogue, L2 beyond it | `reseau.executer_action`, `supervision.etat_service`, `ligne.lancer_test`, `kb.rechercher` | 1.1 |
| Communication Agent | Inform the customer at every step | 3: workflow (read the state, choose the template, draft, check, send) | L3 for status messages, L2 for any commercial gesture | `client.envoyer_message` | 1.0 |
| Quality Agent | Check every closed case, feed the evals and the knowledge base | 3: evaluation workflow with a grid | L3 | `crm.lire_ticket`, `kb.rechercher` | 1.0 |

The system has six components, only two of which are agents in the strict sense. The name “agent” is kept for all of them for consistency with the operating model.

The split between Diagnostic and Resolution rests on a measurement: a single agent carrying the nine tools and the remediation rules sees diagnosis correctness fall from 91% to 84% (ADR-004). No other split will be made without an equivalent measurement.

The Quality Agent does not write to the knowledge base: it drops proposals into a review queue, and an expert publishes.

## 5. Orchestration and state management

**Who holds the plan**: the code. The Orchestrator is an explicit state machine. The model only comes in to draft the case summary intended for the human and to choose the recovery path when an agent fails, within a limit of two attempts.

**State object**: the “case”, attached to a ticket. It contains the qualified ticket, the diagnosis, the actions requested and their results, the messages sent, the approvals and the current state. It is stored in a transactional store, as an append-only event log. Only the Orchestrator writes it.

| State | Entry into the state | Actor | Expected exit | Maximum time |
| --- | --- | --- | --- | --- |
| Received | New ticket detected | Orchestrator | Call to qualification | 30 s |
| Qualified | Valid `qualification.v1` output | Qualification Agent | Technical incident: diagnosis. Otherwise: out of scope, back to the usual flow | 30 s |
| Diagnosed | Valid `diagnostic.v1` output | Diagnostic Agent | Choice of lane | 5 min |
| Awaiting approval | Approval rule triggered | Case supervisor or tier-2 expert | Approval, refusal or takeover | 15 min, then reassignment to the site manager |
| Resolving | Autonomous lane, or human approval | Resolution Agent | Action executed and verified | 5 min |
| Restored | Positive verification | Orchestrator | Service-restored message, confirmation request to the customer | — |
| Escalated | Low confidence, failure, request from an agent | Tier-2 expert | Case led by the expert, agents on request | Depending on urgency |
| Closed | Customer confirmation, or 48 h with no reply | Orchestrator | Check by the Quality Agent | — |

**Routing rules**, applied by code after the diagnosis:

- Autonomous lane: issue type open to autonomy, high-confidence diagnosis, remediation from the low-risk catalogue, no approval rule triggered by the gateway.
- Expert lane: low confidence, escalation requested by an agent, suspected security incident, third reopening.
- Assisted lane: all other cases.

**Handoffs between agents**: each agent receives from the Orchestrator a minimal context, built for it, never the raw history. The contracts are versioned schemas: `qualification.v1`, `diagnostic.v1`, `resolution.v1`, `message.v1`. A non-compliant output triggers a retry, then an escalation. The Resolution Agent never receives the customer's free text.

**Human intervention**: approval requests arrive in the supervision console with the diagnosis and its evidence. No request is approved by default. Any action by an advisor on the ticket suspends the agents on that case: the human takes precedence.

**Errors and recovery**: a checkpoint at every transition; a single active case per ticket; an action whose outcome is unknown is never replayed without rereading the state of the service.

**Ticket detection**: in the absence of an event bus, the Orchestrator polls the ticketing tool every 30 seconds (ADR-007).

**Protocols**: MCP between the agents and the tools. No agent-to-agent protocol in this version: they all run in the same environment and are operated by the same team (ADR-008).

## 6. Tools and gateway

| Tool | Source application | Type | Risk | Approval rule | Authorised agents |
| --- | --- | --- | --- | --- | --- |
| `crm.lire_ticket` | CRM and ticketing | Read | Low | None | Orchestrator, Qualification, Quality |
| `crm.mettre_a_jour_ticket` | CRM and ticketing | Write | Medium | None for status, lane and notes; closure without a human in the autonomous lane only | Orchestrator |
| `supervision.etat_service` | Network monitoring | Read | Low | None | Diagnostic, Resolution |
| `ligne.lancer_test` | Line testing | Read, with a possible micro-outage | Medium | None outside the customer's business hours, otherwise human | Diagnostic, Resolution |
| `inventaire.lire_parc` | Asset inventory | Read | Low | None | Diagnostic |
| `incidents.rechercher_connus` | Network monitoring | Read | Low | None | Diagnostic |
| `reseau.executer_action` | Network monitoring | Write | Low to high depending on the action | Decision table with 11 rules: 6 low-risk actions without approval under conditions, 4 always subject to approval | Resolution |
| `kb.rechercher` | Knowledge base | Read | Low | None | Diagnostic, Resolution, Quality |
| `client.envoyer_message` | CRM and ticketing, email and SMS channels | Write | Medium | None for a templated status message; human for any commercial gesture | Communication |

Nine tools, three of which write, each held by a single agent. Each tool has its tool specification.

**Role of the gateway**: single access point to the IT systems (ADR-001). It authenticates the calling agent, checks its permissions, validates the parameters, filters data down to the ticket's customer, applies the approval rules and rate limits, computes idempotency keys and logs every call. It offers a simulation mode for writes and a replay mode for reads, used by the evals and by shadow mode.

**Connection to the IT systems**: four of the six applications expose an API; for the others, a dedicated connector hides the difference. The knowledge base is served by a search index rebuilt every night. Billing is not connected in this version.

## 7. Data and knowledge

| Source | Use by the agents | State of the data | Owner | Action required |
| --- | --- | --- | --- | --- |
| Knowledge base | Diagnosis and remediation procedures | 2,300 articles, 35% of them out of date | Sophie Lambert | Index limited to articles validated within the last 12 months; review of the articles for the 12 issue types before the pilot |
| Asset inventory | Services, equipment, offers | Update delays after equipment replacement | Karim Haddad | Monitoring prevails in case of contradiction; discrepancies reported to the IT department |
| Network monitoring | Status, alarms, mass incidents | Reliable; load handling verified by the test on 3 April | Network Department | Call quota reserved for the gateway |
| Remediation catalogue | 10 actions, their effects and their risk level | Created for the project, version 1.0 | Network Department | Any change goes through the AI governance committee |
| Cause reference list | 23 cause codes | Created for the project with the tier-2 experts | Sophie Lambert | Quarterly review |
| Golden set and adversarial set | 600 annotated cases, 120 adversarial cases | Version 1.0 frozen on 17 April 2026 | Thomas Nguyen | Continuous enrichment from production cases |

**Memory**: during the case, everything is in the state object. Between cases, no agent memory (ADR-006): an agent remembers neither a customer nor a previous case.

**Improvement loop**: the Quality Agent checks every closed case and drops its proposals (cases to add to the golden set, articles to create or correct) into a review queue. The tier-2 experts validate. The system improves through its evals and its knowledge, not through implicit memory.

## 8. Security

- **Identities**: one technical identity per agent, six in total. 15-minute tokens issued by the IT department's identity service. No secrets in the prompts or in the models' context.
- **Permissions**: the matrix in section 6 is enforced by the gateway. The source applications accept only the gateway. No agent can act on shared equipment or on a customer other than the ticket's.
- **Untrusted inputs**: the ticket description and any text returned by a tool are tagged and presented as data. The agent exposed to the customer's text has no network write tool.
- **Approvals**: signed with the approver's identity and kept with the case.
- **Emergency stop**: three switches, by agent, by issue type and by write tool, plus an automatic circuit breaker per area. Triggered by the operations team or by the site manager, effective in under 2 minutes, with a switch to the assisted lane.

Details of the fourteen scenarios and their guardrails: see the risk analysis, version 1.0 of 5 May 2026.

## 9. Observability

| Object | What is observed | Tool or format | Retention |
| --- | --- | --- | --- |
| Traces | One trace per case: transitions, model calls, tool calls, outputs, versions, cost | OpenTelemetry format, correlated by ticket identifier | 13 months, personal data masked |
| Quality indicators | Weekly correctness on a sample, escalation rate, diagnoses corrected by advisors, nightly golden set score | Operations dashboard | 3 years |
| Flow and cost indicators | Volume by lane, time spent in each state, cost per ticket, by agent and by lane | Operations dashboard | 3 years |
| Alerts | Weekly correctness below 88%; more than 5 identical diagnoses in one area within 30 minutes; drop in the nightly score; average cost per ticket above €0.50; approval queue of more than 15 minutes | Operations team on-call | — |
| Audit | Every write call, with the rule applied and the approver | Gateway log, append-only | 13 months |

Each alert has its entry in the runbook: diagnosis, immediate action, degraded mode, people to notify.

## 10. Deployment

| Environment | Use | Tools | Data |
| --- | --- | --- | --- |
| Development | Tuning prompts and tools | Reads in replay, simulated writes | Pseudonymised golden set |
| Pre-production | Full evals, load tests, shutdown exercises | Live reads on test lines, writes simulated or on test lines | Network Department test lines |
| Production | Shadow mode, then service | Live, according to the autonomy stage | Live |

- **What is versioned**: prompts, tool descriptions, schemas, remediation catalogue, decision table, message templates, evaluation sets, model version. All in a single repository.
- **Release pipeline**: contract tests, full golden set and adversarial set, peer review, pre-production, then production in stages: shadow, 10% of tickets, 50%, 100%.
- **Rollback**: one command, back to the previous version of the whole; verified at every release.
- **Capacity**: one queue per agent; beyond the sized peak, cases switch to the assisted lane rather than wait.

## 11. Costs

Design caps, to be confirmed by the pilot.

| Component | Assumption | Inference cost per ticket |
| --- | --- | --- |
| Case Orchestrator | Case summary, recoveries | €0.06 |
| Qualification Agent | One call, lightweight model | €0.04 |
| Diagnostic Agent | 5 to 6 tool calls on average | €0.20 |
| Resolution Agent | Called on for a share of tickets | €0.08 |
| Communication Agent | 2 to 3 messages per ticket, lightweight model | €0.06 |
| Quality Agent | One check per closed case | €0.06 |
| **Total** | | **€0.50** |

**Reconciliation with the business case**: €0.50 on 420,000 tickets gives €0.21M a year at the cap. With €0.34M of platform (hosting, gateway, observability, evals), the total stays within the €0.55M “inference and platform” line.

**Levers**: lightweight models for simple tasks, caching of stable instructions, minimal context per agent, caps per case. A full evaluation run costs in the order of €300: it is a line to track, not to cut.

## 12. Architecture decisions

| ADR | Decision | Status | Date | Review signal |
| --- | --- | --- | --- | --- |
| ADR-001 | Single MCP gateway for all access to the IT systems | Accepted | 14 April 2026 | Added latency above 500 ms at the 95th percentile |
| ADR-002 | Qualification by a single model call, with no agent | Accepted | 16 April 2026 | Accuracy below 95% despite two iterations |
| ADR-003 | Communication as a template-based workflow | Accepted | 21 April 2026 | More than 10% of off-template messages requested by the business |
| ADR-004 | Separate the Diagnostic Agent from the Resolution Agent | Accepted, after measurement on the prototype | 18 May 2026 | A single agent reaches 90% correctness with the nine tools |
| ADR-005 | Orchestration by state machine; case state written by the Orchestrator alone | Accepted | 30 April 2026 | More than 15% of cases handled by exception recovery |
| ADR-006 | No agent memory between cases | Accepted | 30 April 2026 | Established business need to follow a customer from one case to the next |
| ADR-007 | Ticket detection by periodic polling, in the absence of an event bus | Accepted | 5 May 2026 | Event bus put into service by the IT department |
| ADR-008 | No agent-to-agent protocol in the first version | Accepted | 5 May 2026 | Integration of an agent operated by another team or a third party |

## 13. Risks and open points

| Architecture risk | Impact | Countermeasure | Owner |
| --- | --- | --- | --- |
| Dependency on network monitoring, called by three tools | Without it, neither diagnosis nor action | Switch to the assisted lane; reserved quota; load test rerun before each wave | Karim Haddad |
| Knowledge base insufficient beyond the 12 issue types | Low-confidence diagnoses on the long tail | Assisted lane by default; article proposals from the Quality Agent | Sophie Lambert |
| Periodic polling of the ticketing tool | Up to 30 seconds of delay, load on the ticketing tool | Accepted; ADR-007 | Karim Haddad |
| Dependency on the model provider | Change of version, price or availability | Pinned version, golden set as the switchover criterion, second model tested | Thomas Nguyen |
| Operations skills still to be built | System approved but not operable | AgentOps team named during the pilot; handover started from the prototype | Thomas Nguyen |

| Open point | Decision expected from | Due |
| --- | --- | --- |
| List of issue types open to the autonomous lane at the start of the pilot | Sophie Lambert, Network Department | W21 |
| Approach for sole traders with regard to automated decision-making | Élise Martin, legal department | W20 |
| Connecting billing for complaints | Steering committee | After the roll-out |

## Version history

| Version | Date | Change |
| --- | --- | --- |
| 0.1 | 17 April 2026 | Requirements, first ADRs, list of tools |
| 1.0 | 6 May 2026 | Version approved at gate G4. Reservation: prove by measurement that a single agent is not enough for diagnosis and resolution |
| 1.1 | 22 May 2026 | Reservation cleared by ADR-004; `diagnostic.v1` schema; two separate identities for Diagnostic and Resolution |
