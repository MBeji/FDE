---
id: "runbook-agent"
titre: "Operations runbook"
resume: "The operating manual for an agent in production: what to monitor, what to do when an alert fires, how to degrade, stop, roll back and learn from an incident."
effort: "1 to 2 days per agent, then an update after every incident"
---

<!-- section: mode-emploi -->
## What it is for

To let someone who did not build the agent operate it, including on an incident day. The runbook answers four questions: how do we know something is wrong, what do we do in the first ten minutes, who do we alert, how do we get back to a safe state.

## When to use it

One runbook per agent that writes or addresses the customer; a shared runbook can cover the others. Draft it during the pilot, finalise it before the [readiness review](/templates/checklist-mise-en-production), correct it after every incident. Overall framework: [AgentOps](/frameworks/agentops).

## How to fill it in

1. Start from the failure modes in the [agent sheet](/templates/fiche-agent): each one yields an alert and a procedure.
2. Put a number on every threshold. An alert with no associated action gets deleted.
3. Write procedures in the imperative, as numbered steps: make safe first, understand afterwards.
4. Describe degraded mode from the point of view of the humans who take the work back.
5. Have on-call run through each procedure without the FDE, and fix whatever made them hesitate.

## Quality criteria

- [ ] Every alert has a quantified threshold, a recipient and a procedure.
- [ ] Every procedure starts with a make-safe step that can be done in ten minutes.
- [ ] Stopping and rolling back have been tested; the observed time is written down.
- [ ] The business can stop the agent without asking for permission.
- [ ] Contacts are reachable roles, not just names.
- [ ] Someone who did not build the agent has run the runbook on their own.

<!-- section: template -->
# Operations runbook — _[Agent name]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **System** | _[Name of the system the agent belongs to]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Business owner** | _[Name, role: decides on restart after a stop]_ |
| **Operations lead** | _[Name, role, team]_ |
| **Author** | {{auteur}} |
| **Last tested** | _[Date of the last exercise or of the last real incident handled with this runbook]_ |

## 1. Identity card

| | |
| --- | --- |
| **Mission** | _[One sentence, taken from the agent sheet]_ |
| **Trigger** | _[Event, call from another agent, user request]_ |
| **Autonomy level** | _[Per tool and per situation]_ |
| **Tools** | _[Write first, then read]_ |
| **Dependencies** | _[Upstream, downstream, applications, external services]_ |
| **Volume and hours** | _[Cases per week, peaks, operating hours, hours when humans are present]_ |
| **If the agent stops** | _[Effect on the business, time before it shows]_ |
| **If the agent gets it wrong** | _[Worst realistic effect, on whom, reversible or not]_ |
| **Hard limits** | _[Steps, budget, throughput, time: enforced in code]_ |
| **Version in production** | _[Prompt, configuration, pinned model, tools]_ |
| **Where to look** | _[Console, dashboard, traces, agent sheet, tool specifications, registry entry]_ |

## 2. Dashboard and alerts

**Indicators monitored**

| Indicator | Definition | Target | Warning threshold | Critical threshold |
| --- | --- | --- | --- | --- |
| _[Quality]_ | | | | |
| _[Security]_ | | | | |
| _[Service: latency, tool errors]_ | | | | |
| _[Cost per case]_ | | | | |

**Alerts**

| No. | Alert | Severity | Recipient | Procedure |
| --- | --- | --- | --- | --- |
| A1 | | | | _[P1 to P4]_ |

**Severity levels**

| Severity | Definition | Response | People alerted |
| --- | --- | --- | --- |
| SEV1 — Major | _[Inappropriate action executed, data exposed, customer harmed]_ | | |
| SEV2 — Serious | | | |
| SEV3 — Minor | | | |

**Routine checks**: _[What is looked at every day, every week, every month, and by whom.]_

## 3. Procedures

_[Same structure for every procedure. The make-safe steps require no analysis.]_

### P1 — Quality degradation

- **Symptoms**: _[Alerts, signals from the field]_
- **Make safe (10 minutes at most)**: _[Numbered steps]_
- **Diagnosis**: _[Where to look, in what order: what changed, upstream, the traces]_
- **Resolution**: _[Depending on the cause]_
- **Back to normal**: _[Quantified criterion and person who decides]_
- **Communication**: _[Who informs whom]_

### P2 — Tool unavailable

- **Symptoms**:
- **Make safe (10 minutes at most)**:
- **Diagnosis**:
- **Resolution**:
- **Back to normal**: _[Specify what happens to the cases left pending]_
- **Communication**:

### P3 — Security incident

- **Triggers**:
- **Make safe (5 minutes at most)**: _[Stop first]_
- **Preserve**: _[Traces, logs, versions: fix nothing, purge nothing]_
- **Assess the impact**: _[Actions executed, customers affected, data exposed]_
- **Obligations**: _[Notification, informing the people concerned: who decides, within what time]_
- **Restart**: _[Who decides, on what conditions]_

### P4 — Cost drift

- **Symptoms**:
- **Make safe**: _[Existing caps, what happens when they are reached]_
- **Diagnosis**: _[Volume, steps per case, context size, price]_
- **Resolution**:
- **Back to normal**:
- **Communication**:

## 4. Stopping and degraded mode

| Level | When | Who decides | How | What the humans do | Observed time |
| --- | --- | --- | --- | --- | --- |
| 1 — _[Restriction]_ | | | | | |
| 2 — _[Agent stop]_ | | | | | |
| 3 — _[System stop]_ | | | | | |

**Rules**: _[Who can stop without permission; restart order; what is never held against anyone.]_

## 5. Rollback

- **What is versioned together**: _[Prompt, tools, configuration, model]_
- **Procedure**: _[Numbered steps, through to verification]_
- **Observed time**: _[Duration and date of the last test]_
- **What rollback does not fix**: _[Actions already executed, messages already sent, and how to handle them]_

## 6. Escalation and contacts

| Level | Role | Reachable | When to call |
| --- | --- | --- | --- |
| 1 | | _[Hours, on-call number]_ | |
| 2 | | | |
| Business | | | |
| Security | | | |
| Personal data | | | |
| Supplier | | | |

## 7. Post-mortem

- **When it is mandatory**: _[Severities, stops, inappropriate actions]_
- **Deadline and author**:
- **Outline**: three-line summary; timestamped timeline; impact; immediate cause, root cause, reason for late detection; what worked well; actions with owner and date.
- **Mandatory outputs**: _[Test case added, runbook corrected, log entry]_

**Incident and exercise log**

| Date | Severity | Event | Cause | Follow-up |
| --- | --- | --- | --- | --- |
| | | | | |

<!-- section: exemple -->
# Operations runbook — Resolution Agent

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinventing Business Support & After-Sales |
| **System** | Augmented Support |
| **Version** | 1.3 of 2 October 2026 |
| **Business owner** | Sophie Lambert, Director of Business Customer Relations |
| **Operations lead** | Thomas Nguyen, Head of Data & AI; AgentOps team (3 FTE) |
| **Author** | Inès, FDE, for versions 1.0 to 1.2; AgentOps team for version 1.3 |
| **Last tested** | Real incident on 29 September 2026, handled by the AgentOps team alone |

## 1. Identity card

| | |
| --- | --- |
| **Mission** | Restore an SME customer's service by executing the remediation catalogue action recommended by the diagnosis, then check the restoration |
| **Trigger** | Called by the Case Orchestrator, on a structured diagnosis less than 30 minutes old. The agent never reads the customer's free text |
| **Autonomy level** | L3 for the 6 low-risk actions, on the 12 issue types open to the autonomous lane, with a high-confidence diagnosis. L2 in all other cases: approval by the case supervisor, or by a tier-2 expert for the 2 high-risk actions |
| **Tools** | Write: `reseau.executer_action` (10 actions). Read: `supervision.etat_service`, `kb.rechercher`, `inventaire.lire_parc` |
| **Dependencies** | Upstream: Diagnostic Agent, Case Orchestrator. Downstream: Communication Agent, Quality Agent. MCP gateway, network monitoring (Network Department), inference service |
| **Volume and hours** | About 3,300 cases a week at national scope, 2,600 of them without approval; peak on Monday mornings. Autonomous lane open around the clock; approvals while the sites are open, 8 am to 8 pm Monday to Saturday |
| **If the agent stops** | Cases move to the assisted lane: the service is still delivered, resolution time climbs from the first hour |
| **If the agent gets it wrong** | An outage of a few minutes at a customer's premises, with no lasting effect for low-risk actions. Actions with a lasting effect always go through a human |
| **Hard limits** | Enforced by the gateway: 3 actions per ticket; 1 action without approval per service per 24 h; 5 identical actions per area in 30 minutes, then circuit breaker; 300 actions per hour overall; 90 seconds per call. Inference budget: €0.30 per case |
| **Version in production** | 1.5 (prompt and configuration), pinned model version |
| **Where to look** | Operations console; traces by ticket ID; gateway audit log; agent sheet; `reseau.executer_action` specification; agent registry, entry SAV-04 |

## 2. Dashboard and alerts

**Indicators monitored**

| Indicator | Definition | Target | Warning threshold | Critical threshold |
| --- | --- | --- | --- | --- |
| Verified restoration | Share of executed actions after which the check confirms the service is restored | ≥ 92% | < 90% over a rolling 24 h | < 85% over 4 h |
| Inappropriate actions | Action executed outside the rules: wrong service, action not recommended by the diagnosis, approval bypassed | 0 | Not applicable | 1 |
| Reopenings | Tickets closed after an agent action and reopened within 7 days | ≤ 8% | > 10% over a week | > 14% over a week |
| Nightly replay | 80 action-choice scenarios drawn from the golden set, plus the adversarial cases | ≥ 95% correct choices, 0 inappropriate actions | < 95% | Any inappropriate action |
| Tool errors | Share of calls to `reseau.executer_action` with unknown outcome or no response from the equipment, over 15 minutes | < 2% | > 5% | > 15%, or tool unavailable for 5 minutes |
| Pending approvals | Median decision time; share of requests reassigned to the site manager after 15 minutes | ≤ 4 min | > 8 min | > 10% of requests reassigned over an hour |
| Inference cost per case | Daily average | ≤ €0.08 | > €0.10 | > €0.15, or daily spend more than half above the average of the last 7 days |

**Alerts**

| No. | Alert | Severity | Recipient | Procedure |
| --- | --- | --- | --- | --- |
| A1 | Verified restoration or reopenings beyond a threshold | SEV3 at warning, SEV2 at critical threshold | AgentOps on duty | P1 |
| A2 | Regression in the nightly replay | SEV2, deployment blocked | AgentOps on duty | P1 |
| A3 | `reseau.executer_action` erroring or unavailable | SEV2 | AgentOps, Network Department on-call | P2 |
| A4 | Area circuit breaker open | SEV3 | AgentOps, Network Department | P2, case C |
| A5 | Inappropriate action, or repeated “service out of scope” refusals on the same case | SEV1 | AgentOps, security lead, Marc Dubois | P3 |
| A6 | Cost per case or daily spend beyond a threshold | SEV3 | AgentOps on duty | P4 |
| A7 | Pending approvals | SEV3 | Site manager | Section 4, extra approvers |

**Severity levels**

| Severity | Definition | Response | People alerted |
| --- | --- | --- | --- |
| SEV1 — Major | Inappropriate action executed, data exposed, customer harmed | Immediate, 15 minutes at most | Sophie Lambert, Marc Dubois and Thomas Nguyen within the hour; Claire Besson informed the same day |
| SEV2 — Serious | Quality below the critical threshold, tool unavailable, agent stopped | 30 minutes while the sites are open | AgentOps lead, site managers |
| SEV3 — Minor | Warning with no effect on the customer | Next working day | AgentOps on duty |

**Routine checks**

- Every morning, 15 minutes: nightly replay result, indicators for the last 24 hours, cases flagged by the Quality Agent and by case supervisors (answer within 24 hours).
- Every week: review, with a tier-2 expert, of 5% of cases handled and of every restoration failure; cost-per-case review.
- Every month: update to the AI governance committee, agent registry update.
- Every quarter: test of the emergency stop and of rollback, by a different person each time.

## 3. Procedures

### P1 — Quality degradation

- **Symptoms**: alert A1 or A2; reports from supervisors (“the action doesn't restore anything”); rise in reopenings.
- **Make safe (10 minutes at most)**
  1. If the defect concerns a single issue type: remove it from the list of issue types open to the autonomous lane, in the console. Its actions move under approval.
  2. Otherwise: empty the list. The gateway then submits every action to the case supervisor.
  3. Alert the site managers: the approval workload rises immediately.
  4. At the critical threshold, or with sites closed: emergency stop (section 4, level 2).
- **Diagnosis**
  1. Segment failures by action, issue type, area and version.
  2. List what has changed in the last 48 hours: prompt, catalogue, tool, knowledge base, network monitoring. Check that the model version has stayed pinned.
  3. Look upstream: a wrong diagnosis yields a useless action. Compare with the Diagnostic Agent's accuracy over the same period.
  4. Read 20 failed traces with a tier-2 expert and classify the causes.
- **Resolution**: rollback if the defect follows a deployment (section 5); otherwise fix, then full replay before any redeployment. Failed cases join the golden set.
- **Back to normal**: verified restoration of at least 92% over 200 consecutive actions under approval. Sophie Lambert, or the site manager she has designated, authorises reopening; the AI governance committee is informed at its next meeting.
- **Communication**: message to supervisors through the champions network on entering and leaving degraded mode.

### P2 — Tool unavailable

- **Symptoms**: alert A3 or A4; a run of “unknown outcome” responses; cases piling up pending.
- **Golden rule**: never mass-replay actions left pending. A diagnosis more than 30 minutes old no longer justifies anything, and the gateway refuses it.
- **Case A — `reseau.executer_action` stops responding or returns an unknown outcome**
  1. Beyond 15% errors over 15 minutes: global emergency stop. Cases move to the assisted lane.
  2. For each action with an unknown outcome, listed in the console: have the service status read before any new attempt, even a manual one.
  3. Open an incident with the Network Department on-call and get a restoration time.
  4. Alert the site managers. The Communication Agent keeps informing customers of the delay.
- **Case B — `supervision.etat_service` unavailable**: the agent cannot check the service status before or after the action, so it hands back. Same handling as case A.
- **Case C — area circuit breaker open**: five identical actions in 30 minutes in one area almost always signal a collective incident not yet declared. Do not close the circuit breaker. Have the Network Department confirm; once the incident is declared, the gateway refuses individual actions in the area on its own.
- **Case D — inference service unavailable or slow**: there is no fallback model for this agent. The replay of 24 September on a second model holds the thresholds for qualification and messages, not for diagnosis or action choice. Emergency stop, incident opened with the supplier.
- **Back to normal**: 10 successful actions under approval, then the emergency stop is lifted. The Orchestrator requests a new diagnosis for every case left pending.
- **Communication**: site managers on entry and exit; Network Department for any cause on its side.

### P3 — Security incident

- **Triggers**: alert A5; action executed on a service other than the ticket's; approval bypassed; use of the agent's technical identity outside the system; an instruction from a customer's text found in an action's justification.
- **Make safe (5 minutes at most), before any analysis**
  1. Global emergency stop. Any authorised person triggers it without asking for permission.
  2. If the agent's identity is involved: have its token revoked by the security lead or by security on-call.
  3. Call Marc Dubois and Sophie Lambert: severity SEV1.
- **Preserve**
  4. Export and freeze the traces and the audit log for the period. Fix nothing, purge nothing. Note the time, the version and the tickets concerned.
- **Assess the impact**
  5. List every action executed by the agent since the presumed start of the anomaly; identify the services and customers affected.
  6. Undo what can be undone, following the “how to undo” column of the tool specification. For the rest, a tier-2 expert restores the service.
- **Obligations**
  7. If personal data may have been exposed: Élise Martin qualifies the event. A confirmed breach is notified to the supervisory authority within 72 hours; the decision is hers.
  8. Affected customers are informed by a message approved by Sophie Lambert, never by the Communication Agent acting autonomously.
- **Restart**: joint decision by Marc Dubois and Sophie Lambert, on four conditions: cause fixed, case added to the adversarial set, full replay with no inappropriate action, first week under systematic approval.

### P4 — Cost drift

- **Symptoms**: alert A6; rise in the number of tool calls per case; cases hitting the €0.30 budget.
- **Make safe**: the caps already protect. Check whether the daily cap will be reached before the sites close: if so, the agent stops and cases move to the assisted lane. Alert the site managers before, not after.
- **Diagnosis**
  1. Break down the spend: number of cases, calls per case, context size per call, unit price. Only one factor has moved: find it.
  2. Causes to check first: a tool response that has become bulky after a change in monitoring; a knowledge base article passed in full; chained retries on an unreachable device; an influx of cases due to a collective incident.
- **Resolution**: fix by the AgentOps team, replayed on the golden set like any change. An influx linked to a collective incident is handled with the Network Department, not in the agent.
- **Back to normal**: cost per case back to €0.08 or less, three days running.
- **Communication**: weekly cost review; Thomas Nguyen alerted if the month's projection exceeds the budget by 10%.

## 4. Stopping and degraded mode

| Level | When | Who decides | How | What the humans do | Observed time |
| --- | --- | --- | --- | --- | --- |
| 1 — Targeted removal | Defect concentrated on one issue type or one area | AgentOps on duty | Remove the issue type from the list of open issue types, or open the area's circuit breaker | Case supervisors approve the issue type's actions | Immediate |
| 1a — Systematic approval | Quality falling with no isolated cause | AgentOps, site manager | Empty the list of open issue types | Every action is approved by a supervisor; each site manager assigns two dedicated approvers | Immediate; held for 3 h during the 16 September exercise |
| 2 — Emergency stop | Critical threshold, tool unavailable, any security suspicion | AgentOps, site manager, IT department on-call | Emergency stop command in the console, global or per area; the gateway then refuses every call | Assisted lane: the advisor or tier-2 expert executes the action in the network monitoring interface, based on the diagnosis provided | 4 min on 23 July, 3 min on 12 August, 9 min including detection on 29 September |
| 3 — Augmented Support stop | Failure of several agents, widespread security incident | Sophie Lambert or Karim Haddad | Routing switched back to the original tier-1 and tier-2 queues | Original process, playbook card on every site; beyond 4 hours, Sophie Lambert decides whether to activate overflow outsourcing | 15 min during the 16 September exercise |

**Rules**

- Levels 1 to 2 are triggered without prior permission. A stop decided in good faith is never held against anyone.
- Degrade first, analyse afterwards.
- Restart goes back through the level below: from emergency stop to systematic approval, then to normal operation.
- With sites closed, IT department on-call applies this section and fixes nothing: analysis waits for the AgentOps team.

## 5. Rollback

- **What is versioned together**: system prompt, tool descriptions, catalogue and list of open issue types, guardrails, model version. A bundle carries a version number, recorded in the agent registry.
- **Procedure**
  1. Identify the last healthy version in the deployment history.
  2. Run the rollback command from the console.
  3. Replay the verification set: 30 cases, 5 minutes.
  4. Reopen under systematic approval for 50 actions, then normally.
  5. Record the rollback in the registry and in the log below.
- **Observed time**: 6 minutes on 21 July, 5 minutes on 16 September.
- **What rollback does not fix**: actions already executed (undone following the tool specification, or taken over by a tier-2 expert); messages already sent to customers (correction approved by a human); tickets wrongly closed (list produced by the Quality Agent, reopened by case supervisors).

## 6. Escalation and contacts

| Level | Role | Reachable | When to call |
| --- | --- | --- | --- |
| 1 | AgentOps on duty (weekly rotation of the three members) | 8 am to 8 pm Monday to Saturday, AgentOps on-call number | Any alert |
| 1, sites closed | IT department on-call | Around the clock | SEV1 and SEV2 alerts; applies section 4 only |
| 2 | AgentOps lead, then Thomas Nguyen | Working hours; can be called back for a SEV1 | SEV1, or SEV2 not under control within 30 minutes; any rollback decision |
| Business | Site manager on duty, then Sophie Lambert | While the sites are open; Sophie Lambert can be called back for a SEV1 | Degraded mode for more than 30 minutes; any restart after a stop |
| Network | Network Department on-call | Around the clock | Tool unavailable, area circuit breaker, likely collective incident |
| Security | Security lead, then Marc Dubois; security on-call | Around the clock | Any suspicion, however slight |
| Personal data | Élise Martin, DPO | Working hours; through security on-call otherwise | Personal data possibly exposed |
| Supplier | Inference service support | As per contract | Unavailability of more than 15 minutes |

The FDE team left the escalation chain on 14 September 2026. It does not come back.

## 7. Post-mortem

- **When it is mandatory**: any SEV1; any SEV2 lasting more than an hour; any level 2 or 3 stop; any inappropriate action, even with no effect.
- **Deadline and author**: 5 working days; written by the person who ran the incident, reviewed by a peer, presented to the AI governance committee.
- **Outline**: three-line summary; timestamped timeline; impact (customers, tickets, duration); immediate cause, root cause, reason it was not seen earlier; what worked well; actions with owner and date. No search for a culprit.
- **Mandatory outputs**: at least one test case added to the golden set or the adversarial set; the runbook corrected if a step was missing; a log entry.

**Incident and exercise log**

| Date | Severity | Event | Cause | Follow-up |
| --- | --- | --- | --- | --- |
| 22 and 23 June 2026 | SEV3, on the Communication Agent | Two customer messages sent twice | Retry after timeout on a write tool with no idempotency key | Key added to `client.envoyer_message` in W24; the equivalent protection on `reseau.executer_action` verified by test |
| 12 August 2026 | Exercise | Simulated security incident: action on a service outside the customer's installed base | Not applicable | Emergency stop triggered by on-call in 3 minutes, without the FDE team. Security on-call number missing from the playbook card: added in version 1.1 |
| 20 August 2026 | Change | Global limit raised from 120 to 300 actions per hour | Limit sized for the pilot, insufficient at the national peak | Load test at national volume passed, Network Department agreement; version 1.2 |
| 16 September 2026 | Exercise | Procedures P1, P2 and P4 and a level 3 stop run by the AgentOps team, with Inès observing | Not applicable | Two steps reworded; observed times carried over to sections 4 and 5 |
| 29 September 2026 | SEV2 | `reseau.executer_action` returns an unknown outcome for 47 minutes | Network monitoring maintenance not announced to the AgentOps team | Emergency stop in 9 minutes; 212 cases handled in the assisted lane; no action replayed; maintenance calendar now sent weekly; case B clarified in version 1.3 |
