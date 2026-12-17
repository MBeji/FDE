---
id: "nist-ai-rmf"
titre: "NIST AI RMF and ISO/IEC 42001"
resume: "Apply the four functions of the NIST risk management framework to a mission, and link them with the AI management system defined by ISO/IEC 42001."
origine: "NIST, ISO/IEC"
---

## In short

Two frameworks structure AI risk management in large organisations. The **NIST AI RMF** (AI Risk Management Framework), a voluntary framework, organises the approach into four functions: **Govern**, **Map** (the context and the risks), **Measure**, **Manage** (treat the risks). **ISO/IEC 42001** defines an AI management system: policies, roles, processes and continuous improvement, at the scale of the organisation.

The first says what to do on a system; the second, how the organisation makes sure it keeps doing it. The FDE does not have to put a certification in place; they must show that the mission's deliverables naturally feed both, and speak the language of the risk department.

## When to use it

- When the client has a risk department, an internal audit function or an existing ISO approach: these frameworks are their language.
- In [Design](/methode/concevoir), to check that the risk analysis covers the four functions.
- In [Industrialise](/methode/industrialiser), to anchor governance in a management system.

For a first pilot with no major regulatory stakes, the [risk analysis](/templates/analyse-risques-agent) is enough; keep this framework for the scale-up.

## How to apply it

### 1. Map the four functions onto the mission

| Function | Activities in a mission | Deliverables of our method |
| --- | --- | --- |
| Govern | Appoint those accountable, set the risk tolerance, define the governance bodies and the agent life cycle | Mission charter, [agent registry](/templates/registre-agents), governance committee |
| Map | Describe the context, the intended and prohibited uses, the people affected, the dependencies, the risks | [Use case canvas](/templates/canevas-cas-usage), [agent sheet](/templates/fiche-agent), [risk analysis](/templates/analyse-risques-agent) |
| Measure | Define and track metrics for quality, robustness, fairness, safety | [Evaluation plan](/templates/plan-evaluation), golden set, adversarial set, [evaluation report](/templates/rapport-evaluation) |
| Manage | Prioritise and treat risks, monitor in production, respond to incidents, retire | [Go-live readiness review](/templates/checklist-mise-en-production), [runbook](/templates/runbook-agent), periodic reviews |

Govern is not a step: it frames the other three throughout the cycle.

### 2. Check the coverage

For each risk in the analysis, make sure it is mapped (Map), measured by a metric or an eval (Measure), paired with a treatment and an owner (Manage), and attached to a governance body (Govern). A risk without a measure is a blind spot.

### 3. Link with ISO/IEC 42001

| ISO/IEC 42001 expects | The mission provides |
| --- | --- |
| An AI policy and objectives | Principles translated into requirements ([responsible AI](/frameworks/ia-responsable)) |
| Roles and responsibilities | Agent owners, committee, AgentOps team |
| An assessment of risks and impacts | Risk analyses per agent |
| Controlled processes across the life cycle | Cycle of proposal, qualification, design, go-live, review, retirement |
| Monitoring, internal audit, continuous improvement | Dashboards, periodic reviews, loop back to the golden set |

### 4. Hand over a correspondence table

Deliver a table to the client: each requirement of its internal framework or of these frameworks, the deliverable that answers it, its owner. This is what the audit will ask for.

## Example

At Voxalis, internal audit is preparing an ISO/IEC 42001 approach for the whole group. In W36, Hugo hands Thomas Nguyen a correspondence table. Govern: a monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad, a registry of the six agents, named owners. Map: six agent sheets and the risk analysis. Measure: a 600-case golden set, 120 adversarial cases, gate thresholds, online evals. Manage: runbooks, kill switches, post-mortems of the pilot's two incidents. Two gaps found: no procedure for retiring an agent and no annual review of the risk analyses. They are added to the handover plan.

## Pitfalls to avoid

- **Producing documents for the audit.** A risk analysis that steers nothing. Countermeasure: every deliverable serves the project first.
- **Confusing the two frameworks.** NIST equips the approach on a system; ISO structures the organisation. Countermeasure: the correspondence table keeps them apart.
- **Forgetting Measure.** In practice it is the weakest function. Countermeasure: the evals are the evidence of measurement.
- **Promising a certification.** That is not the purpose of the mission. Countermeasure: deliver a foundation ready to be audited.

## Going further

- Frameworks: [AI governance](/frameworks/gouvernance-ia), [responsible AI](/frameworks/ia-responsable), [EU AI Act](/frameworks/eu-ai-act), [agent evaluation](/frameworks/evaluation-agents)
- Templates: [agent risk analysis](/templates/analyse-risques-agent), [agent registry](/templates/registre-agents)
- References: NIST, “AI Risk Management Framework (AI RMF 1.0)”; ISO/IEC 42001, artificial intelligence management system.
