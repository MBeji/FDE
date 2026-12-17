---
id: "bpmn-agentique"
titre: "Augmented BPMN for agentic processes"
resume: "Model the target process with a subset of BPMN 2.0 and conventions for agents: typed tasks, deterministic or probabilistic gateways, human approval points, time limits and exceptions. The model separates what will go into code from what will be entrusted to an agent."
origine: "OMG (BPMN 2.0), in-house conventions"
---

## In short

BPMN 2.0 (Business Process Model and Notation) is the standard notation for processes: events, tasks, gateways, lanes. It was designed for humans and deterministic systems. An agentic process adds a third kind of performer, whose output is probable rather than certain.

Augmented BPMN keeps the notation and sets a convention per element to say so. Every task is typed. Every gateway is marked deterministic or probabilistic. Every human approval, every time limit and every exception is drawn.

For an FDE, the model is a contract between the business and the build. It answers the question that decides the system's reliability: **what goes into code, and what is entrusted to the agent?**

## When to use it

- In the [Reinvent](/methode/reinventer) phase, once the lanes of the target process are settled, to specify each one.
- In the [Design](/methode/concevoir) phase, as the source of guardrails, approval rules and evaluation cases.
- At every change of rule or autonomy in production: change the model first.

Do not model the current process in this much detail: the [process sheet](/templates/fiche-processus-existant) is enough for what you are going to rebuild. Do not use it for exploratory work without stable steps, where an agent holds the plan itself: the [agent sheet](/templates/fiche-agent) describes that case better.

## How to apply it

### 1. Draw the nominal path of one lane

One model per lane, from trigger to outcome, in fifteen elements at most. Exceptions come in step 5: drawing them all up front makes the model unreadable.

### 2. Apply the conventions

| BPMN element | Use | Convention for an agentic process |
| --- | --- | --- |
| Start event | What triggers the flow | A dated event: message, alarm, deadline. Never “when someone picks up the case” |
| Lane | Who performs | One lane per performer: human role, agent, system |
| Service task | Call to an application | Deterministic: code or API, tested, replayable without a double effect |
| Business rule task | Decision by rule table | Guardrail: written rule, versioned, outside the prompt |
| User task | Action by a person | Human-in-the-loop point: what the person sees, what they decide, within what time |
| Agent task | Work entrusted to a model | In-house annotation: autonomy level, authorised tools, evaluation criterion |
| Exclusive gateway | Routing | Marked **D** if the condition is on data, **P** if the branch depends on a model's output |
| Timer boundary event | Service time limit | The time limit beyond which the case escalates, and to whom |
| Error boundary event | Exception | The fallback lane, with the case file passed on |

BPMN has no agent task: it is an annotated task, not a new symbol.

### 3. Lock down every probabilistic gateway

A P gateway carries three things, or it does not pass review: a **threshold** (from what confidence the branch is taken), a **default branch** that leads to a human, and an **evaluation criterion** that will say whether the routing is right.

### 4. Set the approvals and the time limits

Every action that writes to an application is preceded by a D gateway that checks its right to act, and by a user task when the [autonomy level](/frameworks/niveaux-autonomie) requires it. Every wait for a human carries a timer: an approval with no answer escalates; it never counts as consent.

### 5. Add the exceptions and the degraded mode

For each task, one question: what happens if it fails, if the application does not respond, if the agent is unsure? Link each case to a fallback lane. Check that every action that writes has its inverse action, or a recovery procedure.

### 6. Extract the rule register

List every rule, check and condition in the model, then classify it.

| Question | If yes |
| --- | --- |
| Is the rule written, stable, and based on structured data? | Deterministic guardrail |
| Is breaking it unacceptable: law, safety, money, third parties? | Deterministic guardrail, even if the agent “knows” the rule |
| Does it require interpreting a text, a context, a body of evidence? | Judgement entrusted to the agent, with a threshold and an evaluation |
| Is the error impossible to detect or to put right? | Human approval before the action |

In one sentence: **what must always be true goes into code; what must be right most of the time goes into the agent, with a measured threshold; what commits the company goes to a person.**

### 7. Have it reviewed, signed, versioned

The field teams review the nominal path, the FDE Build reviews each P gateway: will we be able to evaluate it? The signed model becomes the reference. It changes by request, under [process governance](/frameworks/gouvernance-processus).

### What the build does with it

| In the model | In the system |
| --- | --- |
| Service task | A tool exposed to the agent, with its [specification](/templates/specification-outil) |
| Business rule task, D gateway | A coded guardrail, covered by tests |
| Agent task | An [agent sheet](/templates/fiche-agent) and golden set cases |
| P gateway | A threshold, a criterion in the [evaluation plan](/templates/plan-evaluation), an escalation |
| User task | An approval rule and a screen on the supervision console |
| Timer, error | An alert, an escalation, an entry in the [runbook](/templates/runbook-agent) |

## Example

The Voxalis autonomous lane, for the reason “loss of access synchronisation”. Gateways are marked D or P.

```mermaid
flowchart TD
  T["Ticket opened"] --> Q["Agent: qualify"]
  Q --> G["Agent: diagnose"]
  G --> P{"P: cause established, high confidence?"}
  P -->|No| H["Case supervisor: assisted lane"]
  P -->|Yes| D{"D: action authorised without approval?"}
  D -->|No| H
  D -->|Yes| X["Agent: carry out the remediation"]
  X --> V{"D: service seen as restored?"}
  V -->|No| H
  V -->|Yes| C["Inform the customer and close"]
```

The gateway “action authorised without approval?” groups three coded conditions: action in the low-risk catalogue, no collective incident in the area, no open complaint.

Extract from the rule register.

| Rule | Class | Where it lives |
| --- | --- | --- |
| No individual action during a collective incident in the area | Guardrail | Coded check before any call to `reseau.executer_action` |
| Outside the low-risk catalogue, the action waits for an approval | Guardrail | D gateway, then the case supervisor's user task |
| Line test during the customer's business hours: approval | Guardrail | Approval rule on the `ligne.lancer_test` tool |
| Second action on the service within 24 h, or three actions on the ticket: escalation | Guardrail | Counter kept by the case orchestration |
| Approval with no answer within 15 minutes: site manager | Guardrail | Boundary timer |
| Does the ticket fall under this reason? | Judgement | Qualification agent; accuracy of at least 95% |
| Is the cause established? | Judgement | Diagnostic agent; accuracy of at least 90%, confidence threshold calibrated on the golden set |
| Does the customer's message reveal dissatisfaction? | Judgement, tuned towards caution | When in doubt, case supervisor |
| Granting a commercial gesture | Human decision | User task, without exception |

Five rules out of nine live in code. No prompt injection can lift the ban on acting during a collective incident: the model does not carry it.

## Pitfalls to avoid

- **Modelling the whole process, every branch included.** Countermeasure: one lane, one nominal path, the exceptions as a list.
- **A P gateway with no default branch.** The agent will always decide, even when it does not know. Countermeasure: threshold, fallback to a human, evaluation criterion.
- **Leaving a critical rule in the prompt.** An instruction can be bypassed, a coded check cannot. Countermeasure: the second question of the register. See [guardrails](/frameworks/garde-fous).
- **Approvals everywhere, as a precaution.** Every user task recreates a queue. Countermeasure: an approval is justified by the risk of the action.
- **A model drawn and then forgotten.** Countermeasure: it is the versioned reference; the system is compared against it in production.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier), [rethinking a process as AI-Native](/guides/repenser-un-processus)
- Frameworks: [zero-based reinvention](/frameworks/reinvention-zero-base), [guardrails](/frameworks/garde-fous), [autonomy levels](/frameworks/niveaux-autonomie), [augmented RACI](/frameworks/raci-augmente), [process governance](/frameworks/gouvernance-processus)
- Templates: [Agentic Process Design Card](/templates/fiche-conception-processus-agentique), [AI-Native target process](/templates/processus-cible-ai-native)
- Reference: Object Management Group, BPMN 2.0, and DMN for decision tables.
