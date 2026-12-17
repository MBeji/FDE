---
id: "registre-de-valeur"
titre: "Value register"
resume: "The single document where every value hypothesis is tracked, from its formulation at framing to its verification by finance, with an owner, a measurement method and a status."
origine: "In-house"
---

## In short

The value register holds **one row per value hypothesis**: the lever, the indicator, the baseline, the target, the measurement method, the owner and the status. It is born at framing with the initial hypothesis and is only closed once the actual result has been measured.

It is the tool of the cross-cutting value thread and the translation of the seventh conviction: value is measured, not declared. For an FDE, it protects the mission: when a committee asks “what have we gained?”, the answer exists, tracked, signed off by finance, and not reconstructed the night before.

## When to use it

In every phase, with a different use:

| Phase | Use of the register |
| --- | --- |
| Frame | One to three quantified hypotheses, status “hypothesis” |
| Diagnose | Baselines measured and validated by finance |
| Target | One row per business case lever |
| Reinvent and Design | Measurement method and instrumentation defined |
| Build | Rows “validated” by the pilot |
| Industrialise and Sustain | Rows “realised”, then “audited” |

Do not turn it into an activity reporting tool: the number of prompts, agents or users has no place in it, except as leading indicators attached to a value row.

## How to apply it

### 1. Structure each row

| Field | Content |
| --- | --- |
| Lever | The leaf of the [value tree](/frameworks/arbre-de-valeur) being moved |
| Indicator | Exact definition, source, frequency |
| Baseline | Starting value, period, validated by finance |
| Target | Target value and deadline |
| Financial value | Associated annual amount and conversion formula |
| Method | Before/after, control group, staggered rollout or A/B test |
| Owner | A named person on the client side |
| Status | Hypothesis, validated, committed, realised, audited |

### 2. Apply strict status rules

- **Hypothesis**: quantified, not tested.
- **Validated**: demonstrated in the pilot, using the planned method.
- **Committed**: written into a budget or an objective by finance.
- **Realised**: measured in production, after general release.
- **Audited**: verified by finance or a third party on the source data.

A row does not skip a status. A row that regresses is flagged, not deleted.

### 3. Set up the ritual

A short weekly review with the process owner on the leading indicators; a monthly review at the steering committee on statuses and variances. Every variance greater than 20% of the target gets an action and an owner.

### 4. Give finance its role

Finance validates the baselines, the formula for converting into euros and the “committed” status. It leads the final audit. Without it, the register remains a declaration.

## Example

Extract from the Voxalis register, three months after general release.

| Lever | Baseline | Target | Measured | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| Cost per ticket | €41 | €26 at 18 months | €29 | Sophie Lambert | Realised, audit planned at +6 months |
| MTTR | 31 h | 12 h | 13.2 h | Sophie Lambert | Realised |
| FCR | 54% | 75% | 73% | Nadia Cherif for the pilot, then Sophie Lambert | Realised |
| Resolution without human intervention | 0% | 35% | 33% | Resolution Agent owner | Realised |
| Efficiency gain captured | 0 | €3.8M a year | Being consolidated | Julien Faure | Committed |
| SME churn | 11.5% | 10.0%, i.e. €1.6M of margin | Too early to conclude | Claire Besson | Committed, measured at 12 months |
| Business NPS | +8 | +30 | +22 | Claire Besson | Realised, below target |

The register shows what the committee needs to hear: the operational indicators are close to their targets, the financial gain is committed but not yet audited, and retention cannot yet be claimed.

## Pitfalls to avoid

- **An unsigned baseline.** The gain is disputed at the first review. Countermeasure: have finance sign off the baseline in Diagnose.
- **Promoting the status out of optimism.** A row marked “realised” on the strength of the pilot. Countermeasure: status “validated” until production has been measured.
- **An FDE as owner.** The register dies when the team leaves. Countermeasure: a client owner for every row from framing onwards.
- **Counting twice.** Efficiency gain and redeployed capacity on the same time. Countermeasure: one conversion formula per row, reviewed by finance.

## Going further

- Frameworks: [value tree](/frameworks/arbre-de-valeur), [measuring real impact](/frameworks/mesure-impact), [business case and total cost of ownership](/frameworks/business-case-tco)
- Template: [value dashboard](/templates/tableau-de-bord-valeur)
- Field knowledge: [the weekly value review](/savoir/revue-de-valeur-hebdo), [declared value](/savoir/valeur-declarative)
- Guide: [quantifying value](/guides/chiffrer-la-valeur)
