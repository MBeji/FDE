---
id: "patterns-agentiques"
titre: "Agentic patterns"
resume: "The six composition patterns for model-based systems, from simple chaining to the autonomous agent, with when to use and when to avoid each one."
origine: "Anthropic, “Building Effective Agents”"
---

## In short

Most systems that work in production are not autonomous agents but compositions of simple building blocks. “Building Effective Agents” distinguishes six: five **workflows**, where the code holds the plan, and the **autonomous agent**, where the model holds it. Knowing these patterns lets you name a block's architecture precisely, choose the simplest one that is enough, and make the system evaluable step by step.

For an FDE, it is the shared vocabulary with the client's engineering team, and the best antidote to “let's put an agent in”.

## When to use it

- In the [Target](/methode/cibler) phase, to estimate a use case's feasibility: a chain does not cost what an agent costs.
- In the [Design](/methode/concevoir) phase, block by block, once the rung has been set with the [solution ladder](/frameworks/faut-il-un-agent).
- In an architecture review, to break an opaque system down into identifiable patterns.

Do not use it to organise several agents together: that is what [multi-agent topologies](/frameworks/topologies-multi-agents) are for.

## How to apply it

### 1. Choose the pattern for each block

| Pattern | Principle | Use it when | Avoid it when |
| --- | --- | --- | --- |
| **Prompt chaining** | A fixed sequence of calls, each processing the previous one's output, with programmatic checks between steps | The task breaks into stable steps; you accept a little latency for more reliability | The steps depend on the content; latency is critical |
| **Routing** | Classifying the input directs it to specialised handling | Distinct categories call for different handling, and the classification is reliable | The categories overlap; a routing error cannot be recovered |
| **Parallelisation** | Independent sub-tasks launched in parallel (sectioning) or the same task launched several times (voting) | Truly independent sub-tasks; a sensitive decision that benefits from consensus | The sub-tasks depend on each other; the multiplied cost is not justified |
| **Orchestrator-workers** | A model splits the task dynamically, delegates, then synthesises | The number and nature of sub-tasks are not known in advance | The sub-tasks are predictable: sectioning is enough |
| **Evaluator-optimiser** | One model produces, another critiques against explicit criteria, in a loop | Quality criteria can be stated and a revision genuinely improves the result | No clear criterion; a single pass is already enough |
| **Autonomous agent** | The model chooses its tools and steps in a loop, until a stop condition | Unpredictable path, variable number of steps, an environment that can be queried | The path can be written down; errors are neither detectable nor reversible |

### 2. Compose

Patterns nest: a router that directs to a chain, an agent one of whose tools is itself a sectioning. Composition rule: **every level of nesting must be justified by a measurement**, and every block must be evaluable in isolation.

### 3. Place checks between steps

In a chain, the check between two steps (schema, business rule, confidence threshold) is the cheapest place to stop an error. Specify it at design time.

### 4. Document

For each block: pattern chosen, pattern rejected, reason, the signal that would make you change pattern. Record it in an [ADR](/templates/adr).

## Example

Augmented Support is not a uniform “agent system”: each block has its own pattern.

| Block | Pattern | Reason |
| --- | --- | --- |
| Qualification | A single call followed by **routing** to the three lanes (autonomous, assisted, expert) | Clear-cut categories, classification verifiable on 600 annotated cases, 95% accuracy threshold |
| Diagnostic | A bounded **autonomous agent**, with **sectioning** of the first checks (network monitoring, inventory, known incidents in parallel) | The order of the subsequent checks depends on the first results |
| Resolution | **Autonomous agent** on the remediation catalogue, human approval beyond it | Action chosen according to the diagnosis, variable number of steps |
| Communication | **Chaining**: read the status, choose a template, write, check, send; **evaluator-optimiser** on the compliance check | Stable steps; explicit compliance criterion, 98% threshold |
| Tier-2 expert assistant | **Orchestrator-workers** | The searches to run in the history and the knowledge base vary with each file |
| Quality Agent | Offline **evaluator** on every closed case | After-the-fact critique that feeds the evaluations |

The Voxalis team's initial temptation was a single agent for the whole flow. In the end, only two blocks out of six are autonomous agents.

## Pitfalls to avoid

- **Calling everything that calls a model an “agent”.** Countermeasure: name the exact pattern of each block in the design.
- **Routing with no fallback lane.** A routing error sends the case to the wrong handling. Countermeasure: a confidence threshold below which the case goes to the most supervised lane.
- **Looping the evaluator-optimiser endlessly.** Countermeasure: a maximum number of iterations and a handoff to a human if the criterion is not met.
- **Parallelising dependent tasks.** The results contradict each other and the synthesis makes things up. Countermeasure: check real independence before sectioning.
- **Stacking patterns for the demo.** Countermeasure: every nesting must improve a score measured on the golden set.

## Going further

- Frameworks: [do you need an agent?](/frameworks/faut-il-un-agent), [multi-agent topologies](/frameworks/topologies-multi-agents), [anatomy of an agent](/frameworks/anatomie-agent)
- Templates: [multi-agent architecture file](/templates/dossier-architecture-multi-agents), [ADR](/templates/adr)
- Field knowledge: [agents everywhere](/savoir/agent-partout)
- Reference: Anthropic, “Building Effective Agents” — the typology of the six patterns and the distinction between workflows and agents.
