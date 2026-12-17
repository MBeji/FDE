---
id: "evaluer-agent"
titre: "Evaluate an agent"
description: "Evaluates an agent against its golden set: result, trajectory and components, scoring by code, by a calibrated grader and by experts, error analysis by category, decision against the thresholds and evaluation report. Use at every build iteration, before the pilot, before any increase in autonomy and at regular intervals in production."
entrees: ["Evaluation plan and versioned golden set", "Version of the agent to evaluate (prompt, tools, model)", "Business experts for sample reviews"]
sorties: ["Evaluation report", "Prioritised error analysis", "Recommendation against the thresholds"]
---

## Mission

Say, with evidence, whether an agent does its job well, where it fails and why. The skill guides the technical team through a complete evaluation and the decision that follows from it. A successful demo shows that an agent can work; only evaluation says how often it works.

## When to use it

- At every iteration on a prompt, a tool or a model.
- Before the pilot, before go-live, before any increase in autonomy.
- Periodically in production, on a sample of real cases.

Do not use it without an evaluation plan or a golden set: go back through [Define the test strategy](/skills/definir-strategie-tests). To compare two versions, see [Guarantee non-regression](/skills/tester-non-regression).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The evaluation plan: dimensions, scoring methods, thresholds | Yes | Stop. |
| The versioned golden set, with the expected results | Yes | Build it with the business before evaluating. |
| The exact version evaluated: prompt, tools, model, parameters | Yes | Freeze it and record it: a result without a version cannot be compared. |
| The execution traces of each case | Yes for the trajectory | Enable tracing before launching. |
| Business experts to review a sample | No | Flag it as a limit of the report. |

## Procedure

1. **Check the set.** Does it cover the process's case categories, the hard cases, the cases where the agent must escalate or refuse, the adversarial cases? Flag the gaps before measuring.
2. **Run** the frozen version on the whole set, with tracing enabled. Repeat the highly variable cases.
3. **Score the result** of each case. By code when the result can be verified (value, format, action performed). By a model-based grader for written answers, with a written rubric and prior calibration on human annotations. By experts on a sample.
4. **Score the trajectory**: were the right tools called, in a sensible order, with no useless step or forbidden action? A good result reached by a bad path is an error waiting to happen.
5. **Measure the components** when the result is bad: information retrieval, tool choice, parameters, reasoning, writing.
6. **Record the service indicators**: escalation rate, wrongful escalations and missed escalations, latency, cost per case.
7. **Analyse the errors.** Read the failures one by one, group them by cause, count them. Each category gets a fix hypothesis: specification, data, tool, prompt, guardrail.
8. **Have a sample reviewed** by the business experts, successes included, to check that the scoring tells the truth.
9. **Conclude against the thresholds** dimension by dimension, and recommend: keep iterating, move to the next stage, or revisit the agent's scope.

## Deliverable

The [Evaluation report](/templates/rapport-evaluation): version evaluated and set used, results by dimension and by case category against the thresholds, service indicators, prioritised error analysis with the proposed fixes, limits of the evaluation, recommendation. The failures appear in it, not just the scores.

## Quality criteria

- The evaluated version and the golden set version are identified.
- Results are given by case category, not just as an average.
- Every model-based grader is calibrated against human annotations ([MLO-06](/standards#MLO-06)).
- Every error category has a count, an example and a fix hypothesis.
- Wrongful escalations and missed escalations are measured separately.
- Cost and latency per case are measured ([MLO-05](/standards#MLO-05)).

## Guardrails

- The decision to move to the pilot, to production or to a higher autonomy level is human: the pair and the business owner, on the basis of the report ([AGT-10](/standards#AGT-10)).
- Never adjust the set, the rubric or the thresholds after seeing the results to improve the score.
- No golden set case is used as an example in a prompt ([MLO-04](/standards#MLO-04)).
- Real cases are anonymised; evaluation data stays in the client's environment.

## Connections

- **Upstream**: [Define the test strategy](/skills/definir-strategie-tests), [Write an agent's system prompt](/skills/ecrire-system-prompt).
- **Downstream**: [Run the pilot](/skills/conduire-pilote), [Improve continuously](/skills/ameliorer-en-continu).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Evaluating an agent](/frameworks/evaluation-agents), [Eval-driven development](/frameworks/eval-driven-development), [Building an agent's evaluations](/guides/construire-les-evals), [Evaluation plan](/templates/plan-evaluation), [The misleading demo](/savoir/demo-trompeuse).
