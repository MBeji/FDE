---
id: "analyse-80-20"
titre: "80/20 analysis"
resume: "Find the minority of causes that produces most of the effect, so the diagnosis and the first agent scope go where the volume is."
origine: "Pareto principle"
---

## In short

In most activities, the effect is concentrated on a small number of causes: a few reasons generate most tickets, a few customers most complaints, a few steps most of the lead time. The 80/20 figure is an image, not a law: the actual concentration has to be measured. 80/20 analysis means sorting, accumulating and reading the curve to decide where to focus effort.

For an FDE, it answers two decisive questions: where to start, and what scope to give the first agent so that it handles a volume that matters.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, as soon as a transaction history is available (tickets, files, requests).
- In the [Target](/methode/cibler) phase, to size a use case: what share of the volume does it really cover?
- Before building a golden set, so that it reflects the real distribution.

Do not use it alone to decide on risk, nor on fewer than a few hundred items: the curve is not stable there.

## How to apply it

1. **Define the effect and the unit.** Ticket volume, hours consumed, euros lost: the ranking changes with the effect. Question to ask: “which effect do we want to reduce?”.
2. **Make the ranking variable reliable.** Codes entered by operators are often wrong. Have experts requalify a sample of 200 to 300 items and measure the gap before concluding.
3. **Sort, accumulate, plot.** Rank categories by decreasing effect and compute the cumulative percentage. Result: the concentration curve.
4. **Read the curve.** Find the elbow, the point where each additional category adds almost nothing.
5. **Decide where to stop.** Cut when one of these conditions is met: the volume covered justifies the investment, the next categories need different handling, or each weighs less than 1% of the effect.
6. **Examine the long tail.** Before setting it aside, check that it does not concentrate the cases with high customer, financial or regulatory impact.

| Shape of the curve | Reading | Decision |
| --- | --- | --- |
| Sharp elbow, few categories | Strong concentration | Narrow scope, quick win |
| Steady progression | No concentration | Look for another way to split, or a generic solution |
| Elbow after grouping | Categories too fine | Group by resolution mode, not by symptom |

## Example

At Voxalis, the hypothesis “incidents are too varied to be standardised” was tested in W4 on 12 months of tickets, about 260,000 technical incidents (62% of the 420,000 tickets).

1. **Making the data reliable**: with manual qualification wrong 9% of the time, tier-2 experts requalified a sample and grouped reasons by resolution mode rather than by the label entered.
2. **Result**: 58% of incidents fall under 12 recurring reasons with a documented resolution, about 150,000 incidents a year. That is not 80/20, but the concentration is enough to change the strategy.
3. **Decision**: the hypothesis is killed, and the use case “autonomous resolution of the 12 recurring reasons” is created; it gets the best value score in the portfolio (4.8). The prototype starts on just one of these reasons, “access synchronisation loss”.
4. **Long tail**: incidents on multi-site business links and telephony, few in number but critical for the customer, are routed to the expert lane (20% of tickets), where the tier-2 expert stays in charge.

## Pitfalls to avoid

- **Believing in 80/20 without measuring.** Announcing “20% of reasons make 80% of the volume” without a curve. Countermeasure: always show the curve and the real figure.
- **Ranking on unreliable codes.** A wrong qualification produces a false concentration. Countermeasure: requalify a sample before concluding.
- **Confusing frequency and value.** Countermeasure: redo the ranking on a second effect, hours or churn.
- **Abandoning the long tail.** It often carries the risk. Countermeasure: give it explicit handling, for example an expert lane.

## Going further

- Template: [as-is process sheet](/templates/fiche-processus-existant)
- Frameworks: [MECE](/frameworks/mece) to build the categories, [root cause analysis](/frameworks/analyse-causes-racines) to understand each dominant reason, [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite)
- Field knowledge: [golden set from day 1](/savoir/golden-set-jour-1)
- Reference: the Pareto principle, from the work of the economist Vilfredo Pareto, popularised in industrial quality.
