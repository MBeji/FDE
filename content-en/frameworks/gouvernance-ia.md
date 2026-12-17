---
id: "gouvernance-ia"
titre: "AI and agent governance"
resume: "Governance bodies, an agent registry, a six-step life cycle, reviews proportionate to risk and an agent owner: the minimum set-up for agents to multiply without loss of control."
origine: "In-house"
---

## In short

An agent is not software like any other: it makes decisions, its behaviour changes with the model, and it acts on behalf of the company. So you must know at all times **which agents exist, what they are allowed to do, who is accountable for them and when they were last reviewed**. Governance answers these four questions with few elements: governance bodies, a registry, a life cycle, reviews proportionate to risk and one owner per agent.

Governance that is too light lets agents nobody controls proliferate; too heavy, and it pushes teams to work around it. Getting the balance right is the FDE's job.

## When to use it

- In [Reinvent](/methode/reinventer), to decide who will own the agents in the target operating model.
- In [Industrialise](/methode/industrialiser), before the roll-out: governance bodies and registry must exist from the first agent in production.
- In [Sustain](/methode/perenniser), so that governance runs without the FDEs.

## How to apply it

### 1. Set up two levels of governance bodies

| Body | Membership | Role | Frequency |
| --- | --- | --- | --- |
| AI governance committee | Business, IT department, data and AI, security, DPO, legal, HR depending on the agenda | Authorises high-risk go-lives, arbitrates, reviews the registry | Monthly |
| Agent review | Agent owner, AgentOps lead, security lead | Validates routine changes, examines incidents and indicators | Twice a month or on request |

### 2. Keep the agent registry

For each agent: mission, owner, autonomy level per tool, tools and data accessible, regulatory qualification, risk level, results of the latest evals, date of the last review, status. The [registry](/templates/registre-agents) is the single source of truth: an agent that is not in the registry is not allowed to run.

### 3. Apply the life cycle

1. **Proposal**: need, expected value, intended owner.
2. **Qualification**: risk level, regulatory qualification, feasibility.
3. **Design**: agent sheet, risk analysis, evaluation plan.
4. **Go-live**: gate criteria met, runbook, entry in the registry.
5. **Review**: periodic, and at every change of model, tool or scope.
6. **Retirement**: deactivation, archiving of traces, update of the registry.

### 4. Make reviews proportionate to risk

| Risk level | Example | Go-live | Periodic review |
| --- | --- | --- | --- |
| Low | Read-only, internal use | Agent review | Annual |
| Medium | Writing into the information system, standardised external messages | Agent and security review | Every six months |
| High | Irreversible actions, financial impact or impact on people | Governance committee | Quarterly |

### 5. Appoint one owner per agent

A business manager, not a technical one. They are accountable for results and risks, validate changes in behaviour and decide, on evidence, whether to extend or reduce autonomy.

## Example

In the Industrialise phase, Voxalis sets up a **monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad**, with Thomas Nguyen, Marc Dubois, Élise Martin and, depending on the topic, Isabelle Moreau. The registry lists the six Augmented Support agents. The Diagnostic Agent, read-only, is classified as low risk; the Resolution Agent, which acts on the network, as high risk: any extension of its action catalogue goes to the committee. Each agent has an owner within Sophie Lambert's department.

The committee's first notable decision: refusing to extend the Communication Agent to autonomous commercial gestures, for lack of sufficient evidence, and asking for three months of data at L2.

## Pitfalls to avoid

- **Paper governance.** A committee that approves everything without looking at the indicators. Countermeasure: an agenda based on the registry and the dashboards.
- **Sending everything to the committee.** The committee becomes a bottleneck. Countermeasure: reviews proportionate to risk.
- **A technical owner.** The IT department cannot be accountable for business quality. Countermeasure: a business owner, supported by AgentOps.
- **Forgetting retirement.** Ghost agents keep running. Countermeasure: mandatory periodic review, retirement if not reviewed.

## Going further

- To govern the process, not just the agents: [process governance](/frameworks/gouvernance-processus), [process control plan](/templates/plan-de-controle-processus)
- Frameworks: [NIST AI RMF and ISO/IEC 42001](/frameworks/nist-ai-rmf), [responsible AI](/frameworks/ia-responsable), [the agent factory](/frameworks/usine-agents), [target operating model](/frameworks/modele-operationnel-cible), [autonomy levels](/frameworks/niveaux-autonomie)
- Templates: [agent registry](/templates/registre-agents), [agent risk analysis](/templates/analyse-risques-agent)
- Field knowledge: [Progressive autonomy](/savoir/autonomie-progressive)
