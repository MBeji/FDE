---
id: "business-case-tco"
titre: "Business case and total cost of ownership of an agentic system"
resume: "Build an honest business case: potential and captured benefits, the initial and recurring total cost of ownership of an agentic system, scenarios and sensitivity analysis."
origine: "In-house"
---

## In short

The business case for an agentic system is rarely wrong about the potential benefits; it is wrong about two other things. First, the **captured share**: freed-up time is only a gain if it turns into an avoided cost or into revenue. Second, the **recurring cost**: inference, platform, operations team, evaluations, maintenance. An agent is not a project you deliver; it is an asset you operate.

The business case is the mission's value contract. Once approved by finance, it sets the baselines, the targets and the lines of the value register.

## When to use it

- In the [Target](/methode/cibler) phase, to decide on the portfolio at gate G2.
- At the end-of-pilot review, to replace the assumptions with measurements.

Do not cost each use case in isolation when they share a platform and a team: the business case is built at domain level.

## How to apply it

1. **Quantify the potential** from the [value tree](/frameworks/arbre-de-valeur): baseline, target, volume. Question: “What is the gap between the current unit cost and the target unit cost, multiplied by the volume?”
2. **Apply a capture rate.** How does the gain turn into euros: not replacing leavers, less outsourcing, reassignment? The rate chosen is justified and approved by the HR director and finance.
3. **Cost the initial investment**: mixed team, platform and integration, change management and training.
4. **Cost the recurring spend**, item by item.

| Recurring item | Content | Calculation benchmark |
| --- | --- | --- |
| Inference | Model calls | Cost per case measured in the prototype × volume |
| Platform | Hosting, tool gateway, observability | Contracts and consumption |
| AgentOps | Supervision, continuous evaluations, incidents | Dedicated FTEs |
| Evolutionary maintenance | New issue types, changes to tools and prompts | Share of the project team kept on |
| Ongoing change | Training of newcomers, community management | Often forgotten |

5. **Build the three-year trajectory**: a realistic ramp-up; the first year is rarely a full one.
6. **Calculate** net gain, ROI and payback month.
7. **Test the sensitivity**: vary the key assumptions one at a time and identify those that tip the decision.

The [business case tool](/outils/business-case) does the calculations and produces the scenarios.

## Example

Voxalis business case, approved by Julien Faure.

| Item | Amount |
| --- | --- |
| Potential efficiency gain | (€41 − €26) × 420,000 tickets = €6.3M a year |
| Captured gain (60%) | €3.8M a year |
| Retention: churn from 11.5% to 10.0% on €240M, 45% margin | €1.6M a year |
| Annual value at steady state | €5.4M |
| Initial investment | €3.1M: mixed team €1.9M, platform and integration €0.7M, change and training €0.5M |
| Recurring cost | €1.2M a year: inference and platform €0.55M, AgentOps 3 FTEs €0.35M, evolutionary maintenance €0.3M |
| Benefits over 3 years | 1.2 + 4.3 + 5.4 = €10.9M |
| Costs over 3 years | 3.5 + 1.2 + 1.2 = €5.9M |
| Net gain and ROI over 3 years | €5.0M, i.e. 85% |
| Payback | Month 21 |

Sensitivity reading on the annual value at steady state:

| Assumption changed | Value at steady state |
| --- | --- |
| Capture rate at 40% instead of 60% | 2.5 + 1.6 = €4.1M |
| No effect on churn | €3.8M |
| Inference cost doubled | Recurring cost up by about €0.16M |

The inference cost measured in the pilot (€0.38 per ticket, i.e. about €0.16M a year on 420,000 tickets) weighs little. The business case depends first on the capture rate and the retention effect: those are what the value register tracks closely, and retention can only be measured at 12 months.

## Pitfalls to avoid

- **Confusing potential and captured.** Countermeasure: an explicit capture line, with its mechanism.
- **Forgetting operations.** Countermeasure: no business case without an AgentOps line and an evaluations line.
- **A full first year.** Countermeasure: a ramp-up aligned with the roll-out calendar.
- **A single scenario.** Countermeasure: prudent, central and high scenarios, and the variable that tips the decision.
- **Promising job cuts that have not been negotiated.** Countermeasure: a capture mechanism approved with the HR director before the steering committee.

## Going further

- Tool: [business case](/outils/business-case)
- Template: [business case](/templates/business-case)
- Frameworks: [value tree](/frameworks/arbre-de-valeur), [AI FinOps](/frameworks/finops-ia), [AgentOps](/frameworks/agentops)
- Guide: [quantifying the value of a use case](/guides/chiffrer-la-valeur)
