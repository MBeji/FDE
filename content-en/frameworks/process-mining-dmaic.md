---
id: "process-mining-dmaic"
titre: "Process mining and augmented DMAIC"
resume: "Reconstruct the real flow from the applications' event logs, then drive improvement through the Define, Measure, Analyse, Improve, Control cycle. The diagnosis rests on traces, not on statements, and control continues in production."
origine: "Lean Six Sigma (DMAIC cycle) and process mining (Wil van der Aalst)"
---

## In short

A mapping workshop describes the process that participants believe they follow. The applications, for their part, record the one that actually happens. Process mining reconstructs the real flow from their event logs: paths taken, waiting, rework loops, deviations from the procedure. The Lean Six Sigma DMAIC cycle — Define, Measure, Analyse, Improve, Control — gives it a framework for action.

The “augmented” version comes down to two additions. At the Improve step, the solution can include agents. At the Control step, measurement continues in production, on the traces that the target system emits itself.

For an FDE, it is the way to establish a diagnosis that nobody disputes, and to hand the build a quantified scope rather than workshop minutes.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, as soon as an application timestamps the status changes of a case.
- In the [Build](/methode/construire) phase, to compare the pilot's paths with those of the baseline.
- In the [Sustain](/methode/perenniser) phase, to check that the real flow remains the one that was designed.

Do not use it when the work is done outside the applications (email, spreadsheet, phone): the traces would only show a shadow, and [field observation](/frameworks/observation-terrain) comes first. Pointless too on a few hundred cases a year: a file review is enough. And never to assess people: the analysis is about the flow.

## How to apply it

### 1. Define: one question and one case

Formulate the decision question (“where do the 31 h go?”) and not a topic (“analyse after-sales”). Set the process studied, what a case is, the event that starts the clock and the one that stops it. Without these four definitions, two analysts will get two different lead times.

### 2. Measure: build the event log

Three columns are enough to start: **case identifier, activity, timestamp**. Add the team or role, then the attributes that will be used for segmentation: issue type, customer segment, channel. Extract 6 to 12 months.

Check the quality before any analysis.

| Frequent defect | Effect | Countermeasure |
| --- | --- | --- |
| The timestamp marks a status change, not the work | “In progress” time overestimates the time worked | Recalibrate with timings from observation |
| Cases opened before the period or not closed at its end | Truncated lead times | Keep only complete cases |
| Activities done outside the application | Incomplete paths | List them, measure them separately |
| Duplicates, cases merged or reopened under another number | Wrong volumes and loops | A written matching rule |

Pseudonymise people at extraction, and have the processing validated by the DPO.

### 3. Analyse: three readings

| Reading | Question | What you get from it |
| --- | --- | --- |
| Discovery | Which paths exist, and how often? | The few variants that carry most of the volume, and the long tail of exceptions |
| Performance | Where does time accumulate? | The waiting at each transition, as a median and at the 90th percentile; the bottlenecks |
| Conformance | Where does reality depart from what is prescribed? | Skipped steps, rework loops, workarounds |

Then cross-reference with the attributes: a bottleneck that affects only one issue type does not call for the same response as a general bottleneck. Finally, compare with the interviews and the observation: traces say where, rarely why. For the why, move on to [root cause analysis](/frameworks/analyse-causes-racines).

### 4. Improve: deliver a verdict, not a diagram

Sort the value of each step with the [value stream map](/frameworks/value-stream-mapping), then give a verdict per segment with the [decision grid](/frameworks/eliminer-automatiser-agentifier). The improvement itself is a matter for [zero-based reinvention](/frameworks/reinvention-zero-base).

### 5. Control: keep the same instrument

Require the target system to emit the same log, enriched with the agents' decisions: that is the purpose of the [digital thread](/frameworks/fil-numerique). Replay the three readings at fixed intervals and write the thresholds into the [control plan](/templates/plan-de-controle-processus). A new variant in production is a signal: either a forgotten exception or a workaround.

### 6. Start without a specialised tool

A data warehouse, queries and an analysis notebook are enough for variants and lead times. A dedicated tool speeds up exploration; it is not a precondition for the diagnosis. Never put the phase on hold while a licence is purchased.

### What the build receives

| Result of the analysis | Use on the build side |
| --- | --- |
| Variants and their shares | Lanes of the target process and the sizing of each |
| Real cases classified by variant | Sampling plan for the golden set, exceptions included |
| Lead times and rework rates by step | Signed-off baseline, then success criteria |
| Applications touched at each step | List of the tools to expose to the agents |
| Steps classified as waste | What will not be built |

## Example

At Voxalis, the log covers 12 months: 260,000 SME technical incidents, reconstructed from the status changes in the ticketing system. Question asked during framing: where do the 31 h of the average lead time go?

| Reconstructed path | Share of incidents | Average lead time |
| --- | --- | --- |
| Resolved at first contact | 54% | Under one hour |
| Transferred to tier 2, with no request back to the customer | 23% | About 47 h |
| Transferred to tier 2, with a request for more information from the customer | 23% | About 84 h |

Three findings come out of the traces, none of them out of the interviews.

- **The average describes nobody.** The 46% of transferred incidents carry almost all the lead time, with 66 h on average.
- **One loop accounts for more than a quarter of the lead time.** The back-and-forth for more information concerns 23% of incidents and represents 8.5 h out of the 31 h: tier-1 queue, waiting for the customer, then back into the tier-2 queue.
- **The tier-2 queue ignores seniority.** A ticket that comes back with the customer's answer goes back to the position of a new ticket: 13.5 h of waiting per ticket concerned.

What the traces did not show, observation did: tier-1 checks are redone at tier 2, as seen on 41 of the 50 transferred tickets reviewed.

In production, the same instrument is used for control. The Augmented Support system emits one event per status change, with the lane followed: the share of each lane, the switches from one lane to another and the reopenings can be read every week without any investigation.

## Pitfalls to avoid

- **Taking a status for work, stopping at the average.** The two classic measurement errors: see the pitfalls of [process mapping](/frameworks/cartographie-processus).
- **Analysing without a question.** An exploration tool produces endless maps. Countermeasure: one decision question per analysis.
- **Sliding into surveillance.** A ranking by advisor destroys the trust of the front line and exposes the client. Countermeasure: aggregated results, a framework validated by the DPO and presented to the employee representatives.
- **Waiting for a perfect log.** Countermeasure: start with three columns and document the defects.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Frameworks: [mapping and measuring the existing process](/frameworks/cartographie-processus), [value stream mapping](/frameworks/value-stream-mapping), [80/20 analysis](/frameworks/analyse-80-20), [measuring real impact](/frameworks/mesure-impact)
- Templates: [trace-based flow diagnosis](/templates/diagnostic-flux-traces), [as-is process sheet](/templates/fiche-processus-existant), [process control plan](/templates/plan-de-controle-processus)
- References: Wil van der Aalst for process mining (discovery, conformance, enhancement); the Lean Six Sigma DMAIC cycle.
