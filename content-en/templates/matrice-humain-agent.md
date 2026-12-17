---
id: "matrice-humain-agent"
titre: "Human-agent responsibility matrix"
resume: "For each activity in the target process: who performs it, which named human answers for the outcome, at what autonomy level, when the agent escalates and how its work is checked. The document that makes delegation to agents explicit and enforceable."
effort: "Half a day of preparation, a 2-hour workshop, an update at every change in autonomy"
---

<!-- section: mode-emploi -->
## What it is for

Activity by activity, the matrix answers the question the business, the HR director and the CISO all ask: when an agent acts, who answers for it? It separates whoever performs the work from whoever answers for the outcome, and the latter is always a named person. It is the basis for the agent sheets, for sizing supervision and for the role sheets.

## When to use it

In the [Reinvent](/methode/reinventer) phase, once the lanes of the [target process](/templates/processus-cible-ai-native) are defined. It is updated after design, then at every extension or reduction of autonomy. Its principles are those of the [augmented RACI](/frameworks/raci-augmente) and the [autonomy levels](/frameworks/niveaux-autonomie).

## How to fill it in

1. List the activities of the target process, isolating every situation where the risk changes: same tool, different level.
2. For each row, name who performs it, then the person who answers for the outcome. An agent, a team or a committee answers for nothing.
3. Set the autonomy level per activity and per situation.
4. Write testable escalation conditions, with the recipient.
5. Choose the control mode and quantify the human workload it creates.

## Quality criteria

- [ ] Each row names a person, with first name and surname, who answers for the outcome.
- [ ] No activity that writes data or commits the customer is left without an approval or control rule.
- [ ] Escalation conditions can be verified by a test, not by judgement.
- [ ] Each escalation has a recipient and a time limit.
- [ ] The supervision workload is quantified and fits within headcount.
- [ ] The conditions for extending and rolling back autonomy are written down.

<!-- section: template -->
# Human-agent responsibility matrix — {{client}} — {{domaine}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Process owner** | _[Name, position]_ |
| **Version** | _[0.1]_ of {{date}} |
| **Author** | {{auteur}} |
| **Scope** | _[Process, population, site]_ |

## 1. Conventions

**Autonomy levels**

| Level | The agent | The human |
| --- | --- | --- |
| L0 | Does not take part | Does everything |
| L1 | Informs and suggests | Decides and executes |
| L2 | Prepares the complete action | Approves each action before execution |
| L3 | Acts alone within a defined scope, escalates exceptions | Supervises, can take back control |
| L4 | Acts alone across the whole scope | Checks after the fact by sampling and on alert |
| L5 | Plans and handles its own exceptions | Sets objectives and audits |

**Roles**

| Role | Held by | What it does in the process |
| --- | --- | --- |
| _[Human or agent role]_ | _[Name or population]_ | |

**Rule**: the “Answers for the outcome” column contains only named people. Whoever performs the work may be an agent; whoever answers for it never is.

## 2. Matrix

| No. | Activity | Performed by | Answers for the outcome | Autonomy level | Escalation conditions | Control mode |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | _[Verb + object. One row per risk situation.]_ | _[Agent or human role]_ | _[First name Surname]_ | _[L0 to L5]_ | _[Testable condition: to whom, within what time]_ | _[Prior approval / Real-time supervision / Sampling of x% / Automatic check / Periodic review]_ |

## 3. Supervision workload

| Human task | Expected volume | Unit time | Workload | Held by |
| --- | --- | --- | --- | --- |
| _[Approval, decision, sample review, exception takeover]_ | _[Per day or per week]_ | | | |

**Check**: _[Does the total workload fit within headcount? An approval rate close to 100% with decisions taking a few seconds would signal a sham control.]_

## 4. Autonomy trajectory

| Activity | Current level | Target level | Evidence required | Who decides | Rollback condition |
| --- | --- | --- | --- | --- | --- |
| | | | _[Volume, threshold, observation period]_ | | _[Threshold or event that brings the level back down]_ |

**Activities that will not move up**: _[Write them down, so the debate is not reopened]_

## 5. Sign-off

| Signed off by | Position | Date |
| --- | --- | --- |
| | _[Process owner, HR director, CISO]_ | |

<!-- section: exemple -->
# Human-agent responsibility matrix — Voxalis — Business Support & After-Sales

| | |
| --- | --- |
| **Mission** | Reinventing Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Process owner** | Sophie Lambert, Director of Business Customer Relations |
| **Version** | 2.0 of 5 May 2026. Version 1.0, approved at the steering committee on 9 April, described agent functions; version 2.0 replaces them with the six agents of the Augmented Support system, settled in the Design phase |
| **Author** | Hugo and Léo, FDE |
| **Scope** | SME technical incidents; Nantes site pilot, 18 advisors |

## 1. Conventions

**Autonomy levels**: the method's L0 to L5 scale, unchanged.

**Roles**

| Role | Held by | What it does in the process |
| --- | --- | --- |
| Case supervisor | The 18 advisors at the Nantes site | Decides in the assisted lane, approves medium-risk actions, checks the autonomous lane by sampling, takes over exceptions |
| Tier-2 expert | Tier-2 experts, including the two seconded ones | Runs the expert lane, approves high-risk actions, reviews sampled diagnoses, validates articles |
| Site manager | Nadia Cherif | Answers for decisions taken on her site; receives approvals left unanswered; can stop a lane |
| Process owner | Sophie Lambert | Answers for the rules entrusted to the agents and for their results across the domain |
| Agent operations | Mixed FDE and Voxalis team during the pilot, AgentOps team afterwards | Monitors, fixes, deploys; can stop an agent |
| Case Orchestrator | Agent | Holds the case state, chooses the lane, triggers escalations |
| Qualification Agent | Agent | Classifies the ticket, extracts the information, enriches it from the CRM |
| Diagnostic Agent | Agent | Queries network monitoring, line testing and asset inventory, correlates with known incidents |
| Resolution Agent | Agent | Executes the actions in the remediation catalogue |
| Communication Agent | Agent | Keeps the customer informed at each step |
| Quality Agent | Agent | Checks every closed case, feeds the evaluations and the knowledge base |

**Rule**: the “Answers for the outcome” column contains only named people.

## 2. Matrix

| No. | Activity | Performed by | Answers for the outcome | Autonomy level | Escalation conditions | Control mode |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Qualify the ticket: classify, extract, enrich | Qualification Agent | Sophie Lambert | L4 | Issue type not recognised, key account customer or insufficient confidence: the case supervisor qualifies | Weekly 3% sample reviewed by supervisors; accuracy of at least 95% on the golden set replayed every night |
| 2 | Choose the lane, hold the case state | Case Orchestrator | Sophie Lambert | L3 | Case with no progress for 2 h, repeat incident, open complaint: case supervisor | Weekly review of lane switches |
| 3 | Establish the technical diagnosis | Diagnostic Agent | Sophie Lambert | L3, read-only | Low confidence, more than 8 tool calls without a conclusion, tool unavailable for more than 60 seconds, suspected security incident: tier-2 expert | 5% of diagnoses reviewed each week by tier-2 experts; alert if weekly accuracy falls below 88% |
| 4 | Run a line test during the customer's business hours | Diagnostic Agent, after approval | Nadia Cherif | L2 | Always submitted to the case supervisor | Approval logged; approval time tracked |
| 5 | Execute a low-risk remediation on an issue type open to the autonomous lane | Resolution Agent | Sophie Lambert | L3 | Service not restored, diagnosis at medium or low confidence, second action on the service within 24 h, three actions on the ticket: case supervisor | Automatic check that service is restored; every closed case checked by the Quality Agent; 5% reviewed by supervisors |
| 6 | Execute a medium-risk remediation | Resolution Agent, after approval by the case supervisor | Nadia Cherif | L2 | No answer within 15 minutes: site manager. Never approved by default | Prior approval; refusal rate and decision time tracked |
| 7 | Execute a high-risk remediation | Resolution Agent, after approval by a tier-2 expert | Sophie Lambert | L2 | Equipment shared between several customers: outside the catalogue, reserved for the Network Department | Prior approval, logged with its justification |
| 8 | Decide in the assisted lane | Case supervisor, on the agents' proposal | Nadia Cherif | L2 | Complex case, multi-site customer: switch to the expert lane with the case file | Share of proposals accepted without correction, target of at least 85%; control cases with a known error, injected every week |
| 9 | Run an expert lane case | Tier-2 expert; the agents execute on request | Sophie Lambert | L1 | On-site intervention: back office. Collective incident: Network Department | Monthly peer review of cases between experts |
| 10 | Inform the customer of their incident's status | Communication Agent | Nadia Cherif | L3 | Open complaint, message outside the template, customer asking for a person: case supervisor | Message compliance of at least 98%, checked by the Quality Agent |
| 11 | Grant a commercial gesture | Case supervisor; the Communication Agent prepares the message | Nadia Cherif | L2 | Beyond the supervisor's delegated authority: site manager | Human decision every time; monthly review of gestures granted |
| 12 | Check every closed case | Quality Agent | Thomas Nguyen | L3 | Action outside the rules or non-compliant message: agent operations and site manager, the same day | Monthly calibration on 50 cases scored by tier-2 experts |
| 13 | Publish or correct a knowledge base article | Tier-2 expert, on the Quality Agent's proposal | Sophie Lambert | L2 | Always validated before publication | No article served to the agents without a validation less than 12 months old |
| 14 | Open an issue type to the autonomous lane, extend or reduce an autonomy | Weekly pilot review, then AI governance committee | Sophie Lambert and Karim Haddad | L0 | Incident: immediate rollback, without waiting for the forum | Evidence file; decision recorded in the agent registry |
| 15 | Stop an agent or a lane | Site manager or agent operations | Karim Haddad | L0 | Security incident: Marc Dubois informed within the hour | Stop and degraded mode tested before the pilot |

How to read it: of fifteen activities, nine are performed by an agent alone or after approval, and none has an agent answering for it. Rows 3 and 4, like rows 5, 6 and 7, concern the same tool: it is the situation that changes the level, not the agent.

## 3. Supervision workload

Estimated for the pilot, at the target lane split: 9,400 tickets expected over 8 weeks, around 235 per working day.

| Human task | Expected volume | Unit time | Workload | Held by |
| --- | --- | --- | --- | --- |
| Decision in the assisted lane (45% of tickets) | 105 a day | 30 min, including the exchange with the customer | 53 h a day | 18 case supervisors |
| Greeting and informing customers in the autonomous and expert lanes | 130 contacts a day | 7 min | 15 h a day | Case supervisors |
| Taking over autonomous lane exceptions | 10 a day | 30 min | 5 h a day | Case supervisors |
| Approving medium-risk actions and line tests | 25 a day | 2 min | 1 h a day | Case supervisors |
| Sampling checks on the autonomous lane (5%) | 4 a day | 10 min | 1 h a day | Case supervisors, on a rota |
| Expert lane cases (20% of tickets) | 47 a day | Variable | Current tier-2 workload, without rebuilding the case file | Tier-2 experts |
| Review of sampled diagnoses (5%) | 59 a week | 10 min | 10 h a week | The two seconded tier-2 experts |

**Check**: the supervisors' workload is around 75 h a day, against 126 h available from 18 people. The capacity freed up, around 40%, is consistent with the efficiency gain in the business case; how it is used is set in the target operating model. The approval volume, 25 a day for the site, is far from rubber-stamping. Alert threshold: an approval rate above 98% with a decision time below 10 seconds triggers a review of the rule.

## 4. Autonomy trajectory

| Activity | Current level | Target level | Evidence required | Who decides | Rollback condition |
| --- | --- | --- | --- | --- | --- |
| 3. Diagnosis | L3 | L4 on a given issue type | 500 consecutive diagnoses with accuracy of at least 95% on that issue type | AI governance committee | Weekly accuracy below 88%: back to L3 and full review |
| 5. Low-risk remediation | Shadow mode, then L2, then L3 on a restricted catalogue | L3 on recurring issue types | Per issue type: no inappropriate action, reopens below the 14% baseline | Sophie Lambert on the pilot review's proposal, then AI governance committee | One inappropriate action: issue type withdrawn from the autonomous lane the same day |
| 6. Medium-risk remediation | L2 | L3 for a given action | The action has proven itself under approval: refusal rate measured, no incident | AI governance committee, with the Network Department | One incident: back to L2 |
| 10. Status messages | L3 | L3 | Not applicable | — | Compliance below 98% over a week: human proofreading before sending |

**Activities that will not move up**: commercial gestures (row 11) and high-risk remediations (row 7) remain subject to a human decision. Line testing during business hours (row 4) stays at L2 as long as it can cut the customer's service.

## 5. Sign-off

| Signed off by | Position | Date |
| --- | --- | --- |
| Sophie Lambert | Process owner | 5 May 2026 |
| Isabelle Moreau | HR director, for the case supervisor and expert roles | 5 May 2026 |
| Marc Dubois | CISO, for rights and approvals | 6 May 2026 |
| Karim Haddad | CIO, for the stop and degraded mode | 6 May 2026 |
