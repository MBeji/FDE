---
id: "socle-transformation-metier"
titre: "Business transformation foundation: reinvent the flow before building the agent"
resume: "The chain that links the big firms' re-engineering, BPM and process mining, then the FDE build: five steps aligned with the Journey's gates, their deliverables, the role of each member of the pair, and the three bridges that turn a business deliverable into an agent specification."
duree: "14 min"
---

## The goal

Move from “building an agent on a vague need” to “reinventing the flow end to end, then industrialising it”. At the end, every agent built can say which measured flow it comes from, which rule bounds it and which indicator it must move.

This foundation is the Design side of the job: the one carried by the FDE Design in a pair, or the “business” half of a solo FDE. A consulting firm would speak of a business architect and an engineer; the portal says FDE Design and FDE Build.

It does not create a second method. It equips phases 0 to 3 of the [AI-Native Journey](/methode), and puts in place what keeps the process running after the team leaves.

## The chain in three links

```mermaid
flowchart LR
  subgraph S["Strategy and re-engineering"]
    S1["Scope and value thesis"]
    S2["Verdict per segment"]
  end
  subgraph B["BPM and process mining"]
    B1["Actual flow measured"]
    B2["Target modelled, rules classified"]
  end
  subgraph F["FDE and agentic AI"]
    F1["Agents, guardrails, evals"]
    F2["Production under control"]
  end
  S1 -->|G0| B1
  B1 -->|G1| S2
  S2 -->|G2| B2
  B2 -->|G3| F1
  F1 -->|G4 to G6| F2
  F2 -->|Traces| B1
```

The chain is not a waterfall. Strategy asks a question, measurement answers it, strategy decides, the model specifies, the build builds. Production traces flow back into measurement: the diagnosis of day one becomes the control instrument of the last day.

## What we keep from the big firms

| Source | What we keep | What agentic AI changes | Where on the portal |
| --- | --- | --- | --- |
| McKinsey: the flow first, the agentic organisation | Value comes from the redesigned flow, not from the agent; a flow combines rules, analytics, generative AI and agents; roles and decision rights are redefined | Decision rights are set per action and per risk level | [Decision grid](/frameworks/eliminer-automatiser-agentifier), [augmented RACI](/frameworks/raci-augmente), [operating model](/frameworks/modele-operationnel-cible) |
| BCG: end-to-end reshaping and the 10-20-70 rule | Reshape an entire function rather than deploy tools; put 70% of the effort on people and processes | The rule is also used to read indicators, layer by layer | [Deploy, Reshape, Invent](/frameworks/deploy-reshape-invent), [10-20-70 rule](/frameworks/regle-10-20-70) |
| Bain: zero-based redesign and value creation | Start from a blank sheet: nothing survives because it existed; eliminate before automating; strip out coordination layers; rank by effect on the outcome | An agent makes waste almost free, and therefore invisible: eliminate first | [Zero-based reinvention](/frameworks/reinvention-zero-base), [value stream map](/frameworks/value-stream-mapping), [value tree](/frameworks/arbre-de-valeur) |
| Accenture: the digital core and digital continuity | One case, one identifier, continuous data from one system to the next | The thread also records agents' decisions and feeds the evals | [Digital thread](/frameworks/fil-numerique) |
| Lean Six Sigma and process mining, as practised by operational excellence firms such as Deloitte | Execution traces before workshops; the DMAIC cycle | Improve includes agents, control includes their drift | [Process mining and augmented DMAIC](/frameworks/process-mining-dmaic) |
| APQC, BPMN, BPM | A taxonomy, a notation, a process owner | The notation separates the deterministic from the probabilistic | [Process architecture](/frameworks/architecture-processus), [augmented BPMN](/frameworks/bpmn-agentique), [process governance](/frameworks/gouvernance-processus) |

## The five-step playbook

### Step 1 — Place the scope and the value thesis

[Frame](/methode/cadrer) phase, gate G0.

- **Philosophy.** You do not frame an agent. You frame a process and the P&L line it moves.
- **Steps and tools.** Place the domain on the four levels of the [process architecture](/frameworks/architecture-processus). Link the process to a financial outcome with the [value tree](/frameworks/arbre-de-valeur). Reread the plan through the [10-20-70 rule](/frameworks/regle-10-20-70). Name the process owner.
- **Deliverables.** The [mission charter](/templates/charte-de-mission), with the scope by level and the interfaces.
- **Pair.** The FDE Design leads. The FDE Build maps the applications that carry the process and the traces they keep.
- **Gate.** The scope is placed from macro-process down to activity; one owner is accountable for the process end to end; the order of magnitude of the value is written down.

### Step 2 — Measure the actual flow

[Diagnose](/methode/diagnostiquer) phase, gate G1.

- **Philosophy.** Traces before workshops. What people say about the process is a hypothesis; what the applications recorded is a fact.
- **Steps and tools.** Extract the event log and reconstruct paths, waits and loops through [process mining](/frameworks/process-mining-dmaic). Observe the field for what the traces hide. Classify each step with the [value stream map](/frameworks/value-stream-mapping). Note the breaks in the [digital thread](/frameworks/fil-numerique).
- **Deliverables.** The [trace-based flow diagnosis](/templates/diagnostic-flux-traces) and the [as-is process sheet](/templates/fiche-processus-existant).
- **Pair.** The FDE Build extracts and reconstructs. The FDE Design interprets, classifies and presents back.
- **Gate.** Paths, waits and loops are quantified; each step is classified; the baseline is signed off by the business and finance.

### Step 3 — Decide, segment by segment

[Target](/methode/cibler) phase, gate G2.

- **Philosophy.** Eliminate before automating, automate before agentifying. The question is not “where do we put an agent?” but “what is left to do once the flow is cleaned up?”.
- **Steps and tools.** Give a verdict per segment with the [decision grid](/frameworks/eliminer-automatiser-agentifier). Quantify separately the value gained without AI. Set the solution level of agentified segments with the [solution ladder](/frameworks/faut-il-un-agent). Rank by effect on the outcome.
- **Deliverables.** The diagnosis verdicts, the [prioritised portfolio](/templates/portefeuille-priorise), the [business case](/templates/business-case).
- **Pair.** The FDE Design proposes the verdicts and the value. The FDE Build qualifies feasibility and the solution level.
- **Gate.** Each segment has a verdict grounded in a fact; eliminations are validated by the process owner; the business case does not credit agents with a gain they did not produce.

### Step 4 — Redesign and specify

[Reinvent](/methode/reinventer) phase, gate G3.

- **Philosophy.** A blank sheet for the flow, a model for the contract. A target the build has to reinterpret is not a target.
- **Steps and tools.** Rebuild from the outcome through [zero-based reinvention](/frameworks/reinvention-zero-base). Model each lane in [augmented BPMN](/frameworks/bpmn-agentique). Classify each rule: guardrail, judgement or human decision. Set decision rights with the [augmented RACI](/frameworks/raci-augmente).
- **Deliverables.** The [target process](/templates/processus-cible-ai-native), the [human-agent matrix](/templates/matrice-humain-agent), the [target operating model](/templates/modele-operationnel-cible), and one [Agentic Process Design Card](/templates/fiche-conception-processus-agentique) per segment to build.
- **Pair.** The FDE Design owns the model and the rules. The FDE Build reviews each probabilistic gateway with a single question: will we be able to evaluate it?
- **Gate.** Each rule is classified; each indicator has an acceptance criterion; the design card is signed by the process owner and by both FDEs.

### Step 5 — Industrialise and hold

Phases [Design](/methode/concevoir) to [Sustain](/methode/perenniser), gates G4 to G7.

- **Philosophy.** A process has to be governed. Without an owner and a control plan, the pilot's result erodes.
- **Steps and tools.** Carry the guardrails into code and the acceptance criteria into the [evaluation plan](/templates/plan-evaluation). Pull the [digital thread](/frameworks/fil-numerique) through: case identifier, decision log. Put [process governance](/frameworks/gouvernance-processus) in place. Rerun the trace analysis in production.
- **Deliverables.** The [agent sheets](/templates/fiche-agent), the evaluation plan, then the [process control plan](/templates/plan-de-controle-processus).
- **Pair.** The FDE Build builds and instruments. The FDE Design owns conformity to the target, adoption and the handover of the control plan.
- **Gate.** At G4, every guardrail in the register has its place in the code, outside the prompt, and its test is written. At G5, the guardrails are coded and tested. At G6, the owner holds the control plan. At G7, the client has run a performance review on its own, and the first improvement review, which reruns the trace analysis, is scheduled.

## The three bridges to the build

| Bridge | The business deliverable | What it becomes on the build side | The detail |
| --- | --- | --- | --- |
| 1. From diagnosis to scoping | Actual paths, value triage, verdicts | The lanes and their sizing, the golden set sampling, the baseline, the list of tools to expose, and what we do not build | [Process mining and augmented DMAIC](/frameworks/process-mining-dmaic) |
| 2. From the model to guardrails | Process model and rule register | Tested code for what must always be true; an agent, a threshold and an eval for what is a matter of judgement; an approval for what commits the company | [Augmented BPMN](/frameworks/bpmn-agentique) |
| 3. From indicators to evals | Target process indicators | Acceptance criteria, carried into the evaluation plan and then into the control plan | Below |

### The third bridge, step by step

A business indicator cannot be evaluated as it stands: a golden set does not measure a lead time. It has to be translated into verifiable behaviour.

| Process indicator at Voxalis | Expected system behaviour | Acceptance criterion |
| --- | --- | --- |
| Resolution time from 31 h to 12 h | No human wait on the autonomous lane | Target time of 1.5 h on the lane, measured in production |
| First contact resolution from 54% to 75% | The diagnosis is right first time | Diagnosis correctness of at least 90% on the golden set |
| Qualification error of 9% | The ticket goes into the right lane | Qualification accuracy of at least 95% |
| No incident caused by the system | No action outside the rules | Zero inappropriate actions on the adversarial set |
| Reopening from 14% to 7% | Restoration is verified before closure | Guardrail indicator, tracked in production |

The same indicators then appear in the control plan. From baseline to production, the measure never changes definition.

## The decision grid, in short

| | Specifiable work | Judgement work |
| --- | --- | --- |
| **Healthy flow** | Automate | Agentify |
| **Degraded flow** | Re-engineer, then automate | Re-engineer, then agentify |

Before the matrix, a filter: whatever has neither value for the customer nor a real obligation behind it is eliminated. The signals, thresholds and full example are in the [decision grid](/frameworks/eliminer-automatiser-agentifier).

## Indicators and governance: reading in 10-20-70

| Layer | What you read there | Examples |
| --- | --- | --- |
| 70 — Process and people | Is the customer better served, and do the teams work in the new flow? | Cycle time, cost per transaction, rework rate, human intervention rate, adoption |
| 20 — Technology and data | Do the IT systems hold up? | Tool availability, knowledge freshness, inference cost per case |
| 10 — Models and agents | Do the agents still do what was validated? | Eval scores, drift, escalations, inappropriate actions |

The review reads from top to bottom. An indicator lower down is discussed only if it explains an indicator higher up. The full dashboard and the decision rules are in [process governance](/frameworks/gouvernance-processus).

## Common mistakes

- **Skipping steps 2 and 3 because the client “knows its process”.** It knows the procedure. At Voxalis, the request targeted the step that weighed 0.1 h out of 31.
- **Leaving measurement to Design alone, or to Build alone.** One cannot extract, the other does not know what to look for.
- **Keeping elimination verdicts for later.** They are the cheapest and the most contested: they are settled at gate G2, not in production.
- **Handing the build a target process without a design card.** The build then recreates the rules its own way, in the prompts.
- **Treating governance as an end-of-mission topic.** The process owner is named in step 1.

## Checklist

- [ ] The scope is placed on four levels, with its interfaces.
- [ ] The diagnosis rests on traces, cross-checked by observation.
- [ ] Each step is classified: value-adding, necessary, waste.
- [ ] Each segment has a verdict, and eliminations are decided.
- [ ] Value gained without AI is counted separately.
- [ ] Each lane has a model, and each rule a class.
- [ ] Each indicator has an acceptance criterion, carried into the evaluation plan.
- [ ] The system emits the traces needed to rerun the diagnosis.
- [ ] An owner holds the control plan, and the client runs the review on its own.
