---
id: "reinvention-zero-base"
titre: "Zero-based reinvention"
resume: "Rebuild a process from the outcome the customer expects, not from the as-is, by applying five AI-Native design principles."
origine: "In-house"
---

## In short

Automating an existing process freezes its flaws. Its steps, handoffs and checks were designed for people working in sequence, with limited attention and siloed tools. Zero-based reinvention starts from the outcome the customer expects and rebuilds the flow as if, from the outset, you had agents able to read, reason and act in parallel. From the as-is, you keep only the real constraints, not the habits. This is the method's conviction no. 3: reinvent, don't automate.

## When to use it

- In the [Reinvent](/methode/reinventer) phase, once the diagnosis is shared and the bets are decided.
- When the [breakdown of lead time](/frameworks/cartographie-processus) shows that waiting and coordination weigh more than the actual handling.
- When the client asks for “one agent per step” of its current process.

Do not use it without a quantified diagnosis: you would be rebuilding on opinions. It is also pointless when the process is already simple and stable, or when its steps are imposed by regulation: the design margin is then too small to justify the effort.

## How to apply it

### 1. State the expected outcome

One sentence, from the customer's point of view, with its indicator. Not “handle the ticket”, but “a customer back in service and kept informed”. Everything that does not contribute to this outcome will have to justify its existence.

### 2. Separate constraints from habits

List what is genuinely imposed: regulatory obligations, physical limits, contractual commitments, decisions that must remain human. For every “we have always done it this way”, ask who imposes it, and under which text. If there is no answer, it is a design hypothesis, not a constraint.

### 3. Ask the rebuilding questions

1. If the outcome could be produced in a single step, what would be missing?
2. What information is missing when the case arrives, and who could gather it without waiting?
3. Does this handoff exist for a skill, an access right or a workload reason?
4. Which steps follow one another without depending on each other?
5. Does this check prevent a real risk, and what would it cost if it only covered the risky cases?
6. What would it take to act before the customer gets in touch?

### 4. Apply the five AI-Native design principles

| Principle | In the legacy process | In the target process |
| --- | --- | --- |
| Event-triggered flows | Work waits in a queue for someone to pick it up | Each event (ticket, alarm, customer reply) starts processing immediately |
| Parallel processing | Checks in series, one tool after another | Independent data gathering and checks launched at the same time |
| The human on exceptions and decisions | The human does everything, routine included | The human handles what calls for judgement, relationship or accountability |
| Lanes differentiated by risk | A single path for every case | Several lanes, each with its own [autonomy level](/frameworks/niveaux-autonomie) |
| Built-in learning loop | Occasional lessons learned | Every closed case feeds the evaluations, the knowledge base and the action catalogue |

### 5. Draw the lanes and size them

Assign each segment from the diagnosis to a lane, estimate its share of the volume, then set the role of the human and of the agent in each one in the [human-agent matrix](/templates/matrice-humain-agent).

### 6. Test the target on real cases

Walk through 20 to 30 cases drawn from the logs on paper, exceptions included, with the experts from the field. Note what breaks, fix it, then quantify the gap with the as-is in lead time, cost and quality.

### 7. Have the business validate it

The target process, the human-agent split and the [operating model](/frameworks/modele-operationnel-cible) go through gate G3 together. Without the agreement of those whose work changes, the target remains a drawing.

## Example

At Voxalis, the existing process has 9 steps, 4 handoffs and 6 tools. The expected outcome chosen: “a customer back in service and kept informed”. Question 3 brings down the tiered structure: the wait between tier 1 and tier 2, 41% of the lead time, stems from how skills and workload are split, not from a constraint. The flow is rebuilt into three lanes.

| Lane | Share of tickets | Principle |
| --- | --- | --- |
| Autonomous | 35% | Low-risk recurring reasons: the agents resolve, the human checks by sampling |
| Assisted | 45% | The agents qualify, diagnose and propose; the advisor decides and validates |
| Expert | 20% | The tier-2 expert leads the case, the agents prepare the file and execute on request |

The five principles can be read in it. The ticket triggers qualification and diagnosis with no queue. Network monitoring, the line test and the inventory are queried by the Diagnostic Agent, no longer by an advisor navigating six tools. The advisor becomes a case supervisor. Autonomy depends on the lane. The Quality Agent checks every closed case and feeds the evaluations and the knowledge base. In the pilot, MTTR falls from 31 h to 14.5 h and first contact resolution rises from 54% to 71%.

## Pitfalls to avoid

- **Calling a sped-up as-is the “target”.** Countermeasure: count. If the target keeps as many steps and handoffs, go back to step 3.
- **Designing without the field.** A target drawn up among consultants ignores the exceptions that make up daily work. Countermeasure: business experts in every workshop, and real cases walked through.
- **Putting everything in the autonomous lane.** Countermeasure: the lane depends on risk and autonomy is earned on evidence; size cautiously, then extend.
- **Ignoring the transition.** A target with no path to reach it will not be adopted. Countermeasure: autonomy steps, shadow mode, and employment commitments negotiated with the HR director before any announcement.
- **Forgetting the learning loop.** Without an owner for the knowledge base and the golden set, the target process degrades. Countermeasure: write it into the operating model.

## Going further

- To specify the target: [augmented BPMN](/frameworks/bpmn-agentique), [Agentic Process Design Card](/templates/fiche-conception-processus-agentique)
- Interactive tool: [Process redesign](/outils/redesign-processus)
- Templates: [AI-Native target process](/templates/processus-cible-ai-native), [human-agent matrix](/templates/matrice-humain-agent)
- Guide: [redesigning a process](/guides/repenser-un-processus)
- Frameworks: [mapping the existing process](/frameworks/cartographie-processus), [human-agent collaboration](/frameworks/collaboration-humain-agent), [Deploy, Reshape, Invent](/frameworks/deploy-reshape-invent)
- Anti-pattern: [automating the as-is](/savoir/automatiser-l-existant)
- Reference: Michael Hammer, “Reengineering Work: Don't Automate, Obliterate” (Harvard Business Review, 1990), for the founding idea of rebuilding rather than automating.
