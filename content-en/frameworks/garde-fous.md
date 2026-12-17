---
id: "garde-fous"
titre: "Guardrails: defence in depth"
resume: "The six layers of protection of an agent (input, output, tools, budgets, isolation, human supervision) and a risk classification of actions to decide where to require approval."
origine: "In-house"
---

## In short

A model can be fooled, make mistakes or drift. No single barrier is enough: you stack independent layers, each able to stop what the previous one let through. The central principle: **a guardrail runs outside the model**. A prohibition written in the prompt helps but does not protect; a permission refused by the gateway protects.

For an FDE, guardrails are the condition for obtaining autonomy: the CISO and the business grant an autonomy level when they see what stops the agent.

## When to use it

- In the [Design](/methode/concevoir) phase, to fill in the guardrails section of each [agent sheet](/templates/fiche-agent) and the [risk analysis](/templates/analyse-risques-agent).
- In the [Build](/methode/construire) phase, to test each layer on the adversarial set before any real action.
- At every extension of autonomy or addition of a write tool.

## How to apply it

### 1. Classify each action by reversibility and impact

| | Low impact | High impact |
| --- | --- | --- |
| **Reversible** | Autonomy (L3 or L4), control by sampling | Bounded autonomy (L3), thresholds and real-time supervision |
| **Irreversible** | Bounded autonomy, systematic output check | Human approval (L2) or prohibition |

Impact is assessed in money, customers affected, compliance and reputation. The classification is done **by tool and by situation**: the same action can be low-risk outside business hours and high-risk during them.

### 2. Stack the six layers

| Layer | What it stops | Mechanisms |
| --- | --- | --- |
| **Input** | Prompt injection, out-of-scope requests, sensitive data that is not needed | Third-party content delimited and marked as data, injection detection, masking |
| **Output** | Answer in the wrong format, claim without evidence, non-compliant content | Schema validation, citation checking, compliance check |
| **Tools** | Out-of-scope action, risky action without agreement | Least privilege, filtering by case, approval, idempotence |
| **Budgets** | Loops, cost drift, never-ending cases | Caps on steps, cost and duration, then escalation |
| **Isolation** | Spread of a compromise | Service accounts per agent, narrowly scoped tokens, no secrets in the context, sandboxed execution |
| **Human supervision** | What the automatic layers cannot see | Supervision console, sampling, alerts, emergency stop with degraded mode |

### 3. Test each layer in isolation

For each layer, an adversarial case that must be stopped by that layer alone, with the others switched off. A layer that is never triggered in testing is a layer you do not know works.

### 4. Trace every trigger

A guardrail that triggers is a signal: it feeds the non-regression set and the weekly review.

## Example

Classification of the Augmented Support write tools.

| Action | Reversibility | Impact | Rule adopted |
| --- | --- | --- | --- |
| `crm.mettre_a_jour_ticket` | Reversible | Low | Autonomous, logged |
| `client.envoyer_message`, status message | Irreversible | Low | L3, systematic compliance check before sending |
| `client.envoyer_message`, commercial gesture | Irreversible | High | L2, approval by the case supervisor |
| `reseau.executer_action`, low-risk catalogue | Reversible | Medium | L3, post-action check |
| `reseau.executer_action`, outside the catalogue | Variable | High | L2, human approval |
| `ligne.lancer_test` during the customer's business hours | Reversible | Medium (brief outage) | Human approval |

Other layers: customer text passed on as data and tested on 120 adversarial cases; every diagnostic cause citing a tool result, checked by code; caps of 12 tool calls, €0.50 and 5 minutes per case for the Diagnostic Agent; all tools filtered on the ticket's customer identifier; a stop possible by the AgentOps team or Nadia Cherif, with tickets switched to the assisted lane.

The pilot's two incidents (messages sent twice) revealed a missing layer: no deduplication on `client.envoyer_message`. The idempotency key added in W24 has since been tested in the non-regression set. Result over the pilot: no inappropriate action in production.

## Pitfalls to avoid

- **The prompt as a guardrail.** Countermeasure: for each risk, name the code mechanism that stops it.
- **Requiring approval for everything.** Supervisors approve without reading and approval no longer protects. Countermeasure: reserve approval for irreversible, high-impact actions.
- **Budgets never reached in testing.** Countermeasure: an adversarial case built to exceed them.
- **An emergency stop without a degraded mode.** Nobody dares to use it. Countermeasure: a written, rehearsed stop procedure, with a switch to human handling.
- **Classifying risk once and for all.** Countermeasure: a review at every new tool, new situation or extension of autonomy.

## Going further

- Frameworks: [agent security](/frameworks/securite-agents), [autonomy levels](/frameworks/niveaux-autonomie), [designing an agent's tools](/frameworks/conception-outils), [evaluating an agent](/frameworks/evaluation-agents)
- Template: [agent risk analysis](/templates/analyse-risques-agent)
- Field knowledge: [Progressive autonomy](/savoir/autonomie-progressive)
- References: OWASP Top 10 for LLM Applications (prompt injection, excessive agency, unbounded consumption); NIST AI RMF.
