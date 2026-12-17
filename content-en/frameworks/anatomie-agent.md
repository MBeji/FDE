---
id: "anatomie-agent"
titre: "Anatomy of an agent"
resume: "The seven components of an agent in production (model, instructions, tools, context and memory, execution loop, guardrails, observability) and where its quality is really decided."
origine: "In-house"
---

## In short

An agent is a model that, in a loop, chooses tools, reads their results and decides what to do next, until it reaches an outcome or a limit. Around this core, seven components determine how it behaves in production. The prompt is only one of them, and rarely the most decisive: **quality is decided first in the tools and in the context**, that is, in what the agent can do and in what it sees at the moment it decides.

For an FDE, this grid serves two purposes: specifying an agent without forgetting a component, and locating the cause of a defect instead of tweaking the prompt blindly.

## When to use it

- In the [Design](/methode/concevoir) phase, to structure the [agent sheet](/templates/fiche-agent): each component has its own section.
- In design review, to check that guardrails and observability are specified before the build, not added after the first incident.
- When diagnosing a disappointing agent: attribute each observed error to a component.

Do not use it to decide whether you need an agent: that is what the [solution ladder](/frameworks/faut-il-un-agent) is for. A rung-3 workflow has no model-driven loop.

## How to apply it

### 1. Specify the seven components

| Component | Design question | Typical defect if neglected |
| --- | --- | --- |
| **Model** | What minimum capability is enough, which version is pinned? | Silent drift after a provider update |
| **Instructions** | What mission, which business rules, which output format? | Correct behaviour in the demo, inconsistent on edge cases |
| **Tools** | Which actions, with which parameters, which rights? | Wrong tool chosen, invented parameters, out-of-scope actions |
| **Context and memory** | What does the agent see at each step, what does it keep? | Key information buried or missing, saturated context |
| **Execution loop** | When does it stop, how many steps, what happens when a tool fails? | Infinite loops, premature give-up, unpredictable costs |
| **Guardrails** | What is blocked outside the model, by code? | A single malicious instruction is enough to trigger an action |
| **Observability** | What is traced, who reads the traces? | Impossible to explain an error or replay a case |

### 2. Separate what belongs to the model from what belongs to code

The model decides; code constrains. Budget limits, access rights, schema validation and approvals are enforced outside the model. A rule that exists only in the prompt is a preference, not a guardrail.

### 3. Invest in order of return

On an agent that gets things wrong, examine in this order: the **tool results** (too verbose, ambiguous, incomplete), the **context** (was the information present and readable?), the **tool descriptions**, and only then the instructions. Changing the model comes last.

### 4. Trace the complete loop

Every run produces a trace: input, assembled context, tool calls with parameters and results, final decision, cost and duration. Without this trace, trajectory evaluation and incident analysis are impossible.

```mermaid
flowchart LR
  E["Trigger"] --> C["Assembled context"]
  C --> M["Model"]
  M -->|Call| G["Tool controls: rights, budget, approval"]
  G --> T["Tools"]
  T -->|Result| C
  M -->|Answer| S["Output check"]
  S --> R["Outcome"]
  C --> O["Complete trace"]
  S --> O
```

## Example

The Augmented Support Diagnostic Agent, broken down using the grid.

| Component | Choice made |
| --- | --- |
| Model | Pinned version, golden set replayed every night, rollback in a single command |
| Instructions | Diagnostic tree for the 12 recurring reasons, absolute priority to the known collective incident, JSON output validated against a schema |
| Tools | Five read tools: `supervision.etat_service`, `ligne.lancer_test`, `inventaire.lire_parc`, `incidents.rechercher_connus`, `kb.rechercher` |
| Context and memory | Qualified ticket passed on by the Orchestrator, articles validated within the last 12 months, memory limited to the life of the case |
| Loop | At most 12 tool calls, €0.50 and 5 minutes; escalation after 8 calls without a conclusion |
| Guardrails | Every cause must cite a tool result, checked by code; filtering on the ticket's customer identifier |
| Observability | Complete trace kept for 13 months, personal data masked |

During the prototype, diagnostic errors analysed one by one most often traced back to tool results that were hard to use (raw alarm lists, unexplained codes) rather than to the instructions. Rewriting the responses of `supervision.etat_service` as a structured summary improved accuracy more than the iterations on the prompt.

## Pitfalls to avoid

- **Solving everything in the prompt.** Countermeasure: for each critical rule, name the code mechanism that enforces it.
- **Forgetting the stop condition.** An agent with no step ceiling ends up looping. Countermeasure: step, cost and duration budgets in the agent sheet, tested on the adversarial set.
- **Changing the model at the first defect.** Countermeasure: attribute each error to a component before any decision; the model comes last.
- **Adding observability after go-live.** Countermeasure: require the complete trace from the prototype onwards; it feeds the evaluations.
- **Giving every tool to every agent.** Countermeasure: a tool is granted only if it serves the mission written in one sentence.

## Going further

- Frameworks: [designing an agent's tools](/frameworks/conception-outils), [context engineering](/frameworks/context-engineering), [guardrails](/frameworks/garde-fous), [evaluating an agent](/frameworks/evaluation-agents)
- Templates: [agent sheet](/templates/fiche-agent), [system prompt](/templates/system-prompt-agent)
- Guide: [designing an agent](/guides/concevoir-un-agent); [Agent Designer](/outils/agent-designer) tool
- Field knowledge: [tools before prompts](/savoir/outils-avant-prompts)
