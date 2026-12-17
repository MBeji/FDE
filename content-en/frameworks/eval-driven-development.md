---
id: "eval-driven-development"
titre: "Eval-driven development"
resume: "A six-stage cycle in which success and the test set are defined before the agent, and every change is judged by a score rather than by an impression."
origine: "In-house"
---

## In short

An agent's behaviour changes with every tweak to a prompt, a tool, a model or a document base. Without measurement, nobody knows whether the latest change improved the system or broke what worked. Eval-driven development reverses the usual order: define success, build the test set, measure a baseline, and only then iterate, one change at a time. The same set then serves as a non-regression safety net, and later as a probe in production.

It is conviction 5 of the method, “evals before agents”. For the FDE, it is what turns “it seems to work” into evidence that holds up at gate G5.

## When to use it

- From the [Design](/methode/concevoir) phase onwards, before the first line of prompt: see [the golden set from day one](/savoir/golden-set-jour-1).
- At every change during the [Build](/methode/construire) phase: prompt, tool definition, model, knowledge.
- In production, when quality drops with no visible cause.

Do not deploy this tooling for a deterministic rule (rung 1 of the [solution ladder](/frameworks/faut-il-un-agent)): unit tests are enough. Nor should you confuse evaluation score with value: a correct diagnosis says nothing about resolution time, which is a matter of [impact measurement](/frameworks/mesure-impact).

## How to apply it

### The six-stage cycle

| Stage | What you do | Expected result |
| --- | --- | --- |
| 1. Define success | Set the criteria and their thresholds with the business owner. Question: “from what score would you put the agent in front of a customer?” | Signed pass thresholds |
| 2. Build the set | Draw real cases from the history, have the experts annotate them, add edge cases and adversarial cases. A few dozen cases are enough to start | Versioned golden set |
| 3. Establish the baseline | Measure the simplest solution and, if possible, current human performance | A quantified starting point |
| 4. Iterate | One hypothesis, one change, a new run, a comparison. Keep or revert | Experiment log |
| 5. Lock in | Replay the set in continuous integration at every change; block delivery below the thresholds | Automatic non-regression |
| 6. Monitor in production | Score a sample of real cases; add every failure to the set | A living set, drift detected |

### Error analysis, the engine of stage 4

A score says there is a problem, not which one. The answer is in the traces.

1. Take 50 to 100 failed cases.
2. Read each trace in full: input, tool calls, results, output. Write in one line what went wrong, with no predefined grid.
3. Group the notes into categories and count them.
4. Address the most frequent category: one category, one hypothesis, one change.
5. Replay the set. Check that the category shrinks without another one growing.

Do this reading with a business expert: they see errors the engineer does not, and vice versa. For the choice of scoring methods (code, model judge, expert), see [agent evaluation](/frameworks/evaluation-agents).

## Example

At Voxalis, the golden set (600 cases annotated by the tier-2 experts, 120 adversarial cases) and the four thresholds of the [evaluation plan](/templates/plan-evaluation) exist before the prototype. At the start of the prototype, a single agent limited to diagnosis reaches 91% accuracy. When it is also given the nine tools and the remediation rules, the score falls to 84%, below the 90% threshold.

Léo and a tier-2 expert read 60 failed traces in half a day.

| Error category | Cases | Change decided |
| --- | --- | --- |
| Wrong tool chosen or called in the wrong order | 26 | Split Diagnostic and Resolution into two agents |
| Procedure taken from an out-of-date article | 14 | Limit `kb.rechercher` to articles validated within the last 12 months |
| Known collective incident not checked first | 11 | Priority rule in the instructions |
| Questionable reference annotation | 9 | Golden set corrected by the experts |

Each change is replayed separately. In W21, all four thresholds are met on the reason “loss of access synchronisation”, which opens the pilot. Since then, the set has been replayed every night, and the two incidents of duplicate messages (W24) have been added to it as test cases.

## Pitfalls to avoid

- **Judging by impression.** Three conclusive tries in a console prove nothing. Countermeasure: no change is kept without a before-and-after score on the complete set.
- **Changing several things at once.** The score moves, nobody knows why. Countermeasure: one change per run, recorded in the log.
- **Trusting an uncalibrated model judge.** It scores confidently, sometimes wrongly. Countermeasure: measure its agreement with the experts on around fifty cases before using it.
- **Overfitting the agent to the set.** Iterating on the same cases makes the score rise and production disappoint. Countermeasure: hold back cases never looked at during tuning, and refresh the set with production cases.
- **Looking at scores without reading traces.** Countermeasure: a weekly trace review, in the team's calendar.

## Going further

- Frameworks: [agent evaluation](/frameworks/evaluation-agents), [from POC to production](/frameworks/poc-pilote-production), [AgentOps](/frameworks/agentops)
- Templates: [evaluation plan](/templates/plan-evaluation), [evaluation report](/templates/rapport-evaluation)
- Guide: [building the evals](/guides/construire-les-evals)
- Field knowledge: [the golden set from day one](/savoir/golden-set-jour-1), [shipping without evals](/savoir/livrer-sans-evals)
