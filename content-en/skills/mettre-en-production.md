---
id: "mettre-en-production"
titre: "Go live"
description: "Runs a go-live: readiness review, wave plan, communication, rollback and kill switch verified, staged deployment with gate criteria and heightened monitoring. Use after a conclusive pilot for the roll-out, and for any release of a change or a fix into service."
entrees: ["Pilot review or validation results", "Release candidate and test reports", "Pipeline, runbook and operations team in place"]
sorties: ["Signed readiness review", "Go-live plan executed", "Go-live report"]
---

## Mission

Go into service without surprises: know before starting that everything is ready, move in stages, be able to roll back at any moment. The skill guides the FDE Build, with the FDE Design for the roll-out to the teams. The green light remains the client's decision.

## When to use it

- The pilot is conclusive and the committee has decided to roll out.
- A change or a fix must be put into service on a system in production.
- A new deployment wave starts.

Do not use it to make up for incomplete validation: go back through [Run the technical tests](/skills/tester-technique) or [Run the pilot](/skills/conduire-pilote).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The evidence: evals, technical tests, acceptance testing, pilot review | Yes | Stop: the readiness review cannot conclude. |
| The release candidate, frozen and identified | Yes | Freeze it before the review. |
| A pipeline with a tested rollback | Yes | Set it up first. |
| A runbook and a named operations team, on-call included | Yes | No go-live without someone to respond. |
| The team support plan | Not for a fix | Ask the FDE Design for it before setting the waves. |

## Procedure

1. **Run the readiness review**, point by point: quality proven by the evals, security approved, observability and alerts in place, runbook written and exercised, kill switch tested, backups restored, costs budgeted, support organised, agents entered in the registry, teams trained. Each point: ready, ready with a reservation, not ready.
2. **Deal with the gaps.** A point that is not ready blocks, or becomes a reservation accepted in writing by the client, with a date.
3. **Write the plan.** Waves (populations, volumes, scopes), windows, sequence of operations, owners, criteria for moving from one wave to the next, rollback criteria.
4. **Prepare the communication**: who is informed, when, about what; a channel for users to report problems.
5. **Rehearse** the deployment and the rollback in pre-production. Check the kill switch in the target environment.
6. **Obtain the green light** from the client, traced: who, when, on what version.
7. **Deploy the first wave** through the pipeline, on a reduced scope and at a cautious autonomy level. Immediately check an end-to-end journey.
8. **Monitor closely.** Heightened Build presence, tightened alert thresholds, daily review of the indicators and of a sample of cases.
9. **Decide at each wave**: continue, wait, roll back. The criteria are written; they are not reinterpreted on the day.
10. **Close**: report, update of the registry and the documentation, move on to validation in production.

## Deliverable

1. The [Go-live readiness review](/templates/checklist-mise-en-production), signed.
2. The go-live plan: waves, windows, operations, gate and rollback criteria, communication.
3. The go-live report: what actually happened, incidents, decisions, open reservations.
4. The [Agent registry](/templates/registre-agents) and the [Operations runbook](/templates/runbook-agent), up to date.

## Quality criteria

- Every point of the review has a status and evidence.
- The rollback has been executed in rehearsal, and its duration is known.
- The kill switch has been checked in the target environment ([AGT-08](/standards#AGT-08)).
- Deployment is automated and traced ([OPS-04](/standards#OPS-04)); every alert points to a runbook and an on-call rota ([OBS-06](/standards#OBS-06)).
- The criteria for moving between waves are written before the first one.
- Every agent put into service is entered in the registry ([ARC-03](/standards#ARC-03)).

## Guardrails

- The go-live green light is given by the client, at gate G6 for a roll-out; the agent never triggers a production deployment itself.
- Security is approved by the CISO before production ([SEC-02](/standards#SEC-02)).
- No go-live on the eve of a period when nobody can intervene.
- A rollback criterion that is reached triggers the rollback: the analysis comes afterwards.
- Raising autonomy is not part of the go-live: it is decided separately, on evidence.

## Connections

- **Upstream**: [Set up the CI/CD pipeline](/skills/mettre-en-place-ci-cd), [Run the technical tests](/skills/tester-technique), [Run the pilot](/skills/conduire-pilote).
- **Downstream**: [Validate the go-live](/skills/valider-mise-en-production), [Monitor the service](/skills/superviser-monitoring).
- **Workflows**: [From validation to go-live](/skills/workflows/mettre-en-production), [Handling an incident and turning it into an improvement](/skills/workflows/traiter-un-incident).
- **Resources**: [Going to production and scaling up](/guides/passer-en-production), [From POC to production](/frameworks/poc-pilote-production), [AgentOps: running agents in production](/frameworks/agentops), [The agent factory](/frameworks/usine-agents).
