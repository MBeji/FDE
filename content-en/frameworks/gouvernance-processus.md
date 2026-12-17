---
id: "gouvernance-processus"
titre: "Process governance: owner, control plan, continuous improvement"
resume: "What holds the process together after go-live: an end-to-end owner, a versioned reference model, indicators read on three tiers following the 10-20-70 rule, a control plan and reviews that loop back on the traces."
origine: "BPM practice and the Control step of Lean Six Sigma"
---

## In short

An agent has an owner, a registry and a lifecycle: that is [AI governance](/frameworks/gouvernance-ia). But the client is not buying agents, it is buying a process that holds its lead times and costs. Process governance sets out who answers for it end to end, on which indicators, and how it improves once the FDE team has left. It comes from BPM (Business Process Management) and the Control step of Lean Six Sigma.

For an FDE, it is what stops the pilot's result from eroding within six months. An agentic system drifts in three ways: the business changes, the data changes, the models change. Only an owner who looks at the process, and not at each agent, sees all three.

## When to use it

- In the [Reinvent](/methode/reinventer) phase, to name the owner of the target process and write their mandate.
- In the [Industrialise](/methode/industrialiser) phase, to put the control plan and the reviews in place.
- In the [Sustain](/methode/perenniser) phase, to check that the client runs them on its own.

Do not create one more body if an AI governance committee already exists: separate the decisions, not the meetings. Do not set it up for a prototype: a control plan with no production to control is paperwork.

## How to apply it

### 1. Name an end-to-end owner

A business person, with a written mandate: they answer for the process indicators, arbitrate between the teams that serve it, decide on rule changes and have an improvement budget. If the process crosses three divisions and nobody owns it as a whole, that is the first risk to raise with the sponsor.

### 2. Maintain a reference model

The [process model](/frameworks/bpmn-agentique), its rules register and the [human-agent matrix](/templates/matrice-humain-agent) are versioned together. Every change goes through a request: who raises it, which rule changes, which evaluation covers it, who approves. A prompt modified without the model having changed is a deviation.

### 3. Read the indicators on three tiers

The [10-20-70 rule](/frameworks/regle-10-20-70) allocates effort. It also allocates attention: the indicators are read from top to bottom, and an indicator at the bottom is only discussed if it explains an indicator at the top.

| Tier | Indicator | What it tells you | Source |
| --- | --- | --- | --- |
| **70 — Process and people** | Cycle time, median and 90th percentile | Is the customer served faster? | Process traces |
| | Cost per transaction, including human cost and inference cost | Is the value captured? | Management control |
| | Right first time, rework rate | Is speed degrading quality? | Process traces |
| | Human intervention rate, by lane | Is the real autonomy the one that was designed? | Decision log |
| | Adoption: daily use, proposals accepted without correction, workarounds | Are teams working in the new flow? | Workstation, observation |
| | Conformance: share of cases following a planned path | Is the real flow the designed flow? | Trace analysis |
| **20 — Technology and data** | Availability and latency of the tools exposed to agents | Is the information system handling the load? | Observability |
| | Knowledge freshness, data completeness | Are the agents working on real information? | Knowledge base, data checks |
| | Inference cost per case | Does the recurring cost stay within the business case? | FinOps tracking |
| **10 — Models and agents** | Evaluation scores on the replayed golden set | Is there a regression? | Evaluation pipeline |
| | Drift: gap between quality sampled in production and the baseline; change in incoming cases | Has the world changed under the agent? | Reviewed samples, traces |
| | Escalations and lane switches | Where is the agent in doubt? | Decision log |
| | Inappropriate actions | Are the guardrails holding? Must stay at zero | Review of closed cases |

Two readings are traps. A rising human intervention rate signals an agent in difficulty. A rate of acceptance without correction approaching 100%, with decisions taken in a few seconds, signals that validation has become a reflex.

### 4. Write the control plan

For each indicator kept: its definition, its source, its frequency, its baseline and its target, an alert threshold, the planned response and the person who triggers it. A threshold with no written response is useless. The [control plan](/templates/plan-de-controle-processus) fits on one page per process.

### 5. Allocate the decisions

| Decision | Who decides |
| --- | --- |
| Change a business rule or a lane entry criterion | The process owner |
| Extend or reduce an agent's autonomy | The AI governance committee, on a proposal from the process owner with a body of evidence |
| Modify a prompt, a tool or a model | The agent owner, after non-regression testing |
| Stop a lane or an agent | Front-line management or operations, without waiting for a committee |

### 6. Set three rhythms

- **Every week**, in operations: incidents, lane switches, control plan alerts.
- **Every month**, a process performance review: the three tiers, in order, then the change requests.
- **Every quarter**, an improvement review: rerun the [trace analysis](/frameworks/process-mining-dmaic), look for new paths and emerging waste, re-examine the verdicts. Can what was kept human move to the assisted lane, with evidence?

### 7. Hand over the running of the reviews

The handover happens rhythm by rhythm: the FDE prepares the first session, co-facilitates the next, then attends without intervening. At gate G7, the client has run at least one weekly check-in and one monthly review on its own; the first quarterly review is scheduled.

## Example

At Voxalis, Sophie Lambert owns incident handling end to end. The monthly AI governance committee, which she co-chairs with Karim Haddad, also serves as the performance review: one meeting, two agendas.

Reading three months after general release.

| Tier | Indicator | Baseline | Target at 18 months | Measured at +3 months |
| --- | --- | --- | --- | --- |
| 70 | Mean time to resolution | 31 h | 12 h | 13.2 h |
| 70 | Cost per ticket | €41 | €26 | €29 |
| 70 | Reopening rate | 14% | 7% | 8% |
| 70 | Resolution without human intervention | 0% | 35% | 33% |
| 20 | Inference cost per ticket | Not applicable | Ceiling of €0.50 | €0.38 (pilot measurement) |
| 10 | Diagnosis accuracy | Not applicable | At least 90% | Threshold held in the pilot; alert below 88% as a weekly average |

The review starts with lead time and cost, both on track for their 18-month target, like resolution without human intervention. Reopening, one point off its target, is the only guardrail off track: it goes to root cause analysis before any prompt is touched. Changing an entry criterion for the autonomous lane is Sophie Lambert's call. Opening a new reason to that lane goes through the committee, with its body of evidence.

## Pitfalls to avoid

- **Governing the agents and forgetting the process.** Six compliant agents can serve a deteriorating flow. Countermeasure: the review starts with the top tier.
- **An owner without a mandate.** A title with no arbitration power or budget settles nothing. Countermeasure: a written mandate, approved by the sponsor.
- **Indicators with no response.** Countermeasure: every threshold has an action and a name.
- **Fixing the prompt at every deviation.** Countermeasure: look for the cause in the flow and the data first, then the agent.
- **Governance run by the FDE team.** Countermeasure: handing over the reviews is a gate G7 criterion.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Frameworks: [AI and agent governance](/frameworks/gouvernance-ia), [10-20-70 rule](/frameworks/regle-10-20-70), [AI-Native operating model](/frameworks/modele-operationnel-cible), [AgentOps](/frameworks/agentops), [measuring real impact](/frameworks/mesure-impact)
- Templates: [process control plan](/templates/plan-de-controle-processus), [value dashboard](/templates/tableau-de-bord-valeur), [agent registry](/templates/registre-agents)
- References: BPM practice for the process owner role; Lean Six Sigma for the control plan.
