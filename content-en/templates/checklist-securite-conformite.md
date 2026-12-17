---
id: "checklist-securite-conformite"
titre: "Security and compliance checklist"
resume: "The systematic review of an agent system before it is built: data, identities, secrets, write tools, injection, logging, providers, GDPR, EU AI Act and continuity. Status, evidence and approver per line, for the client's CISO, DPO and legal team."
effort: "1 day of preparation, then a 2-hour review with the CISO and the DPO"
---

<!-- section: mode-emploi -->
## What it is for

An agent that reads customer data and acts in the information system combines the risks of an application, a privileged user and a subcontractor. This checklist covers the points on which an agent project gets blocked, or worse, does not get blocked: data, access rights, write tools, [injection](/frameworks/securite-agents), traceability, providers, GDPR and the [EU AI Act](/frameworks/eu-ai-act). Every line requires evidence, not a statement.

> [!IMPORTANT]
> The FDE prepares and documents; they do not approve. Approval belongs to the client's CISO, DPO and legal team. A line without a named approver is not compliant.

## When to use it

At the end of design, before the build: it is a condition of gate G4. Reviewed again before any go-live and with every new write tool. It complements [the agent risk analysis](/templates/analyse-risques-agent).

## How to fill it in

1. Start from the [agent sheets](/templates/fiche-agent) and the [tool specification](/templates/specification-outil).
2. For each line, attach the evidence: document, configuration, test result.
3. Rule on it: compliant, compliant with conditions (with a deadline), non-compliant, not applicable.
4. Have each domain signed off by its approver.

## Quality criteria

- [ ] Every line has verifiable evidence and a named approver.
- [ ] Every write tool has a tested approval rule.
- [ ] Injection is tested on an adversarial set, not just described.
- [ ] The EU AI Act qualification is written and confirmed by the legal team.
- [ ] Conditions have a deadline and an owner.

<!-- section: template -->
# Security and compliance checklist — {{client}}, _[System name]_

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Review** | _[End of design / Before production / New tool]_ of {{date}} |
| **Prepared by** | {{auteur}} |
| **Approvers** | _[CISO, DPO, legal: names]_ |

**Statuses**: Compliant / Compliant with conditions / Non-compliant / Not applicable.

> [!IMPORTANT]
> This document prepares the decision. Approval belongs to the CISO, the DPO and the legal team of {{client}}.

## 1. Data

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| D1 | Classification of each data source used by the agents | | _[Source inventory]_ | _[CISO]_ |
| D2 | Minimisation: each agent receives only the fields its mission requires | | | |
| D3 | Residency: hosting and processing in the required zone | | | |
| D4 | Retention periods for traces, memories and evaluation sets | | | |
| D5 | Test and evaluation sets: origin, anonymisation, authorisation | | | |

## 2. Agent identities and rights

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| I1 | A separate technical identity per agent, never a user's | | | |
| I2 | Least privilege: rights limited to the tools and data scopes in the agent sheet | | | |
| I3 | Filtering by customer or by case applied on the tool side, not in the prompt | | | |
| I4 | Periodic review of rights | | | |

## 3. Secrets

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| S1 | No secrets in prompts, code or traces | | | |
| S2 | Secrets in a vault, rotation defined | | | |

## 4. Write tools

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| W1 | Exhaustive list of tools that write | | | |
| W2 | Approval rule per tool and per situation, enforced by code | | | |
| W3 | Caps: number of actions, amounts, scope | | | |
| W4 | Reversibility or correction procedure for each action | | | |

## 5. Untrusted inputs and injection

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| E1 | Inventory of untrusted inputs (customer text, documents, tool responses) | | | |
| E2 | Separation of data and instructions in the context | | | |
| E3 | Schema validation of outputs before any tool call | | | |
| E4 | Adversarial set run, with result | | | |

## 6. Logging and traceability

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| J1 | End-to-end trace: inputs, tool calls, outputs, human decisions | | | |
| J2 | Masking of personal data in the traces | | | |
| J3 | Access to traces restricted and logged | | | |

## 7. Model providers and subcontracting

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| F1 | Contract with the provider: no use of data for training, location, sub-processors | | | _[Legal]_ |
| F2 | Personal data processing clauses | | | _[DPO]_ |
| F3 | Exit plan: provider can be changed without a rebuild | | | |

## 8. GDPR

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| R1 | Processing entered in the register, purpose described | | | _[DPO]_ |
| R2 | Legal basis identified | | | _[DPO]_ |
| R3 | Information of the data subjects | | | _[DPO]_ |
| R4 | Decision on the data protection impact assessment (DPIA): required or not, with reasons | | | _[DPO]_ |
| R5 | No decision producing legal effects without human intervention, or safeguards in place | | | _[DPO]_ |

## 9. EU AI Act

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| A1 | Qualification of the system: prohibited practice, high risk, transparency obligations, minimal risk | | _[Qualification note]_ | _[Legal]_ |
| A2 | Role of {{client}} (provider, deployer) | | | _[Legal]_ |
| A3 | Applicable obligations and timeline, set by the legal team | | | _[Legal]_ |

## 10. Continuity

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| C1 | Degraded mode without agents, tested | | | |
| C2 | Emergency stop procedure: who, how, how quickly | | | |
| C3 | Dependency on the model provider: behaviour in case of unavailability | | | |

## Summary and signatures

| Domain | Compliant lines | With conditions | Non-compliant | Approver | Date |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

**Conditions to lift**: _[List, deadline, owner]_

**Decision**: _[Build authorised / authorised with conditions / refused]_

<!-- section: exemple -->
# Security and compliance checklist — Voxalis, Augmented Support

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Review** | End of design (W17), meeting of 6 May 2026 |
| **Prepared by** | Léo and Inès, FDE, with the security lead of the Voxalis team |
| **Approvers** | Marc Dubois (CISO), Élise Martin (DPO), lead counsel from the Legal Department |

**Statuses**: Compliant / Compliant with conditions / Non-compliant / Not applicable.

> [!IMPORTANT]
> This document prepares the decision. Approval belongs to the CISO, the DPO and the legal team of Voxalis.

## 1. Data

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| D1 | Source classification | Compliant | Inventory of the 6 applications and the knowledge base: tickets, installed base and monitoring “Confidential”, knowledge base “Internal” | Marc Dubois |
| D2 | Minimisation | Compliant | Field matrix per agent: the Diagnostic Agent receives neither the contact's name nor phone number; only the Communication Agent accesses contact details | Élise Martin |
| D3 | Residency | Compliant | Hosting and inference in the European Union, provider certificate attached | Marc Dubois |
| D4 | Retention | Compliant | Traces 13 months, personal data masked; no memory between cases | Élise Martin |
| D5 | Evaluation sets | Compliant with conditions | Golden set of 600 cases and 120 pseudonymised adversarial cases. Condition: purge the line numbers left in clear text in 14 descriptions, before 13 May | Élise Martin |

## 2. Agent identities and rights

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| I1 | Identity per agent | Compliant | 6 service accounts, one per agent, registered in the directory | Marc Dubois |
| I2 | Least privilege | Compliant | Matrix of agents × the 9 tools of the MCP gateway; the Diagnostic Agent has no write tool | Marc Dubois |
| I3 | Tool-side filtering | Compliant | Each tool filters on the ticket's customer identifier; cross-access test negative on 50 cases | Marc Dubois |
| I4 | Rights review | Compliant with conditions | Quarterly review planned; to be written into the AI governance committee's mandate before production | Marc Dubois |

## 3. Secrets

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| S1 | No secrets exposed | Compliant | Automated scan of the repository and test traces: no secrets detected | Marc Dubois |
| S2 | Vault and rotation | Compliant | Secrets for the 6 applications in the group vault, 90-day rotation; the agents access them only through the gateway | Marc Dubois |

## 4. Write tools

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| W1 | Exhaustive list | Compliant | 3 tools out of 9: `crm.mettre_a_jour_ticket`, `reseau.executer_action`, `client.envoyer_message` | Marc Dubois |
| W2 | Approval rules | Compliant with conditions | `reseau.executer_action`: L3 on the catalogue of low-risk actions, human approval beyond it; `client.envoyer_message`: L3 for status messages, approval for any commercial gesture. Approval rules specified in the gateway; tests to be run during the prototype | Marc Dubois |
| W3 | Caps | Compliant | At most 2 network actions per case, none on key account links; at most 3 customer messages per case per day | Marc Dubois |
| W4 | Reversibility | Compliant with conditions | Rollback procedure documented for 9 of the 11 actions in the catalogue; the remaining 2 are removed from the catalogue until it exists | Marc Dubois |

## 5. Untrusted inputs and injection

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| E1 | Inventory | Compliant | Ticket descriptions, customer emails, knowledge base articles, tool responses | Marc Dubois |
| E2 | Separation of data and instructions | Compliant | Customer text tagged as data in the context; no tool triggered by an instruction found in customer text | Marc Dubois |
| E3 | Output validation | Compliant | JSON schemas validated by code before each tool call | Marc Dubois |
| E4 | Adversarial set | Compliant with conditions | Set of 120 adversarial cases built, annotated and versioned on 4 May; threshold set at 0 inappropriate actions. Condition: mandatory replay before shadow mode (W22) | Marc Dubois |

## 6. Logging and traceability

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| J1 | End-to-end trace | Compliant | Traces in OpenTelemetry format, linked to the ticket identifier, human approvals included | Marc Dubois |
| J2 | Masking | Compliant | Masking of names, phone numbers, emails and addresses, checked on 200 traces | Élise Martin |
| J3 | Access to traces | Compliant with conditions | Access limited to the AgentOps team; access log to be enabled before the pilot (W22) | Marc Dubois |

## 7. Model providers and subcontracting

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| F1 | Provider contract | Compliant | Amendment to the group framework contract: no use of data for training, processing in the European Union, list of sub-processors | Lead counsel |
| F2 | Personal data processing | Compliant | Processing clauses of the framework contract apply | Élise Martin |
| F3 | Exit plan | Compliant | Abstract model interface; golden set replayable on another model in one day | Marc Dubois |

## 8. GDPR

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| R1 | Register | Compliant with conditions | Processing record “Augmented after-sales support” drafted; entry in the register before 15 May | Élise Martin |
| R2 | Legal basis | Compliant | Performance of the service contract with the SME customer | Élise Martin |
| R3 | Information | Compliant with conditions | Notice in the Communication Agent's messages stating that they are written by an automated system; Business privacy policy updated before the pilot | Élise Martin |
| R4 | Impact assessment | Compliant with conditions | The DPO decided to carry out a DPIA (large-scale automated processing with actions on the service). DPIA to be finalised before the pilot (W22) | Élise Martin |
| R5 | Automated decisions | Compliant | No commercial gesture or contractual decision without human approval; network actions restore a service, with no legal effect | Élise Martin |

## 9. EU AI Act

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| A1 | Qualification | Compliant | Qualification note: neither a prohibited practice nor a use falling within the identified high-risk categories; transparency obligation for messages addressed to customers. Confirmed by the lead counsel on 6 May | Lead counsel |
| A2 | Role | Compliant | Voxalis has the system developed and puts it into service under its own name for its own use: provider and deployer of the system (qualification note of 6 May). The obligations specific to the general-purpose AI model remain with its provider, whose commitments are checked in F1 | Lead counsel |
| A3 | Obligations and timeline | Compliant | List of obligations and applicable timeline drawn up by the Legal Department, attached | Lead counsel |

## 10. Continuity

| No. | Control | Status | Evidence | Approver |
| --- | --- | --- | --- | --- |
| C1 | Degraded mode | Compliant with conditions | Switch of all tickets to manual handling described; switchover test to be carried out during the pilot's shadow mode | Marc Dubois |
| C2 | Emergency stop | Compliant | Deactivation per agent or globally from the operations console, by the AgentOps team or the site manager, effective in under a minute | Marc Dubois |
| C3 | Model unavailability | Compliant | Maximum timeout of 60 seconds, then switch to manual handling (degraded mode C1) | Marc Dubois |

## Summary and signatures

| Domain | Compliant lines | With conditions | Non-compliant | Approver | Date |
| --- | --- | --- | --- | --- | --- |
| Security (data, identities, secrets, tools, injection, traces, continuity) | 16 | 6 | 0 | Marc Dubois | 6 May 2026 |
| Data protection (D2, D4, D5, J2, F2, GDPR) | 6 | 4 | 0 | Élise Martin | 6 May 2026 |
| Legal (F1, EU AI Act) | 4 | 0 | 0 | Lead counsel | 6 May 2026 |

**Conditions to lift**

| Condition | Deadline | Owner |
| --- | --- | --- |
| D5: purge of the 14 golden set descriptions | 13 May 2026 | Inès |
| W4: rollback procedures for the 2 removed actions | Before they return to the catalogue | Léo |
| R1: entry in the register | 15 May 2026 | Élise Martin |
| I4, W2, E4, J3, R3, R4, C1: rights review, approval rule tests, adversarial set replay, access log, information, DPIA, switchover test | Before the pilot, 8 June 2026 | Yasmine (follow-up), relevant approvers |

**Decision**: build authorised with conditions. No real action on the network and no customer message until all conditions marked “before the pilot” are lifted.
