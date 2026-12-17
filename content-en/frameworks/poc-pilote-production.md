---
id: "poc-pilote-production"
titre: "From POC to production"
resume: "Four stages, from proof of concept to production at scale: what each must prove, its entry and exit criteria, and how to avoid POC purgatory."
origine: "In-house"
---

## In short

Between an idea and a system in production there are four stages, and each one removes a different risk. The proof of concept (POC) answers “is it feasible?”, the prototype “does it work end to end?”, the pilot “does it create value with real users?”, production “does it hold at scale, operated by the client?”. POC purgatory comes from confusing these questions: a demo is asked to prove value, or something that was only a technical trial is rolled out.

The FDE's discipline: only enter a stage with its exit criteria written down, a date and a decision-maker.

## When to use it

- At the end of the [Design](/methode/concevoir) phase, to build the plan for the [Build](/methode/construire) phase.
- At gates G5 and G6, to prepare the decision to continue.
- With a client who keeps piling up trials without going to production.

Not every stage is mandatory. Skip the POC when feasibility is not in question. Never skip the pilot as soon as an agent writes into the information system or addresses a customer.

## How to apply it

### 1. Name the stage you are in

| Stage | What it proves | Entry criteria | Exit criteria | Typical duration |
| --- | --- | --- | --- | --- |
| **POC** | The feasibility of a specific technical point | A named doubt: data quality, the model's ability on the task | A yes or no answer, on real data, outside the information system | A few days to 2 weeks |
| **Vertical slice prototype** | End-to-end operation on a narrow scope, with the real tools | Design approved (G4), golden set ready, access to the APIs | Evaluation thresholds met on the slice | 3 to 4 weeks |
| **Pilot in real conditions** | Value and adoption, with real users and real cases | Prototype at threshold, measured baseline, volunteer team, rollback plan | Business indicators against the baseline, use, incidents, unit cost (G5) | 6 to 8 weeks |
| **Production at scale** | Holding the load and operation by the client | Proof of value, budget, operations team named | Go-live readiness review passed, handover completed (G6) | 8 to 12 weeks, in waves |

Quick test: if the cases are hand-picked or the tools simulated, it is a POC, whatever it is called.

### 2. Write the exit criteria before entering

For each stage: indicators, thresholds, end date, decision-maker, and the three possible outcomes (continue, redirect, stop). Record them in the [pilot plan](/templates/plan-pilote).

### 3. Size each stage to the risk it removes

A POC is disposable and has no integration. A prototype is narrow but complete: see [The vertical slice](/savoir/tranche-verticale). A pilot starts in [shadow mode](/savoir/mode-fantome) and extends autonomy on evidence.

### 4. Prepare the next stage during the current one

The security review starts during the prototype. The roll-out budget is approved before the end of the pilot. The operations team is named during the pilot, not after.

### 5. Decide at the gate, in writing

The [pilot review](/templates/bilan-pilote) compares the results with the criteria set and proposes a decision.

### The causes of purgatory

| Cause | Countermeasure |
| --- | --- |
| Neither a business owner nor a measured baseline | No pilot without a sponsor and a signed-off baseline |
| Demo on selected data, outside the information system | Vertical slice with the real tools |
| Success criteria set after the fact | Criteria written before the start |
| No industrialisation budget | A business case covering production and operations |
| Security, compliance and operations discovered at the end | Trust thread from the design stage |

## Example

Voxalis was coming out of 7 POCs in two years, only one of them in production and none measured. The mission does not add an eighth.

| Stage | Weeks | Scope | Evidence obtained |
| --- | --- | --- | --- |
| POC | None | Feasibility established: 4 of the 6 applications expose APIs, 58% of incidents fall under 12 documented issue types | Not applicable |
| Prototype | W18 to W21 | One issue type, “access line loss of sync”, end to end | Evaluation plan thresholds met on the issue type |
| Pilot | W22 to W29 | Nantes site, 18 advisors, 9,400 tickets, two weeks in shadow mode | MTTR from 31 h to 14.5 h, FCR from 54% to 71%, 31% of tickets resolved without human intervention, no inappropriate action, €0.38 of inference per ticket, 16 advisors out of 18 using it daily |
| Production | W30 to W39 | Three waves: West, North and East, Île-de-France and South; 190 advisors trained | Handover completed in W39; at +3 months, MTTR of 13.2 h and cost per ticket of €29 |

The roll-out budget was part of the business case decided in W9: the decision at gate G5 did not wait for a new budget cycle.

## Pitfalls to avoid

- **Calling a demo a “pilot”.** Countermeasure: a pilot has real users, real cases and real consequences; otherwise, call it a POC and draw no conclusion about value from it.
- **Piloting without a baseline.** Without a starting measurement, the gain cannot be verified. Countermeasure: a baseline signed off by finance before the first ticket.
- **Choosing ground that is too favourable.** The best team and simple cases give results that cannot be transposed. Countermeasure: a representative scope, with biases documented in the review.
- **Extending the pilot for lack of a decision.** Countermeasure: end date and decision-maker written into the plan. A pilot that drags on is a POC by another name.
- **Rolling out all at once.** Countermeasure: waves, with a stopping point between each.

## Going further

- Field knowledge: [POC purgatory](/savoir/poc-purgatoire), [The misleading demo](/savoir/demo-trompeuse), [The vertical slice](/savoir/tranche-verticale), [shadow mode](/savoir/mode-fantome)
- Guides: [running a successful pilot](/guides/reussir-le-pilote), [going to production](/guides/passer-en-production)
- Templates: [pilot plan](/templates/plan-pilote), [pilot review](/templates/bilan-pilote), [go-live readiness review](/templates/checklist-mise-en-production)
- Frameworks: [eval-driven development](/frameworks/eval-driven-development), [AgentOps](/frameworks/agentops)
