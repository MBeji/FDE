---
id: "cartographie-processus"
titre: "Mapping and measuring the existing process"
resume: "Describe the process as it actually runs, then break down its lead time, cost and variants to find where the value lies before designing anything."
origine: "Lean and operations consulting practice"
---

## In short

A process exists in three versions: the one in the procedure, the one managers describe, and the one that actually happens. Only the third matters to the FDE. Mapping it means describing the flow end to end, then measuring where the time and money go: handling versus waiting, variants, rework, exceptions. The deliverable is not a diagram: it is a quantified breakdown that shows where the value lies and that will serve as the baseline for impact measurement.

A classic Lean finding, to be checked every time: in a service process, actual work is only a small share of the total lead time. Automating the work without touching the waiting changes almost nothing for the customer.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, as soon as the domain is set and before any ideation workshop.
- When the client claims to know its process but cannot say where the lead time goes.
- When you need a baseline signed off by finance to open the [value register](/frameworks/registre-de-valeur).

Do not aim for completeness: modelling every branch takes weeks and informs no decision. For work that is not very repetitive, where each case is unique, prefer [task decomposition](/frameworks/decomposition-taches).

## How to apply it

### 1. Set the boundaries with a SIPOC

In one hour with the process owner, fill in the five SIPOC columns (Suppliers, Inputs, Process, Outputs, Customers): suppliers, inputs, the process in 5 to 7 macro-steps, outputs, customers. Set the event that starts the clock, the one that stops it, and the unit of work. Result: a scope and indicator definitions that nobody will dispute later.

### 2. Trace the value stream

For each step, record the actor, the tool, the handling time, the upstream waiting time, the volume and the first-time-right rate. Count the handoffs and the re-keying. Result: a timeline where work and waiting are separated.

### 3. Use the logs

Extract 6 to 12 months of timestamped events (case identifier, activity, timestamp, actor) and reconstruct the real paths: this is process mining. Look for the variants and their frequency, the loops (reopenings, back-and-forth between teams), the distribution of lead times by issue type: median and 90th percentile, not just the average. Result: the few variants that cover 80% of the volume, and the list of exceptions.

### 4. Observe the real work

Spend two to three days alongside the operators and follow cases end to end. Note the workarounds, the personal files, the copy-pasting between tools, the questions asked of colleagues, the information asked of the customer a second time. Two useful requests: “Show me your last difficult case” and “What do you do that the procedure does not say?”.

### 5. Triangulate

| Source | What it reveals | What it hides |
| --- | --- | --- |
| Interviews | Pain points, implicit rules, the process as perceived | Real durations, frequency of exceptions |
| Logs | Variants, lead times, loops, volumes | Work outside the tool, cause of the waiting |
| Observation | Workarounds, cognitive load, data quality | Statistical representativeness |

When two sources diverge, dig: the gap is often the most useful finding of the diagnosis.

### 6. Break down lead time and cost

Split the end-to-end lead time into four items: actual handling, information gathering, internal waiting (queues, handoffs), external waiting (customer, third parties). Do the same for cost, by step and by issue type. Then segment: concentration of issue types, share of standard cases, exceptions. This segmentation will size the lanes of the target process.

### 7. Have it validated and signed off

Play it back to the field, who correct it, then have the baseline signed off by the process owner and finance: definitions, period, values.

## Example

At Voxalis, the diagnosis drew on 22 interviews, three days of observation at the Nantes site and the analysis of 12 months of tickets. The process has 9 steps, 4 handoffs and 6 tools. The breakdown of the 31 h mean time to resolution (MTTR):

| Item | Share | Duration |
| --- | --- | --- |
| Waiting between tier 1 and tier 2 | 41% | 12.7 h |
| Information gathering and manual diagnosis across 6 tools | 23% | 7.1 h |
| Waiting for the customer | 18% | 5.6 h |
| Actual handling | 18% | 5.6 h |

Three consequences. Speeding up handling can only act on 18% of the lead time. The first two items, 64% of the lead time, stem from the tiered organisation and the scattering of information: these are what the target process will have to remove. Finally, 58% of incidents fall under 12 recurring issue types whose resolution is documented: the flow is concentrated enough to differentiate lanes. The hypothesis set on day 3 of framing is confirmed, and the initial request for a chatbot, aimed at customer contact, missed the value.

## Pitfalls to avoid

- **Mapping the official process.** Procedures describe a flow nobody follows. Countermeasure: start from 20 real cases drawn at random from the logs and have them told by those who handled them.
- **Settling for the average.** An average mixes cases solved within the hour and cases that drag on for days. Countermeasure: median, 90th percentile and breakdown by issue type.
- **Confusing timestamps with work.** A status change does not say what the operator did in between. Countermeasure: time a sample during observation and recalibrate the logs.
- **Seeking precision beyond the decision.** Countermeasure: stop when the breakdown is stable to within a few points and the priorities would no longer change.
- **Not having the baseline signed off.** Without a baseline that can be relied on, every gain will be disputed when it is measured. Countermeasure: sign-off by the process owner and finance at gate G1.

## Going further

- To take the measurement all the way: [process mining and augmented DMAIC](/frameworks/process-mining-dmaic), [value stream mapping](/frameworks/value-stream-mapping), [trace-based flow diagnosis](/templates/diagnostic-flux-traces)
- Templates: [as-is process sheet](/templates/fiche-processus-existant), [interview guide](/templates/guide-entretien), [data and IT systems review](/templates/revue-donnees-si)
- Guides: [running diagnosis interviews](/guides/mener-entretiens), [quantifying the value of a use case](/guides/chiffrer-la-valeur)
- Frameworks: [task decomposition](/frameworks/decomposition-taches), [zero-based reinvention](/frameworks/reinvention-zero-base), [measuring real impact](/frameworks/mesure-impact)
- Anti-pattern: [Automating the as-is](/savoir/automatiser-l-existant)
- References: Mike Rother and John Shook, “Learning to See”, for value stream mapping; Wil van der Aalst, “Process Mining”, for working with logs.
