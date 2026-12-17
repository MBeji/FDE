---
id: "rex-mission"
titre: "Mission lessons learned"
resume: "The outline for the end-of-mission review: what we did, what worked, what we would do differently and what the pool should take from it, ready to be anonymised and then published."
effort: "1 day, including a 1 h team session"
---

<!-- section: mode-emploi -->
## What it is for

Turning a mission into knowledge the pool can use. A useful lessons-learned document is precise (decisions, figures, mistakes) and honest: the “what we would do differently” section is the one colleagues read first.

## When to use it

Within three weeks of the end of the mission, based on the log kept every week; to be completed after the +3 month measurement. A mission stopped partway also deserves its lessons learned. Full approach: [Capitalising](/guides/capitaliser).

## How to fill it in

1. Bring the team together for an hour, with a peer from outside: timeline, key decisions, surprises.
2. Quantify the results against the baseline, with the measurement date.
3. Write each lesson in three parts: what happened, the effect, what we recommend.
4. List the contributions to the portal and open the pull requests.
5. **Anonymise before any publication in field knowledge**: no client name, no person's name, no figure, place or date that could identify them. The named version stays in the mission space. Expected standard: [this example](/savoir/rex-exemple-assurance-sinistres).

## Quality criteria

- [ ] Results are quantified against the baseline, with their measurement date.
- [ ] “What we would do differently” has at least three points, including one uncomfortable one.
- [ ] Every lesson could change a decision on another mission.
- [ ] Contributions to the portal are listed, with an author and a status.
- [ ] The version for publication is anonymised and approved by the mission lead.

<!-- section: template -->
# Mission lessons learned — {{client}}

> [!IMPORTANT]
> Internal, named version: it stays in the mission space. Only a version anonymised according to the last section is put forward for field knowledge.

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Sector, for the published version** | _[Broad: “insurance”, “telecommunications”]_ |
| **Period** | _[Dates, duration in weeks]_ |
| **Team** | _[FDE team and seconded client team]_ |
| **Author** | {{auteur}} |
| **Version** | {{date}} |
| **Status** | _[Internal version / Anonymised version published on …]_ |

## Context

_[Five lines: the client, the domain, the problem as it was framed, the quantified starting point, the history weighing on the mission.]_

## What we did

| Phase | Weeks | What we did | Decision that mattered |
| --- | --- | --- | --- |
| _[Frame]_ | | | _[The one that, taken differently, would have changed what followed]_ |

## Results

| Indicator | Baseline | _[Pilot]_ | _[Latest measurement, date]_ | Target |
| --- | --- | --- | --- | --- |
| | | | | |

- **Value**: _[Gain captured against gain planned; projection; what cannot yet be measured.]_
- **Trust**: _[Incidents, inappropriate actions, compliance gaps.]_
- **Adoption**: _[Actual usage observed.]_
- **Client self-sufficiency**: _[What the client's team does on its own, backed by tests.]_

## What worked

_[Three to five practices. A practice seen once lives here; seen twice, it becomes a pattern.]_

| Practice | What happened | Observed effect | Repeat when |
| --- | --- | --- | --- |
| | | | |

## What we would do differently

_[Three to five points. Write what the team actually paid for, not what makes a good story.]_

| What happened | What it cost | What we would do |
| --- | --- | --- |
| | | _[A precise action, at a precise point in the method]_ |

## Key takeaways

_[Three to five complete sentences. Each must be quotable on its own.]_

## Contributions to the portal

| Type | Page | Contribution | Author | Status |
| --- | --- | --- | --- | --- |
| _[Lessons learned / Pattern / Anti-pattern / Framework / Template]_ | _[Link to the page created or modified]_ | | | _[Proposed / Integrated / Published]_ |

## Anonymisation before publication

| Item in the internal version | In the published version |
| --- | --- |
| Name of the client, people, internal products | _[Broad sector, roles]_ |
| Exact figures: customers, headcount, revenue, volumes | _[Ratios and orders of magnitude]_ |
| Places and precise dates | _[“A regional site”, date in YYYY-MM format]_ |
| Extracts of prompts, tickets, data | _[Rewritten examples]_ |

- [ ] Contract confidentiality clause reread.
- [ ] No re-identification possible by cross-referencing sector, size, place and date.
- [ ] Text approved by the mission lead.
- [ ] Pull request opened, two reviewers including one from outside the subject.

<!-- section: exemple -->
# Mission lessons learned — Voxalis

> [!NOTE]
> Internal, named version. Voxalis is a fictitious client, created for the portal: that is what allows it to be detailed here as in the [published lessons learned](/savoir/rex-voxalis-sav-augmente). For a real mission, only a version anonymised according to the last section leaves the mission space.

| | |
| --- | --- |
| **Mission** | Reinventing Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Sector, for the published version** | Telecommunications |
| **Period** | From 12 January to 9 October 2026, 39 weeks |
| **Team** | Yasmine (lead), Léo and Inès (agent engineering), Hugo (strategy and product), a half-time change management expert; six seconded Voxalis staff |
| **Author** | Yasmine, with the whole team; lessons-learned session on 20 October 2026 with a peer from outside the mission |
| **Version** | 23 October 2026, completed on 22 January 2027 after the +3 month measurement |
| **Status** | Internal version |

## Context

Voxalis, a converged telecoms operator, serves 38,000 SMEs. Its Business After-Sales handles 420,000 tickets a year with 310 FTE, for €17.2M. An incident takes 31 hours on average to resolve, and 11.5% of SMEs churn every year. The initial request fitted on one line: “deploy a chatbot for after-sales”. The company was coming out of seven POCs in two years, only one in production and none measured; its AI-Native maturity was assessed at 2.1 out of 5.

## What we did

| Phase | Weeks | What we did | Decision that mattered |
| --- | --- | --- | --- |
| Frame | W1 to W2 | Request reframed as a problem: halve resolution time, cut cost per ticket by a third | Sign three stop criteria with the charter |
| Diagnose | W3 to W6 | 22 interviews, three days of observation in Nantes, 12 months of tickets analysed | Break down the lead time before talking about solutions: 41% waiting between tier 1 and tier 2, 18% actual handling |
| Target | W7 to W9 | 14 use cases identified, 5 selected on a single flow; business case approved by finance | Assume a prudent 60% capture; set the voicebot aside |
| Reinvent | W10 to W13 | Process rebuilt into three lanes; case supervisor role | Secure management's commitment: no job cuts |
| Design | W14 to W17 | Six agents, MCP gateway with nine tools, golden set of 600 cases and 120 adversarial cases | Separate diagnosis and resolution after measurement: 91% accuracy against 84% |
| Build | W18 to W29 | Prototype on one issue type, then an 8-week pilot in Nantes, two weeks of it in shadow mode | Open the autonomous lane issue type by issue type: 4, then 9, then 12 |
| Industrialise | W30 to W39 | Three regional waves, 190 advisors trained, AgentOps team, agent registry, AI governance committee | Launch wave 1 under five dated reservations rather than wait |
| Sustain | From W36 | Handover confirmed through tests; +3 month measurement | Remove our write rights from the start of wave 3 |

## Results

| Indicator | Baseline | Pilot, W29 | +3 months, January 2027 | 18-month target |
| --- | --- | --- | --- | --- |
| Mean time to resolution (MTTR) | 31 h | 14.5 h | 13.2 h | 12 h |
| First contact resolution (FCR) | 54% | 71% | 73% | 75% |
| Reopen rate | 14% | 8% | 8% | 7% |
| Resolution with no human intervention | 0% | 31% | 33% | 35% |
| Cost per ticket | €41 | Not measured | €29 | €26 |
| Business NPS | +8 | Not measured | +22 | +30 |
| Annual SME churn | 11.5% | Not measured | Too early to conclude | 10.0% |

- **Value**: at +3 months, €2.8M of efficiency gains captured at an annual run rate, against €3.8M targeted at steady state. Three-year projection: €4.7M net gain against €5.0M in the business case, payback in month 22 instead of month 21. The €1.6M expected from retention will only be measurable in October 2027.
- **Trust**: no inappropriate action in production. Two minor incidents in W24, duplicate messages sent, fixed within the week.
- **Adoption**: 16 advisors out of 18 using it daily at the end of the pilot; 190 advisors trained as the waves rolled out.
- **Client self-sufficiency**: handover completed in W39. The Voxalis team ran a real incident on its own, opened a thirteenth issue type on its own and held its AI governance committee on its own.

## What worked

| Practice | What happened | Observed effect | Repeat when |
| --- | --- | --- | --- |
| Turn down the solution, sign off the problem | The requested chatbot acted on first contact. The hypothesis set out on day three placed the delay elsewhere | The diagnosis confirmed it: 64% of the lead time came from waits and manual gathering. The mission tackled the right problem | The request names a tool |
| Golden set before the first prompt | 600 cases annotated by the tier-2 experts during design | It settled the split into agents, grounded the pilot go-ahead and made the experts guarantors of the system rather than its critics | Always; negotiate expert time from the charter onwards |
| Shadow mode, then opening issue type by issue type | Two weeks with no real action; autonomous lane opened on 4 issue types, then 9, then 12, each time on evidence | No inappropriate action; the CISO and the sites gave their trust on the strength of a track record | An agent writes to a system or to a customer |
| Employment commitment before design | Management committed on jobs in the Reinvent phase, with staff representatives | Advisors judged the tool, not their future: 16 out of 18 used it every day at the end of the pilot | The business case counts an efficiency gain |
| Waves as a measurement and handover device | Three waves; regions not yet deployed served as a control group, and each wave matched an autonomy milestone | Attribution of gains accepted by finance without debate; by wave 3, the Voxalis team was leading on its own | The roll-out can be split up |

## What we would do differently

| What happened | What it cost | What we would do |
| --- | --- | --- |
| 35% of the knowledge base articles were out of date. We knew it in W5; the work only started at design | In the prototype, 14 of the 60 failures analysed came from an out-of-date article. The countermeasure was a filter on articles validated within the last 12 months, not a clean-up | Start the documentation work from the diagnosis, with a business owner and a deadline |
| Idempotency was specified for the network action tool, deemed risky, but not for sending messages, deemed harmless | Two duplicate messages in front of customers, during the first week of real actions | Make idempotency mandatory for every write tool and test replays before the pilot |
| Six seconded people had been building with us since W3, but the AgentOps team only came into being in W30, and its third member arrived in W32 | Operations handover squeezed into ten weeks; one member still at level 2 on two skills at closure; end of mission declared with a reservation | Have the operations team appointed at gate G4 and put it on on-call duty in pairs from the pilot onwards |
| Team leaders' targets stayed expressed as average handling time until wave 2 | For three weeks, West management steered by two contradictory logics; a reservation at the readiness review | Address management targets in the Reinvent phase, together with the target role |
| The steering committee long read “from €41 to €26 per ticket” as a cash saving | At +3 months, we had to explain that €29 per ticket meant €2.8M captured, not €5M | Track the capture rate from the pilot and present potential and captured on two lines at every steering committee |

## Key takeaways

1. The delay lay in the queues between support tiers, not in the handling: break the indicator down before designing anything.
2. The golden set is the asset that stays: it was used to design, to decide, to convince, then to hand over.
3. Autonomy is granted issue type by issue type, on evidence. An extension refused for being 0.8 points below the threshold shows that governance works.
4. The operations handover starts at the pilot, not at roll-out.
5. A capacity gain is not a financial gain: capture is managed as a separate indicator.

## Contributions to the portal

| Type | Page | Contribution | Author | Status |
| --- | --- | --- | --- | --- |
| Lessons learned | [Voxalis lessons learned](/savoir/rex-voxalis-sav-augmente) | Version of this document for field knowledge | Yasmine | Published |
| Pattern | [Shadow mode](/savoir/mode-fantome) | Quantified example: two weeks, exit criteria, opening on 4 issue types | Léo | Proposed |
| Pattern | [Progressive autonomy](/savoir/autonomie-progressive) | Rule for opening an issue type and example of a refused extension | Inès | Proposed |
| Anti-pattern | [FDE dependency](/savoir/dependance-fde) | Symptom added: operations team not appointed by the end of design | Yasmine | Proposed |
| Framework | [Do you need an agent?](/frameworks/faut-il-un-agent) | Quantified example of the separation between diagnosis and resolution | Léo | Integrated |
| Template | [Data and IT systems review](/templates/revue-donnees-si) | Check line on the obsolescence of the documentation base | Hugo | Proposed |
| Template | [Tool specification](/templates/specification-outil) | Mandatory “idempotency” field for every write tool | Inès | Integrated |
| Template | [Readiness review](/templates/checklist-mise-en-production) | Item 6.2: management targets consistent with the new process | Change management expert | Integrated |
| Template | [Operations runbook](/templates/runbook-agent) | Rule: never mass-replay actions left pending | Inès | Integrated |
| Template | [Value dashboard](/templates/tableau-de-bord-valeur) | “From potential to captured” section, with the observed capture rate | Hugo | Integrated |
| Template | [Handover plan](/templates/plan-transfert) | Request counter; removal of write rights as a test | Yasmine | Integrated |

## Anonymisation before publication

Table applied to a real mission; it shows what this document would become.

| Item in the internal version | In the published version |
| --- | --- |
| “Voxalis”, “Augmented Support” | “A European telecoms operator”, “the system” |
| Claire Besson, Sophie Lambert, Nadia Cherif | “The sponsor”, “the process owner”, “the pilot site manager” |
| 38,000 SMEs, 420,000 tickets, 310 FTE, €17.2M | “Several tens of thousands of business customers”, “several hundred thousand tickets a year”, ratios |
| MTTR from 31 h to 13.2 h; cost per ticket from €41 to €29 | “Resolution time more than halved”; “cost per ticket cut by nearly 30%” |
| Nantes site; from 12 January to 9 October 2026 | “A regional site”; date in 2026-10 format |
| Tool names, extracts of tickets and prompts | Tool categories, rewritten examples |

- [x] Contract confidentiality clause reread.
- [x] No re-identification possible by cross-referencing: checked by the outside peer.
- [x] Text approved by Yasmine, mission lead.
- [x] Pull request opened, two reviewers including one from outside the subject.
