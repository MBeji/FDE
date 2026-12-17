---
id: "estimer-charges-couts"
titre: "Estimate effort and costs"
description: "Estimates the effort in days per profile and the fully loaded cost of a mission or a work package: build, change management and mission management, then recurring inference and operations costs, with assumptions, ranges and contingencies. Use after the feasibility study, before any priced proposal or commercial offer."
entrees: ["Selected scope and feasibility note", "Proposed solution per work package", "Profile rate card and internal commercial terms"]
sorties: ["Three-point estimate per work package", "Register of costing assumptions", "Annual recurring costs"]
---

## Mission

Produce a costing that can be defended line by line: the effort per work package and per profile, the build cost, and what the solution will cost every year once in service. Build costs construction and operations; Design costs framing, change management and mission management. A costing without written assumptions becomes a commitment on things nobody specified.

## When to use it

- Feasibility is established and a scope has been selected.
- A solution has just been developed for a tender response.
- The scope or a major assumption changes after a first estimate.

Do not use it to set a price: price, discounts and terms belong to [Write the commercial proposal](/skills/rediger-offre-commerciale). Do not cost a scope whose feasibility has not been examined.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The scope split into work packages or capabilities | Yes | Build it from the feasibility note before costing. |
| The feasibility note and its conditions | Yes | Stop: costing without it is costing blind. |
| Expected activity volumes (cases per month) | Yes for recurring costs | Give a range and mark `[TO BE CONFIRMED]`. |
| The internal profile rate card | Yes for costs | Deliver the estimate in days only. |
| Comparable missions already delivered | No | Widen the range. |

## Procedure

1. **Break down.** Split the scope by the phases of the AI-Native Journey, then into work packages of under twenty days. A work package you cannot describe in one sentence cannot be costed: send it back to feasibility.
2. **Split between Design and Build.** Design estimates framing, diagnosis, business design, pilot, change management and mission management. Build estimates architecture, development, integrations, evaluations, industrialisation and handover to operations.
3. **Estimate each work package in three points**: low, likely, high. The gap between low and high measures the uncertainty; beyond a factor of three, the work package needs a study phase before any commitment.
4. **Do not forget what is always forgotten**: obtaining access, building the golden set with the business experts, integrations with the information system, security and compliance, acceptance testing, deployment in waves, documentation, handover. Check the share of each: technology is only a fraction of the effort; most of it goes to the process and the people.
5. **Cost the recurring items.** Inference (cost per case × volume, with headroom for scale-up), hosting, monitoring, maintenance and enhancements, time of the people who supervise the agents. Present them per year, next to the build cost.
6. **Write the assumptions.** Every feasibility condition and every `[TO BE CONFIRMED]` becomes a numbered assumption, with its effect on effort if it fails.
7. **Provide for risks.** One contingency per identified risk, proportionate to its probability and impact, rather than a flat percentage.
8. **Get it reviewed.** A peer who did not take part reviews the breakdown and challenges the three heaviest work packages.

## Deliverable

1. Estimate table: work package, phase, profile, low, likely and high effort, linked assumptions.
2. Summary by phase and by profile (Design, Build), with the three-point total.
3. Annual recurring costs, by item, for the expected volume.
4. Assumptions register: statement, source, effect if it is wrong.
5. Risk contingencies, risk by risk.
6. What is excluded from the estimate, written explicitly.

## Quality criteria

- No work package above twenty days without a breakdown.
- Every work package carries three values and at least one assumption or comparable reference.
- Recurring costs are quantified and presented separately from the build.
- The effort asked of the client (business experts, IT team) is estimated too.
- Exclusions are listed.
- The total can be found by adding up the lines.

## Guardrails

- The estimate is validated by the bid lead before any communication; the skill sends nothing to the client.
- Never adjust effort to hit a target price: if the price must come down, the scope shrinks, and that is written down.
- Do not invent a unit inference cost: start from a measurement, or from a range marked `[TO BE CONFIRMED]`.
- Rate cards, margins and internal terms do not leave the company.

## Connections

- **Upstream**: [Assess feasibility](/skills/etudier-faisabilite).
- **Downstream**: [Write the commercial proposal](/skills/rediger-offre-commerciale).
- **Workflows**: [From opportunity to estimate](/skills/workflows/qualifier-et-chiffrer), [Responding to a tender](/skills/workflows/repondre-appel-offres).
- **Resources**: [Business case and total cost of ownership of an agentic system](/frameworks/business-case-tco), [AI FinOps](/frameworks/finops-ia), [10-20-70 rule](/frameworks/regle-10-20-70), [Mission plan](/templates/plan-de-mission).
