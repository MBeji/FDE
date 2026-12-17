---
id: "mettre-en-production"
titre: "From validation to go-live"
resume: "Prepare the environments and the delivery pipeline, prove the solution through technical tests, acceptance testing and the pilot, then go live in stages and confirm it."
declencheur: "A scope that has been built and evaluated, candidate for the pilot and then for production."
resultat: "A service in production, validated technically and by the business, with a tested rollback and a signed statement of proper operation."
etapes:
  - intention: "Have isolated, reproducible environments that comply with the client's policy."
  - intention: "Deliver through a pipeline that tests, evaluates and deploys, with no manual step."
  - intention: "Put performance, load, security and resilience to the test before exposing users."
  - intention: "Have the business check that the solution does what was specified."
    controle: "Acceptance signed off by the process owner."
  - intention: "Prove the value in real conditions, on a bounded scope, against the baseline."
    controle: "Gate G5: proof of value, decision to roll out taken by the committee."
  - intention: "Pass the readiness review and deploy in stages, with the rollback ready."
    controle: "Gate G6: go-live green light given by the client."
  - intention: "Confirm in production that the service holds its technical and business indicators."
    controle: "Statement of proper operation signed by the client."
---

## When to launch it

When the pilot's scope has been built and its evals hold the thresholds. The first two steps can start much earlier: an environment and a pipeline ready from the first slice avoid hitting the go-live wall.

## Orchestration rules

- **Environments and pipeline first.** No technical test is valid on an environment set up by hand.
- **Three proofs, in order.** Technical, functional, then field: the pilot does not start before acceptance has been signed off.
- **A gate is a client decision.** G5 and G6 stop the workflow; a refusal sends you back to the step whose proof is missing.
- **No go-live without a tested rollback** and a verified kill switch. Deployment is progressive: one wave, one measurement, one decision.
- **Build runs the release into service, Design runs the pilot and adoption**, according to the [Design · Build RACI](/raci).

## Workflow exit

Validation in production opens [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
