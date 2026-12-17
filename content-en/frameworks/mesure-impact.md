---
id: "mesure-impact"
titre: "Measuring real impact"
resume: "Establish a baseline, build a credible counterfactual and choose the right method (before/after, control group, staggered rollout, A/B test) to attribute a gain to the agentic system, and to it alone."
origine: "In-house"
---

## In short

A measured gain is not an attributable gain. Between the baseline and the pilot, the season changes, the pilot team is more motivated, the knowledge base has been cleaned up. Measuring real impact means answering a precise question: **what would have happened without the system?** This hypothetical situation is the **counterfactual**.

For an FDE, it is what separates a proof of value from a demonstration. A CFO who has seen seven “successful” POCs go by will only be convinced by a credible counterfactual.

## When to use it

- In [Build](/methode/construire), from the design of the pilot: the method is chosen before the start, never after.
- In [Sustain](/methode/perenniser), for the measurements at +3 and +6 months and the audit.

Do not deploy a heavy protocol on a marginal gain: the rigour must be proportionate to the financial stakes and to the decision that depends on it.

## How to apply it

### 1. Freeze the baseline

A period of at least twelve months if seasonality matters, the exact definition of each indicator, source, scope. Have finance validate it. Instrument the pilot with the same definitions.

### 2. Choose the method

| Method | Principle | When to use it | Limit |
| --- | --- | --- | --- |
| Before/after | Compare the pilot with the baseline | Effect far greater than natural variation | Isolates neither the season nor other changes |
| Control group | Compare with a comparable scope without the system, over the same period | Several comparable sites or teams | Comparability must be demonstrated |
| Staggered rollout | Successive waves act as controls for one another | Rollout in waves | Requires a calendar that is kept |
| A/B test | Random assignment of cases to the system or to the current process | High volume, assignment possible at case level | Operational constraints and fairness to customers |

By default: a control group for the pilot, a staggered rollout for the scale-up.

### 3. Calculate the attributable effect

Attributable effect = change in the pilot scope − change in the control over the same period. Give each figure with its volume and its spread: a gap on a few hundred cases may be nothing but noise.

### 4. Handle attribution between levers

The agentic system comes with changes to process, roles and knowledge. Decide before the pilot whether you measure the complete set-up (recommended) or each lever; in the second case, plan the necessary variants.

### 5. Document it in the review

Method, baseline, control, gross effect, attributable effect, biases identified, uncertainty range. This is the document finance audits.

## Example

Voxalis pilot in Nantes: 8 weeks, 18 advisors, SME West segment, 9,400 tickets, preceded by two weeks in shadow mode.

| Indicator | Baseline | Pilot | Gross change |
| --- | --- | --- | --- |
| MTTR | 31 h | 14.5 h | − 16.5 h |
| FCR | 54% | 71% | + 17 points |
| Reopenings | 14% | 8% | − 6 points |
| CSAT out of 5 | 3.6 | 4.3 | + 0.7 |

Shadow mode served as a first risk-free measurement: the agents' decisions were compared with the advisors' on the same tickets, before any real action.

Illustration of the attributable calculation: if the control sites, over the same period, had gone from 31 h to 29 h of MTTR (seasonal effect, knowledge base clean-up common to all sites), the attributable effect would be 16.5 − 2 = 14.5 h, and that is the figure that should go into the register. The rollout in three waves (West, then North and East, then Île-de-France and South) then provided a natural control: the regions not yet deployed.

## Pitfalls to avoid

- **Choosing the method after the results.** Countermeasure: method written into the [pilot plan](/templates/plan-pilote), signed before the start.
- **Novelty effect.** The pilot team, observed and equipped, overperforms. Countermeasure: also measure the last weeks and the following wave.
- **Contaminated control.** The control sites receive the cleaned base or new instructions. Countermeasure: list what changes everywhere and neutralise it in the calculation.
- **Indicator redefined along the way.** Countermeasure: definitions frozen in the value register.
- **Announcing without volume.** Countermeasure: always give the number of cases and the period.

## Going further

- Frameworks: [value register](/frameworks/registre-de-valeur), [value tree](/frameworks/arbre-de-valeur), [from POC to production](/frameworks/poc-pilote-production)
- Templates: [pilot plan](/templates/plan-pilote), [pilot review](/templates/bilan-pilote)
- Field knowledge: [shadow mode](/savoir/mode-fantome), [the misleading demo](/savoir/demo-trompeuse)
- Guide: [running a successful pilot](/guides/reussir-le-pilote)
