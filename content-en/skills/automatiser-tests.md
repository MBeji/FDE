---
id: "automatiser-tests"
titre: "Automate the tests"
description: "Automates tests and evals in the pipeline: fast deterministic tests on every change, agent evals triggered by any change of prompt, tool, model or parameter, blocking thresholds and readable reports. Use from the first vertical slice onwards, then for each new test level."
entrees: ["Test strategy and evaluation plan", "Repository, pipeline and test environments", "Versioned golden set"]
sorties: ["Test and eval suites run by the pipeline", "Blocking thresholds configured", "Run report on every change"]
---

## Mission

Make the proof replay itself. The skill guides the FDE Build in wiring tests and evals into the pipeline, with thresholds that block. What is only checked by hand stops being checked in the first busy week.

## When to use it

- The test strategy is defined and the first vertical slice is being built.
- A new test level or a new agent comes into scope.
- The suite becomes slow, flaky or ignored.

Do not use it to decide what to test or at what threshold: that is [Define the test strategy](/skills/definir-strategie-tests).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The test strategy: levels, thresholds, exit criteria | Yes | Define it first. |
| A pipeline and an execution environment | Yes | Set them up with the CI/CD pipeline. |
| The golden set, versioned, with the expected results | Yes for evals | Automate the deterministic tests first. |
| Authorised test data | Yes | Build it, synthetic or anonymised; never raw production data. |

## Procedure

1. **Spread across the pyramid.** Many unit tests on the deterministic logic, fewer integration tests against test doubles that conform to the contracts, few end-to-end journeys. Anything that can be tested without a model is tested without a model.
2. **Make the deterministic tests fast**: run on every pull request, in a few minutes, blocking.
3. **Automate the agent evals.** A runner that replays the golden set, scores each case (by code where possible, otherwise by a model-based grader calibrated on human annotations) and compares with the thresholds.
4. **Wire the triggers.** Any change of prompt, tool definition, model version or parameter launches the evals. A reduced suite on every pull request, the full suite before any deployment.
5. **Set the strategy's blocking thresholds**: a score below the threshold, or a regression beyond the tolerance against the reference version, blocks.
6. **Control the test data**: versioned, replayable sets, with no real personal data; state reset between two runs.
7. **Deal with flakiness.** A test that fails for no reason is fixed or quarantined with a ticket and a date, never ignored. For evals, repeat the sensitive cases and reason on a rate, not on a single run.
8. **Produce a readable report**: what failed, on which case, with the output obtained and the expected one. Track the cost and duration of the evals.
9. **Add the adversarial tests** to the replayed set: injections, exfiltration attempts, tool abuse.

## Deliverable

1. The test suites, by level, in the repository.
2. The eval runner and its configuration: golden set, scoring, thresholds.
3. The pipeline configuration: triggers and blocks.
4. One report per run, kept with the artefact.
5. The list of quarantined tests, with owner and date.

## Quality criteria

- The business logic and the error paths are covered by blocking tests ([LOG-03](/standards#LOG-03)).
- Every agent has a golden set replayed before any deployment ([AGT-02](/standards#AGT-02)).
- Any change of prompt, tool, model or parameter triggers the evals, and a regression blocks ([MLO-03](/standards#MLO-03)).
- The eval sets are versioned and kept separate from the examples in the prompts ([MLO-04](/standards#MLO-04)).
- Every model-based grader is calibrated against human annotations ([MLO-06](/standards#MLO-06)).
- No test is disabled without a ticket and a date.

## Guardrails

- Thresholds are changed by a logged decision of the pair and the business owner, never in the configuration file to get a pipeline through.
- Do not use non-anonymised production data in tests.
- Do not use an uncalibrated automatic grader as a gate criterion.
- Bypassing a block to deliver is a decision of the FDE Build, in writing, with the fix scheduled.

## Connections

- **Upstream**: [Define the test strategy](/skills/definir-strategie-tests).
- **Downstream**: [Guarantee non-regression](/skills/tester-non-regression), [Set up the CI/CD pipeline](/skills/mettre-en-place-ci-cd).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Eval-driven development](/frameworks/eval-driven-development), [Evaluating an agent](/frameworks/evaluation-agents), [Building an agent's evaluations](/guides/construire-les-evals), [Shipping without evals](/savoir/livrer-sans-evals).
