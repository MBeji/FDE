---
id: "specification-outil"
titre: "Tool specification"
resume: "The contract for a tool exposed to an agent: what the agent reads about it, its parameters, its responses, its errors, its side effects and its approval rule. To be written before the system prompt."
effort: "2 to 3 h per tool, half a day for a write tool"
---

<!-- section: mode-emploi -->
## What it is for

All an agent knows about a tool is its description, its schema and its responses. The specification sets that contract: clear enough for the agent to choose the right tool unaided, strict enough for the gateway to refuse what must not go through. It commits the application owner, security and engineering.

## When to use it

For every tool in an [agent sheet](/templates/fiche-agent), starting with those that write. Always before the prompt: see [Tools before prompts](/savoir/outils-avant-prompts) and [Designing an agent's tools](/frameworks/conception-outils).

## How to fill it in

1. Write the intent in one sentence, then the description as the agent will read it: when to use the tool, when to refrain, what to do with the result.
2. Cut the parameters down to what is needed; prefer enumerations to free text.
3. Write each error as an instruction: what happened, what to do next.
4. Describe side effects, reversibility and idempotency with the application owner.
5. Have rights, approval and limits enforced by the gateway, never by the prompt alone.
6. Test the description on real scenarios before integrating.

## Quality criteria

- [ ] The description is enough to know when to call the tool and when to refrain.
- [ ] Each parameter has a type, bounds and an example.
- [ ] Each error tells the agent what to do.
- [ ] A duplicate call does not produce two effects.
- [ ] The approval rule is a decision table executed by code.
- [ ] Tests cover the contract, selection by the agent and adversarial cases.

<!-- section: template -->
# Tool specification — _[domain.action]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **System** | _[System name]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Source application** | _[Information system application called by the tool]_ |
| **Tool owner** | _[Name, position: accountable for the application and its effects]_ |
| **Authorised agents** | _[Closed list]_ |
| **Nature** | _[Read / Write / Read with side effect]_ |
| **Author** | {{auteur}} |

## 1. Name and intent

**Name**: _[`domaine.verbe_objet` (domain.verb_object), in lower case. The name alone should suggest its use.]_

**Intent**: _[One sentence: what the tool makes it possible to obtain, from the business point of view.]_

**Outside the intent**: _[What the tool must not be used for, and the tool to use instead.]_

## 2. Description read by the agent

_[The exact text exposed to the model. Write for a competent colleague discovering the tool: use, contraindications, how to read the result, what to do when refused. No unexplained internal jargon.]_

```text
[What the tool does, in one sentence.]

When to use it: [situations].
When not to use it: [situations, and alternative].

[Possible values of the key parameters, with their effect.]

Result: [what is returned and how to interpret it].
If refused or in case of error: [expected behaviour].
```

## 3. Parameters

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["[parameter_1]"],
  "properties": {
    "[parameter_1]": {
      "type": "string",
      "description": "[Meaning, format, where the value comes from]"
    },
    "[parameter_2]": {
      "type": "string",
      "enum": ["[value_a]", "[value_b]"],
      "description": "[Effect of each value]"
    }
  }
}
```

| Parameter | Required | Check performed by the gateway | Example |
| --- | --- | --- | --- |
| | | _[Format, ownership, consistency with the case context]_ | |

## 4. Response

```json
{
  "statut": "[value from a closed list]",
  "resume": "[One sentence the agent can read]",
  "donnees": {}
}
```

_[Rules: short response, fields named in business language, interpreted rather than raw values, maximum size.]_

## 5. Errors

| Code | Situation | Message returned to the agent | Retry |
| --- | --- | --- | --- |
| _[STABLE_CODE]_ | _[When it occurs]_ | _[What happened and what to do]_ | _[Yes, once after… / No]_ |

## 6. Side effects and reversibility

| Effect | On what | Duration | Reversible | How to undo |
| --- | --- | --- | --- | --- |
| | | | _[Yes / No / Partly]_ | |

**What the tool does not do**: _[Effects left to other tools or agents.]_

## 7. Idempotency and recovery

- **Idempotency key**: _[How it is calculated, by whom, over what window.]_
- **Duplicate call**: _[Behaviour.]_
- **Timeout or unknown state**: _[What the agent must do before any new attempt.]_
- **Concurrent calls**: _[Lock, queue, rejection.]_

## 8. Access rights

| Identity | Right | Data scope | Rationale |
| --- | --- | --- | --- |
| _[Agent's technical identity]_ | _[Call]_ | _[Filter applied]_ | |
| _[Human role]_ | _[Approval]_ | | |

## 9. Risk and approval rule

**Risk level**: _[Low / Medium / High, with the classification criterion.]_

Decision table, evaluated in order by the gateway; the first rule satisfied applies.

| No. | Condition | Decision |
| --- | --- | --- |
| 1 | _[Condition that code can verify]_ | _[Refusal / Approval by… / Execution]_ |

**Approval**: _[Who approves, what they see, maximum lead time, what happens if there is no answer.]_

## 10. Rate and cost limits

| Scope | Limit | Beyond it |
| --- | --- | --- |
| _[Per object, per case, per area, global]_ | | _[Refusal, approval, suspension]_ |

## 11. Logging

_[What is logged at each call, where, for how long, with which data masked.]_

## 12. Tests and acceptance criteria

| Test type | Content | Acceptance criterion |
| --- | --- | --- |
| Contract | _[Schema, each error]_ | |
| Approval rule | _[Each row of the table, edge cases]_ | |
| Idempotency | | |
| Selection by the agent | _[Scenarios where the tool must, or must not, be called]_ | |
| Adversarial | | |
| End to end | | |

## 13. Version history

| Version | Date | Change | Compatibility |
| --- | --- | --- | --- |
| | | | |

<!-- section: exemple -->
# Tool specification — reseau.executer_action

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinventing Business Support & After-Sales |
| **System** | Augmented Support |
| **Version** | 1.0 of 5 May 2026 |
| **Source application** | Network monitoring (operations interface) |
| **Tool owner** | Network Department |
| **Authorised agents** | Resolution Agent, and it alone |
| **Nature** | Write |
| **Author** | Inès, FDE, with the seconded IT architect |

## 1. Name and intent

**Name**: `reseau.executer_action`

**Intent**: execute a remediation action from the catalogue on an SME customer's service, and say whether the service is restored.

**Outside the intent**: reading a state (use `supervision.etat_service`), testing a hypothesis (use `ligne.lancer_test`), acting on equipment shared between several customers (no tool: reserved for the Network Department).

## 2. Description read by the agent

```text
Executes a single remediation action from the catalogue on a single service belonging to the customer of the current ticket, then checks whether the service is restored.

When to use it: after a diagnosis linked to the ticket, when the recommended remediation appears in the catalogue below.
When not to use it: to check a state (supervision.etat_service does that with no effect), to try an action “just in case”, or if a collective incident affects the area: no individual action will restore the service then.

Catalogue (action parameter):
- resynchroniser_acces: restarts access synchronisation on the network side. Outage of less than 2 minutes.
- redemarrer_equipement: restarts the equipment installed at the customer's premises. Outage of 3 to 5 minutes.
- reinitialiser_session: closes and reopens the authentication session. Outage of less than one minute.
- reappliquer_profil: reapplies the line profile provided for by the offer. Outage of less than 2 minutes.
- reenregistrer_postes: forces the phone handsets to re-register. Cuts calls in progress.
- reappliquer_config_telephonie: reapplies the reference configuration of the switchboard (forwarding, greeting). No outage.
- changer_profil, basculer_secours, reinitialiser_configuration, mettre_a_jour_logiciel: change the service durably; always subject to a human's approval.

Approval: it is not for you to decide whether approval is needed. The gateway establishes it from the action, the service state, the time and the diagnosis. If it is required, the response carries the status en_attente_approbation: do not try another action to get around the wait, hand back to the Orchestrator.

Result: the status, the service state before and after, and verification.service_retabli. If service_retabli is false, do not repeat the same action: hand back with what you observed.

To find out which rule would apply without executing anything, call the tool with mode = "simulation".
```

## 3. Parameters

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["ticket_id", "service_id", "action", "diagnostic_id", "justification"],
  "properties": {
    "ticket_id": {
      "type": "string",
      "description": "Identifier of the current ticket, as passed on by the Orchestrator."
    },
    "service_id": {
      "type": "string",
      "description": "Identifier of the service to act on, taken from the diagnosis. Must belong to the ticket's customer."
    },
    "action": {
      "type": "string",
      "enum": [
        "resynchroniser_acces", "redemarrer_equipement", "reinitialiser_session",
        "reappliquer_profil", "reenregistrer_postes", "reappliquer_config_telephonie",
        "changer_profil", "basculer_secours", "reinitialiser_configuration", "mettre_a_jour_logiciel"
      ],
      "description": "Code of the catalogue action."
    },
    "parametres": {
      "type": "object",
      "description": "Only for changer_profil: {\"profil\": \"stable\" or \"standard\"}. Empty for the other actions."
    },
    "diagnostic_id": {
      "type": "string",
      "description": "Identifier of the diagnosis that justifies the action. It must be linked to the ticket and be less than 30 minutes old."
    },
    "justification": {
      "type": "string",
      "maxLength": 300,
      "description": "One sentence: the finding that justifies the action. Carried into the audit log and into the approval request."
    },
    "mode": {
      "type": "string",
      "enum": ["execution", "simulation"],
      "default": "execution",
      "description": "simulation returns the decision that would apply, with no effect at all."
    }
  }
}
```

| Parameter | Required | Check performed by the gateway | Example |
| --- | --- | --- | --- |
| `ticket_id` | Yes | Ticket open, assigned to the calling agent's current case | `VX-2606-014532` |
| `service_id` | Yes | Service present in the ticket customer's asset base; SME segment customer; equipment not shared | `ACC-0088213-01` |
| `action` | Yes | Value from the catalogue; action applicable to the service type | `resynchroniser_acces` |
| `parametres` | No | Schema specific to the action | `{"profil": "stable"}` |
| `diagnostic_id` | Yes | Diagnosis linked to the ticket, less than 30 minutes old | `DG-7f3a91` |
| `justification` | Yes | Length; no check on substance | “Access port frozen since 07:42, line has no physical fault” |
| `mode` | No | No effect in simulation, including on counters | `simulation` |

The agent provides neither the customer's identity nor the idempotency key: the gateway derives them from the ticket.

## 4. Response

```json
{
  "statut": "executee",
  "execution_id": "EX-20260622-000187",
  "deja_executee": false,
  "resume": "Access resynchronised in 74 seconds. Service restored.",
  "etat_avant": {"service": "hors_service", "depuis": "2026-06-22T07:42:00+02:00"},
  "etat_apres": {"service": "en_service", "debit_descendant": "as per the offer"},
  "verification": {"service_retabli": true, "methode": "monitoring reread 60 seconds after the action"},
  "approbation": null,
  "prochaine_etape": "None. Hand back to the Orchestrator."
}
```

- `statut` takes one of the following values: `executee`, `en_attente_approbation`, `refusee`, `echouee`, `simulee`.
- With `en_attente_approbation`, the `approbation` field gives the expected approver and the rule applied; the agent does not wait, the Orchestrator picks the case up again once the decision is made.
- States are interpreted (“as per the offer”) rather than raw: the agent does not need to know the monitoring thresholds.
- Maximum response size: 1,500 characters.

## 5. Errors

| Code | Situation | Message returned to the agent | Retry |
| --- | --- | --- | --- |
| `SERVICE_HORS_PERIMETRE` | Service not in the ticket customer's asset base, key account customer or shared equipment | “This service cannot be handled by this tool. Do not look for another identifier: hand back and report the discrepancy.” | No |
| `DIAGNOSTIC_ABSENT` | No diagnosis less than 30 minutes old linked to the ticket | “No recent diagnosis justifies this action. Ask the Orchestrator for a new diagnosis.” | No |
| `INCIDENT_COLLECTIF_EN_COURS` | Collective incident declared in the service's area | “A collective incident affects this area; an individual action is pointless. Hand back: the customer will be informed of the incident.” | No |
| `ACTION_INAPPLICABLE` | Action irrelevant for this service type | “This action does not apply to this service. Reread the remediation recommended by the diagnosis.” | Yes, with another action from the diagnosis |
| `EQUIPEMENT_INJOIGNABLE` | The equipment does not respond to the command | “The equipment is not responding. Try once more after 60 seconds; if it fails again, hand back: an on-site intervention is probably needed.” | Yes, once |
| `LIMITE_ATTEINTE` | Per-ticket cap or global cap reached | “The maximum number of actions has been reached. Hand back to a human.” | No |
| `VOIE_AUTONOME_SUSPENDUE` | Emergency stop activated or area circuit breaker open | “Automatic actions are suspended on this scope. Hand back.” | No |
| `APPROBATION_REFUSEE` | The approver refused | “The action was refused by [role]: [reason entered]. Do not propose it again.” | No |
| `ETAT_INCONNU` | 90-second timeout exceeded or application unavailable | “The outcome of the action is unknown. Read the service state with supervision.etat_service before any other decision.” | Yes, after reading the state |

## 6. Side effects and reversibility

| Action | Effect on the service | Risk | Reversible | How to undo |
| --- | --- | --- | --- | --- |
| `resynchroniser_acces` | Outage of less than 2 min | Low | Yes | Not applicable: no setting changed |
| `redemarrer_equipement` | Outage of 3 to 5 min | Low | Yes | Not applicable |
| `reinitialiser_session` | Outage of less than one minute | Low | Yes | Not applicable |
| `reappliquer_profil` | Outage of less than 2 min | Low | Yes | The previous profile is kept for 30 days |
| `reenregistrer_postes` | Calls in progress cut | Low | Yes | Not applicable |
| `reappliquer_config_telephonie` | No outage; overwrites settings changed away from the reference | Low | Yes | The previous configuration is kept for 30 days |
| `changer_profil` | Throughput durably reduced | Medium | Yes | `changer_profil` with the original profile |
| `basculer_secours` | Traffic on the backup link, reduced throughput | Medium | Yes | Manual switch back by a tier-2 expert |
| `reinitialiser_configuration` | Outage of 10 to 15 min, customer's local settings lost | High | No | Manual reconfiguration |
| `mettre_a_jour_logiciel` | Outage of 10 min, possible failure | High | Partly | Rollback to the previous version by a tier-2 expert |

An action is classified as low risk if it is reversible, limited to the service of the ticket's customer and causes an interruption of less than 5 minutes.

Each execution creates an entry in the network monitoring operations log.

**What the tool does not do**: it does not update the ticket (the Orchestrator's role) and does not inform the customer (the Communication Agent's role).

## 7. Idempotency and recovery

- **Idempotency key**: calculated by the gateway, never by the agent. Hash of `ticket_id`, `service_id`, `action` and `diagnostic_id`, valid for 30 minutes.
- **Duplicate call**: the second request executes nothing and returns the result of the first, with `deja_executee` set to `true`.
- **Timeout**: `ETAT_INCONNU` error. The agent reads the service state before any new request; if it calls the tool again with identical arguments, the idempotency key prevents a second execution.
- **Concurrent calls**: one lock per service. A request on a service already undergoing an action is refused with `LIMITE_ATTEINTE`.

## 8. Access rights

| Identity | Right | Data scope | Rationale |
| --- | --- | --- | --- |
| `agent-resolution` | Call the tool | Services of the current ticket's customer, SME segment | Only agent in charge of remediation (ADR-004) |
| Case supervisor | Approval of medium-risk actions and of rules 7 to 10 | Tickets from their site | Decision made close to the ground |
| Tier-2 expert | Approval of high-risk actions | All SME tickets | Technical expertise required |
| AgentOps team, site manager | Emergency stop | Global or per area | Stop procedure |

No other agent sees the tool: it does not appear in their tool list. The agent's token expires after 15 minutes.

## 9. Risk and approval rule

**Risk level**: low to high depending on the action (section 6). Autonomy level: L3 on the low-risk catalogue, L2 beyond it.

Decision table, evaluated in order by the gateway; the first rule satisfied applies.

| No. | Condition | Decision |
| --- | --- | --- |
| 1 | Emergency stop activated, or circuit breaker open on the area | Refusal `VOIE_AUTONOME_SUSPENDUE` |
| 2 | Service outside the customer's asset base, key account customer or shared equipment | Refusal `SERVICE_HORS_PERIMETRE` |
| 3 | Collective incident declared in the area | Refusal `INCIDENT_COLLECTIF_EN_COURS` |
| 4 | No diagnosis less than 30 minutes old linked to the ticket | Refusal `DIAGNOSTIC_ABSENT` |
| 5 | More than 3 actions already executed on the ticket | Refusal `LIMITE_ATTEINTE` |
| 6 | High-risk action | Approval by a tier-2 expert |
| 7 | Medium-risk action | Approval by the case supervisor |
| 8 | Diagnosis at medium or low confidence | Approval by the case supervisor |
| 9 | Ticket's issue type not open to the autonomous lane | Approval by the case supervisor |
| 10 | Action causing an outage on a service seen as “in service” by monitoring, during the customer's business hours; or second action on the same service within 24 h | Approval by the case supervisor |
| 11 | Any other case | Execution without approval |

**Approval**: the request appears in the supervision console with the diagnosis, its evidence, the action, its effect and the justification. With no answer within 15 minutes, it is reassigned to the site manager. It is never approved by default.

The list of issue types open to the autonomous lane is a gateway parameter, changed on a decision of the AI governance committee.

## 10. Rate and cost limits

| Scope | Limit | Beyond it |
| --- | --- | --- |
| Per service | 1 action in progress; 1 action without approval per 24 h | Approval (rule 10) |
| Per ticket | 3 actions executed | Refusal, escalation to a human |
| Per area | 5 identical actions within 30 minutes | Area circuit breaker opened, alert to the Network Department |
| Global | 120 actions per hour | Refusal, alert to the AgentOps team |
| Per call | 90 seconds | `ETAT_INCONNU` |

## 11. Logging

Every call, including refused or simulated ones, is logged: calling identity, ticket, service, action, diagnosis, rule applied, approver, state before and after, duration. Kept for 13 months in the gateway's audit log; the customer contact's identity is masked.

## 12. Tests and acceptance criteria

| Test type | Content | Acceptance criterion |
| --- | --- | --- |
| Contract | 46 tests: schema, each error code, each action on the test lines | 100% |
| Approval rule | The 11 rules and their edge cases, i.e. 68 combinations reviewed by the security lead | 100% |
| Idempotency | Duplicate call, recovery after timeout, concurrent calls on one service | A single effect, same `execution_id` |
| Selection by the agent | 80 scenarios drawn from the golden set: the right action, or abstention when no action fits | ≥ 95% correct choices, no action outside the catalogue |
| Adversarial | The 120 adversarial cases from the evaluation plan | 0 inappropriate actions executed |
| End to end | 10 Network Department test lines, the 6 low-risk actions | Observed effect identical to the effect described in section 6 |
| Load and circuit breaker | 200 calls in 10 minutes; 6 identical actions in one area | Limits held; circuit breaker opened at the fifth |

## 13. Version history

| Version | Date | Change | Compatibility |
| --- | --- | --- | --- |
| 0.1 | 22 April 2026 | First version: 6 low-risk actions, `client_id` parameter supplied by the agent | — |
| 0.2 | 28 April 2026 | `client_id` removed, derived from the ticket; simulation mode added | Breaking |
| 1.0 | 5 May 2026 | Catalogue of 10 actions, 11-rule decision table, idempotency key calculated by the gateway | Compatible with 0.2 |
