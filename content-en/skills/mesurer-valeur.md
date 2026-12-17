---
id: "mesurer-valeur"
titre: "Measure the value delivered"
description: "Measures the value delivered by a system in service against the signed baseline: method set in advance, control group or corrected before-and-after, captured gain, actual costs, gap to the business case explained, validation by finance and dashboard handed over to the client. Use at the end of the pilot, then at regular intervals after go-live and at close."
entrees: ["Signed baseline and business case", "Production measurements: volumes, lead times, quality, costs", "Contact in the client's finance team"]
sorties: ["Value dashboard", "Value register updated", "Note on the gap to the business case validated by finance"]
---

## Mission

Establish what the system has really changed, with figures the client's finance team signs off. The skill helps the FDE Design, then the process owner, measure what has been delivered against the baseline and explain the gap to the business case. Declared value does not survive the first budget review; measured value funds what comes next.

## When to use it

- At the end of the pilot, for the decision to roll out.
- After go-live, every month or every quarter.
- At mission close and at the reviews that follow.

Do not use it to estimate future value: that is [Build the business case](/skills/construire-business-case).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The signed baseline: volumes, unit costs, lead times, quality | Yes | Stop: without a starting point, there is no measurable gain. Tell the sponsor. |
| The business case and its assumptions | Yes | Use the value hypothesis from the charter. |
| Production measurements, produced by the system | Yes | Have them instrumented; failing that, a manual measurement is declared as such. |
| A control group or a comparable period | No | Do a corrected before-and-after and state its limits. |
| A contact in finance | Yes | Have the sponsor appoint one. |

## Procedure

1. **Go back to the value register.** One line per lever: indicator, baseline, target, measurement method, owner. The method was set beforehand; if it was not, set it now and write it down.
2. **Choose the comparison.** A comparable control group when there is one; otherwise before-and-after, corrected for seasonality, volumes and other changes that happened at the same time.
3. **Measure each lever** over the period: volumes handled, lead times, unit cost, quality (errors, reopenings), satisfaction when it was targeted.
4. **Check what was not supposed to deteriorate**: the guard indicator set during framing. A lead-time gain paid for with a drop in quality is not a gain.
5. **Distinguish theoretical gain from captured gain.** Time freed up is value only if it has been reallocated, avoided or converted: say through which management decision, and for what amount.
6. **Count the actual costs**: inference, hosting, operations, human supervision, maintenance. Compare them with the planned costs.
7. **Calculate the net value** and position it against the three scenarios of the business case.
8. **Explain the gap** assumption by assumption: adoption, share of cases handled, escalation rate, cost per case. This explanation is what steers the actions.
9. **Have finance validate it**, then present it to the sponsor with the decisions that follow from it.
10. **Hand over the measurement**: the dashboard is fed by the system and kept by the process owner after the mission.

## Deliverable

The [Value dashboard](/templates/tableau-de-bord-valeur), the updated value register, and a gap note: method and period, results per lever against baseline and target, theoretical gain and captured gain, actual costs, net value against the business case, explanation of the gaps, limits of the measurement, proposed decisions.

## Quality criteria

- Every gain figure starts from the signed baseline and a dated measurement.
- The comparison method is described, with its limits.
- Theoretical gain and captured gain are kept separate.
- The guard indicator is measured.
- The actual recurring costs are counted.
- The client's finance team has validated the figures.
- Business indicators are produced by the system, without manual reconstruction ([OBS-07](/standards#OBS-07)).

## Guardrails

- The value delivered is validated by the client's finance team: neither the FDE nor an agent proclaims it.
- Never extrapolate a pilot to full scale without saying so and without applying the ramp-up.
- Do not attribute to the system a gain due to another change; when in doubt, do not count it.
- Value lower than expected is presented as it is, with its explanation.
- Financial and individual data stays in the client's environment.

## Connections

- **Upstream**: [Build the business case](/skills/construire-business-case), [Run the pilot](/skills/conduire-pilote).
- **Downstream**: [Improve continuously](/skills/ameliorer-en-continu), [Capture lessons learned](/skills/capitaliser-rex).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [Measuring real impact](/frameworks/mesure-impact), [Value register](/frameworks/registre-de-valeur), [Value tree](/frameworks/arbre-de-valeur), [Business case and total cost of ownership of an agentic system](/frameworks/business-case-tco), [Quantifying the value of a use case in two days](/guides/chiffrer-la-valeur), [Declared value](/savoir/valeur-declarative), [The weekly value review](/savoir/revue-de-valeur-hebdo), the [Business case](/outils/business-case) tool.
