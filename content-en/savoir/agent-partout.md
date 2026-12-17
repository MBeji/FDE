---
id: "agent-partout"
titre: "Agents everywhere"
resume: "An agent where a rule, a single model call or a workflow would do. Slower, costlier, less predictable and heavier to operate, for the same result."
secteur: ""
---

## Symptoms

- Every use case in the portfolio is labelled “agent”.
- The traces always show the same sequence of tool calls, in the same order: it is a workflow whose plan has been handed to the model.
- An agent applies a rule: routing on a product code, comparing an amount with a threshold.
- Forty seconds and several tens of cents for what a script does in milliseconds.
- The same input never gives the same output twice, where the business expects determinism.
- Nobody has tested the rung below.

## Why it happens

- **“Agent” is the budget word.** The executive committee funded agents, so it gets agents.
- **Prototyping an agent is faster than specifying rules.** The cost shows up in production, not in the demo.
- **“Uses a model” gets confused with “is an agent”.** Classifying a ticket takes one model call, not a loop or tools.
- **The six questions were never asked**; see [do you need an agent?](/frameworks/faut-il-un-agent)

## Consequences

Unjustified latency and inference cost. Unpredictable behaviour on cases that never called for it. A wider attack surface: excessive agency is in the OWASP Top 10 for LLM applications. Evaluation, tracing and on-call to carry for every agent. And credibility dented the day an audit shows that a rule would have done the job.

## How to get out of it

1. **Read fifty traces.** If the path is the same in the vast majority of cases, write it in code: it is a workflow. Keep the model for the language steps (classify, extract, draft).
2. **Replay the golden set with the rung below**, then compare quality, cost and latency. Decide on the measurements.
3. **Keep the agent for the steps whose path genuinely varies**, and handle the simple cases upstream with a rule.
4. **Record the decision** in an [ADR](/templates/adr), with the signal that would justify moving up a rung.

Voxalis: one system, three rungs. Ticket qualification is a single model call, proactive communication a workflow. Only diagnosis and resolution are agents, because the order of the checks depends on what they reveal.

## How to avoid it

- Place each use case on the solution ladder as early as the Target phase, in the [use case canvas](/templates/canevas-cas-usage). The [Agent or not?](/outils/agent-ou-pas) workshop asks the six questions.
- Require the result of the rung below on the golden set before deciding in favour of an agent.
- Cost out the recurring spend of each rung; see [AI FinOps](/frameworks/finops-ia).
- Beware the opposite excess: forty branches stacked in a workflow to avoid an agent produce a system more fragile than the agent.

See also: [agentic patterns](/frameworks/patterns-agentiques), [premature multi-agent](/savoir/multi-agents-premature).
