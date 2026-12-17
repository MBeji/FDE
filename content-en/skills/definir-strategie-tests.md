---
id: "definir-strategie-tests"
titre: "Define the test strategy"
description: "Defines what “it works” means and how it will be proven: test levels, golden set built with the business experts, scoring methods, pass thresholds, environments, entry and exit criteria. Use in the Design phase, from the first specifications and before the first prompt, or when a scope, an agent or a tool is added to a solution that has already been tested."
entrees: ["Specifications and acceptance criteria", "Agent sheets and risk analysis", "History of real closed cases", "Availability of business experts to annotate"]
sorties: ["Approved test strategy", "Evaluation plan and versioned golden set", "Signed pass thresholds"]
---

## Mission

Say, before building, what “it works” means and how it will be proven. The skill produces the test strategy: levels, case sets, scoring, thresholds, environments. The FDE Design defines success with the business and organises the annotation; the FDE Build provides the tooling for the sets and the protocol. Without it, every demo restarts a debate of opinions.

## When to use it

- In the Design phase, from the first specifications and before the first prompt.
- When a scope, an agent or a write tool is added: the strategy is updated before the code.

Do not use it to wire the tests into the pipeline ([Automate the tests](/skills/automatiser-tests)) or to run a campaign ([Evaluate an agent](/skills/evaluer-agent)). For a deterministic rule, tests in code are enough.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The specifications and their acceptance criteria | Yes | Stop: refer back to [Write the specifications](/skills/rediger-specifications). |
| The process owner, who will sign the thresholds | Yes | Ask the FDE Design; no threshold without a signatory. |
| Real closed cases with a verified outcome | Yes for an agent | Start with ten cases provided by the business. |
| The agent sheets and the risk analysis | No | Build the adversarial set on the standard families, to be completed by security. |
| Expert time available for annotation | No | Quantify it and have the sponsor decide. |

## Procedure

1. **List the decisions to inform**: entry into the pilot, exit from shadow mode, extension of autonomy, go-live, each with its decision-maker. A measurement that serves no decision leaves the strategy.
2. **Spread the proof across levels.** Attach each acceptance criterion and each failure mode to a level; what is deterministic is tested in code.

   | Level | What it proves | Owner |
   | --- | --- | --- |
   | Unit | Business rules, validations, error paths | Build |
   | Integration | API and tool contracts | Build |
   | End to end | A complete journey goes through the system | Build |
   | Agent evaluation | Result, trajectory and components, on the golden set and the adversarial set | Build, business experts |
   | Technical | Latency, load, cost per case, security, robustness | Build |
   | Acceptance testing | Compliance with the acceptance criteria, observed by the business | Design |
   | Pilot | Value and adoption in real conditions, against the baseline | Design |

3. **Define success with the business** (Design). With the process owner and two experts, around ten real cases: what is a good answer, what would be unacceptable? Derive the dimensions from this, each computable and linked to a business indicator.
4. **Build the golden set.** Design organises the annotation: written instructions, double annotation of a sample, resolution of disagreements. Build provides the tooling: stratified sampling, rare cases over-represented, pseudonymisation, versioning, a holdout never consulted during tuning. The measured agreement between experts is the realistic ceiling for a threshold.
5. **Build the adversarial set** with security, from the risk analysis: injection, out-of-scope request, tool failure, contradictory data. Each case specifies the expected behaviour.
6. **Choose the scoring per dimension**: code when the answer is verifiable; a model judge calibrated on expert annotations when judgement is needed; an expert to decide.
7. **Have the thresholds set before any measurement** by the process owner: blocking (security, no waiver), target, non-regression. Derive them from the baseline and the targeted autonomy level.
8. **Write the protocol**: test environment and data per level, replay frequency, handling of non-determinism, entry and exit criteria, responsibilities.

## Deliverable

A test strategy, whose evaluation part follows the portal's [Evaluation plan](/templates/plan-evaluation):

1. Decisions to inform.
2. Level matrix: purpose, sets, environment, entry and exit criteria, owner.
3. Dimensions and test sets: golden set, adversarial set, holdout, life of the sets.
4. Scoring methods and signed pass thresholds.
5. Protocol, responsibilities, known limits.

## Quality criteria

- Every acceptance criterion is attached to a test level.
- Every dimension is computed without interpretation and linked to a business indicator.
- The golden set comes from real cases annotated by experts.
- The thresholds are signed before the first measurement, with signatory and date.
- The adversarial set specifies the expected behaviour for each case.
- The strategy makes it possible to meet [AGT-02](/standards#AGT-02), [MLO-03](/standards#MLO-03) and [MLO-04](/standards#MLO-04).

## Guardrails

- The thresholds belong to the process owner: the agent proposes, it does not sign. The adversarial set is validated by the client's security team; the strategy is approved by the FDE Build at gate G4.
- Never invent a case, an annotation or a threshold: a synthetic case is marked as such, a missing value carries `[TO BE CONFIRMED]`.
- Do not lower a threshold after seeing a score: any waiver is decided in committee, in writing.
- Real cases are pseudonymised according to the rule validated by the DPO and do not leave the client's environment.

## Connections

- **Upstream**: [Write the specifications](/skills/rediger-specifications); [Specify an agent](/skills/specifier-agent) and [Analyse risks and set guardrails](/skills/analyser-risques-garde-fous) feed the adversarial set.
- **Downstream**: [Automate the tests](/skills/automatiser-tests), [Evaluate an agent](/skills/evaluer-agent), [Run functional tests and acceptance testing](/skills/tester-fonctionnel), [Run the technical tests](/skills/tester-technique).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Building an agent's evaluations](/guides/construire-les-evals), [Evaluating an agent](/frameworks/evaluation-agents), [Eval-driven development](/frameworks/eval-driven-development), [The golden set from day one](/savoir/golden-set-jour-1), [Shipping without evals](/savoir/livrer-sans-evals), [Design · Build RACI](/raci).
