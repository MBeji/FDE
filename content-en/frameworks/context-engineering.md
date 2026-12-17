---
id: "context-engineering"
titre: "Context engineering"
resume: "Treat an agent's context as a scarce resource: decide what it sees, in what order and at what moment, and test it as a component in its own right."
origine: "Emerging practice in agent engineering"
---

## In short

At each step, an agent decides only on the basis of what is in its context: instructions, tool descriptions, history, tool results, retrieved documents. This window is finite, every token has a cost and a latency, and the model's ability to use a piece of information drops when it is buried in a long context. Context engineering means **giving the agent the smallest set of information that lets it decide well**, at the moment it needs it.

It extends prompt engineering to everything that enters the window, not just the system prompt. On an agent that runs long loops, this is often where quality is won.

## When to use it

- In the [Design](/methode/concevoir) phase, to decide how each agent's context is assembled.
- In the [Build](/methode/construire) phase, as soon as an agent ignores information that is available, repeats itself, loses the thread on long cases or sees its cost per case climb.

Do not use it to make up for a bad tool: a verbose tool result is fixed in the tool, not by compaction.

## How to apply it

### 1. Inventory and budget

List everything that enters the context, measure its size on real cases, and set a budget per category. The question for each item: **does the decision change if we remove it?** If not, remove it.

### 2. Order

| Position | Content | Reason |
| --- | --- | --- |
| Start, stable | Role, mission, business rules, output format | Identical from one case to the next, reusable from the cache |
| Then | Tool descriptions, a few canonical examples | Set the expected behaviour |
| Then | Structured task state | Up-to-date summary of what is established and what is missing |
| End | Case data, recent results, current request | What varies and what the decision is about |

Put content supplied by a third party (customer text, document) in explicitly delimited blocks marked as data.

### 3. Retrieve just in time

Rather than preloading, give the agent identifiers and tools to go and fetch: an article reference rather than the article, an equipment identifier rather than the whole installed base. The agent loads what it needs when it needs it.

### 4. Compact and take notes

On long loops, summarise the history beyond a threshold, keeping decisions, evidence and open questions, and dropping raw results already used. Better still: have the agent keep **structured notes** outside the context (case state, hypotheses tested), reread at each step.

### 5. Isolate with sub-agents

Context-hungry exploration (searching a long history) can be handed to a sub-agent that returns only a condensed summary. The main agent's context stays clean.

### 6. Test

- **Ablation**: remove a block and measure the effect on the golden set.
- **Long cases**: build a subset of the cases with the longest trajectories, where degradation shows up.
- **Buried information**: check that a decisive fact placed in the middle of a long result is actually used.
- **Monitoring**: context size and cost per step, in the traces.

## Example

The Augmented Support Diagnostic Agent illustrates the choices made by Léo and Inès.

- **Projection, not history.** The Orchestrator passes on the qualified ticket as JSON (customer, service, reason, description, urgency), never the full exchanges with the customer.
- **Just-in-time retrieval.** The base holds 2,300 articles; the agent sees only what `kb.rechercher` returns, limited to articles validated within the last 12 months.
- **Condensed tool results.** `supervision.etat_service` returns a summary (state, relevant active alarms, timestamp) rather than the raw alarm log.
- **Structured state.** At each step, the agent updates a list of the checks carried out and their results; this list, not the conversation, feeds the final diagnosis.
- **Sub-agent for the tier-2 expert.** The expert's assistant delegates searching the customer's history to sub-agents that return only the useful facts.

Result: €0.12 per diagnosis observed during the pilot, under the €0.20 ceiling set in the agent sheet.

## Pitfalls to avoid

- **Loading everything “just in case”.** The context grows, quality drops and cost rises. Countermeasure: the ablation test decides.
- **Compacting and losing the evidence.** The final diagnosis can no longer cite its sources. Countermeasure: compaction always keeps decisions and evidence.
- **Mixing instructions and data.** The customer's text becomes an instruction. Countermeasure: delimited blocks, marked as data.
- **Optimising on short cases.** Countermeasure: a subset dedicated to long trajectories.
- **Instructions that vary from case to case at the top of the context.** Countermeasure: the stable at the top, the variable at the end.

## Going further

- Frameworks: [memory and knowledge](/frameworks/memoire-connaissance), [anatomy of an agent](/frameworks/anatomie-agent), [designing tools](/frameworks/conception-outils)
- Template: [agent system prompt](/templates/system-prompt-agent)
- Guide: [writing a system prompt](/guides/ecrire-system-prompt)
