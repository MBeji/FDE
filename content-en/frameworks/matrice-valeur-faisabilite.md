---
id: "matrice-valeur-faisabilite"
titre: "Value × feasibility matrix"
resume: "Score each use case on explicit, weighted value and feasibility criteria, to decide on a portfolio by quadrant rather than by intuition."
origine: "Strategy consulting practice"
---

## In short

The matrix places each use case on two axes scored from 1 to 5: the **value** it creates and the **feasibility** of taking it to production. Each axis aggregates weighted sub-criteria, defined before scoring. The result is a ranking into four quadrants that structures the decision discussion.

Its real use is not the chart; it is the discipline: explicit criteria, scores justified by facts, disagreements made visible. Badly used, it dresses up a decision already taken with an appearance of rigour.

## When to use it

- In the [Target](/methode/cibler) phase, on a domain's long list of use cases, after the ideation workshop.
- At every portfolio review, to rescore in the light of the evidence.

Do not use it to compare use cases from different domains without a reinforcement criterion: you recreate the scattering.

## How to apply it

### 1. Set the criteria and their weights before scoring

| Axis | Criterion | Default weight | Score 1 | Score 5 |
| --- | --- | --- | --- | --- |
| Value | Financial impact | 50% | Less than €0.1M a year | Several €M a year |
| Value | Strategic impact | 30% | No link with the priorities | Indicator tracked by the executive committee |
| Value | Reach | 20% | One team, a rare case | The whole domain, high volume |
| Feasibility | Data | 20% | Non-existent or inaccessible | Available, reliable, historised |
| Feasibility | Technical complexity | 20% | Rung 5 with no precedent | Rung 1 or 2 |
| Feasibility | Integration with the information system | 20% | No access, critical write actions | Existing read APIs |
| Feasibility | Risk and compliance | 20% | High risk, irreversible decision | Detectable, reversible error |
| Feasibility | Adoption | 20% | Business opposed | Business asking for it |

Adjust the weights with the sponsor, once, before any scoring. Knock-out rule: a score of 1 on data or on risk classifies the case as “to incubate”, whatever its average.

### 2. Score in a workshop, with evidence

Each score comes with a one-line justification. Have the business, the IT department and the FDEs score separately, then compare: a two-point gap signals a missing fact.

### 3. Place in the quadrants

| Quadrant | Position | Decision |
| --- | --- | --- |
| Quick wins | Medium to high value, high feasibility | Launch in the first wave |
| Core or structural bets | High value, medium feasibility | Invest, prepare the prerequisites |
| To incubate | High value, low feasibility | Remove the blocker (often the data) before reconsidering |
| To discard | Low value | Archive with the reason |

### 4. Check the consistency of the portfolio

Check the dependencies between the cases selected and the team's capacity. The ranking gives an order, not a plan.

The [prioritisation tool](/outils/priorisation) calculates the weighted scores and draws the matrix.

## Example

At Voxalis, 14 use cases scored, 5 selected. Detail for four of them (value: financial, strategic, reach; feasibility: data, technical, integration, risk, adoption).

| Use case | Value scores | Value | Feasibility scores | Feasibility | Quadrant |
| --- | --- | --- | --- | --- | --- |
| Qualification and routing | 4; 4; 5 | 4.2 | 5; 5; 4; 4; 4.5 | 4.5 | Quick win |
| Technical diagnosis | 5; 4; 4.5 | 4.6 | 3; 3; 4; 4; 4 | 3.6 | Core |
| Resolution of the 12 issue types | 5; 5; 4 | 4.8 | 3; 3; 3; 3; 3 | 3.0 | Structural bet |
| Predictive fault detection | 4; 5; 4.5 | 4.4 | 1; 2; 2; 3; 2 | 2.0 | To incubate |

Predictive detection had the second-best value; its score of 1 on data (insufficient monitoring history) ruled it out without debate. Automatic generation of credit notes (2.8 and 2.6) was discarded because of financial risk.

## Pitfalls to avoid

- **Scoring, then weighting.** Adjusting the weights afterwards to make one's favourite win. Countermeasure: weights frozen and signed off before scoring.
- **Halo effect.** An attractive case gets good scores everywhere. Countermeasure: score criterion by criterion across all the cases, not case by case.
- **Everything in the middle.** Scores between 3 and 4 discriminate nothing. Countermeasure: anchor each score on the described scale, require at least one 1 and one 5 per criterion.
- **Overestimating data feasibility.** Countermeasure: a score of 4 or 5 on data requires a sample extracted and examined.
- **Confusing value and volume.** Countermeasure: financial impact is quantified in euros, not in number of tickets.

## Going further

- Tool: [prioritisation](/outils/priorisation)
- Template: [prioritised portfolio](/templates/portefeuille-priorise)
- Frameworks: [portfolio and horizons](/frameworks/portefeuille-horizons), [do you need an agent?](/frameworks/faut-il-un-agent), [business case and total cost of ownership](/frameworks/business-case-tco)
- Guide: [running an opportunity identification workshop](/guides/animer-atelier-ideation)
