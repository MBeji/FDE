---
id: "analyse-causes-racines"
titre: "Root cause analysis"
resume: "Trace a symptom back to the cause you can act on, with the 5 whys and the fishbone diagram, and verify that cause with data. Works for a process, an agent or an incident."
origine: "Lean and industrial quality management"
---

## In short

A symptom is observed, a cause explains it, a root cause is fixed once and for all. Root cause analysis separates the three levels so you stop treating the symptom. Two tools cover most cases: the **5 whys**, which digs down a causal chain, and the **fishbone diagram** (Ishikawa), which sweeps through the families of possible causes.

For an FDE, it prevents putting an agent on top of an organisational dysfunction, and it structures the analysis of agent errors and post-mortems.

## When to use it

- In [Diagnose](/methode/diagnostiquer), on every major loss revealed by breaking down an indicator.
- In [Build](/methode/construire), to analyse an agent's failures on the golden set and the pilot's incidents.
- After any production incident, in a blameless post-mortem.

Do not use it when the cause is already known: act. Do not run the 5 whys alone at your desk.

## How to apply it

1. **State the symptom with a number.** “Tickets wait 12.7 h between tier 1 and tier 2”, not “tier 2 is slow”.
2. **Sweep the cause families** with the fishbone diagram. Families suited to service work: method and process, tools and information system, knowledge and data, people and skills, organisation and management, customer. For an agent: instructions, context, tools, data, model, evaluation.
3. **Dig with the 5 whys** into the two or three most plausible causes. Stop when the answer points to something you can change; five is an order of magnitude.
4. **Classify each answer**: symptom (what you see), cause (what produces it), root cause (what, once fixed, prevents recurrence).
5. **Verify with data**: compare cases where the cause is present and absent. No gap, go back to step 2.
6. **Attach an action and an owner** to each root cause.

## Example

**Process.** The wait between tier 1 and tier 2 accounts for 41% of the 31 h MTTR, i.e. 12.7 h.

| Why? | Answer | Level |
| --- | --- | --- |
| 1. Why does the ticket wait? | It sits in the tier-2 queue without being picked up | Symptom |
| 2. Why is it not picked up? | Tier-2 experts handle complete cases first and send the others back to tier 1 | Cause |
| 3. Why is the case incomplete? | Tier 1 has neither the line test nor network monitoring, both reserved for tier 2 | Cause |
| 4. Why are these accesses reserved? | The process makes tier 2 the only point of diagnosis, and the knowledge base (35% of articles out of date) does not let tier 1 diagnose alone | Root cause |

Verification: over 12 months of timestamped tickets, compare the wait of tickets escalated once with those sent back to tier 1. The gap confirmed the cause. The answer was not “more tier-2 experts” but a diagnosis prepared before any escalation, carried by the Diagnostic Agent.

**Agent post-mortem.** In W24, just after leaving shadow mode, status messages are sent twice to pilot customers. Symptom: two identical messages. Cause: the Communication Agent retries `client.envoyer_message` after a timeout. Root cause: the tool is not idempotent; nothing tells it that a first send succeeded. Fixed within the week: an idempotency key on the tool and a test case added to the golden set.

## Pitfalls to avoid

- **Stopping at the first why.** “Tier 2 is overloaded” leads to hiring. Countermeasure: keep going until you reach a cause you can fix.
- **Ending at a person.** “The advisor made a mistake” is never a root cause. Countermeasure: look for what made the mistake possible.
- **An unverified root cause.** Countermeasure: a measurement that confirms it, or it stays a hypothesis.
- **Fixing the prompt after every agent error.** Countermeasure: classify errors by family, tools and context included, before fixing anything.

## Going further

- Templates: [as-is process sheet](/templates/fiche-processus-existant), [evaluation report](/templates/rapport-evaluation), [agent runbook](/templates/runbook-agent) for post-mortems
- Frameworks: [80/20 analysis](/frameworks/analyse-80-20) to choose which symptoms to tackle, [field observation](/frameworks/observation-terrain), [agent evaluation](/frameworks/evaluation-agents)
- References: Taiichi Ohno and the Toyota Production System for the 5 whys; Kaoru Ishikawa for the fishbone diagram.
