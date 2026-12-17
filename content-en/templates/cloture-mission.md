---
id: "cloture-mission"
titre: "Mission close-out"
resume: "The document that closes a mission cleanly: review against the objectives and the business case, handover status, remaining commitments and their owners, residual risks, possible extensions, sponsor satisfaction, knowledge capture and exit checklist."
effort: "1 to 2 days, plus the close-out interview with the sponsor"
---

<!-- section: mode-emploi -->
## What it is for

A badly closed mission leaves access open, commitments without an owner and value nobody will measure. The close-out establishes what was achieved, with figures that are signed off or explicitly provisional, and what remains to be done, with a name on every line. It proves that the end-of-mission criterion is a self-sufficient client, not go-live. Finally, it captures the learning before the team disperses.

## When to use it

In the last two weeks of the mission, after the handover and before the last steering committee, which approves it. It draws on the [handover plan](/templates/plan-transfert) and the [value dashboard](/templates/tableau-de-bord-valeur), and prepares the [mission lessons learned](/templates/rex-mission).

## How to fill it in

1. Take the objectives from the charter, word for word, and set the measured results against them.
2. Distinguish value signed off by finance, provisional measurement and projection.
3. For each capability handed over, state whether the client is self-sufficient, with evidence.
4. Give every remaining commitment a client owner and a date.
5. Hold the satisfaction interview with the sponsor, without the team.
6. Tick the exit checklist line by line, with evidence.

## Quality criteria

- [ ] Every result states its source and its status: signed off, provisional, projected.
- [ ] No remaining commitment has a member of the FDE team as its sole owner.
- [ ] Residual risks have an owner on the client side.
- [ ] The client's data is returned or deleted, with a certificate.
- [ ] At least one pattern or template of the pool is improved.

<!-- section: template -->
# Mission close-out — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Sponsor** | {{sponsor}} |
| **Domain** | {{domaine}} |
| **Period** | _[Start date]_ to _[end date]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |

## 1. Summary

_[Five lines at most, conclusion first: what was achieved, what remains to be proven, what the client now does on its own, the decision requested from the steering committee.]_

## 2. Objectives and measured results

| Charter objective | Indicator | Baseline | Target | Measured | Measurement status | Source |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | _[Signed off / Provisional / Projected]_ | |

## 3. Value delivered against the business case

| Item | Business case | Delivered or committed | Status | Comment |
| --- | --- | --- | --- | --- |
| Initial investment | | | | |
| Recurring cost | | | | |
| Year 1 benefits | | | | |
| Value at cruising speed | | | | |

**Next signed-off measurement**: _[Date, indicators, finance owner]_

## 4. Handover status

| Capability | Client owner | Status | Evidence |
| --- | --- | --- | --- |
| _[Operations]_ | | _[Self-sufficient / Self-sufficient with support / Not self-sufficient]_ | _[What the client team did on its own]_ |
| _[Evaluation]_ | | | |
| _[Agent evolution]_ | | | |
| _[Governance]_ | | | |
| _[Training and adoption]_ | | | |
| _[Value measurement]_ | | | |

## 5. Remaining commitments

| Commitment | Client owner | Possible support from the pool | Due |
| --- | --- | --- | --- |
| | | | |

## 6. Residual risks

| Risk | Probability | Impact | Countermeasure in place | Owner |
| --- | --- | --- | --- | --- |
| | | | | |

## 7. Extension opportunities

| Opportunity | Origin | Prerequisites | Proposed next step |
| --- | --- | --- | --- |
| | _[Opportunity map, feedback from the field, sponsor request]_ | | |

## 8. Sponsor satisfaction

- **Date and format of the interview**: _[Date, duration, participants]_
- **Overall score**: _[out of 10]_
- **What created value**: _[Points cited by the sponsor]_
- **What should have been done differently**: _[Points cited by the sponsor]_
- **Would the sponsor recommend the pool?** _[Yes / No, and why]_

## 9. Knowledge capture

| Item | Type | Link or owner | Status |
| --- | --- | --- | --- |
| | _[Lessons learned / Pattern / Anti-pattern / Improved template / Reusable component]_ | | |

## 10. Exit checklist

| Item | Done | Evidence | Owner |
| --- | --- | --- | --- |
| Named access disabled (accounts, VPN, badges) | | | |
| Laptops and equipment returned | | | |
| Client data returned or deleted from the team's environments | | _[Certificate of deletion]_ | |
| Code, configurations and evaluation sets in the client's repositories | | | |
| Documentation handed over and validated by its future owner | | | |
| Contractual and administrative close-out | | | |
| Lessons learned written and anonymised | | | |

## 11. Sign-off

| Role | Name | Date | Decision |
| --- | --- | --- | --- |
| Sponsor | {{sponsor}} | | |
| Process owner | | | |
| FDE lead | {{auteur}} | | |

<!-- section: exemple -->
# Mission close-out — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Domain** | Business Support & After-Sales |
| **Period** | 12 January to 9 October 2026 (39 weeks) |
| **Version** | 1.0 of 8 October 2026, close-out steering committee |
| **Author** | Yasmine, FDE lead |

## 1. Summary

Augmented Support is rolled out to all five sites and 190 advisors are trained. The pilot proved the value mechanism: MTTR from 31 h to 14.5 h, 31% of tickets resolved without human intervention, no inappropriate action. The value of the scaled scope is not yet signed off: first measurement by finance in January 2027. The Voxalis team has been operating, evaluating and evolving the agents on its own since W38. Decision requested: close the mission and hand the remaining commitments to the named owners.

## 2. Objectives and measured results

| Charter objective | Indicator | Baseline | Target | Measured | Measurement status | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Halve the resolution time for SME incidents | MTTR | 31 h | 12 h at 18 months | 14.5 h (pilot) | Signed off | Pilot review, W29 |
| | MTTR | 31 h | 12 h at 18 months | 13.9 h (West wave, W32 to W38) | Provisional | Value dashboard |
| Cut the cost per ticket by a third | Cost per ticket | €41 | €26 at 18 months | Not measured to date | Projected | Measurement at +3 months |
| Improve first-contact resolution | FCR | 54% | 75% | 71% (pilot) | Signed off | Pilot review |
| Reduce reopenings | Reopen rate | 14% | 7% | 8% (pilot) | Signed off | Pilot review |
| Resolve simple cases without human intervention | Share of tickets | 0% | 35% | 31% (pilot); 32% (West wave) | Signed off; provisional | Pilot review; dashboard |
| Customer satisfaction | CSAT out of 5 | 3.6 | not set | 4.3 (pilot) | Signed off | Post-closure surveys |
| Retention | SME churn | 11.5% | 10.0% | Too early to conclude | Projected | Measurement at 12 months |
| Guardrail | Inappropriate actions in production | not applicable | 0 | 0 | Signed off | Quality Agent, AgentOps review |

## 3. Value delivered against the business case

| Item | Business case | Delivered or committed | Status | Comment |
| --- | --- | --- | --- | --- |
| Initial investment | €3.1M | €2.95M committed | Provisional | Final figures closed by management control in November |
| Recurring cost | €1.2M a year | 3-FTE AgentOps team in place; inference at €0.38 per ticket on the pilot | Projected | Consistent with the €0.55M inference and platform budget |
| Year 1 benefits | €1.2M | No value signed off to date | Projected | Efficiency gains are captured by not replacing leavers and by reducing overflow: they show up with a delay |
| Value at cruising speed | €5.4M a year | Mechanism demonstrated on the pilot | Projected | Return on investment expected in month 21, to be confirmed at +6 months |

**Next signed-off measurement**: at +3 months after scale-up, mid-January 2027: MTTR, FCR, reopenings, cost per ticket, resolution without human intervention, NPS. Owner: Julien Faure, with Sophie Lambert.

## 4. Handover status

| Capability | Client owner | Status | Evidence |
| --- | --- | --- | --- |
| Agent operations | AgentOps lead, reporting to Thomas Nguyen | Self-sufficient | 3-FTE team; on-call handled alone since W36; two alerts handled without the FDE team |
| Evaluation | Thomas Nguyen; golden set owned by Sophie Lambert | Self-sufficient | Golden set extended to 842 cases plus the adversarial cases; weekly replay and annotation run by Voxalis |
| Agent evolution | Voxalis product owner | Self-sufficient with support | Two prompt changes released alone in W37 and W38; a design review by the pool requested for the next new write tool |
| Governance | AI governance committee, co-chaired by Sophie Lambert and Karim Haddad | Self-sufficient | Three sessions held; one decision to widen autonomy taken on evidence |
| Training and adoption | Nadia Cherif, with the site managers | Self-sufficient | 190 advisors trained; onboarding module for new joiners taken over by internal training |
| Value measurement | Julien Faure, management control | Self-sufficient with support | Calculation method validated; first signed-off measurement due in January 2027 |

## 5. Remaining commitments

| Commitment | Client owner | Possible support from the pool | Due |
| --- | --- | --- | --- |
| Signed-off measurement at +3 months | Julien Faure | Review of the method by Hugo, half a day | January 2027 |
| Signed-off measurement at +6 months, including a return-on-investment review | Julien Faure | None | April 2027 |
| Measurement of SME churn at 12 months | Claire Besson | None | End of 2027 |
| Return to the catalogue of the 2 network actions with no rollback procedure | Thomas Nguyen, Marc Dubois | None | As decided by the Network Department |
| Reaching the 18-month targets (MTTR 12 h, cost €26) | Sophie Lambert | Monthly one-hour check-in with Yasmine until April 2027 | July 2027 |

## 6. Residual risks

| Risk | Probability | Impact | Countermeasure in place | Owner |
| --- | --- | --- | --- | --- |
| Migration of the network supervision tool planned for 2027 | High | Diagnostic Agent blind if the tool's interface changes | `supervision.etat_service` tool isolated in the MCP gateway; migration project informed; golden set replay mandatory before switchover | Karim Haddad |
| Deprecation of the model used | Medium | Quality regression | Procedure for qualifying a new model; pinned version | AgentOps lead |
| Gains captured more slowly than planned (fewer leavers) | Medium | Year 2 benefits delayed | Reassignment of freed capacity tracked in the value register | Isabelle Moreau, Julien Faure |
| Golden set wear: new cases not covered | Medium | Over-optimistic evaluations | Weekly annotation, quarterly representativeness review | Sophie Lambert |

## 7. Extension opportunities

| Opportunity | Origin | Prerequisites | Proposed next step |
| --- | --- | --- | --- |
| Extend Augmented Support to change requests (23% of tickets) | Opportunity map, excluded scope | Write access to the installed-base inventory, action catalogue | 2-week framing in the first quarter of 2027 |
| Complaints and billing (15% of tickets) | Opportunity map, O14 | Access to billing, involvement of management control | Rapid diagnosis |
| Predictive fault detection | Use case deferred in W9 (value 4.4, feasibility 2.0) | Supervision history collected since W10, to be judged sufficient | Data review in March 2027 |
| Guided reporting in the new customer portal | Opportunity map, O11 | Customer portal redesign delivered | Requirements already passed to the project |

## 8. Sponsor satisfaction

- **Date and format of the interview**: 7 October 2026, 45 minutes, Claire Besson and the pool's mission lead, without the team.
- **Overall score**: 9 out of 10.
- **What created value**: reframing the problem in the first week; baseline figures signed off by finance before any build; the commitment to staff kept, which defused resistance.
- **What should have been done differently**: involve the Network Department from framing rather than at diagnosis; an automated value dashboard earlier.
- **Would the sponsor recommend the pool?** Yes, and proposes the extension to change requests.

## 9. Knowledge capture

| Item | Type | Link or owner | Status |
| --- | --- | --- | --- |
| Mission lessons learned, anonymised | Lessons learned | [Augmented Support lessons learned](/savoir/rex-voxalis-sav-augmente), Yasmine | Reviewed, publication in W41 |
| Vertical slice on one issue type before the pilot | Pattern | [The vertical slice](/savoir/tranche-verticale), Léo | Example added |
| Two weeks of shadow mode and switchover test | Pattern | [Shadow mode](/savoir/mode-fantome), Inès | Example added |
| Demo cases drawn by the business | Improved template | [Sprint plan](/templates/plan-de-sprint), Léo | Done |
| “Reversibility of actions” line and idempotency key for write tools | Improved template | [Security checklist](/templates/checklist-securite-conformite), [LLMOps checklist](/templates/checklist-llmops), Inès | Done |
| MCP gateway and evaluation replay bench | Reusable component | Hugo, anonymised documentation for the pool | In progress, W41 |

## 10. Exit checklist

| Item | Done | Evidence | Owner |
| --- | --- | --- | --- |
| Named access disabled (5 accounts, VPN, head office and Nantes badges) | Scheduled | Deactivation scheduled for 9 October, IT department confirmation to be attached | Léo |
| Laptops and equipment returned | Scheduled | Return scheduled for 9 October, return receipt to be attached | Léo |
| 12-month ticket extract and staging copies deleted from the team's environments | Yes | Certificate of deletion countersigned by Élise Martin and Marc Dubois | Inès |
| Code, configurations, golden set and adversarial set in the Voxalis repositories | Yes | Voxalis repositories since W1 (LOG-02); Voxalis owners and maintainers verified; removal of the FDE team's write rights scheduled for 9 October | Inès |
| Documentation handed over: agent sheets, architecture dossier, evaluation plan, runbooks, agent registry | Yes | Validated by the AgentOps lead and Thomas Nguyen | Léo |
| Contractual and administrative close-out | In progress | End-of-mission report to be signed at the steering committee | Yasmine |
| Lessons learned written and anonymised | Yes | Review by a peer from the pool | Yasmine |

## 11. Sign-off

| Role | Name | Date | Decision |
| --- | --- | --- | --- |
| Sponsor | Claire Besson | 8 October 2026 | Mission closed; remaining commitments handed to the named owners |
| Process owner | Sophie Lambert | 8 October 2026 | Approved |
| FDE lead | Yasmine | 8 October 2026 | Approved |
