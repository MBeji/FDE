---
id: "fil-numerique"
titre: "Digital thread: data continuity and decision traceability"
resume: "Carry a single identifier for each case from one system to the next, and record every decision, human or agent, with what it was based on. The same thread is used to operate, to measure and to learn."
origine: "In-house, after the digital core (Accenture) and the digital thread in manufacturing"
---

## In short

A process runs through several applications, and at every boundary information is lost: people re-key, copy over, ask again. The digital thread is the continuity that prevents this. A case carries the same identifier everywhere, and every decision leaves a trace linked to that case. The notion comes from manufacturing, where it links a product to its data throughout its life. Accenture makes it, together with its digital core (platforms, data and AI foundation, technical foundation), the precondition for any reinvention.

Agents make the thread even more necessary. An agent decides quickly and often: without a trace, nobody can explain an outcome, measure an indicator or correct an error. For an FDE, the thread is designed **with** the target process, not after it.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, to spot where the thread breaks today.
- In the [Design](/methode/concevoir) phase, to specify the case identifier, the decision log and the tools exposed to agents.
- In the [Industrialise](/methode/industrialiser) phase, to plug the indicators and the control onto the thread.

Do not turn it into an enterprise architecture programme for the information system: the thread is pulled along one process, the mission's. Do not wait for a complete data foundation to start: a shared identifier and a log are enough for the first pilot.

## How to apply it

### 1. Record where the current thread breaks

Follow a real case from one application to the next and note every break: re-keying, copy-paste, export, free-text message, information asked of the customer again. The “transport” and “motion” wastes of the [value stream map](/frameworks/value-stream-mapping) give you the list.

### 2. Choose the pivot object and its identifier

A single business object carries the case end to end: a ticket, an order, a file. Its identifier is reused in every application and every trace. When two applications each have their own, a mapping table maintained by the system is better than two migrations.

### 3. Specify the decision log

Every decision or action in the target process writes one line.

| Field | Content |
| --- | --- |
| Case identifier | The pivot object |
| Step | The element of the [process model](/frameworks/bpmn-agentique) concerned |
| Performer | Human role, agent or service |
| Inputs | The data consulted, by reference and not by copy |
| Decision or action | What was decided or done |
| Basis | The rule applied, or the version of the prompt, model and tools |
| Confidence and checks | The confidence level, the result of the guardrails |
| Human validation | Who approved, modified or refused, and when |
| Timestamp | Start and end |

Mask personal data according to the rules set with the DPO. For technical traces, rely on an open standard such as OpenTelemetry.

### 4. Expose applications through tools, not screens

The thread breaks as soon as an agent or a human has to read a screen to copy a value. Every application in the process offers a programmable interface: this is the subject of [tool design](/frameworks/conception-outils) and [interoperability protocols](/frameworks/protocoles-mcp-a2a). Applications with no interface are the first work items in the [data and IT systems review](/templates/revue-donnees-si).

### 5. Make the target process emit events

Every change of state in the case produces a dated event: picked up, lane chosen, action executed, approval requested, closed. This log is the one [process mining](/frameworks/process-mining-dmaic) read during the diagnosis. If it exists from design onwards, control in production costs almost nothing.

### 6. Plug in the three uses

| Use | What the thread enables |
| --- | --- |
| Operate | Pick up a case with its complete file; explain a decision to the customer, the committee or the regulator |
| Measure | Calculate the indicators of the [control plan](/templates/plan-de-controle-processus) from the traces, without a hand-maintained spreadsheet |
| Learn | Feed every closed and checked case into the evaluations; replay the journey analysis |

### 7. Check the foundation

Read the client's foundation against the three components of the digital core.

- **Platforms**: can the applications that support the process be accessed programmatically, with a test environment?
- **Data and AI**: does the reference data have an owner? Is the knowledge base reliable?
- **Foundation**: identities, rights, integration, observability.

The gaps go into the remediation plan of the data and IT systems review.

## Example

At Voxalis, six applications support the handling of an incident. Four expose APIs, none emits events. The diagnosis records four breaks in the thread.

| Break observed | Consequence |
| --- | --- |
| The line test result is copied by hand into the ticket | Errors, and a diagnosis that cannot be reread |
| The transfer to tier 2 is done through a free-text comment | Tier-1 checks are redone: 41 of the 50 tickets reviewed |
| Monitoring detects a collective incident, the ticketing system ignores it | Each advisor rediscovers it alone |
| Customers' callbacks are not linked to the tickets | Their volume remains unknown |

In the target, the ticket is the pivot object. The case orchestration holds a single state, visible to all. The agents access the applications through nine tools, only three of which write. Three interfaces were missing and were built: running a line test programmatically, searching a reliable knowledge base, executing a remote action within a controlled framework.

Every action of the resolution agent writes a line to the log: the case, the catalogue action, the diagnosis it is based on, the version of the rules, the result of the restoration check. The contact's identity data is masked there, according to the rules agreed with Élise Martin.

The same thread is used three times. The case supervisor picks up a file without asking for anything again. The share of resolution with no human intervention can be read in the traces. Every closed case is checked, then fed into the evaluations when it reveals a discrepancy.

## Pitfalls to avoid

- **Designing the thread after the pilot.** The indicators are then rebuilt by hand, and badly. Countermeasure: identifier and log in the design card, before the build.
- **Tracing the model, not the decision.** Technical traces with no rule or validation explain nothing to the business. Countermeasure: the “basis” field is mandatory.
- **Copying data into the log.** Countermeasure: references, and masking decided with the DPO.
- **Launching an endless data programme.** Countermeasure: the thread of one process, then the next.
- **Leaving an application off the thread.** It goes back to being a screen to copy from. Countermeasure: treat it as a prerequisite of the target process.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Frameworks: [reference architecture](/frameworks/architecture-reference), [designing an agent's tools](/frameworks/conception-outils), [AgentOps](/frameworks/agentops), [process mining and augmented DMAIC](/frameworks/process-mining-dmaic)
- Templates: [data and IT systems readiness review](/templates/revue-donnees-si), [Agentic Process Design Card](/templates/fiche-conception-processus-agentique)
- References: Accenture, publications on the digital core and on digital continuity (digital thread); OpenTelemetry for traces.
