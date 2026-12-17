---
id: "decomposition-taches"
titre: "Task decomposition"
resume: "Break a job or a process down into elementary tasks, decide for each whether to eliminate it, automate it, delegate it to an agent, augment the human or keep it human, then quantify the potential."
origine: "In-house"
---

## In short

You do not automate a job, you redistribute its tasks. Decomposition goes down from the process to the elementary task (one action, one result, one actor), then assigns each task to one of five destinations: **eliminate**, **automate with rules**, **delegate to an agent**, **augment the human**, **keep human**.

For an FDE, it is the bridge between the diagnosis and the target process: the potential is calculated on observed tasks, not on an impression, and the discussion with the business is about concrete tasks rather than “is AI going to replace my team”.

## When to use it

- In [Diagnose](/methode/diagnostiquer), to quantify a domain's potential from observation.
- In [Reinvent](/methode/reinventer), as raw material for the target process and the human-agent split.

Do not use it alone to draw the target: decomposing the as-is locks you into the as-is. Decomposition says what to move; [zero-based reinvention](/frameworks/reinvention-zero-base) says what to build.

## How to apply it

### 1. List the observed tasks

Start from the process map and from observing the workstation. Phrase each task with a verb and an object (“look up the customer site's history”). Aim for 10 to 25 tasks per role. Measure or estimate the share of time for each task, stating the source.

### 2. Characterise each task on five criteria

| Criterion | Question | Effect on the classification |
| --- | --- | --- |
| Frequency | How many times a day, per ticket? | Frequent: candidate for automation |
| Variability | Does the path change from one case to the next? | Low: rule; high: agent or human |
| Judgement | Does it require deciding, interpreting, negotiating? | High: augment or keep human |
| Risk | What does an error cost? Is it reversible? | High: human approval or keep human |
| Data | Is the information needed accessible through a tool? | No: nothing can be delegated until that is fixed |

### 3. Assign one of the five destinations

1. **Eliminate**: the task exists only because the process is badly designed (re-keying, chasing, handoffs).
2. **Automate with rules**: low variability, logic that can be specified.
3. **Delegate to an agent**: high variability, limited judgement, manageable risk, accessible data.
4. **Augment the human**: high judgement or risk, but the agent prepares, searches, summarises.
5. **Keep human**: relationship, accountability, sensitive trade-offs.

Always ask first whether the task can be eliminated.

### 4. Calculate the potential

Potential = the sum, for each task, of its share of time × an absorption rate specific to its destination. The rates are mission hypotheses, to be validated in the pilot; orders of magnitude used by default: eliminate 100%, rule 90%, agent 50% (supervision takes time), augment 25%, human 0%.

### 5. Validate with the people in the role

Play the decomposition back to the people who do the work. They correct the durations and point out the invisible tasks.

The [process redesign tool](/outils/redesign-processus) automates the classification and the calculation.

## Example

At Voxalis, an indicative breakdown of the effort on a technical incident, from the three days of observation in Nantes.

| Task | Share of time | Destination | Absorbed |
| --- | --- | --- | --- |
| Read the ticket and identify the customer | 10% | Agent (Qualification) | 5.0 |
| Re-key the information into the CRM | 8% | Eliminate | 8.0 |
| Check the 6 tools to diagnose | 22% | Agent (Diagnostic) | 11.0 |
| Search the knowledge base | 10% | Augment | 2.5 |
| Write the escalation note to tier 2 | 7% | Eliminate | 7.0 |
| Run a standard remediation | 12% | Agent (Resolution, catalogue) | 6.0 |
| Carry out a complex diagnosis (tier 2) | 13% | Augment | 3.25 |
| Inform the customer of the status | 9% | Agent (Communication) | 4.5 |
| Handle a commercial gesture | 4% | Keep human | 0 |
| Close and document | 5% | Rule | 4.5 |
| **Total** | **100%** | | **≈ 52%** |

The gross potential on incident-related effort is about 52%. The business case keeps a more cautious target across all tickets, from €41 to €26 per ticket, and counts only 60% of the potential gain as captured. The eliminated tasks (15%) alone explain a good part of the drop in waiting between tier 1 and tier 2.

## Pitfalls to avoid

- **Decomposing at the level of the role.** “The advisor handles tickets” cannot be classified. Countermeasure: one verb, one object, one result per task.
- **Forgetting elimination.** An agent is handed re-keying work that should no longer exist. Countermeasure: ask “why does this task exist?” before anything else.
- **Counting the potential as a gain.** Freed-up time is value only if it is captured. Countermeasure: go through the [business case](/frameworks/business-case-tco).
- **Ignoring supervision time.** Countermeasure: an absorption rate below 100% for any delegated task.

## Going further

- At the level of the flow, before the tasks: [decision grid](/frameworks/eliminer-automatiser-agentifier), [value stream map](/frameworks/value-stream-mapping)
- Tool: [process redesign](/outils/redesign-processus)
- Frameworks: [process mapping](/frameworks/cartographie-processus), [zero-based reinvention](/frameworks/reinvention-zero-base), [do you need an agent?](/frameworks/faut-il-un-agent)
- Templates: [as-is process sheet](/templates/fiche-processus-existant), [human-agent matrix](/templates/matrice-humain-agent)
- Guide: [redesigning a process](/guides/repenser-un-processus)
