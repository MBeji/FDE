---
id: "collaboration-humain-agent"
titre: "Designing human-agent collaboration"
resume: "Specify the ways humans and agents work together, the handoffs and the supervision console, to achieve calibrated trust rather than reflex approval."
origine: "In-house"
---

## In short

The autonomy level says who is in control. It does not say how the human and the agent work together, and that is where value and safety are won or lost. A badly designed handoff recreates the waiting you wanted to remove. Poorly equipped supervision degenerates into reflex approval. Designing the collaboration means specifying the working mode of each lane, the content and lead time of each handoff, the supervision console, and the mechanisms that keep trust calibrated: neither distrust that redoes everything nor complacency that lets everything through.

## When to use it

- In the [Reinvent](/methode/reinventer) phase, lane by lane, at the same time as the target process.
- In the [Design](/methode/concevoir) phase, to specify escalations and the supervision console before building.
- In the pilot, when adoption stalls or when the approval rate approaches 100%.

Not relevant for processing with no human in the loop: the question then comes down to a sampling plan, covered in [agent evaluation](/frameworks/evaluation-agents).

## How to apply it

### 1. Choose the collaboration mode of each lane

| Mode | The agent | The human | Dominant risk |
| --- | --- | --- | --- |
| Copilot (L1) | Informs and suggests on request | Leads the case | Under-use, duplicated work |
| Approval (L2) | Prepares the complete action | Validates each action | Reflex approval, queue |
| Supervision by exception (L3) | Acts, escalates whatever falls outside its scope | Handles escalations, can take back control | Loss of context on takeover |
| After-the-fact control (L4) | Acts across the whole scope | Audits by sampling | Slow drift, erosion of skills |
| Delegation by the expert | Executes the tasks entrusted to it | Leads the case and delegates | Poorly worded delegation |

### 2. Design each handoff

Three requirements for a handoff from the agent to the human.

- **Context passed on.** The human must be able to decide without reopening the tools: the decision expected, what the agent did and found with its evidence, its recommendation and its confidence level, what it does not know, the deadline. Test: does an experienced operator decide in under two minutes without switching screens?
- **Lead time.** Each handoff has a target lead time and a behaviour on expiry: reminder, reassignment or fallback. The waiting time of escalations is tracked as a process indicator.
- **Cognitive load.** Cap the number of simultaneous cases per supervisor, group similar requests, sort by risk and by deadline, ban unprioritised interruptions.

In the other direction, the human hands back control through a structured decision: approved, modified, or rejected with a reason. The reason feeds the evaluations.

### 3. Specify the supervision console

The screen shows the sorted queue, the status of each case, the reason for the escalation, the evidence and the possible actions: approve, correct, take back control, stop. Taking back control is possible at any moment, and the agent stops cleanly, leaving the state of the case readable.

### 4. Calibrate trust

Trust is calibrated when it follows the agent's real reliability, case type by case type. Four levers: show the evidence, not just the conclusion; display a confidence level whose accuracy is measured; publish performance by issue type; have the agent say what it does not know.

### 5. Counter automation complacency

A human supervising a reliable system gradually stops checking: the phenomenon has long been documented in human factors research. Countermeasures: track the correction rate and the time spent per approval; inject control cases with a known error; make the friction proportional to the risk, with an explicit confirmation that recalls the impact for sensitive actions; limit long sequences of approvals.

## Example

At Voxalis, the tier-1 advisor becomes a case supervisor, and each lane has its mode. Assisted lane, 45% of tickets: approval, the agents qualify, diagnose and propose, the advisor decides. Autonomous lane, 35%: after-the-fact control by sampling. Expert lane, 20%: delegation, the tier-2 expert leads the case and the agents execute on request.

The Diagnostic Agent's handoff is specified in its sheet. When the evidence is contradictory or insufficient, it passes on a low-confidence diagnosis, the checks carried out and the list of what is missing; the tier-2 expert takes over the case. The displayed confidence is verified: high-confidence diagnoses must be right in at least 97% of cases. Two collaboration indicators are tracked: the share of diagnoses accepted by the advisor without correction, with a target of at least 85%, and use of the supervision console, daily for 16 advisors out of 18 at the end of the pilot.

## Pitfalls to avoid

- **Escalation without context.** “Case passed to an advisor” forces them to start over from the beginning. Countermeasure: a mandatory escalation format, tested with the operators.
- **Assembly-line approval.** Countermeasure: reserve L2 for the actions that warrant it, and measure vigilance with control cases.
- **The supervisor assessed like an operator.** Keeping the old productivity objectives makes supervision impossible. Countermeasure: revise objectives and headcount with the HR director in the [operating model](/frameworks/modele-operationnel-cible).
- **Erosion of skills.** Someone who no longer handles cases can no longer judge them. Countermeasure: keep up practice on complex cases and hold regular case reviews.
- **The supervision console designed last.** Countermeasure: mock it up from the Reinvent phase and test it during shadow mode.

## Going further

- Templates: [human-agent matrix](/templates/matrice-humain-agent), [AI-Native target process](/templates/processus-cible-ai-native)
- Frameworks: [autonomy levels](/frameworks/niveaux-autonomie), [augmented RACI](/frameworks/raci-augmente), [managing adoption](/frameworks/pilotage-adoption)
- Field knowledge: [The forgotten human](/savoir/humain-oublie), [shadow mode](/savoir/mode-fantome), [the business-FDE pair](/savoir/binome-metier-fde)
- Guide: [bringing teams on board and handling resistance](/guides/gerer-resistances)
- References: Lisanne Bainbridge, “Ironies of Automation” (1983); Raja Parasuraman and Dietrich Manzey, “Complacency and Bias in Human Use of Automation” (2010).
