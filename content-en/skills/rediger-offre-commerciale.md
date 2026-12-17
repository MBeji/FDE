---
id: "rediger-offre-commerciale"
titre: "Write the commercial proposal"
description: "Builds the commercial proposal from the costing: price structure, firm and optional tranches, recurring costs, assumptions, client prerequisites, invoicing terms and contractual reservations. Use when the estimate is validated, and before any price is sent to a client."
entrees: ["Validated estimate and assumptions register", "Solution file", "Tender price schedule and clauses"]
sorties: ["Commercial proposal ready for management approval", "Internal pricing note"]
---

## Mission

Turn an estimate into a clear price proposal, consistent with the technical proposal and with no hidden commitment. The skill prepares for the FDE Design the commercial proposal and the internal note that explains the price. Whatever is not written in the assumptions will be claimed as owed.

## When to use it

- The effort and cost estimate is validated.
- A negotiation calls for a new version: the scope or the assumptions move, and the price follows.

Do not use it to estimate: that is [Estimate effort and costs](/skills/estimer-charges-couts). Do not use it without a solution file.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The three-point estimate and its assumptions | Yes | Stop. |
| The solution file: work packages, phases, commitments | Yes | Stop. |
| The price schedule or the mandatory format | Yes if it exists | Propose a structure by phase. |
| Internal rules: rate cards, margin, approval thresholds | Yes | Ask the bid lead for them; assume nothing. |
| The sensitive clauses identified in the file | No | Take them from the tender summary. |

## Procedure

1. **Choose the price structure.** Fixed price per phase when the scope is defined; a firm tranche for what is known and optional tranches triggered at each gate for what depends on proof; work units for what repeats. Align the tranches with the decision gates.
2. **Go from effort to price** by applying the internal rules, without touching the effort. If the target price is not reached, reduce the scope or move a work package into an option, and write it down.
3. **Show the recurring costs.** Inference, hosting, operations, maintenance: per year, for the stated volume, with the rule for how they change if the volume changes. Say who bears them.
4. **Write the pricing assumptions.** Take the costing register: volumes, availability of data and business experts, decision lead times, environments provided. Each assumption states what happens if it does not hold.
5. **List the client's prerequisites**, dated: access, contacts, secondments, decisions.
6. **Set the terms**: invoicing schedule tied to the gates, validity of the offer, price revision, expenses.
7. **Handle the sensitive clauses.** For each clause classified “to negotiate” or “blocking”: reservation, counter-proposal or acceptance, decided by the people authorised to do so.
8. **Check consistency** with the technical proposal, line by line: same work packages, same durations, same profiles, same commitments.
9. **Write the internal note**: how the price was built, margin, risks and contingencies, points to get approved.

## Deliverable

1. The commercial proposal: price breakdown by tranche and by phase, completed price schedule, recurring costs, assumptions, prerequisites, terms, validity.
2. Contractual reservations and counter-proposals.
3. The internal pricing note, which does not leave the company.

## Quality criteria

- The price can be found by adding up the lines, and the lines are those of the costing.
- Recurring costs are visible and separate from the build.
- Every assumption can be checked and states its consequence.
- The invoicing schedule follows the gates.
- No discrepancy with the technical proposal.
- Every sensitive clause has a written position.

## Guardrails

- No price, discount or commitment goes out without management approval, at the threshold set by the internal rules: the skill prepares, it does not send.
- Never present an estimated recurring cost as certain: give the range and its basis.
- Do not accept an outcome commitment without a measured baseline and written conditions.
- The internal note, the rate cards and the margin are confidential.
- Contractual clauses are reviewed by the legal team.

## Connections

- **Upstream**: [Develop the proposed solution](/skills/elaborer-solution), [Estimate effort and costs](/skills/estimer-charges-couts).
- **Downstream**: [Prepare the bid presentation](/skills/preparer-soutenance).
- **Workflow**: [Responding to a tender](/skills/workflows/repondre-appel-offres).
- **Resources**: [Business case and total cost of ownership of an agentic system](/frameworks/business-case-tco), [AI FinOps](/frameworks/finops-ia).
