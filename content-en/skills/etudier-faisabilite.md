---
id: "etudier-faisabilite"
titre: "Assess feasibility"
description: "Gives a feasibility verdict on a restated need: data, integration with the information system, solution level, security, regulatory and organisational constraints. Use after the needs analysis and before any costing or any promise of a solution, in pre-sales as in a tender response."
entrees: ["Validated needs statement", "Available information on the client's data and information system", "Known security, compliance and timeline constraints"]
sorties: ["Feasibility note with verdict", "Assumptions and risks to carry into the costing"]
---

## Mission

Say, before costing or promising anything, whether the need is achievable and on what conditions. The skill produces for the FDE Build a feasibility note with a verdict per axis and an overall verdict. Feasibility overestimated in pre-sales is paid for throughout the mission: an achievable scope is better than a promise the data will not let you keep.

## When to use it

- A needs statement exists and you are about to estimate or build a solution.
- A tender contains structural requirements that may not be achievable.
- New information changes the picture: access to data refused, a hosting constraint, a shortened deadline.

Do not use it without a restated need: go back through [Analyse the client's need](/skills/analyser-besoin-client). During a mission, the detailed review belongs to [Review the data and the information system](/skills/evaluer-donnees-si).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The needs statement: problem, indicator, process affected | Yes | Stop and ask for it. |
| What is known about the data: sources, volumes, sensitivity | Yes | Write the questions and mark the axis “cannot be assessed”. |
| The systems to integrate and how they are accessed | No | Take the most cautious assumption and mark it `[TO BE CONFIRMED]`. |
| Security, hosting and compliance constraints | No | Assume the constraints of a large regulated enterprise. |
| The timeline the client expects | No | Reason from the typical durations of the [AI-Native Journey](/methode). |

## Procedure

1. **Break the need down into capabilities.** List what the solution must be able to do: read which data, decide what, act in which system. Result: five to ten capabilities, each attached to a step of the process.
2. **Place each capability on the solution ladder.** Rule, single model call, workflow, agent, multi-agent system: choose the lowest rung that is enough and write down why the rung below is not.
3. **Assess the data axis.** For each source: does it exist, who owns it, can it be accessed in time, is its quality good enough for the intended use, does it contain personal or sensitive data?
4. **Assess the information system and integration axis.** Available interfaces, write permissions, test environments, teams to mobilise on the client side. An action with effects in a system with no interface and no test environment is a major risk.
5. **Assess the trust axis.** Qualify the regulatory risk level of the use case, the security and data residency requirements, the need for human oversight. A high-risk use case remains feasible, with its obligations costed.
6. **Assess the organisation axis.** Sponsor, process owner, availability of business experts to annotate and run acceptance testing, the client's capacity to operate the solution afterwards.
7. **Rate each axis**: green (secured), amber (feasible under a named condition), red (blocking as things stand), grey (cannot be assessed without information).
8. **Conclude.** A red axis with no countermeasure: not feasible as things stand; propose a reduced scope that avoids it. Amber axes: feasible under conditions, each condition becoming a client prerequisite or a costing assumption. More than two grey axes: ask for a discovery workshop before committing.

## Deliverable

A two-page feasibility note:

1. Reminder of the need and the expected capabilities.
2. Solution level chosen per capability, with its justification.
3. Table of the four axes: rating, findings, source of the information.
4. Verdict: feasible, feasible under conditions, not feasible as things stand.
5. Conditions and prerequisites on the client side.
6. Risks and assumptions to carry into the costing.
7. Alternative scope, if the requested scope is not achievable.

## Quality criteria

- Every axis rating rests on a sourced finding or on an assumption marked `[TO BE CONFIRMED]`.
- The solution level is justified by the inadequacy of the rung below.
- No axis is rated green solely on the strength of an unverified statement from the client.
- Every condition is phrased so it can be checked, and is assigned.
- The note distinguishes what is technically feasible from what is feasible within the requested timeline.

## Guardrails

- The verdict is signed by the FDE Build; the skill prepares it, it does not announce it to the client.
- Never infer data quality from a sample the client chose themselves.
- Do not give a legal qualification: give the reference points and refer to the client's legal team and DPO.
- Name no product and no vendor: feasibility is judged on capabilities.

## Connections

- **Upstream**: [Analyse the client's need](/skills/analyser-besoin-client).
- **Downstream**: [Estimate effort and costs](/skills/estimer-charges-couts), [Develop the proposed solution](/skills/elaborer-solution).
- **Workflows**: [From opportunity to estimate](/skills/workflows/qualifier-et-chiffrer), [Responding to a tender](/skills/workflows/repondre-appel-offres).
- **Resources**: [Do you need an agent? The solution ladder](/frameworks/faut-il-un-agent), [Value × feasibility matrix](/frameworks/matrice-valeur-faisabilite), [EU AI Act: qualifying a use case](/frameworks/eu-ai-act), [Data and IT readiness review](/templates/revue-donnees-si), the [Agent or not?](/outils/agent-ou-pas) tool.
