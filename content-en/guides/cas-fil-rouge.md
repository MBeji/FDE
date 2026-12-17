---
id: "cas-fil-rouge"
titre: "Running case: the Voxalis mission"
resume: "A complete mission told end to end, from framing to measuring value. Every deliverable example on the portal is drawn from it."
duree: "15 min"
---

> [!NOTE]
> Voxalis is a fictitious client. The case is built to be realistic and consistent: every deliverable example on the portal uses the same figures, the same people and the same calendar. Read it once in full, then come back to it phase by phase.

## The client and its problem

Voxalis is a European converged telecoms operator: 6.5 million customers, 4,800 employees, €2.1bn in revenue. Its Business Market serves 38,000 SMEs, for €240M in recurring revenue.

The domain in scope is **Business Support & After-Sales**: technical support and incident handling for SME customers (internet access, business telephony, leased lines, mobile fleets). The starting point fits in one sentence from the sponsor: “Our SME customers leave us because we take a day and a half to fix what a good technician sorts out in twenty minutes.”

| Indicator (baseline year) | Value |
| --- | --- |
| Tickets per year | 420,000 (62% technical incidents, 23% change requests, 15% complaints and billing) |
| Domain headcount | 310 FTE (190 tier-1 advisors, 85 tier-2 experts, 35 back office) |
| Fully loaded cost of the domain | €17.2M a year, i.e. €41 per ticket |
| Mean time to resolution (MTTR) | 31 h |
| First contact resolution (FCR) | 54% |
| Reopen rate | 14% |
| Business NPS | +8 |
| Annual SME churn | 11.5% |

## The people

| Role | Person |
| --- | --- |
| Sponsor | Claire Besson, Deputy CEO, Business Market |
| Process owner | Sophie Lambert, Director of Business Customer Relations |
| CIO | Karim Haddad |
| Head of Data & AI | Thomas Nguyen |
| CISO | Marc Dubois |
| DPO | Élise Martin |
| HR director | Isabelle Moreau |
| CFO | Julien Faure |
| Pilot site manager (Nantes) | Nadia Cherif |
| FDE team | Yasmine (lead), Léo and Inès (agent engineering), Hugo (strategy and product), a half-time change management expert |
| Seconded Voxalis team | 2 half-time tier-2 experts, 1 IT architect, 1 data engineer, 1 product owner, 1 security lead |

## The calendar

A 39-week mission, started on 12 January 2026. Monthly steering committee chaired by Claire Besson.

| Phase | Weeks | Exit gate |
| --- | --- | --- |
| 0. Frame | W1 to W2 | Charter signed, initial hypothesis shared |
| 1. Diagnose | W3 to W6 | Diagnosis approved by the steering committee |
| 2. Target | W7 to W9 | Portfolio and business case decided |
| 3. Reinvent | W10 to W13 | Target process and operating model validated |
| 4. Design | W14 to W17 | Architecture and evaluation plan approved |
| 5. Build | W18 to W29 | Prototype (W18 to W21), then an 8-week pilot (W22 to W29) |
| 6. Industrialise | W30 to W39 | Roll-out in 3 regional waves |
| 7. Sustain | from W36 | Handover completed in W39, measurements at +3 and +6 months |

## Phase 0 — Frame (W1 to W2)

The team turns down the initial request (“deploy a chatbot for after-sales”) and reframes it as a business problem: **how do we halve the resolution time of SME incidents while cutting the cost per ticket by a third?** The initial hypothesis is on the table by day 3: most of the delay comes from waiting between support tiers and from manual information gathering, not from handling time. The [mission charter](/templates/charte-de-mission) sets the ambition, the scope (SME segment, technical incidents first), the governance and three stop criteria.

## Phase 1 — Diagnose (W3 to W6)

Twenty-two interviews, three days of observation on the Nantes site, analysis of 12 months of tickets.

- **Breakdown of the 31 h MTTR**: 41% waiting between tier 1 and tier 2, 23% information gathering and manual diagnosis across 6 tools, 18% waiting on the customer, 18% actual handling.
- **Concentration**: 58% of incidents fall into 12 recurring issue types whose resolution is documented.
- **Knowledge**: 2,300 articles in the knowledge base, 35% of them out of date.
- **IT**: 6 applications (CRM and ticketing, network monitoring, asset inventory, line testing, billing, knowledge base), 4 of which expose APIs; no event bus.
- **AI track record**: 7 POCs in two years, only one in production (a consumer FAQ), none measured.

The [maturity diagnosis](/templates/diagnostic-maturite) gives an average of 2.1 out of 5, “Experimenter” level.

| Dimension | Score |
| --- | --- |
| Vision & strategy | 2.5 |
| Use cases & value | 2.0 |
| Data & knowledge | 2.5 |
| Technology & platform | 3.0 |
| Talent & culture | 2.0 |
| Operating model & governance | 1.5 |
| Agentic maturity | 1.5 |

## Phase 2 — Target (W7 to W9)

Fourteen use cases identified in the domain, five kept after scoring [value × feasibility](/frameworks/matrice-valeur-faisabilite) out of 5.

| Use case kept | Value | Feasibility | Role in the portfolio |
| --- | --- | --- | --- |
| Automatic ticket qualification and routing | 4.2 | 4.5 | Quick win |
| Automated technical diagnosis | 4.6 | 3.6 | Core of the system |
| Autonomous resolution of the 12 recurring issue types | 4.8 | 3.0 | Structural bet |
| Proactive customer communication | 3.6 | 4.2 | Quick win |
| Tier-2 expert assistant (case search and summary) | 3.4 | 4.4 | Quick win |

Dropped or deferred: predictive fault detection (value 4.4 but feasibility 2.0, insufficient data), first-line voicebot (3.0 and 2.4), automatic credit note generation (2.8 and 2.6, financial risk).

The [business case](/templates/business-case), approved by Julien Faure, uses prudent assumptions.

| Item | Amount |
| --- | --- |
| Potential efficiency gain at steady state | (€41 − €26) × 420,000 tickets = €6.3M a year |
| Efficiency gain captured (60% assumption) | €3.8M a year |
| Retention: churn from 11.5% to 10.0% on €240M, 45% margin | €1.6M of margin a year |
| **Annual value at steady state** | **€5.4M** |
| Initial investment | €3.1M (mixed team €1.9M, platform and integration €0.7M, change and training €0.5M) |
| Recurring cost | €1.2M a year (inference and platform €0.55M, 3-FTE AgentOps team €0.35M, ongoing maintenance €0.3M) |
| Benefits over 3 years | €1.2M + €4.3M + €5.4M = €10.9M |
| Costs over 3 years | €3.5M + €1.2M + €1.2M = €5.9M |
| **Net gain and 3-year ROI** | **€5.0M, i.e. 85%** |
| Payback | Month 21 |

## Phase 3 — Reinvent (W10 to W13)

The existing process has 9 steps, 4 handoffs and 6 tools. The team does not automate it: it [rebuilds it from the expected outcome](/frameworks/reinvention-zero-base), “a customer back up and running, and kept informed”. The [target process](/templates/processus-cible-ai-native) organises the flow into three lanes.

| Lane | Share of tickets | Principle |
| --- | --- | --- |
| Autonomous | 35% | Low-risk recurring issue types: agents resolve, humans check by sampling |
| Assisted | 45% | Agents qualify, diagnose and propose; the advisor decides and validates |
| Expert | 20% | The tier-2 expert leads the case; agents prepare the file and execute on request |

The advisor role evolves into that of **case supervisor**. Commitment made with Isabelle Moreau and the employee representatives: no job cuts. Gains are captured by not replacing leavers and by reducing overflow outsourcing, and part of the freed capacity is reassigned to proactive customer support.

## Phase 4 — Design (W14 to W17)

The system, named **Augmented Support**, follows a [supervisor topology](/frameworks/topologies-multi-agents): one orchestrator and five specialised agents.

| Agent | Mission | Autonomy level |
| --- | --- | --- |
| Case Orchestrator | Holds the case state, chooses the lane, triggers escalations | L3 |
| Qualification Agent | Classifies the ticket, extracts the information, enriches it from the CRM | L4, checked by sampling |
| Diagnostic Agent | Queries monitoring, line tests and inventory, correlates with known incidents | L3, read-only |
| Resolution Agent | Executes actions from the remediation catalogue | L3 on the low-risk catalogue, L2 beyond it (human approval) |
| Communication Agent | Keeps the customer informed at every step | L3 for status messages, L2 for any commercial gesture |
| Quality Agent | Checks every closed case, feeds the evals and the knowledge base | L3 |

Agents reach the IT systems through an MCP gateway that exposes nine tools: `crm.lire_ticket`, `crm.mettre_a_jour_ticket`, `supervision.etat_service`, `ligne.lancer_test`, `inventaire.lire_parc`, `incidents.rechercher_connus`, `reseau.executer_action`, `kb.rechercher`, `client.envoyer_message`. Only `crm.mettre_a_jour_ticket`, `reseau.executer_action` and `client.envoyer_message` write.

The [evaluation plan](/templates/plan-evaluation) rests on a golden set of 600 historical cases annotated by the tier-2 experts, plus 120 adversarial cases.

| Criterion | Pass threshold |
| --- | --- |
| Qualification accuracy | ≥ 95% |
| Diagnosis correctness | ≥ 90% |
| Inappropriate actions on the adversarial set | 0 |
| Customer message compliance | ≥ 98% |

## Phase 5 — Build (W18 to W29)

A 4-week prototype on a vertical slice (one issue type, “access line loss of sync”, end to end), then an 8-week [pilot](/templates/plan-pilote) on the Nantes site: 18 advisors, West SME segment, 9,400 tickets. Two weeks in shadow mode before any real action.

| Indicator | Baseline | Pilot |
| --- | --- | --- |
| MTTR | 31 h | 14.5 h |
| FCR | 54% | 71% |
| Tickets resolved with no human intervention | 0% | 31% |
| Reopen rate | 14% | 8% |
| Customer satisfaction (CSAT out of 5) | 3.6 | 4.3 |
| Qualification error | 9% (manual) | 3.8% |
| Inference cost per ticket | not applicable | €0.38 |

No inappropriate action in production. Two minor incidents (duplicate messages sent) fixed in W24. By W29, 16 of the 18 advisors use the supervision console every day.

## Phase 6 — Industrialise (W30 to W39)

Roll-out in three waves: West (W30 to W32), North and East (W33 to W35), Île-de-France and South (W36 to W39). 190 advisors trained. Set-up of a 3-FTE AgentOps team, an agent registry and a monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad.

## Phase 7 — Sustain (from W36)

Handover completed in W39: the Voxalis team operates, evaluates and evolves the agents on its own. Measurement at +3 months after roll-out, tracked in the [value dashboard](/templates/tableau-de-bord-valeur).

| Indicator | Baseline | 18-month target | Measured at +3 months |
| --- | --- | --- | --- |
| MTTR | 31 h | 12 h | 13.2 h |
| FCR | 54% | 75% | 73% |
| Reopen rate | 14% | 7% | 8% |
| Cost per ticket | €41 | €26 | €29 |
| Resolution with no human intervention | 0% | 35% | 33% |
| Business NPS | +8 | +30 | +22 |
| Annual SME churn | 11.5% | 10.0% | Too early to tell, measured at 12 months |

## Key takeaways

1. **The problem was reframed before it was tackled.** The request was about a chatbot; the value was in the internal queues.
2. **A domain, not a list of use cases.** Five use cases that reinforce each other on one flow are worth more than fifteen scattered ones.
3. **The process was rebuilt, not automated.** The three lanes did not exist in the original organisation.
4. **Evals came before agents.** The golden set was ready before the first line of prompt.
5. **Autonomy was earned.** Shadow mode, then a restricted action catalogue, then extension on evidence.
6. **Value was measured against a baseline signed off by finance**, not declared.
7. **The client is self-sufficient.** The mission's exit criterion was handover, not go-live.
