---
id: "qualifier-et-chiffrer"
titre: "From opportunity to estimate"
resume: "The pre-sales path outside tenders: decide whether to go for it, understand the need, check feasibility and put forward an effort and a cost that can be defended."
declencheur: "An inbound request or a lead raised by an FDE on a mission."
resultat: "A go recommendation, a feasibility note and an effort and cost estimate ready to be proposed."
etapes:
  - intention: "Decide whether the opportunity deserves pre-sales time, before committing any."
    controle: "Go or no-go validated by the bid lead."
  - intention: "Move from the requested solution to the business problem, with its stakes, its players and its constraints."
  - intention: "Check that the need is achievable: data, information system, solution level, regulatory and organisational constraints."
    controle: "Feasibility verdict signed by the FDE Build."
  - intention: "Quantify the effort and the cost from the selected scope, with the assumptions and the margins of uncertainty."
    controle: "Estimate validated by the bid lead before any communication to the client."
---

## When to launch it

For every request that is not a formal tender: direct award, extension to a new scope at an existing client, request for a study. For a consultation with a tender file, launch [Responding to a tender](/skills/workflows/repondre-appel-offres).

## Orchestration rules

- **Sequential until the go.** Nothing starts before the go decision: a no-go stops the workflow, with the message to the client prepared during qualification.
- **The need before feasibility.** The feasibility study covers the restated problem, not the requested solution. If the needs analysis changes the scope, qualification is replayed on the criteria affected.
- **A negative feasibility verdict is not a failure.** It leads back to the needs analysis to look for an achievable scope, or to a documented no-go.
- **The estimate carries its assumptions.** Any assumption marked `[TO BE CONFIRMED]` in the previous steps becomes a costing assumption, visible to the client.

## Workflow exit

If the client signs, the mission opens with [From mandate to a decided portfolio](/skills/workflows/cadrer-et-cibler): the needs note and the feasibility note are its inputs.
