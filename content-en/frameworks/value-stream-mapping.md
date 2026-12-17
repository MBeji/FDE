---
id: "value-stream-mapping"
titre: "Value stream mapping (VSM)"
resume: "Follow a case end to end and classify each step: value-adding, necessary but non-value-adding, or waste. It is how you decide what to remove before deciding what to hand to an agent."
origine: "Lean (Toyota Production System; Mike Rother and John Shook)"
---

## In short

Value Stream Mapping (VSM) follows a case from its trigger to its outcome and classifies each step into one of three categories: **value-adding**, **necessary but non-value-adding**, **waste**. It asks the question that process mapping does not: should this step be done at all?

One rule follows from it: **you do not agentify waste**. An agent makes a useless step fast and cheap. It becomes invisible, and therefore permanent, and the flow keeps a flaw that nobody will look at again.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, once the flow has been measured: the map relies on times, not impressions.
- In the [Target](/methode/cibler) phase, to justify each verdict of the [decision grid](/frameworks/eliminer-automatiser-agentifier).
- At the pilot review, to check that the system has not created new waste.

Do not use it on work where every case is unique: prefer [task decomposition](/frameworks/decomposition-taches). Do not draw it before you have measured times: you would only be classifying opinions.

## How to apply it

### 1. Choose a family of cases

One map per homogeneous population: a reason, a segment, a lane. A single map for cases that follow different paths describes none of them.

### 2. Take the timeline

Start from the steps in the [as-is process sheet](/templates/fiche-processus-existant): handling time, upstream waiting, right-first-time rate. Add the paths revealed by the [traces](/frameworks/process-mining-dmaic).

### 3. Classify each step

Two tests decide, the third isolates rework.

1. **Would the customer pay for this step if they saw it?**
2. **Does it move the case towards its outcome?**
3. **Is it done right the first time?**

Yes to the first two: value-adding. The share that is redone, revealed by the third, is counted separately, as rework waste. Otherwise, one more question: is the step imposed by a text, a contract, safety or a real limit of the information system? If so, it is necessary but non-value-adding. If not, it is waste. Every time someone says “it's mandatory”, ask for the text.

### 4. Name the waste

The seven wastes described by Taiichi Ohno, and the eighth that Lean practitioners added, carry over to service work.

| Waste | In a service process |
| --- | --- |
| Waiting | File in a queue, validation pending, a third party's reply |
| Rework | Work redone or corrected, reopening, file sent back incomplete |
| Transport | Handoff, transfer between teams or between applications |
| Motion | Navigating between screens, searching for information, copy-pasting |
| Over-processing | Redundant check, systematic verification of a risk-free case, a report nobody reads |
| Over-production | Work done before it is needed, file opened and never followed up |
| Inventory | Work in progress, backlog, unprocessed messages |
| Unused talent | An expert busy gathering information |

### 5. Calculate flow efficiency

Flow efficiency = value-adding time ÷ end-to-end lead time. It is often low in services, as [process mapping](/frameworks/cartographie-processus) points out. As long as it is low, speeding up the handling changes little for the customer.

### 6. Decide by category

| Category | Default decision | Next step |
| --- | --- | --- |
| Waste | Remove it, or address the cause that produces it | Process owner's decision; nothing to build |
| Necessary but non-value-adding | Reduce it, then automate at the lowest solution level | [Solution ladder](/frameworks/faut-il-un-agent), rung 1 first |
| Value-adding | Strengthen it: augment the human or hand it to an agent | [Decision grid](/frameworks/eliminer-automatiser-agentifier) |

### 7. Draw the future state and quantify it

Draw the timeline without the waste removed and with the remaining steps at their target lead time. The gap with the as-is gives the value of the re-engineering, before any AI.

### Watch for the waste that agents add

An agentic system can recreate what you have just removed.

- **Waiting**: human approval required for risk-free actions.
- **Rework**: a human redoing, out of caution, what the agent has already done.
- **Over-processing**: an overly broad context, unnecessary tool calls, paid for in latency and inference cost.
- **Over-production**: messages and summaries that nobody reads.

Record them during the pilot, using the same three-category sort.

## Example

The map of technical incident handling at Voxalis takes the nine steps and the times from the process sheet: 31 h end to end.

| Category | Steps | Duration | Share |
| --- | --- | --- | --- |
| Value-adding | First contact resolution (step 4), in-depth diagnosis (6), remediation (8), verification and customer notification (9) | 9.3 h | 30% |
| Necessary but non-value-adding | Ticket opening (1), qualification (2), information gathering and first diagnosis (3) | 0.9 h | 3% |
| Waste | Information gathered again by tier 2 (5), additional information requested from the customer (7), waiting between tier 1 and tier 2, waiting for the customer | 20.8 h | 67% |

Step 4 combines first contact resolution and writing up the transfer, which the measurements do not separate: it is counted in full as value-adding. Reopenings, 14% of closed tickets, are rework that comes on top of this count. Flow efficiency is therefore 30% at most. It is lower in time actually worked, since the time “in progress” with an actor is not their workload. The process sheet counts 18% of actual handling: it classifies by type of work and puts in-depth diagnosis with information gathering. The value stream map classifies by value to the customer, for whom an accurate diagnosis moves their restoration forward.

Three decisions follow, without any agent.

- Tier 2 gathering the information again (2.4 h) is rework: it disappears if the file arrives complete.
- The wait between tiers (12.7 h) comes from the tiered organisation, not from a lack of hands.
- The additional information requested from the customer comes from information missing from the initial report.

The initial request, a front-door chatbot, targeted ticket opening: 0.1 h, the step where there was nothing to gain.

## Pitfalls to avoid

- **Classifying in a meeting room.** Without the field or the voice of the customer, everything looks useful. Countermeasure: classify with two advisors and reread ten customer verbatims.
- **Declaring everything necessary.** Countermeasure: no text, no obligation.
- **Optimising the value-adding steps when the lead time is elsewhere.** Countermeasure: read flow efficiency before choosing the target.
- **One map for everyone.** Countermeasure: one map per family of cases.
- **Agentifying waste.** Countermeasure: the “remove” verdict comes before all the others.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Frameworks: [mapping and measuring the existing process](/frameworks/cartographie-processus), [process mining and augmented DMAIC](/frameworks/process-mining-dmaic), [decision grid](/frameworks/eliminer-automatiser-agentifier), [zero-based reinvention](/frameworks/reinvention-zero-base)
- Template: [flow diagnosis from traces](/templates/diagnostic-flux-traces)
- Field knowledge: [automating the as-is](/savoir/automatiser-l-existant)
- References: Taiichi Ohno for the original seven wastes; Mike Rother and John Shook, “Learning to See”, for value stream mapping.
