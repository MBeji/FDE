---
id: "conduire-pilote"
titre: "Run the pilot"
description: "Prepares and runs a pilot in real conditions: bounded scope, control group, shadow mode before exposure, success and stop criteria set in advance, team engagement, measurement against the baseline, review and recommendation. Use once acceptance testing is signed off and the evals hold their thresholds, before any roll-out."
entrees: ["Evaluation report and signed-off acceptance", "Quantified baseline of the process", "Volunteer pilot teams and managers"]
sorties: ["Pilot plan", "Pilot review with measured value", "Recommendation: roll out, adjust or stop"]
---

## Mission

Prove the value in the field, with real users and real cases, before committing to the roll-out. The skill helps the FDE Design prepare the pilot, run it and draw a decision from it; the FDE Build provides its environment, support and measurements. A pilot is not an extended demo: it has success criteria, stop criteria and an end.

## When to use it

- Acceptance testing is signed off and the evals hold their thresholds.
- Gate G5 calls for a proof of value.
- An increase in autonomy must be proven on a restricted scope.

Do not use it to finish building: a pilot launched on a solution that has not passed acceptance testing exhausts the goodwill of the front line.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The quantified baseline of the process | Yes | Stop: without a baseline, the pilot will prove nothing. |
| The evaluation report and the acceptance sign-off record | Yes | Finish validation first. |
| A volunteer pilot manager and team | Yes | Obtain them from the process owner. |
| The environment, the instrumentation and the tested kill switch | Yes | Ask the FDE Build for them before any exposure. |
| The agreement of the relevant bodies, if the work changes | No | Check it with the sponsor before starting. |

## Procedure

1. **Bound the scope**: which cases, which team, how long. Wide enough to be representative, narrow enough to be stopped without damage. Four to eight weeks is a common order of magnitude.
2. **Set the measurement before starting**: indicators, baseline, method. Set up a comparable control group; failing that, a before-and-after corrected for seasonal and volume effects.
3. **Write the success and stop criteria** with the sponsor: value threshold, quality threshold, incident that stops everything.
4. **Start in shadow mode.** The agent processes the real cases without effect: its results are compared with those of the humans. It is exposed only if the gap is within tolerance.
5. **Prepare the teams.** Train them in the new way of working: working with the agent, checking, taking back control, reporting an error. Explain what is measured and what is not.
6. **Expose progressively**: low autonomy level at the start, raised tool by tool according to written conditions.
7. **Run it.** A short daily check-in the first week, then weekly. Collect the irritants, deal with them quickly, say what will not be dealt with.
8. **Track three families of indicators**: value (lead time, cost, quality), trust (errors, escalations, human corrections), adoption (actual use, workarounds).
9. **Measure and conclude.** Compare with the control group and the baseline, have the figures validated by finance, write the review.
10. **Recommend**: roll out, adjust and extend on a precise criterion, or stop. A reasoned stop is a result.

## Deliverable

The [Pilot plan](/templates/plan-pilote) before, the [Pilot review](/templates/bilan-pilote) after: scope, measurement method, results per indicator against the baseline and the control group, incidents, feedback from the front line, measured value, lessons, recommendation and conditions for what comes next.

## Quality criteria

- Success and stop criteria are dated before the start.
- Value is measured against a control group or a corrected baseline.
- Shadow mode preceded exposure, and its result is documented.
- All three families of indicators are filled in, adoption included.
- Negative feedback from the front line appears in the review.
- The client's finance team has reviewed the measured value.

## Guardrails

- The decision to roll out belongs to the committee, at gate G5.
- Triggering a stop criterion stops the pilot: it is not renegotiated along the way.
- Any increase in autonomy during the pilot follows the written conditions and is recorded ([AGT-10](/standards#AGT-10)).
- Individual usage data is not used to assess people; tell the teams so and stick to it.
- Do not extend a pilot without a criterion: that is how purgatory begins.

## Connections

- **Upstream**: [Evaluate an agent](/skills/evaluer-agent), [Run functional tests and acceptance testing](/skills/tester-fonctionnel).
- **Downstream**: [Go live](/skills/mettre-en-production), [Measure the value delivered](/skills/mesurer-valeur).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [Running a successful pilot in real conditions](/guides/reussir-le-pilote), [From POC to production](/frameworks/poc-pilote-production), [Measuring real impact](/frameworks/mesure-impact), [Agent autonomy levels](/frameworks/niveaux-autonomie), [Shadow mode](/savoir/mode-fantome), [POC purgatory](/savoir/poc-purgatoire), [Progressive autonomy](/savoir/autonomie-progressive).
