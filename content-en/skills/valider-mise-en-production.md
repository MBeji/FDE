---
id: "valider-mise-en-production"
titre: "Validate the go-live"
description: "Confirms that a service put into production meets its commitments: immediate checks, observation period with technical, business and adoption indicators, rollback criteria, residual defects logged and a statement of proper operation signed by the client. Use after each release into service or deployment wave."
entrees: ["Go-live report", "Target indicators and thresholds (technical, business, adoption)", "Production dashboards and traces"]
sorties: ["Signed statement of proper operation", "Residual defect log", "Decision to continue the roll-out"]
---

## Mission

Move from “it's deployed” to “it works, and the client confirms it”. Build tracks the technical indicators; Design tracks the business indicators and adoption. The skill organises the observation period and prepares the statement the client signs. Until that statement exists, the go-live is not finished.

## When to use it

- Right after a release into service, then throughout the agreed observation period.
- At the end of each wave, before launching the next.

Do not use it to measure the final value: a few weeks of observation validate operation, not the return on investment, which belongs to [Measure the value delivered](/skills/mesurer-valeur).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The target indicators and their thresholds, set before the release into service | Yes | Take them from the go-live plan; otherwise have them set before concluding. |
| Access to the production dashboards, traces and logs | Yes | Ask operations for it; no measurement, no statement. |
| The agreed observation period | Yes | Set it with the client: cover at least one full business cycle. |
| A sample of real cases to review | No | Organise it with the business experts. |

## Procedure

1. **Check immediately after deployment.** End-to-end journey on a real case, integrations reachable, traces present, alerts active, deployed version matching the approved version.
2. **Open the observation period**: duration, indicators, thresholds, frequency of check-ins, rollback criteria.
3. **Track the technical indicators** (Build): availability, latency, error rate, failed tool calls, cost per case, guardrails triggered.
4. **Track quality**: escalation rate, human corrections, reopenings, compared with the pilot results. Have a sample of cases reviewed by business experts, successes included.
5. **Track the business and adoption** (Design): volumes processed, lead times, actual use by the teams, workarounds, feedback from users and managers.
6. **Hold a regular check-in** with operations and the process owner: daily the first week, then less often.
7. **Deal with defects.** Qualify, fix through the pipeline, log. A defect not fixed stays in the log with an owner and a date.
8. **Apply the criteria.** A rollback threshold that is reached triggers the rollback or the kill switch. Thresholds held over the whole period open the way to the statement.
9. **Write the statement**: what was observed, over what period, against what thresholds, with what reservations.
10. **Have it signed** by the client and decide what comes next: next wave, adjustment, or transfer to business-as-usual operations.

## Deliverable

A statement of proper operation:

1. Version and scope in service, period observed.
2. Table of indicators: target, measured, verdict, for the three families (technical, quality, business and adoption).
3. Result of the sample review.
4. Incidents and defects that occurred, status of each.
5. Reservations, with owner and date.
6. Decision and signatures.

## Quality criteria

- The thresholds are those set before the release into service.
- All three families of indicators are measured, adoption included.
- Business indicators are produced by the system, without manual reconstruction ([OBS-07](/standards#OBS-07)).
- Quality is tracked through service level objectives ([OBS-05](/standards#OBS-05)) and the cost per case daily ([OBS-08](/standards#OBS-08)).
- A sample of cases has been reviewed by business experts.
- Every reservation has an owner and a deadline.

## Guardrails

- The statement is signed by the client: the process owner for the business, the operations manager for the technical side. Neither the FDE nor an agent pronounces it.
- Do not cut the observation period short to hold a schedule; do not change a threshold during observation.
- Usage data is not used to assess individuals.
- A gap that is observed is reported to the client the same day, without waiting for the next check-in.

## Connections

- **Upstream**: [Go live](/skills/mettre-en-production).
- **Downstream**: [Organise the handoff](/skills/organiser-passation), [Monitor the service](/skills/superviser-monitoring).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [Go-live readiness review](/templates/checklist-mise-en-production), [Process control plan](/templates/plan-de-controle-processus), [Value dashboard](/templates/tableau-de-bord-valeur), [Measuring real impact](/frameworks/mesure-impact), [Managing adoption](/frameworks/pilotage-adoption).
