---
id: "approche-par-domaine"
titre: "The domain approach"
resume: "Focus the transformation on one or two business domains handled end to end, rather than spreading the effort over isolated use cases."
origine: "In-house, after Rewired (McKinsey)"
---

## In short

A **domain** is a coherent set of activities that serves a single customer or business outcome, shares the same data, systems and teams, and has a single owner. Examples: claims handling, technical support, supplier onboarding.

Transforming a domain rather than isolated use cases changes three things: use cases reinforce each other (data, tools and agents are reused), the process can be rebuilt instead of patched, and the value shows up in an indicator the executive committee already tracks. This is the method's second conviction: the domain before the use case.

## When to use it

- In the [Target](/methode/cibler) phase, before listing use cases.
- From [framing](/methode/cadrer) onwards if the client arrives with a list of fifteen unrelated ideas.
- When a history of scattered POCs has produced no measurable result.

Do not use it for a one-off request for individual tooling: that is deployment, and it belongs to a different set-up.

## How to apply it

### 1. Split the business into domains

Start from the outcomes the company delivers, not from the org chart. A good domain has an observable start and end (“ticket opened” to “customer back in service”), an outcome indicator and an owner.

### 2. Assess the candidate domains

| Criterion | Question to ask | Favourable signal |
| --- | --- | --- |
| Value | What weight in cost, revenue or risk? | Addressable value quantifiable in millions of euros |
| Pain | Does the executive committee already talk about it? | Indicator tracked and deteriorating |
| Density | How many language, search and decision tasks? | High volume, recurring reasons |
| Data and IT systems | Are the systems accessible? | Existing APIs, usable history |
| Sponsor | Who will carry the transformation? | A single, available owner |
| Exemplarity | Will the result be replicable elsewhere? | Pattern transferable to other domains |

### 3. Choose one domain, two at most

A first domain to prove, a second only if the organisation has the capacity to carry both in parallel. Beyond that, the sponsor's attention, the business experts and the platform team get spread thin.

### 4. Identify the domain's use cases

Map the flow end to end, then look for use cases along it. Keep those that share data and tools and whose sequence covers the flow.

### 5. Check the reinforcement

For each use case kept, name what it brings to the others: data, a tool, trust, freed-up capacity. A use case that brings nothing to the others must justify its place on its own.

## Example

At Voxalis, **Business Support & After-Sales** ticks every criterion: €17.2M annual cost, an MTTR of 31 h quoted by the sponsor, SME churn of 11.5%, 420,000 tickets with 58% of incidents on 12 documented reasons, 4 applications out of 6 with APIs, and a process owner, Sophie Lambert.

Out of 14 use cases identified, five are kept, reinforcing each other along the same flow.

| Use case | What it brings to the others |
| --- | --- |
| Qualification and routing | Structured tickets, a prerequisite for diagnosis and lane selection |
| Technical diagnosis | Reliable diagnosis, a prerequisite for autonomous resolution |
| Resolution of the 12 recurring reasons | Freed-up capacity, 35% of tickets in the autonomous lane |
| Proactive communication | Fewer customer chasers, hence less customer waiting (18% of MTTR) |
| Tier-2 expert assistant | Prepared files, less waiting between tier 1 and tier 2 (41% of MTTR) |

Taken one by one in different directions, these use cases would not have cut MTTR from 31 h to 14.5 h in the pilot: it is their sequence that removes the waiting.

## Pitfalls to avoid

- **Choosing the easiest domain.** Low value, and no sponsor will remember it. Countermeasure: value and pain come before feasibility when choosing the domain.
- **Defining the domain by the org chart.** You inherit the silos. Countermeasure: define it by the customer outcome, end to end.
- **Accepting out-of-domain use cases “to keep people happy”.** Countermeasure: put them in an ideas log for a later wave.
- **Running three domains in parallel.** Countermeasure: one proven domain, then replication.

## Going further

- Frameworks: [Rewired's six capabilities](/frameworks/rewired-six-capacites), [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite), [process mapping](/frameworks/cartographie-processus)
- Templates: [use case canvas](/templates/canevas-cas-usage), [prioritised portfolio](/templates/portefeuille-priorise)
- Field knowledge: [a lighthouse first](/savoir/lighthouse-d-abord), [POC purgatory](/savoir/poc-purgatoire)
- Reference: McKinsey, “Rewired” (2023), on the value-aligned roadmap by domain.
