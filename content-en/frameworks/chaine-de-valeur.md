---
id: "chaine-de-valeur"
titre: "Value chain analysis"
resume: "Break the company down into activities, locate where value, costs and lead times arise, and derive the candidate domains for an AI-Native transformation."
origine: "Michael Porter"
---

## In short

The value chain describes the company as a sequence of activities that, together, create what the customer pays for. Michael Porter distinguishes primary activities (produce, sell, deliver, service) from support activities (infrastructure, human resources, technology, procurement). The analysis measures, activity by activity, what it costs, the time it consumes and what it brings the customer.

For an FDE, it is the map that comes before choosing the domain. It stops you starting from the most visible use case and points you to the activity where AI really changes the company's economics.

## When to use it

- At the start of [Diagnose](/methode/diagnostiquer), when the mandate covers a whole division or the domain is not yet set.
- In [Target](/methode/cibler), to justify to the executive committee the choice of one domain over another.
- When the client presents a list of scattered use cases: the chain places them on a common flow.

Do not use it when the domain is already set and legitimate: go straight to [process mapping](/frameworks/cartographie-processus). Do not turn it into an exhaustive exercise lasting several weeks: a useful version is built in three to five days.

## How to apply it

1. **Draw the chain from the customer.** Six to ten primary activities, named by their outcome (“connect the customer”, not “connection department”). Question: “what happens between the moment the customer discovers us and the moment they renew?”
2. **Add the support activities** that weigh on the primary activities kept.
3. **Measure each activity** on five criteria, with the data available and orders of magnitude acknowledged elsewhere.

| Criterion | Question | Source |
| --- | --- | --- |
| Cost | How many FTEs and euros? | Management control |
| Lead time | How long does the customer wait? | Timestamps in the IT systems |
| Customer impact | Does it weigh on satisfaction or churn? | NPS, surveys, cancellation reasons |
| Information intensity | Does the work consist of reading, searching, writing, deciding? | Observation, interviews |
| Repetitiveness | Do the cases resemble each other? | Volume analysis |

4. **Spot the candidate domains**: an activity is a candidate for an AI-Native transformation when it combines high cost or lead time, strong customer impact and information-intensive work.
5. **Group into end-to-end domains** rather than isolated tasks, then transfer them to the [opportunity map](/templates/carte-opportunites).

## Example

In W3, the team drew the chain for Voxalis's Business Market (38,000 SMEs, €240M of recurring revenue) to check that the domain in mind was the right one.

| Primary activity | Cost, lead time | Customer impact | Information intensity | Candidate |
| --- | --- | --- | --- | --- |
| Design the offers | Low volume | Indirect | Medium | No |
| Sell and contract | Sales cycle | Medium | High | Second tier |
| Connect and activate | Service activation lead times | High | Medium | Second tier |
| Operate the network | Highly automated | High | Low on the human side | No |
| Bill | Industrialised | Medium | Low | No |
| **Support and repair (after-sales)** | **€17.2M, 310 FTE, 31 h MTTR** | **High** | **High** | **Yes** |

After-sales support combines all three signals. Its direct cost is €41 per ticket, but its real weight lies elsewhere: with SME churn of 11.5%, Voxalis loses about €27.6M of recurring revenue a year, and the sponsor explicitly links these departures to repair times. The chain also showed that support depends on two support activities, the knowledge base (35% of articles out of date) and the IT systems (6 applications, no event bus), which were brought into the domain's scope.

## Pitfalls to avoid

- **Copying the org chart.** A chain by department reproduces the silos. Countermeasure: name activities by their outcome for the customer.
- **Measuring only costs.** The most expensive activity is not necessarily where the value is at stake. Countermeasure: always cross cost with customer impact.
- **Aiming for exhaustiveness.** Countermeasure: three to five days, orders of magnitude, and a decision.
- **Forgetting support activities.** Data and knowledge determine feasibility. Countermeasure: attach them to the chosen domain.

## Going further

- Template: [opportunity map](/templates/carte-opportunites)
- Frameworks: [domain approach](/frameworks/approche-par-domaine), [task decomposition](/frameworks/decomposition-taches), [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite)
- Reference: Michael Porter, “Competitive Advantage” (1985), which introduces the value chain.
