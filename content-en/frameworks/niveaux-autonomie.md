---
id: "niveaux-autonomie"
titre: "Agent autonomy levels"
resume: "Six levels, from L0 to L5, to set how control is shared between the agent and the human, tool by tool and situation by situation, and to extend it on evidence."
origine: "In-house"
---

## In short

The autonomy level describes how control is shared between an agent and the humans: who decides, who executes, who checks, and when. The scale has six levels, from L0 to L5. Two rules govern it. Autonomy is set per tool and per situation, never globally for an agent. It is extended on evidence, never by the calendar (conviction no. 6). It is the main risk control lever the FDE has, and also what determines the value: below L3, the human remains the bottleneck of the flow.

## When to use it

- In the [Reinvent](/methode/reinventer) phase, to size the lanes of the target process and fill in the [human-agent matrix](/templates/matrice-humain-agent).
- In the [Design](/methode/concevoir) phase, tool by tool, in each [agent sheet](/templates/fiche-agent).
- In the pilot and then in production, to prepare each request for extension before the governance committee.

Do not use it to choose the architecture: knowing who holds the plan is a matter for the [solution ladder](/frameworks/faut-il-un-agent). A workflow can act at L4, an agent can remain at L2.

## How to apply it

### 1. Speak the same scale

| Level | Name | The agent | The human |
| --- | --- | --- | --- |
| L0 | Manual | Does not take part | Does everything |
| L1 | Assistance | Informs and suggests | Decides and executes |
| L2 | Proposal | Prepares the complete action | Approves each action before execution (human-in-the-loop) |
| L3 | Bounded autonomy | Acts alone within a defined scope, escalates exceptions | Supervises in real time, can take back control (human-on-the-loop) |
| L4 | Controlled autonomy | Acts alone across the whole scope | Checks after the fact by sampling and on alert |
| L5 | Full autonomy | Plans and handles its own exceptions | Sets objectives and audits |

The decisive leap lies between L2 and L3: the human stops validating each action and moves to supervision. L5 is not a reasonable target for a business process: aim for L3 or L4 on bounded scopes.

### 2. Score each action on four criteria

| Criterion | Question | Caps at L1 or L2 | Allows L3 or L4 |
| --- | --- | --- | --- |
| Reversibility | Can the action be undone, and how quickly? | Irreversible, or costly to undo | Can be undone in a few minutes, with no after-effects |
| Cost of error | What does a wrong action cost in the worst case? | Customer, financial, legal or safety damage | Limited to one case, with no lasting effect |
| Verifiability | Is the error detected quickly and without effort? | Silent error | Check by code or quick business signal |
| Maturity of evaluations | What measured evidence do we have? | Neither golden set nor history | Thresholds held offline, then in production |

The least favourable criterion sets the ceiling. A read action is not risk-free by nature: check its side effects.

### 3. Set autonomy per tool and per situation

The unit of decision is the pair of tool and situation. The situation is described by testable conditions: customer type, time slot, amount, membership of a catalogue, the agent's confidence level. These rules are enforced in the code that executes the tools, not just in the prompt.

### 4. Write down the conditions for extension and fallback

For each move to the next level, record the evidence required (volume of cases, rate, observation period), the body that decides and the condition for rolling back. Typical sequence: shadow mode, where the agent proposes without anything being executed; then L2; then L3 on a restricted scope; then extension. Fallback can be automatic on alert. Extension never is.

### 5. Size the supervision

Each level has a human cost: approval capacity and lead time at L2, supervision console and takeover time at L3, sampling rate at L4. A high-volume L2 recreates a queue and degenerates into reflex approval: see [human-agent collaboration](/frameworks/collaboration-humain-agent).

## Example

The six Augmented Support agents do not have the same level, and two of them have several.

| Agent | Level | Justification |
| --- | --- | --- |
| Case Orchestrator | L3 | Chooses the lane and triggers escalations, with no direct action on the customer |
| Qualification | L4, control by sampling | Reversible, detectable error, accuracy measured on 600 annotated cases |
| Diagnostic | L3, read-only | No writing; escalates as soon as confidence is low |
| Resolution | L3 on the low-risk catalogue, L2 beyond it | Reversibility depends on the action |
| Communication | L3 for status messages, L2 for any commercial gesture | The cost of error changes with the commitment made |
| Quality | L3 | Checks closed cases, does not act on the customer |

Autonomy by situation shows on `ligne.lancer_test`: a read tool, but with a possible brief outage. The Diagnostic Agent runs it on its own outside the customer's business hours and asks the case supervisor for approval otherwise.

The extension is written down in advance: moving to L4 on an issue type after 500 consecutive diagnoses with an accuracy of at least 95% on that issue type, validated by the AI governance committee. The pilot followed the sequence: two weeks in shadow mode, then a restricted action catalogue, then extension. Result: 31% of tickets resolved without human intervention, no inappropriate action in production.

## Pitfalls to avoid

- **A single level per agent.** “The agent is at L3” says nothing about the tool that writes. Countermeasure: decide tool by tool, situation by situation, in the agent sheet.
- **L2 everywhere, out of caution.** Countermeasure: measure the rejection rate and the time spent per approval. Extremely rare rejections and validations in a few seconds signal an approval that no longer controls anything.
- **Extending by the calendar.** “L3 in wave 2” is not evidence. Countermeasure: a quantified condition for each move, checked before the decision.
- **Autonomy written only in the prompt.** A model can ignore an instruction. Countermeasure: have permissions and approvals enforced by the tool execution layer.
- **No fallback path.** Countermeasure: a rollback condition per level, and a degraded mode tested before go-live.

## Going further

- Interactive tool: [Agent Designer](/outils/agent-designer)
- Templates: [human-agent matrix](/templates/matrice-humain-agent), [agent sheet](/templates/fiche-agent), [agent risk analysis](/templates/analyse-risques-agent)
- Frameworks: [human-agent collaboration](/frameworks/collaboration-humain-agent), [augmented RACI](/frameworks/raci-augmente), [guardrails](/frameworks/garde-fous), [evaluating an agent](/frameworks/evaluation-agents)
- Field knowledge: [Progressive autonomy](/savoir/autonomie-progressive), [shadow mode](/savoir/mode-fantome)
