---
id: "repenser-un-processus"
titre: "Redesigning a process as AI-Native"
resume: "Move from the as-is process sheet to a target process designed around agents: expected outcome, tasks, lanes, split between humans and agents, autonomy levels and testing with the field."
duree: "9 min"
---

## The goal

A [target process](/templates/processus-cible-ai-native) that the business recognises as its own and validates at gate G3 of the [Reinvent](/methode/reinventer) phase: an outcome stated from the customer's point of view, lanes with their entry criteria and their share of the volume, a split of tasks between humans and agents, an autonomy level per action. Allow three to four weeks; at [Voxalis](/guides/cas-fil-rouge), W10 to W13.

The starting point is the [as-is process sheet](/templates/fiche-processus-existant) produced by the diagnosis. At Voxalis: 9 steps, 4 handoffs, 6 tools, and a 31 h MTTR of which 41% is waiting between tier 1 and tier 2.

> [!TIP]
> This guide covers step 4 of the [business transformation foundation](/guides/socle-transformation-metier). Upstream: the [trace-based diagnosis](/templates/diagnostic-flux-traces) and the [decision grid](/frameworks/eliminer-automatiser-agentifier). Downstream: [augmented BPMN](/frameworks/bpmn-agentique) and the [Agentic Process Design Card](/templates/fiche-conception-processus-agentique), which hand the target over to the build.

> [!WARNING]
> Putting an agent behind every existing step is [automating the existing process](/savoir/automatiser-l-existant): the handoffs and queues remain, and the work simply reaches the next queue faster.

## The six-step approach

### 1. Start from the outcome

Put the process map away. Write down with the process owner the expected outcome, in one sentence, from the point of view of whoever receives it. Voxalis: “a customer back up and running, and kept informed”. Not “a ticket closed”, nor “an incident qualified”.

Workshop questions, drawn from [zero-based reinvention](/frameworks/reinvention-zero-base):

- “If we were creating this service today, without the current organisation chart or tools, what would we do?”
- “What does the customer really expect, and when?”
- “Which steps exist only because a piece of information was missing in the right place?”

### 2. Break down the tasks

Take each step of the current process and break it into tasks ([task decomposition](/frameworks/decomposition-taches)). For each, decide in this order.

| Decision | Criterion | Voxalis example |
| --- | --- | --- |
| Eliminate | The task does not serve the outcome: waiting, re-keying, transfer | The wait between tier 1 and tier 2, 41% of the time |
| Merge | Two tasks separated by a handoff | Qualification and information gathering |
| Give to an agent | High volume, information reachable through a tool, verifiable result | Querying monitoring, line testing and inventory |
| Keep with the human | Judgement, relationship, accountability at stake | Commercial gesture, unprecedented case |

Eliminate first. A wait is not automated: it disappears when the information is available where the decision is made.

### 3. Define the lanes

Segment the flow by the predictability and risk of the cases, not by the organisation chart. Each lane has a testable entry criterion, a share of the volume and a rule for escalating to the next lane up.

```mermaid
flowchart LR
  T["Incoming ticket"] --> Q["Qualification and lane choice"]
  Q --> A["Autonomous lane, 35%: agents resolve"]
  Q --> B["Assisted lane, 45%: the advisor decides"]
  Q --> C["Expert lane, 20%: the tier-2 expert leads"]
  A -->|Exception| B
  B -->|Complex case| C
  A --> R["Customer back up and running, and kept informed"]
  B --> R
  C --> R
```

The share of each lane is derived from the diagnosis data, not from an ambition: at Voxalis, 12 recurring issue types with documented resolution account for 58% of incidents. Write the entry criterion as a rule. For example, for an autonomous lane: issue type in the catalogue, reversible remediation action, no doubt about which service is affected.

### 4. Split between humans and agents

For each task in each lane, say who executes, who decides, who checks: that is the purpose of the [human-agent matrix](/templates/matrice-humain-agent) and the [augmented RACI](/frameworks/raci-augmente). Two requirements.

- **Design the human role as a job**, not as an approve button. At Voxalis, the advisor becomes a case supervisor: they decide on the assisted lane, check the autonomous lane by sampling, take over exceptions. The consequences for roles and headcount go into the [target operating model](/templates/modele-operationnel-cible).
- **Design the handoffs between agent and human** ([human-agent collaboration](/frameworks/collaboration-humain-agent)). When the agent escalates, what does the human receive: a complete file (diagnosis, items consulted, proposed action, reason for escalation) or a ticket to restart from scratch?

### 5. Set the autonomy

The [autonomy level](/frameworks/niveaux-autonomie) is set per action and per situation, never globally. Three questions per action: is the error reversible? Is it detectable before it reaches the customer? What does it cost at worst?

At Voxalis, diagnosis runs at L3 because it only reads. Resolution is at L3 on the catalogue of low-risk actions and at L2, with human approval, beyond it. Status messages go out at L3; any commercial gesture stays at L2. Also write down the trajectory: what evidence will authorise the extension (see [progressive autonomy](/savoir/autonomie-progressive)).

### 6. Test the target with the field

Before any sign-off, replay on paper twenty to thirty real cases already closed, with operational staff: simple cases, awkward cases, cases that ended badly. For each one:

- “Which lane does it enter, and on what criterion?”
- “Who does what, with what information?”
- “Where does it break?”

At Voxalis, the exercise relies on the two seconded tier-2 experts and on advisors from the Nantes site. Correct the target, and only then present it: to the process owner for sign-off, to the HR director for everything that touches jobs. The [Process redesign](/outils/redesign-processus) tool keeps the comparison between the current process and the target.

## Common mistakes

- **Keeping the steps and changing who does them.** Countermeasure: start from the outcome, with the process map closed.
- **Drawing the lanes by team.** A “tier 1” lane and a “tier 2” lane reproduce the organisation. Countermeasure: entry criteria based on the case, not on the department.
- **Turning the human into a serial approver.** Approving hundreds of proposals a day means no longer checking anything. Countermeasure: approval where the risk requires it, sampling elsewhere.
- **Forgetting the exceptions.** The target describes only the happy path. Countermeasure: one escalation rule per lane, tested in step 6.
- **Designing behind closed doors.** A target discovered in training will be worked around: the [forgotten human](/savoir/humain-oublie) anti-pattern.
- **Staying silent on what happens to the freed capacity.** The question comes up at the very first presentation; see [Bringing teams on board and handling resistance](/guides/gerer-resistances).

## Checklist

- [ ] The process outcome fits in one sentence, from the customer's point of view.
- [ ] Each task of the current process is classified: eliminated, merged, given to an agent, kept with the human.
- [ ] The waits and handoffs eliminated are quantified.
- [ ] Each lane has a testable entry criterion, a data-based share of the volume and an escalation rule.
- [ ] The target human role is described as a job.
- [ ] Each agent escalation specifies what the human receives.
- [ ] Autonomy is set action by action, with the evidence that will allow it to be extended.
- [ ] Twenty to thirty real cases have been replayed on the target with operational staff.
- [ ] The process owner has validated the target; the HR director has validated the change in jobs.
