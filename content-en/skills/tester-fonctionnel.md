---
id: "tester-fonctionnel"
titre: "Run functional tests and acceptance testing"
description: "Designs and runs functional tests and business acceptance testing: test cases derived from the acceptance criteria, execution with the business experts, qualification of defects and acceptance sign-off. Use when a scope has been built and evaluated, before the pilot and before any go-live."
entrees: ["Design cards and acceptance criteria", "Release candidate in the staging environment", "Business experts available for acceptance testing"]
sorties: ["Executed acceptance test book", "Log of qualified defects", "Acceptance sign-off record"]
---

## Mission

Have the business observe that the solution does what was specified, on its own cases. The skill helps the FDE Design prepare and run acceptance testing, up to the process owner's decision. Acceptance testing is won or lost in the preparation of the cases, not on the day of execution.

## When to use it

- A scope has been built, its automated tests pass and its evals hold the thresholds.
- A significant change is delivered on a system in service.

Do not use it to measure an agent's statistical quality: that is [Evaluate an agent](/skills/evaluer-agent). Acceptance testing checks compliance with the specifications; the pilot, with [Run the pilot](/skills/conduire-pilote), proves the value in real conditions.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The signed acceptance criteria | Yes | Go back through the specifications: acceptance is not tested against verbal expectations. |
| A frozen release candidate, in the staging environment | Yes | Wait: acceptance testing on a moving version is worthless. |
| Business experts assigned for the duration of acceptance testing | Yes | Have the process owner decide. |
| Representative, authorised acceptance data | Yes | Prepare it with Build; never raw production data. |
| The test strategy and its exit criteria | No | Set the sign-off criteria before starting. |

## Procedure

1. **Derive the test cases** from the acceptance criteria: at least one case per criterion. Cover the nominal path, the edges, the errors, the out-of-scope cases.
2. **Add the agent-specific cases**: cases where it must escalate, cases where it must refuse, missing or contradictory data, an ambiguous request, an attempt to make it step out of its role. Also check what the human who takes back control sees.
3. **Write each case**: starting situation, action, expected result, criterion covered. For a non-deterministic answer, the expected result describes what must be true, not a word-for-word text.
4. **Set before starting** the severity levels and the sign-off rule: blocking (a wrong result with an effect, a business rule violated, an impossible journey), major (can be worked around but is a nuisance), minor. For example: no blocking defect, major ones backed by a dated plan.
5. **Prepare the campaign**: data set, accounts, schedule, who runs what. The business experts run the cases; the FDE Design facilitates.
6. **Run and record** each case: compliant, non-compliant, not run, with the evidence. Replay an agent's sensitive cases several times.
7. **Qualify each defect** with Build: a defect in the solution, a defect in the specification, or a new expectation. A new expectation becomes a change request, not a defect.
8. **Fix and retest.** Each fix goes back through the affected cases and the non-regression tests.
9. **Deliver the outcome** and propose: acceptance signed off, signed off with reservations, refused.

## Deliverable

1. The acceptance test book: case, criterion covered, expected result, result obtained, status, evidence.
2. The defect log: description, severity, origin, decision, fix date.
3. The acceptance sign-off record: scope and version tested, rate of compliant cases, open defects by severity, reservations, decision and signature.

## Quality criteria

- Every acceptance criterion is covered by at least one executed case.
- The agent's expected escalations and refusals are tested.
- The sign-off rule is written before execution.
- Every defect has a severity, an origin and a decision.
- The version under test is identified and did not change during the campaign.
- Cases not run are listed with their reason.

## Guardrails

- Acceptance is signed off by the process owner, not by the FDE or by an agent.
- Do not downgrade a blocking defect to hold a date: the date is renegotiated with the sponsor.
- Do not run acceptance testing with non-anonymised production data.
- The FDE Build provides the fixes; they do not judge alone that a case is compliant.

## Connections

- **Upstream**: [Define the test strategy](/skills/definir-strategie-tests), [Write the specifications](/skills/rediger-specifications).
- **Downstream**: [Run the pilot](/skills/conduire-pilote).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [Evaluation plan](/templates/plan-evaluation), [Evaluation report](/templates/rapport-evaluation), [Design · Build RACI](/raci).
