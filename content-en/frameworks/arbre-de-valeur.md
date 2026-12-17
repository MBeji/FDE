---
id: "arbre-de-valeur"
titre: "Value tree"
resume: "Break a financial outcome down into measurable operational levers, to link every agent to an indicator the leadership tracks and to separate leading from lagging indicators."
origine: "Strategy consulting practice"
---

## In short

A value tree starts from a financial outcome (cost, revenue, margin, capital) and breaks it down, level by level, to the operational levers an agent acts on. Each branch is an explicit arithmetic or causal relationship.

For an FDE, it serves three purposes: quantify the value hypothesis from framing onwards, show the CFO the path by which an agent produces euros, and choose the indicators to track. Without a tree, you measure what is easy (number of conversations) instead of what matters.

## When to use it

- At [framing](/methode/cadrer), to formulate the value hypothesis.
- At [diagnosis](/methode/diagnostiquer), to measure the baseline of each leaf.
- In [Target](/methode/cibler), to attach each use case to one or more leaves.

Do not use it for benefits with no plausible financial path: record them separately, as qualitative benefits.

## How to apply it

1. **Start from the outcome the leadership tracks.** Question: “Which line of the P&L does this domain move?” Result: the root, with its baseline value.
2. **Break it down exhaustively and without overlap.** Volume × unit cost, revenue × margin, rate × base. Check that the branches at a given level do add up to the parent.
3. **Go down to actionable levers.** Stop when a leaf is a behaviour or an indicator that an agent or a team can move: first contact resolution rate, lead time, error rate.
4. **Qualify each indicator.** **Leading**: moves in days or weeks, steers action (qualification error rate, share of tickets in the autonomous lane, adoption). **Lagging**: moves in months, proves the value (cost per ticket, NPS, churn).
5. **Attach the use cases.** Each use case points to the leaves it moves and an estimate of the effect. A use case that touches no leaf has no demonstrable value.
6. **Measure the baseline of each leaf** and have finance validate it. These baselines feed the [value register](/frameworks/registre-de-valeur).

## Example

The tree for Voxalis's Business Support & After-Sales domain.

```mermaid
flowchart TD
  R["Value of the support domain"] --> C["Domain cost: €17.2M a year"]
  R --> M["Margin preserved: SME churn of 11.5%"]
  C --> V["Volume: 420,000 tickets"]
  C --> U["Cost per ticket: €41"]
  U --> F["FCR: 54%"]
  U --> RO["Reopenings: 14%"]
  U --> A["Share resolved without a human: 0%"]
  U --> T["Collection and diagnosis time"]
  M --> D["MTTR: 31 h"]
  M --> N["Business NPS: +8"]
  D --> AT["Tier 1 to tier 2 wait: 41% of MTTR"]
```

| Leaf | Type | Baseline | Expected effect |
| --- | --- | --- | --- |
| Qualification error | Leading | 9% | Fewer misrouted tickets, hence less tier 1 to tier 2 waiting |
| FCR | Leading | 54% | Fewer escalations, lower cost per ticket |
| Reopenings | Leading | 14%, about 58,800 tickets handled twice | Each reopening avoided removes a full handling |
| Share resolved without a human | Leading | 0% | Target of 35% in the autonomous lane |
| MTTR | Leading for churn | 31 h | Target of 12 h at 18 months |
| Cost per ticket | Lagging | €41 | Target of €26 |
| SME churn | Lagging | 11.5% | Target of 10.0%, i.e. €1.6M of margin a year on €240M at 45% margin |

The cost branch carries the efficiency gain (€6.3M potential, €3.8M captured); the margin branch carries retention (€1.6M). MTTR does not act directly on cost: it acts on satisfaction and churn, hence its dual status.

## Pitfalls to avoid

- **Adding up overlapping branches.** Counting the same time saved as both cost and capacity. Countermeasure: check that each level adds up to its parent.
- **Stopping too high.** “Reduce support cost” cannot be steered. Countermeasure: go down to a weekly indicator.
- **Tracking only lagging indicators.** Churn reads at 12 months, too late to correct. Countermeasure: steer with leading indicators, prove with lagging ones.
- **Inventing causal relationships.** Countermeasure: flag assumed links and test them in the pilot.

## Going further

- Frameworks: [value register](/frameworks/registre-de-valeur), [business case and total cost of ownership](/frameworks/business-case-tco), [measuring real impact](/frameworks/mesure-impact), [problem and hypotheses](/frameworks/probleme-hypotheses)
- Templates: [hypothesis tree](/templates/arbre-hypotheses), [value dashboard](/templates/tableau-de-bord-valeur)
- Guide: [quantifying value](/guides/chiffrer-la-valeur)
