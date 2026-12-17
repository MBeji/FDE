---
id: "finops-ia"
titre: "AI FinOps"
resume: "Manage the cost of agents through the unit economics, the cost per case handled, and trade it off against the quality measured by the evaluations."
origine: "In-house, after FinOps practice"
---

## In short

An agent's cost is variable, fragmented into millions of calls and hard to forecast: an agent's loop can make three model calls or thirty. AI FinOps brings this cost down to a single unit of economics, **the cost per case handled**, which is compared with the value created per case. It then equips the levers for reducing it, and above all the trade-off: every euro saved must be paid for in measured quality, never in assumed quality.

An FDE who cannot say how much a ticket handled by their agents costs can defend neither their business case nor their scale-up.

## When to use it

- In [Design](/methode/concevoir), to estimate the cost per case and the inference budget of the [business case](/templates/business-case).
- In [Build](/methode/construire), to measure the real cost on the pilot.
- In [Industrialise](/methode/industrialiser), to set budgets, alerts and trade-off rules before volumes multiply the bill.

There is no point deploying all the tooling for a prototype: measuring the cost per case is enough.

## How to apply it

### 1. Define the unit of economics

Cost per case = (inference + billed tool calls + share of platform) ÷ cases handled. Break it down by agent, by handling lane and by reason. Compare it with the current full cost of the case and with the value captured per case.

### 2. Instrument

Link every model call to a case identifier in the traces (see [AgentOps](/frameworks/agentops)). Without this link, all you know is a monthly bill you cannot use.

### 3. Pull the levers, in this order

| Lever | Principle | Quality risk |
| --- | --- | --- |
| Per-case limits | Ceiling on calls and tokens per case, escalation beyond it | Low, protects against loops |
| Context reduction | Pass only what is useful: summaries, targeted search | Medium, to be checked with evals |
| Prompt cache | Put the stable parts (instructions, tools) at the top | None |
| Model choice and routing | Lightweight model for simple tasks, powerful model for difficult cases | Medium to high, to be measured |
| Batch processing | Group what does not need an immediate answer | None, but higher latency |

### 4. Trade off cost and quality on evidence

Every optimisation goes through the golden set. Decision rule: a saving is accepted if no pass threshold is crossed downwards. For each variant, plot the cost-per-case / eval-score curve and choose the point explicitly.

### 5. Budget and alert

Monthly budget per agent, alerts at 80% and 100%, an alert on any drift in cost per case above a set threshold (for example 20% over a week). Monthly review with financial control.

## Example

In the Nantes pilot, Augmented Support costs **€0.38 of inference per ticket**. Applied to the 420,000 tickets a year, that comes to about **€160k of inference a year**, within the €0.55M “inference and platform” envelope of the business case. Against the full cost of €41 per ticket, inference weighs less than 1%: the value lever is resolution time, not token savings.

The team nevertheless applied three rules: qualification routed to a lightweight model after checking that accuracy stayed above 95%; instructions and definitions of the nine tools placed at the top of the context to benefit from the cache; a ceiling on calls per ticket, beyond which the Orchestrator moves the case to the assisted lane. An alert fires if the cost per ticket exceeds €0.50.

## Pitfalls to avoid

- **Optimising tokens before value.** Saving €0.05 per ticket at the cost of one point of FCR destroys value. Countermeasure: always present cost and quality together.
- **Reasoning on the monthly bill.** It tells you neither which agent nor which reason costs money. Countermeasure: traced cost per case.
- **Forgetting loops.** An agent going round in circles costs a hundred times the average. Countermeasure: per-case limits and alerts on the extremes, not just the average.
- **Freezing the cost in the business case.** Prices and models change fast. Countermeasure: recalculate at every quarterly review and record it in the [value register](/frameworks/registre-de-valeur).

## Going further

- Frameworks: [business case and TCO](/frameworks/business-case-tco), [AgentOps](/frameworks/agentops), [reference architecture](/frameworks/architecture-reference)
- Templates: [business case](/templates/business-case), [value dashboard](/templates/tableau-de-bord-valeur)
- Tool: [business case](/outils/business-case)
- Reference: FinOps Foundation, principles of FinOps practice.
