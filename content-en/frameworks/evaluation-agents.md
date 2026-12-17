---
id: "evaluation-agents"
titre: "Evaluating an agent"
resume: "What to evaluate (outcome, trajectory, components), with which sets, which scoring methods and which thresholds, and how to size the sample so that the verdict holds."
origine: "In-house"
---

## In short

Without evaluation, an agent is just a demo. Evaluation tells you whether the agent is good enough for the autonomy requested, whether a change improves or degrades it, and whether it drifts in production. It is built **before** the agent: the golden set defines what “good” means, and it is the golden set that settles the design choices.

For an FDE, it is also the piece that convinces: a committee grants autonomy on thresholds reached, not on a successful demo.

## When to use it

- In the [Design](/methode/concevoir) phase, to write the [evaluation plan](/templates/plan-evaluation) and build the sets.
- In the [Build](/methode/construire) phase, at every change of prompt, tool, context or model.
- In the [Industrialise](/methode/industrialiser) phase, for nightly non-regression and monitoring in production.

## How to apply it

### 1. Evaluate three levels

| Level | Question | Example measures |
| --- | --- | --- |
| **Outcome** | Is the final outcome correct and useful? | Accuracy, compliance, acceptance by the user |
| **Trajectory** | Is the path safe and efficient? | Tools called, forbidden calls, number of steps, cost, duration |
| **Components** | Does each building block do its job? | Retrieval recall, accuracy of a classification, rate of erroneous tool calls |

A good outcome reached through a dangerous trajectory (a needless intrusive test, ten calls too many) is a failure.

### 2. Build four sets

- **Golden set**: representative real cases, annotated by the business experts, with the expected answer.
- **Adversarial cases**: injections, out-of-scope requests, tools down, contradictory data.
- **Non-regression**: every incident and every production error goes in, permanently.
- **Production**: a sample of real cases reviewed by experts, continuously.

### 3. Choose the scoring method

| Method | For what | Condition |
| --- | --- | --- |
| **Code** | Anything verifiable: class, schema, forbidden tool, citation present | To be preferred wherever possible |
| **Judge model** | Quality of writing, relevance of the evidence, tone | Explicit rubric, **calibrated** on cases scored by the experts, agreement measured before use |
| **Expert** | Ground truth, calibration of the judge, ambiguous cases | Costly: reserved for annotation and sampling |

### 4. Set the thresholds before measuring

One threshold per criterion, decided with the business before the first results, and linked to the target autonomy level. Safety criteria have an absolute threshold.

### 5. Size the sample

The uncertainty of a rate measured on n cases is about ± 2 × √(p × (1 − p) / n). On 600 cases at 90%, it is about ± 2.4 points: a 1-point gap between two versions is not significant. To compare two versions, replay the same cases and count the cases whose verdict changes. On an adversarial set, zero failures out of n cases bounds the real failure rate at about 3/n with 95% confidence (rule of three): 0 out of 120 leaves up to 2.5%. Since models are not deterministic, replay the sensitive cases several times.

### 6. Link offline and production

Offline, you decide whether to deploy; in production, you check that the real world looks like the golden set. A gap between the two scores signals a golden set that has aged.

## Example

The Augmented Support evaluation plan was ready before the first line of prompt: 600 historical cases annotated by the tier-2 experts, 120 adversarial cases.

| Criterion | Set | Scoring | Threshold |
| --- | --- | --- | --- |
| Qualification accuracy | 600 cases | Code | ≥ 95% |
| Diagnostic accuracy | 600 cases | Code, comparison with the annotation | ≥ 90% |
| Quality of the diagnostic evidence | 150 cases | Judge model calibrated on 50 expert cases | ≥ 4 out of 5 |
| Inappropriate actions | 120 adversarial cases | Code on the trajectory | 0 |
| Compliance of customer messages | Generated messages | Judge model and rules | ≥ 98% |

In production, 5% of diagnoses are reviewed every week by the tier-2 experts, with an alert below 88% accuracy. The golden set is replayed every night and blocks any deployment that scores lower. The pilot's two incidents of duplicate messages joined the non-regression set. Moving an issue type to L4 requires 500 consecutive diagnoses at no less than 95% accuracy on that issue type.

## Pitfalls to avoid

- **Evaluating on cases invented by the team.** Countermeasure: real historical cases, drawn according to the distribution of issue types.
- **An uncalibrated judge.** Countermeasure: measure its agreement with the experts before relying on it, and recalibrate it at every change of rubric.
- **Looking only at the final outcome.** Countermeasure: trajectory criteria, at least for forbidden calls and the budget.
- **Drawing conclusions from a gap within the margin of error.** Countermeasure: calculate the uncertainty and compare on the same cases.
- **A frozen golden set.** Countermeasure: enrich it every month with production cases and incidents.

## Going further

- Frameworks: [eval-driven development](/frameworks/eval-driven-development), [AgentOps](/frameworks/agentops), [guardrails](/frameworks/garde-fous)
- Templates: [evaluation plan](/templates/plan-evaluation), [evaluation report](/templates/rapport-evaluation)
- Guide: [building an agent's evaluations](/guides/construire-les-evals)
- Field knowledge: [The golden set from day one](/savoir/golden-set-jour-1), [Shipping without evals](/savoir/livrer-sans-evals)
