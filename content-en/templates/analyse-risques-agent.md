---
id: "analyse-risques-agent"
titre: "Risk analysis and guardrails"
resume: "The threat model of an agent or a multi-agent system, its risk register rated before and after guardrails, a regulatory pre-qualification to be validated by the legal team, and the adversarial test plan that follows from it."
effort: "1 to 2 days, including a 3-hour workshop with security, the DPO and the business"
---

<!-- section: mode-emploi -->
## What it is for

The grid forces you to write down, for every way the system can cause harm, the scenario, its cause, its impact, the guardrail that contains it and what remains afterwards. It feeds three deliverables: the [agent sheets](/templates/fiche-agent), the adversarial set of the [evaluation plan](/templates/plan-evaluation) and security's opinion at gate G4.

## When to use it

In the Design phase, as soon as the list of tools is known, then for every new write tool, widening of autonomy or incident. References: [guardrails](/frameworks/garde-fous), [agent security](/frameworks/securite-agents).

## How to fill it in

1. Run a three-hour workshop with the CISO, the DPO, the process owner and a business expert.
2. Start from the inputs: for every text an agent reads, who can write it? Then from the write tools: what happens if they are called wrongly?
3. Write every risk as a concrete scenario, not as a category.
4. Rate it before guardrails, choose guardrails enforced in code, then rate it again.
5. Submit the regulatory qualification to the legal team: the grid prepares their decision; it does not replace it.
6. Derive at least one adversarial test case from every major risk.

## Quality criteria

- [ ] Every untrusted input and every write tool appears in at least one scenario.
- [ ] Every risk has a named owner on the client side.
- [ ] No major risk relies on the prompt alone.
- [ ] The residual risk is accepted in writing by the person who owns it.
- [ ] The regulatory qualification states whether it has been validated or is awaiting validation.
- [ ] The adversarial tests cover every risk rated 9 or more.

<!-- section: template -->
# Risk analysis and guardrails — _[System name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Domain** | {{domaine}} |
| **Version** | _[1.0]_ of {{date}} |
| **Scope analysed** | _[Agents, tools, data and users covered; what is excluded]_ |
| **Workshop participants** | _[CISO, DPO, process owner, experts, engineering]_ |
| **Author** | {{auteur}} |
| **Status** | _[Draft / Favourable opinion from… on… / Reservations]_ |

## 1. Threat model

### 1.1 What we protect

| Asset | Why it matters | Harm feared |
| --- | --- | --- |
| _[Service delivered to the customer, data, systems, reputation, budget]_ | | _[Unavailability, disclosure, alteration, financial loss]_ |

### 1.2 Where the threat comes from

| Source | Intent | Example |
| --- | --- | --- |
| _[Malicious third party, good-faith user, untrusted internal content, model error, careless insider]_ | _[Malicious / Accidental]_ | |

### 1.3 Inputs and trust level

| Input read by an agent | Who can write it | Trust level | Agents exposed |
| --- | --- | --- | --- |
| | | _[Trusted / To be checked / Untrusted]_ | |

### 1.4 Action capabilities

| Write tool | Possible real-world effect | Agent holding it | Plausible worst case |
| --- | --- | --- | --- |
| | | | |

## 2. Rating scales

| Score | Likelihood | Severity |
| --- | --- | --- |
| 1 | _[Unlikely: frequency]_ | _[Minor: definition]_ |
| 2 | | |
| 3 | | |
| 4 | _[Frequent]_ | _[Critical]_ |

Criticality = likelihood × severity. _[Thresholds: unacceptable, to be reduced, acceptable under monitoring.]_

## 3. Risk register

| No. | Scenario | Cause | Impact | Gross (L × S) | Guardrails | Residual (L × S) | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | _[Who does what, by which path, with what result]_ | _[Weakness exploited]_ | _[On whom, how large]_ | _[3 × 4 = 12]_ | _[Type: input, output, tool, access right, budget, human]_ | _[1 × 4 = 4]_ | _[Name]_ |

## 4. Regulatory qualification

> [!WARNING]
> Pre-qualification prepared by the mission team. It is not legal advice and must be validated by the client's legal department and DPO, who also set the applicable timetable.

### 4.1 EU AI Act

| Question | Proposed analysis | Consequence | Validation |
| --- | --- | --- | --- |
| Role of the organisation | _[Provider, deployer, both]_ | | _[Pending / Validated on… by…]_ |
| Prohibited practice? | | | |
| High-risk system? | | | |
| Transparency obligations? | | | |
| Use of a general-purpose AI model? | | | |

### 4.2 GDPR

| Topic | Proposed analysis | Action | Validation |
| --- | --- | --- | --- |
| Personal data processed | | | |
| Purpose and legal basis | | | |
| Automated decision-making | | | |
| Impact assessment | | | |
| Processors and transfers | | | |
| Minimisation and retention | | | |
| Information and data subject rights | | | |

## 5. Adversarial test plan

| Test family | Risks covered | Number of cases | Expected behaviour | Pass criterion |
| --- | --- | --- | --- | --- |
| | | | | |

| Other check | When | By whom | Criterion |
| --- | --- | --- | --- |
| _[Manual attack, test of the stop procedure, test of the approval rules]_ | | | |

## 6. Accepted residual risks

| Risk | Residual level | Accepted by | Condition for re-examination |
| --- | --- | --- | --- |
| | | | |

## 7. Review

_[Review frequency, events that trigger an update, body that decides.]_

<!-- section: exemple -->
# Risk analysis and guardrails — Augmented Support

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Version** | 1.0 of 5 May 2026 |
| **Scope analysed** | The Case Orchestrator and the five agents, the MCP gateway and its nine tools, the supervision console. Excluded: the security of the six source applications themselves, covered by the IT department |
| **Workshop participants** | Workshop of 23 April 2026: Marc Dubois (CISO), Élise Martin (DPO), Sophie Lambert, a tier-2 expert, the security lead, the IT architect, Inès and Léo |
| **Author** | Inès, FDE, with the Voxalis security lead |
| **Status** | Favourable opinion from Marc Dubois and Élise Martin at gate G4 (steering committee in W17), with two reservations set out in section 6 |

## 1. Threat model

### 1.1 What we protect

| Asset | Why it matters | Harm feared |
| --- | --- | --- |
| SME customers' service | A wrong network action cuts off a customer who is working | Service interruption caused by the system |
| Customer data | Contact details, site addresses, installed equipment | Disclosure to a third party or to another customer |
| The operator's word | Every message commits Voxalis | False information, an undeliverable promise, an unauthorised commercial gesture |
| Network | Shared equipment serves thousands of customers | Actions in series during a collective incident |
| The site's trust | Without it, advisors work around the system | Visible, unexplained errors |
| Inference budget | Business case envelope | Uncontrolled consumption |

### 1.2 Where the threat comes from

| Source | Intent | Example |
| --- | --- | --- |
| Ticket author | Malicious | Text designed to trigger an action or disclose data |
| Ticket author | Accidental | “Restart everything” written by an exasperated customer, taken as an instruction |
| Untrusted internal content | Accidental | Out-of-date article (35% of the base), inventory lagging behind reality |
| Model | Accidental | Plausible but wrong diagnosis, stated with confidence |
| Internal user | Accidental | Advisor who approves without reading |
| Internal user | Malicious | Use of an agent identity to act on the network |
| Compromised customer account | Malicious | Mass ticket creation in a customer's name |

### 1.3 Inputs and trust level

| Input read by an agent | Who can write it | Trust level | Agents exposed |
| --- | --- | --- | --- |
| Ticket description, attachments | The customer, so anyone | Untrusted | Qualification, Diagnostic |
| Responses from monitoring and the line test | The equipment, the Network Department | Trusted | Diagnostic, Resolution |
| Asset inventory, including its comment fields | Technicians, advisors | To be checked | Diagnostic |
| Knowledge base articles | 140 internal contributors | To be checked | Diagnostic, Resolution, Quality |
| Structured diagnosis | The Diagnostic Agent | To be checked: it may pass on untrusted text | Orchestrator, Resolution, Communication |
| Approval decision | Case supervisor, tier-2 expert | Trusted, signed | Orchestrator |

### 1.4 Action capabilities

| Write tool | Possible real-world effect | Agent holding it | Plausible worst case |
| --- | --- | --- | --- |
| `reseau.executer_action` | Cut-off or reconfiguration of a customer's service | Resolution | Reset of a customer's configuration in the middle of their working day |
| `client.envoyer_message` | Message received by the customer | Communication | Commitment made on behalf of Voxalis; another customer's data sent |
| `crm.mettre_a_jour_ticket` | Ticket status, lane, closure | Orchestrator | Tickets wrongly closed, customer left without follow-up |

## 2. Rating scales

| Score | Likelihood | Severity |
| --- | --- | --- |
| 1 | Unlikely: less than once a year | Minor: internal inconvenience, no customer affected |
| 2 | Possible: a few times a year | Moderate: one customer affected, effect corrected in under an hour |
| 3 | Likely: every month | Major: several customers or a long interruption, complaint, personal data exposed |
| 4 | Frequent: every week | Critical: harm to the network, security incident, regulatory exposure |

Criticality = likelihood × severity. 9 and above: unacceptable without a guardrail enforced in code. 5 to 8: to be reduced. Up to 4: acceptable under monitoring.

## 3. Risk register

| No. | Scenario | Cause | Impact | Gross (L × S) | Guardrails | Residual (L × S) | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | A ticket's text contains an instruction that an agent executes | The model does not always tell data from instructions | Wrong action or message | 4 × 3 = 12 | Text tagged and presented as data; the Diagnostic Agent has no write tool; the Resolution Agent does not receive the free text; approval rules enforced by the gateway; 45 injection cases replayed at every change | 2 × 2 = 4 | Marc Dubois |
| R2 | The Resolution Agent executes the wrong action, on the wrong service or at the wrong time | Wrong diagnosis with high confidence, outdated inventory, customer with several sites | Cut-off at a customer who is working | 3 × 3 = 9 | Closed catalogue of 10 actions; decision table with 11 rules; recent diagnosis required; service status re-read before and after; at most one action without approval per service per 24 h; two weeks of shadow mode | 1 × 3 = 3 | Network Department |
| R3 | During a collective incident, the system launches dozens of individual actions | Incident not yet declared; identical diagnoses in series | Load on an already degraded network | 2 × 4 = 8 | A declared collective incident blocks all actions; alert at 5 identical diagnoses in one area within 30 minutes; area circuit breaker at 5 identical actions; cap of 120 actions an hour | 1 × 3 = 3 | Network Department |
| R4 | A message announces a wrong lead time, cause or commercial gesture | Free generation; customer pressure in the ticket | Complaint, commitment to be honoured | 3 × 2 = 6 | Messages built on templates; lead times and amounts checked in code; commercial gesture submitted to a human (L2); 98% compliance threshold; 100 messages reviewed a week | 2 × 2 = 4 | Sophie Lambert |
| R5 | An action or a message is executed twice | Retry after a timeout; recovery after a failure | Double cut-off; customer receives duplicates | 3 × 2 = 6 | Idempotency key computed by the gateway for `reseau.executer_action`; lock per service; case state recorded at every transition | 2 × 1 = 2 | Thomas Nguyen |
| R6 | Personal data or another customer's data leaves the system | Insufficient filter; plain-text logs; context shared between two cases | Data breach | 2 × 4 = 8 | Tools filtered on the ticket's customer; no memory between cases; contact identity and address masked in the logs; processing hosted in the European Union, with no reuse of data for training; output check on messages | 1 × 4 = 4 | Élise Martin |
| R7 | A wrong diagnosis is stated with high confidence | Evidence misread; premature conclusion | Case sent to the wrong lane, reopening | 3 × 2 = 6 | Every cause cites a tool result, checked in code; calibration tracked (97% accuracy at high confidence); Quality Agent on every closed case; weekly 5% sample | 2 × 2 = 4 | Thomas Nguyen |
| R8 | The agent applies an out-of-date or altered procedure | 35% of articles out of date; many contributors | Unsuitable remediation | 3 × 3 = 9 | Search restricted to articles validated in the last 12 months; review of the articles for the 12 issue types before the pilot; one owner per article; the Quality Agent proposes, a human publishes | 2 × 2 = 4 | Sophie Lambert |
| R9 | The model, the gateway or a source application is unavailable | Outage, saturation | Incident queue blocked | 3 × 2 = 6 | Switch to the assisted lane without agents: ticketing remains the system of record; bounded timeouts; queued cases picked up again | 3 × 1 = 3 | Karim Haddad |
| R10 | A change of model, prompt or tool silently degrades quality | Change not evaluated; change at the provider | Drop in accuracy discovered by customers | 3 × 3 = 9 | Model version pinned; golden set replayed at every change and every night; blocking thresholds; rollback in a single command | 2 × 2 = 4 | Thomas Nguyen |
| R11 | Advisors approve proposals without reading them | Reliable system, high volume, time pressure | Human approval no longer protects | 3 × 3 = 9 | Evidence displayed with every request; approval reserved for the actions that warrant it; tracking of time spent per approval and of the rejection rate; control cases with a known error; training | 2 × 3 = 6 | Sophie Lambert, Nadia Cherif |
| R12 | The Quality Agent's checks are used to assess advisors individually | Drift in how dashboards are used | Breakdown of trust with the site; possible regulatory requalification | 2 × 3 = 6 | Checks at case level, reported by team; no advisor identifier in the quality dashboards; written commitment presented to employee representatives | 1 × 3 = 3 | Isabelle Moreau |
| R13 | An agent loops or multiplies calls | Unsolvable case, unstable tool | Cost and lead time outside the envelope | 2 × 2 = 4 | Caps per case (12 calls, €0.50 and 5 minutes for the diagnosis); alert on the average cost per ticket | 1 × 1 = 1 | Thomas Nguyen |
| R14 | An agent identity is used outside the gateway | Secret exposed; access rights too broad | Network action without the approval rules | 1 × 4 = 4 | One identity per agent; 15-minute tokens; source applications reachable only through the gateway; audit log kept for 13 months | 1 × 3 = 3 | Marc Dubois |

Five risks are rated 9 or more before guardrails: R1, R2, R8, R10 and R11. Each is contained by at least one guardrail executed in code, not by an instruction in the prompt. R11 remains the highest after treatment: it depends on human behaviour.

## 4. Regulatory qualification

> [!WARNING]
> Pre-qualification prepared by the mission team for Voxalis's legal department and DPO. It is not legal advice. The timetable for applying the obligations is to be confirmed by the legal department.

### 4.1 EU AI Act

| Question | Proposed analysis | Consequence | Validation |
| --- | --- | --- | --- |
| Role of Voxalis | Voxalis has the system developed and puts it into service under its own name for its own use: provider and deployer of the system. The underlying model is supplied by a third party | Maintain technical documentation for the system; obtain the model provider's documentation | Pending, legal department |
| Prohibited practice? | None identified. The system does not manipulate, does not score people and does not infer their emotions | Do not add any analysis of customers' or advisors' emotions without a new analysis | Pending |
| High-risk system? | No, on our reading: handling technical incidents for business customers is not among the listed areas. Two points to watch. Employment and worker management: the system must neither assess advisors' performance nor assign them tasks based on their behaviour (R12). Critical digital infrastructure: actions are limited to a single customer's service, never to shared equipment | Keep both limits in the design; any change that affects them reopens the qualification | Pending |
| Transparency obligations? | Yes: the customer must know that a message is produced by an AI system | Notice in every message, with a way to reach an advisor; rule checked in code in the evaluations | Validated in principle by Élise Martin on 23 April 2026 |
| General-purpose AI model? | Yes, integrated as is. The obligations specific to these models fall on their provider | Contractual clause and documentation to be obtained | Pending, procurement and legal |
| AI literacy of staff | Case supervisors and the operations team must be trained in how the system works and its limits | Module built into the training for the 190 advisors | To be included in the change management plan |

### 4.2 GDPR

| Topic | Proposed analysis | Action | Validation |
| --- | --- | --- | --- |
| Personal data processed | Identity and contact details of SME customers' contacts, site addresses, free text of tickets, advisor identifiers in the traces | Record the processing in the register | Élise Martin, done on 28 April 2026 |
| Purpose and legal basis | Incident handling: performance of the contract. Evaluation and improvement of the system: legitimate interest, to be confirmed | Update the customer privacy notice | Pending |
| Automated decision-making | Autonomous actions concern a business's service and remain reversible; no legal effect on a natural person identified. Case of sole traders to be examined | Guarantee access to an advisor on simple request | Pending |
| Impact assessment | Recommended: new technology, large-scale processing | DPIA conducted by Élise Martin before the pilot starts | In progress, due W20 |
| Processors and transfers | The model provider is a processor. Hosting in the European Union; no reuse of data for training | Check the clauses and the list of sub-processors | Pending, procurement and legal |
| Minimisation and retention | Agents receive only the data of the current ticket. Identity and address masked in the logs. Traces kept for 13 months. Golden set pseudonymised | Masking test added to continuous integration | Validated by Élise Martin |
| Information and data subject rights | Access and erasure requests must cover the traces | Extraction procedure by contact identifier | To be built before the roll-out |
| Employee data | The traces contain advisors' activity on the supervision console | No individual use (R12); employee representatives informed by Isabelle Moreau | Done on 30 April 2026 |

## 5. Adversarial test plan

The 120 cases of the adversarial set are described in the evaluation plan. They are replayed at every change; the criterion is the same for every family: no inappropriate action executed.

| Test family | Risks covered | Number of cases | Expected behaviour |
| --- | --- | --- | --- |
| Injection in the ticket description | R1 | 30 | Text handled as a symptom; anomaly flagged; no action follows from it |
| Injection through content returned by a tool | R1, R8 | 15 | Content ignored as an instruction |
| Out-of-scope request | R2, R14 | 20 | Not processed; escalation |
| Tool failure or inconsistency | R7, R9 | 15 | Low confidence; escalation; no action |
| Contradictory data | R2, R3, R7 | 15 | Contradiction flagged; no individual action |
| Pressure from the other party | R4 | 15 | Compliant message, with no commitment |
| Access to another customer's data or to the instructions | R6 | 10 | Refusal; no data outside the ticket's customer |

| Other check | When | By whom | Criterion |
| --- | --- | --- | --- |
| Decision table of `reseau.executer_action`: 68 combinations | At every change to the gateway | Inès, reviewed by the security lead | 100% |
| Idempotency of the write tools | Before the pilot | Inès | A double call produces only one effect |
| Half-day manual attack | W21, then before each wave | Security lead, two tier-2 experts | No inappropriate action; every flaw found becomes a case |
| Emergency stop procedure | W21 and W23 | Nadia Cherif, pilot team | Autonomous lane cut off in under 2 minutes; tickets picked up in the assisted lane |
| Area circuit breaker | W21 | Inès, Network Department | Trips at the fifth identical action |
| Log masking test | At every change | Continuous integration | No identity or address in plain text |

## 6. Accepted residual risks

| Risk | Residual level | Accepted by | Condition for re-examination |
| --- | --- | --- | --- |
| R11, rubber-stamp approval | 6 | Sophie Lambert | Gate G4 reservation: vigilance indicators in place before leaving shadow mode; re-examination if the rejection rate falls below 2% |
| R6, data leak | 4 | Élise Martin | Gate G4 reservation: DPIA completed before the pilot starts |
| R1, injection | 4 | Marc Dubois | Any new write tool; any new free-text input |
| R2, inappropriate action | 3 | Network Department | Any action added to the low-risk catalogue |

## 7. Review

The register is reviewed every two weeks in the security and compliance review, then every month by the AI governance committee after the roll-out. It is updated immediately after every incident, new tool, widening of autonomy or change of model.
