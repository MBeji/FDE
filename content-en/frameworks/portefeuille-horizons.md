---
id: "portefeuille-horizons"
titre: "Portfolio and horizons"
resume: "Balance quick wins, the core of the transformation and bets, then sequence them into realistic waves given the dependencies and the team's capacity."
origine: "In-house, after the three horizons (McKinsey)"
---

## In short

McKinsey's three horizons distinguish the core business, emerging activities and future options. We transpose them to the portfolio of use cases of a domain: **quick wins** that fund the effort and build credibility, the **core** that carries most of the value, and **bets** and options that prepare what comes next.

A portfolio made only of quick wins transforms nothing; a portfolio made only of bets runs out of steam before the first proof. The FDE's job is to balance the three, then to order them into waves that respect the technical dependencies and the real capacity.

## When to use it

- At the end of the [Target](/methode/cibler) phase, after the [value × feasibility](/frameworks/matrice-valeur-faisabilite) scoring, to turn a ranking into a roadmap.
- In [Sustain](/methode/perenniser), at each quarterly portfolio review, to move use cases up or take them out.

Do not use it to split a budget between unrelated domains: the horizons apply within a coherent trajectory.

## How to apply it

### 1. Assign each use case to a horizon

| Horizon | Content | Role | Success criterion |
| --- | --- | --- | --- |
| H1 Quick wins | High feasibility, medium to high value | Prove quickly, create the shared building blocks, earn trust | Value measured in under 3 months |
| H2 Core | High value, medium feasibility | Carry the domain's ambition | Domain indicator moved |
| H3 Bets and options | High value, high uncertainty | Explore, remove the blockers | Blocker removed or option abandoned |

Starting benchmark to discuss with the sponsor: most of the effort on H1 and H2, a limited share on H3, funded in stages.

### 2. Map the dependencies

For each case, list what it requires from another: structured data, an exposed tool, trust already earned. An H2 case almost always depends on an H1; the order is read from this graph, not from the ranking.

### 3. Measure capacity

Count the scarce resources: agent engineers, business experts to annotate the evaluations, IT integrators, the business's capacity to absorb change. A team of two agent engineers does not run five use cases in parallel.

### 4. Build the waves

A wave groups what can move forward together, ends with a measurable gate and delivers at least one visible piece of value. Each wave prepares the next.

### 5. Review the portfolio

At each review: an H3 case whose blocker has been removed moves to H2; a case that has not moved its indicator is taken out. Document the exits as carefully as the entries.

## Example

The Voxalis portfolio, as decided in W9.

| Horizon | Use case | Depends on |
| --- | --- | --- |
| H1 | Qualification and routing (4.2; 4.5) | CRM and ticketing access |
| H1 | Proactive communication (3.6; 4.2) | Qualification, case status |
| H1 | Tier-2 expert assistant (3.4; 4.4) | Cleaned-up knowledge base |
| H2 | Technical diagnosis (4.6; 3.6) | Qualification, monitoring and line test tools |
| H2 | Resolution of the 12 recurring issue types (4.8; 3.0) | Reliable diagnosis, remediation catalogue |
| H3 | Predictive fault detection (4.4; 2.0) | Usable monitoring history |

Sequencing adopted: a prototype on a vertical slice (one issue type end to end, W18 to W21) that brings the H1 and H2 building blocks into existence; an 8-week pilot in Nantes (W22 to W29); roll-out in three regional waves (W30 to W39). With two agent engineers, the portfolio was built in layers on a single flow rather than as parallel use cases. Predictive detection stays in H3: the monitoring data workstream must be started before it is reconsidered.

## Pitfalls to avoid

- **Stacking quick wins.** The committee applauds, the domain does not change. Countermeasure: at least one H2 case in every wave.
- **Launching the bet without the foundation.** Autonomous resolution without reliable qualification and diagnosis fails on its input data. Countermeasure: respect the dependency graph.
- **Planning at theoretical capacity.** Countermeasure: count the business experts available for evaluations, often the real bottleneck.
- **Never taking a case out.** Countermeasure: a written exit criterion for each case, applied at the review.

## Going further

- Frameworks: [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite), [Deploy, Reshape, Invent](/frameworks/deploy-reshape-invent), [from POC to production](/frameworks/poc-pilote-production)
- Template: [prioritised portfolio](/templates/portefeuille-priorise)
- Field knowledge: [The vertical slice](/savoir/tranche-verticale), [Platform before use cases](/savoir/plateforme-avant-usages)
- Reference: McKinsey, three horizons of growth model.
