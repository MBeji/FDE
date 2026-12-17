---
id: "construire-un-increment"
titre: "Building a verified increment"
resume: "The FDE Build's construction loop: produce a vertical slice, integrate it with the information system, test it, have it reviewed and evaluate it before declaring it done."
declencheur: "A slice of specifications declared ready to build."
resultat: "An increment that is integrated, compliant with the standards, covered by automated tests, reviewed, and evaluated against the golden set."
etapes:
  - intention: "Produce the code for the slice from the specifications and the repository's conventions."
  - intention: "Write or evolve the system prompt of each agent affected, from its agent sheet."
  - intention: "Connect the increment to the client's systems: APIs, agent tools, permissions, data."
  - intention: "Cover the increment with tests replayed on every change."
  - intention: "Check compliance with the engineering standards and log the gaps."
  - intention: "Submit the increment to an independent review before merging."
    controle: "Merge approved by a human peer."
  - intention: "Measure the agent's behaviour against the golden set and analyse the errors."
  - intention: "Check that nothing that used to work has deteriorated."
    controle: "Increment declared done by the FDE Build; sample reviewed by the business experts with the FDE Design."
---

## When to launch it

For every vertical slice, from the first end-to-end journey to the last change. The workflow is replayed as many times as there are increments: it is a loop, not a phase.

## Orchestration rules

- **One vertical slice at a time.** An increment goes through the whole system on a narrow case rather than completing one layer.
- **The system prompt step runs only if the increment touches an agent.** For a conventional application, go straight to integration.
- **Tests are written with the code.** Automation does not wait for the end of the increment: a failing test sends you back to code generation.
- **Iterate against the evals.** A regression below the evaluation plan's threshold sends you back to the prompt or the code; the threshold is not raised to get through.
- **Gaps against the standards are logged, not kept quiet.** An unresolved gap goes into the risk log with an owner and a date.

## Workflow exit

When the increments cover the pilot's scope, launch [From validation to go-live](/skills/workflows/mettre-en-production).
