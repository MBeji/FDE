---
id: "rex-voxalis-sav-augmente"
titre: "Lessons learned — Augmented Support at a telecoms operator"
resume: "Thirty-nine weeks to rebuild an operator's enterprise customer service around a multi-agent system: MTTR from 31h to 13.2h, FCR from 54% to 73%, but cost per ticket still above target at +3 months."
secteur: "Telecoms"
---

> [!NOTE]
> These lessons learned are drawn from the [running case](/guides/cas-fil-rouge), which is fictional. Voxalis does not exist; the client is named because it is fictional. The text serves as a writing model: real lessons learned are anonymised and contain no figure that could identify the client.

## Context

Voxalis, a converged telecoms operator, serves 38,000 SMEs. Its Business Support & After-Sales domain handled 420,000 tickets a year with 310 FTEs, at a fully loaded cost of €17.2M, i.e. €41 per ticket. Mean time to resolution (MTTR): 31h. First contact resolution (FCR): 54%. Annual SME churn: 11.5%. The initial request: “roll out a chatbot for customer service”. The organisation was coming off seven POCs in two years, only one in production, none measured.

## What we did

- **Frame (W1-W2).** Chatbot turned down, request reframed: halve resolution time for SME incidents and cut cost per ticket by a third. Hypothesis put forward on day 3: the lead time comes from waiting and data gathering, not from handling.
- **Diagnose (W3-W6).** 22 interviews, 3 days on the Nantes site, 12 months of tickets. MTTR broke down into 41% waiting between tier 1 and tier 2, 23% data gathering across 6 tools, 18% waiting on the customer, 18% actual handling. 58% of incidents fell under 12 documented reasons.
- **Target (W7-W9).** 14 use cases, 5 selected on a single flow. Business case approved by the CFO: €5.4M of annual value at cruising speed, €3.1M of investment, 85% ROI over 3 years.
- **Reinvent (W10-W13).** Process rebuilt in three lanes (autonomous 35%, assisted 45%, expert 20%), advisor turned case supervisor, written commitment to no job cuts.
- **Design (W14-W17).** An orchestrator and five agents, an MCP gateway with nine tools, three of which write. A golden set of 600 annotated cases and 120 adversarial cases ready before the first prompt.
- **Build (W18-W29).** Prototype on one reason end to end, then an 8-week pilot in Nantes (18 advisors, 9,400 tickets), including 2 weeks in shadow mode.
- **Industrialise and sustain (W30-W39).** Three regional waves, 190 advisors trained, a 3-FTE AgentOps team, a monthly AI governance committee. Transfer completed in W39.

## Results

| Indicator | Baseline | Pilot | +3 months | 18-month target |
| --- | --- | --- | --- | --- |
| MTTR | 31h | 14.5h | 13.2h | 12h |
| FCR | 54% | 71% | 73% | 75% |
| Reopening | 14% | 8% | 8% | 7% |
| Resolution without a human | 0% | 31% | 33% | 35% |
| Cost per ticket | €41 | — | €29 | €26 |
| Enterprise NPS | +8 | — | +22 | +30 |
| SME churn | 11.5% | — | not measurable | 10.0% |

No inappropriate action in production. Inference cost during the pilot: €0.38 per ticket.

## What worked

- **Reframing at the framing stage.** The MTTR breakdown disqualified the chatbot in one slide.
- **Evaluations before agents.** The thresholds (qualification ≥ 95%, zero inappropriate actions on the adversarial set) settled the design debates.
- **Autonomy per tool.** Diagnostic Agent read-only, Resolution at L3 on the low-risk catalogue only, Communication at L2 for any commercial gesture. The CISO signed off because the scope was bounded.
- **The commitment on jobs**, made with the HR director before the pilot: 16 of 18 advisors were using the supervision workstation every day in W29.
- **The mixed team**, which made the transfer credible from the start.

## What we would do differently

- **Idempotent writes.** Two incidents of customer messages sent twice, fixed in W24. The cause: a retry after an orchestrator error replayed the call to `client.envoyer_message` without an idempotency key. The adversarial set tested inappropriate actions, not retries. From now on we would add replay and partial-failure cases to the evaluation plan of every tool that writes.
- **Cost capture.** At +3 months, €29 per ticket against a target of €26. The time savings are there; turning them into euros depends on the pace of leavers not replaced and of the reduction in outsourcing, which we had modelled too linearly. We would build a month-by-month capture schedule with finance and the HR director from the Target phase onwards.
- **Churn.** €1.6M of the €5.4M rests on retention, which cannot be measured before 12 months. We should have set, from framing onwards, a leading indicator tracked monthly (complaints from at-risk SMEs, for example) rather than a single distant measurement point.

## Key takeaways

1. A quantified breakdown of the problem is worth more than any demo for redirecting a request.
2. Every tool that writes must be tested on replays and retries, not only on adversarial cases.
3. Captured gain is planned with finance and the HR director; it does not mechanically follow time savings.
4. For every benefit that is slow to measure, plan a leading indicator.
5. The mission was over when the client operated on its own, not at go-live.

See also: [value register](/frameworks/registre-de-valeur), [shadow mode](/savoir/mode-fantome), [mission lessons learned](/templates/rex-mission).
