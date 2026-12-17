---
id: "faut-il-un-agent"
titre: "Do you need an agent? The solution ladder"
resume: "Five levels of solution, from the business rule to the multi-agent system, and the criteria for choosing the simplest one that is enough."
origine: "In-house, after “Building Effective Agents” (Anthropic)"
---

## In short

An agent is not a goal, it is an expensive means. It trades latency, cost and unpredictability for the ability to handle situations you cannot describe in advance. The solution ladder ranks the options from the simplest to the most autonomous. The rule: **only climb a rung when the one below has shown its limits, with evidence.**

The FDE who proposes a multi-agent system where a well-designed model call is enough delivers later, at higher cost, and a system the client will not know how to operate.

## When to use it

- In the [Target](/methode/cibler) phase, to qualify each use case: the answer determines feasibility and cost.
- In the [Design](/methode/concevoir) phase, before any architecture decision, and every time someone says “we need an agent for that”.
- When reviewing an existing system that disappoints: it is often placed one rung too high or too low.

Do not use it to decide the level of human supervision: that is what [autonomy levels](/frameworks/niveaux-autonomie) are for. A workflow can act without validation, an agent can be subject to approval.

## How to apply it

### 1. Place the need on the ladder

| Rung | Solution | Who decides the path? | Choose it when |
| --- | --- | --- | --- |
| 1 | **Rule or deterministic automation** (script, rules engine, RPA) | The code | Structured inputs, stable logic that can be fully specified |
| 2 | **Single model call**, with or without document retrieval | The code | An isolated language task: classify, extract, summarise, write |
| 3 | **Workflow**: chaining, routing or parallelising calls | The code | A task that breaks down into steps known in advance |
| 4 | **Agent**: a model that chooses its tools and steps in a loop | The model | Unpredictable path, variable number of steps, need to explore |
| 5 | **Multi-agent system** | Several coordinated models | Scopes, tools or contexts too broad for a single agent |

The boundary that matters lies between rungs 3 and 4: in a workflow, the code holds the plan; in an agent, the model holds it.

### 2. Ask the six questions

Answer yes or no, backed by a real example.

1. **Does the path vary from one case to the next** to the point that it cannot be written in fewer than ten branches?
2. **Are the inputs ambiguous or unstructured** (free text, attachments, conversation)?
3. **Does the task require querying several systems** in an order that depends on what you find there?
4. **Is an error detectable and reversible** before it causes damage?
5. **Does the unit value of a handled case justify** a few tens of cents and several tens of seconds?
6. **Can you objectively check that the result is right**?

Reading: a “no” to questions 1 to 3 caps the solution at rung 3. A “no” to any of questions 4 to 6 rules out rung 4 until it is dealt with, through guardrails, human approval or building an evaluation.

### 3. Move to multi-agent only on evidence

Splitting into several agents is justified by one of these findings, measured on a single agent: accuracy collapses beyond a certain number of tools, the context saturates, two sub-tasks require different access rights, or independent processing benefits from running in parallel. Without one of these findings, stay with one agent.

### 4. Document the decision

Record the rung chosen, the rungs rejected and the reason in an [ADR](/templates/adr). Also note the signal that would trigger a move up one rung.

```mermaid
flowchart TD
  A["Can the logic be fully specified?"] -->|Yes| R1["Rung 1: rule"]
  A -->|No| B["A single language task?"]
  B -->|Yes| R2["Rung 2: single call"]
  B -->|No| C["Steps known in advance?"]
  C -->|Yes| R3["Rung 3: workflow"]
  C -->|No| D["Error detectable, value sufficient, result verifiable?"]
  D -->|No| G["Deal with first: guardrails, approval, evaluation"]
  D -->|Yes| E["Does a single agent saturate, with evidence?"]
  E -->|No| R4["Rung 4: agent"]
  E -->|Yes| R5["Rung 5: multi-agent"]
```

## Example

At Voxalis, the five use cases kept do not sit on the same rung.

| Use case | Rung | Justification |
| --- | --- | --- |
| Ticket qualification and routing | 2 | A classification and extraction task, result verifiable on 600 annotated cases |
| Proactive communication | 3 | Known steps: read the case status, choose a template, write, check, send |
| Technical diagnosis | 4 | The order of checks depends on what network monitoring and the line test reveal |
| Resolution of the recurring reasons | 4 | Choice of actions based on the diagnosis, with approval beyond the low-risk catalogue |
| The whole flow | 5 | Distinct access rights (read-only for diagnosis, write for resolution) and specialised contexts |

The prototype in fact started with a single agent. The split between Diagnostic and Resolution was decided only after measuring that diagnosis accuracy dropped from 91% to 84% when the same agent also carried the nine tools and the remediation rules.

## Pitfalls to avoid

- **Choosing the agent for the demo.** An agent impresses in committee and disappoints in production. Countermeasure: require the lower rung's result on the golden set before deciding.
- **Confusing agent and autonomy.** “Agent” describes who holds the plan, not who validates. Countermeasure: handle the two decisions separately and document them separately.
- **Splitting into agents along the org chart.** One agent per department reproduces the silos and multiplies handoffs. Countermeasure: split by contexts, tools and rights.
- **Ignoring the cost of operations.** Each rung adds tracing, evaluations and on-call. Countermeasure: quantify the recurring cost in the [business case](/templates/business-case) before deciding.
- **Staying stuck at the bottom of the ladder out of caution.** Piling forty branches into a workflow to avoid an agent produces a system more fragile than the agent. Countermeasure: question 1 sets the limit.

## Going further

- Upstream, to know whether to build anything at all: [eliminate, re-engineer, automate or agentify](/frameworks/eliminer-automatiser-agentifier)
- Interactive tool: [Agent or not?](/outils/agent-ou-pas)
- Frameworks: [agentic patterns](/frameworks/patterns-agentiques), [multi-agent topologies](/frameworks/topologies-multi-agents), [autonomy levels](/frameworks/niveaux-autonomie)
- Templates: [agent sheet](/templates/fiche-agent), [ADR](/templates/adr)
- Reference: Anthropic, “Building Effective Agents” — the distinction between workflows and agents, and the principle of the simplest possible solution.
