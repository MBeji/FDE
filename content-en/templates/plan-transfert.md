---
id: "plan-transfert"
titre: "Skills transfer plan"
resume: "The plan that makes the client able to operate, evaluate and evolve its agents without us: skills matrix, transfer methods, autonomy milestones and mission exit criteria."
effort: "1 to 2 days, then 1 h a week of follow-up"
---

<!-- section: mode-emploi -->
## What it is for

To make the FDE team's departure a non-event. The plan says who, at the client, must be able to do what, to what level and by when, and how this is established: through real tests, not presentations.

## When to use it

First version in the Design phase: the people to be trained are named before the pilot. Execution from the build onwards, in pairs; stepped up during the roll-out; closed at gate G7. Without it, the mission slides into [FDE dependency](/savoir/dependance-fde).

## How to fill it in

1. List the skills from what the FDE team actually does every week. The test: “if we disappear on Friday, what stops?”
2. Name a holder and a back-up for each critical skill.
3. Rate each person's starting level and target level.
4. Choose the method: pairing for hands-on skills, training for concepts, documentation for reference.
5. Attach observable, dated tests to each autonomy milestone.
6. Have the sponsor sign the mission exit criteria.

## Quality criteria

- [ ] Every critical skill has a named holder and a named back-up.
- [ ] Levels are established through real tests, not self-declared.
- [ ] Every milestone has a date, tests and an observer.
- [ ] The client has delivered a complete change on its own and handled an incident on its own.
- [ ] Repositories, access, documents and contracts are in the client's name.
- [ ] The mission exit criteria are signed by the sponsor.

<!-- section: template -->
# Skills transfer plan — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Client-side lead** | _[The person who will lead the team after the mission]_ |
| **FDE-side lead** | {{auteur}} |
| **Version** | _[1.0]_ of {{date}} |

## 1. Objective and scope

**At the end of the mission, the client's team can, on its own**: _[Three to five verbs: operate, evaluate, evolve, govern, measure.]_

**Outside the transfer scope**: _[What the client does not need to be able to do alone, and who covers it: supplier, another team.]_

## 2. Target team

| Target role | Person | From | Availability | In the team since |
| --- | --- | --- | --- | --- |
| | _[A name. A role with no name is a risk to record in section 8.]_ | | | |

## 3. Skills matrix

**Scale**: 0 not exposed; 1 has seen it done; 2 does it with support; 3 does it alone; 4 does it alone and can teach it.
**Reading a cell**: starting level → target level / observed level. A dash: person not concerned.
**Rule**: every critical skill has at least two people at level 3 by the end of the mission.

| Skill | Criticality | _[Person 1]_ | _[Person 2]_ | _[Person 3]_ | _[Person 4]_ |
| --- | --- | --- | --- | --- | --- |
| _[Verb and object: “run an incident”, not “know the runbook”]_ | _[Critical / Important]_ | _[1 → 3 / …]_ | | | |

**Gaps observed**: _[Cells where the observed level is below target, and what is planned.]_

## 4. Transfer methods

| Skills | Method | Content | FDE lead | Beneficiaries | Period | Proof of acquisition |
| --- | --- | --- | --- | --- | --- | --- |
| | _[Pairing / Training / Documentation]_ | | | | | _[An output or an observed action, not an attendance sheet]_ |

## 5. Autonomy milestones

| Milestone | Principle | Period | Tests | Observer | Outcome |
| --- | --- | --- | --- | --- | --- |
| 1. The client does it with us | The FDE leads, the client takes part in every action, then leads under guidance | | | | |
| 2. The client does it, we observe | The client leads; the FDE steps in only on request or in case of danger, and debriefs | | | | |
| 3. The client does it alone | The FDE no longer has control; every request for help is counted | | | | |

**Count of requests to the FDE team**: _[Per milestone: number of requests, and how many required an intervention.]_

## 6. Assets transferred

| Item | Location | Owner at the client | Status |
| --- | --- | --- | --- |
| _[Code, prompts, evaluation sets, runbooks, registry, dashboards, training materials, access, contracts]_ | | | _[Transferred on … / To do before …]_ |

## 7. Mission exit criteria

| No. | Criterion | Measure | Threshold | Outcome |
| --- | --- | --- | --- | --- |
| 1 | _[Operations]_ | | | |
| 2 | _[Incident]_ | | | |
| 3 | _[Change]_ | | | |
| 4 | _[Evaluation]_ | | | |
| 5 | _[Governance]_ | | | |
| 6 | _[Skills]_ | | | |
| 7 | _[Assets]_ | | | |

**Decision**: _[End of mission declared by {{sponsor}} on …, with or without reservations.]_

## 8. Risks

| Risk | Probability | Impact | Countermeasure | Owner |
| --- | --- | --- | --- | --- |
| | _[Low / Medium / High]_ | _[Low / Medium / High]_ | | |

## 9. After the mission

_[Planned measurement points, residual support and its limits, single channel for requests, date of the matrix review.]_

<!-- section: exemple -->
# Skills transfer plan — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Client-side lead** | Thomas Nguyen, Head of Data & AI |
| **FDE-side lead** | Yasmine, FDE lead |
| **Version** | Final version of 9 October 2026 (W39), with outcomes. Version 1.0 of 7 May 2026, attached to the design file |

## 1. Objective and scope

**At the end of the mission, the Voxalis team can, on its own**: operate Augmented Support and run an incident; evaluate every change on the golden set; evolve the agents, up to opening a new issue type; govern autonomy through the registry and the committee; measure value with finance.

**Outside the transfer scope**: running the inference platform, covered by the supplier's contract; the network applications, which stay with the Network Department; designing a multi-agent system for a new domain, for which support remains planned.

## 2. Target team

| Target role | Person | From | Availability | In the team since |
| --- | --- | --- | --- | --- |
| AgentOps lead | The seconded team's data engineer | IT department | Full time since W30 | W3 |
| Evaluation analyst, AgentOps team | One of the two seconded tier-2 experts | Nantes site | Full time since W30 | W3 |
| Agent engineer, AgentOps team | Engineer recruited internally | IT department | Full time | W32, on 17 August |
| Augmented Support product owner | The seconded product owner | Business Customer Relations | Full time | W6 |
| IT architect | The seconded IT architect | IT department | 2 days a week | W3 |
| Security lead | The seconded security lead | CISO's team | 1 day a week | W3 |
| Lead tier-2 expert | The second seconded tier-2 expert | Site | Half time | W3 |
| Case supervisor coordination | Nadia Cherif | Nantes site manager | Depending on the waves | W4 |

## 3. Skills matrix

**Scale**: 0 not exposed; 1 has seen it done; 2 does it with support; 3 does it alone; 4 does it alone and can teach it.
**Reading a cell**: level at the start of the Build phase (W18), or on arrival → target level / level observed on 9 October.
**Columns**: AL AgentOps lead; AE agent engineer; EA evaluation analyst; PO product owner; IA IT architect; SL security lead; TE lead tier-2 expert; NC Nadia Cherif.

| Skill | Criticality | AL | AE | EA | PO | IA | SL | TE | NC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Monitor day to day: dashboard, alerts, routine checks | Critical | 2 → 4 / 4 | 0 → 3 / 3 | 1 → 3 / 3 | 1 → 2 / 2 | — | — | — | — |
| 2. Run an incident: runbook, degraded mode, rollback, post-mortem | Critical | 1 → 4 / 4 | 0 → 3 / 3 | 1 → 2 / 2 | — | 2 → 3 / 3 | 2 → 3 / 3 | — | 1 → 3 / 3 |
| 3. Evaluate: replay the golden set, read a report, calibrate the judge model | Critical | 2 → 3 / 3 | 0 → 3 / **2** | 2 → 4 / 4 | 1 → 2 / 2 | — | — | 2 → 3 / 3 | — |
| 4. Enrich the golden set and the adversarial set | Critical | — | — | 3 → 4 / 4 | — | — | 2 → 3 / 3 | 3 → 4 / 4 | — |
| 5. Modify an agent and deploy it: prompt, configuration, guardrails | Critical | 2 → 3 / 3 | 0 → 3 / 3 | 1 → 2 / 2 | — | — | — | — | — |
| 6. Evolve a tool on the MCP gateway | Important | 2 → 3 / 3 | 0 → 3 / **2** | — | — | 2 → 4 / 4 | 1 → 2 / 2 | — | — |
| 7. Open a new issue type end to end | Critical | 1 → 3 / 3 | 0 → 3 / 3 | 1 → 3 / 3 | 1 → 3 / 3 | — | — | 2 → 3 / 3 | — |
| 8. Design a new agent: agent sheet, autonomy, risk analysis | Important | 1 → 3 / **2** | — | — | 1 → 3 / **2** | 1 → 3 / 3 | 1 → 2 / 2 | — | — |
| 9. Manage inference costs | Important | 1 → 3 / 3 | 0 → 2 / 2 | — | 1 → 2 / 2 | — | — | — | — |
| 10. Maintain security: access rights review, adversarial tests, incident response | Critical | 1 → 3 / 3 | — | — | — | 2 → 3 / 3 | 2 → 4 / 4 | — | — |
| 11. Govern: registry, autonomy extension file, committee preparation | Critical | 1 → 3 / 3 | — | — | 1 → 4 / 4 | — | — | — | — |
| 12. Measure value with finance | Important | — | — | — | 1 → 3 / 3 | — | — | — | — |
| 13. Train and coordinate case supervisors | Critical | — | — | — | 1 → 2 / 2 | — | — | 2 → 3 / 3 | 2 → 4 / 4 |

**Gaps observed**

- Each of the nine critical skills has at least two people at level 3: the rule is met.
- Four cells are below target. The agent engineer, who joined in W32, remains at level 2 on evaluation and on the gateway tools: internal pairing with the evaluation analyst and the IT architect, level 3 targeted for the end of November, to be confirmed at the +3-month measurement.
- Designing a new agent remains at level 2 for the AgentOps lead and the product owner: no agent was designed without the FDE team during the mission. This skill is outside the mission exit criteria and covered by the support described in section 9.
- Value measurement relies on the product owner alone; management control holds the financial calculation and ensures continuity.

## 4. Transfer methods

| Skills | Method | Content | FDE lead | Beneficiaries | Period | Proof of acquisition |
| --- | --- | --- | --- | --- | --- | --- |
| All, from the build | Pairing | Each FDE works with a Voxalis person, who is at the keyboard half the time; every decision is written up in an ADR | Léo, Inès | Seconded team | W18 to W29 | Prototype and pilot built in the Voxalis environment by the joint team |
| 1 and 2 | Paired on-call, then on-call alone | Joint rota during wave 1; AgentOps alone afterwards, FDE as second line until W35 | Inès | AL, AE, EA | W30 to W35 | Drills on 12 August and 16 September; real incident on 29 September |
| 3 and 4 | Training, then pairing | Two half-days: reading an evaluation report, calibrating a judge model; then monthly campaigns run by the analyst | Léo | EA, AL, TE | W30 to W35 | August evaluation report produced by the analyst, reviewed by Léo; September's produced alone |
| 5, 6 and 7 | Reverse pairing | Voxalis at the keyboard, FDE reviewing changes, then no more review | Léo, Inès | AE, AL, IA | W33 to W38 | Thirteenth issue type opened without the FDE team |
| 10 | Drill, then review | Security incident drill; quarterly review of gateway access rights | Inès, with Marc Dubois | SL, AL | W31, then W37 | Drill on 12 August; September access rights review led by the security lead |
| 11 and 12 | Joint preparation, then review, then withdrawal | Three AI governance committees and three value reviews prepared following this progression | Hugo | PO, AL | W30 to W38 | Committee of 1 October prepared and held without FDEs |
| 13 | Train the trainers | Nadia Cherif and the champions run the training modules from wave 2 | Change management expert | NC, champions, TE | W32 to W36 | 78 wave-3 advisors trained without an FDE trainer |
| All | Documentation | Agent sheets, tool specifications, runbooks, “opening a new issue type” guide, registry rules | Each for their own part | Whole team | W36 to W38 | Each document walked through and corrected by a Voxalis person who did not write it |

## 5. Autonomy milestones

| Milestone | Principle | Period | Tests | Observer | Outcome |
| --- | --- | --- | --- | --- | --- |
| 1. The client does it with us | The FDE team runs wave 1 paired with the Voxalis team | W30 to W32 | Paired on-call; first AI governance committee prepared jointly on 6 August; security incident drill on 12 August, emergency stop triggered by on-call in 3 minutes; national-volume load test on 20 August led by the IT architect | Yasmine | Reached on 21 August |
| 2. The client does it, we observe | The Voxalis team runs wave 2; the FDE team provides support on request | W33 to W35 | On-call held by the AgentOps team; extension of the autonomous lane from 9 to 12 issue types prepared by the AgentOps team and presented to the 3 September committee by the product owner; August evaluation report produced by the analyst | Yasmine, Thomas Nguyen | Reached on 11 September |
| 3. The client does it alone | The Voxalis team runs wave 3; the FDE team's write access is removed on 14 September | W36 to W39 | Incident on 29 September: emergency stop in 9 minutes, post-mortem published on 5 October; thirteenth issue type, “call forwarding not working”, opened in the assisted lane on 6 October after adding 40 annotated cases to the golden set, thresholds met; golden set replayed on a second model on 24 September; committee of 1 October held without FDEs | Thomas Nguyen, Sophie Lambert | Reached on 9 October |

**Count of requests to the FDE team**

| Milestone | Requests | Of which required an FDE team intervention |
| --- | --- | --- |
| 1 | Not applicable: the FDE team leads | Not applicable |
| 2 | 9 | 3 |
| 3 | 2 | 0 |

## 6. Assets transferred

| Item | Location | Owner at Voxalis | Status |
| --- | --- | --- | --- |
| Code for the agents, the gateway and the evaluation harness | Voxalis software forge, from day one | AgentOps lead | FDE write access removed on 14 September, access revoked on 9 October |
| Golden set (704 cases, including the initial 600) and adversarial set (126 cases) | Voxalis evaluation repository | Evaluation analyst; annotation by the tier-2 experts | Transferred; annotation guide up to date |
| Agent sheets, specifications of the nine tools, architecture document, ADRs | Voxalis document space | Product owner, IT architect | Transferred; reviewed in W37 |
| Runbooks | Document space, linked from the console | AgentOps lead | Resolution Agent runbook at version 1.3, written by the AgentOps team |
| Agent registry | AI governance committee space | AgentOps lead | Maintained by Voxalis since 3 September |
| Operations dashboard and alerts | Voxalis observability platform | AgentOps team | Transferred |
| Value dashboard | Management control | Product owner | Maintained by Voxalis; next measurement in January 2027 |
| Training materials and case simulator | Business Customer Relations | Nadia Cherif | Transferred; used without FDEs in wave 3 |
| Inference and platform contracts | IT department | Karim Haddad | In Voxalis's name from the start |

## 7. Mission exit criteria

Criteria agreed with version 1.0 of the plan and signed by Claire Besson.

| No. | Criterion | Measure | Threshold | Outcome on 9 October |
| --- | --- | --- | --- | --- |
| 1 | Operations without the FDE team | Consecutive weeks with no FDE intervention in production | 3 | 4 weeks, from W36 to W39 |
| 2 | Incident run alone | Real SEV2 or SEV1 incident or, failing that, a drill, post-mortem included | 1 | Incident of 29 September |
| 3 | Change delivered alone | Complete change, from evaluation cases to production | 1 | Thirteenth issue type, on 6 October |
| 4 | Evaluation maintained | Monthly evaluation report produced alone; golden set enriched | 1 report; additions every month | September report; 104 cases added since the start of the pilot |
| 5 | Governance maintained | AI governance committee prepared and held without FDEs; registry up to date | 1 meeting | Meeting of 1 October |
| 6 | Critical skills covered | People at level 3 per critical skill | 2 | Met on all nine skills |
| 7 | Assets in the client's name | Repositories, access, documents, contracts | 100% | Met; FDE access revoked on 9 October |

**Decision**: end of mission declared by Claire Besson at the closing steering committee on 9 October 2026, with one reservation: level 3 for the agent engineer on evaluation and tools, to be confirmed at the +3-month measurement.

## 8. Risks

| Risk | Probability | Impact | Countermeasure | Owner |
| --- | --- | --- | --- | --- |
| Departure of one of the three AgentOps team members | Medium | High | A back-up at level 3 for each critical skill; two IT department engineers trained to level 2 by March 2027 | Thomas Nguyen |
| Reflex return to the FDE team at the first difficulty | Medium | Medium | Single request channel, counted and reported to the committee; support capped at 5 days | Thomas Nguyen, Yasmine |
| Tier-2 experts called back to production: annotation and sample review abandoned | High | High | Time written into the schedule and into objectives; sample review rate tracked by the committee | Sophie Lambert |
| Model version change imposed by the supplier | Medium | High | Written requalification procedure, already run on 24 September; notice period set in the contract | AgentOps lead |
| Slow quality drift that no one looks at any more | Low | High | Blocking nightly replay; registry indicators read at every committee | AI governance committee |
| New domain launched without the method: no golden set, no signed-off baseline | Medium | Medium | Mandatory passage through the committee for any new agent; design support planned | Karim Haddad |

## 9. After the mission

- **Measurement points**: +3 months in January 2027 and +6 months in April 2027, with Hugo and Yasmine; they cover value and the skills matrix.
- **Residual support**: 5 days on demand until the +6-month measurement, triggered in writing by Thomas Nguyen. The FDE team advises and reviews; it does not take back control of production.
- **Designing a new agent**: 2 days of support reserved for the first agent designed by the Voxalis team, to bring this skill to level 3.
- **Matrix review**: every six months, by Thomas Nguyen, and whenever someone joins or leaves the team.
