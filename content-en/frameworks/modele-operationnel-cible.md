---
id: "modele-operationnel-cible"
titre: "AI-Native operating model"
resume: "Structure, roles, governance, skills and rituals of an organisation that runs agents in production: domain teams, platform team, centre of expertise and new jobs."
origine: "In-house"
---

## In short

Agents in production without an operating model are assets without an owner: nobody decides to extend their autonomy, correct a drift or stop them. The AI-Native operating model answers four questions: **who builds, who operates, who is accountable for the outcome, who decides**.

It rests on three structures (domain teams, platform team, centre of expertise), four new roles and short rituals. It is often the weakest dimension in the diagnosis, and the one that determines whether you can scale.

## When to use it

- In [Reinvent](/methode/reinventer), at the same time as the target process: you do not redraw a flow without redrawing who carries it.
- In [Industrialise](/methode/industrialiser), to put the roles and governance bodies in place before the roll-out.

For a first agent in a pilot, do not create the whole structure: name the roles; the governance bodies will come with the scale-up.

## How to apply it

### 1. Set the structure

| Structure | Mission | Typical reporting line |
| --- | --- | --- |
| Domain team | Owns the process and its agents, is accountable for the value | Business |
| Platform team | Tool gateway, observability, security, shared components | IT department |
| Centre of expertise | Methods, standards, evaluations, training, review of new agents | Data & AI |
| AgentOps team | Operations, supervision, incidents, continuous evaluations | Platform or domain depending on size |

### 2. Create the new roles

| Role | Responsibilities | Frequent background |
| --- | --- | --- |
| Agent owner | Accountable for an agent's behaviour and value, decides on its autonomy | Business manager or product owner |
| Case supervisor | Supervises the agents day to day, validates, takes back control, reports | Experienced advisor or operator |
| AgentOps engineer | Monitors, diagnoses, fixes, deploys the versions | Operations engineer or developer |
| Evaluations lead | Maintains the golden set, the thresholds and the evaluation campaigns | Trained business expert |

### 3. Put governance in place

- An **agent registry**: each agent, its owner, its autonomy level per tool, its thresholds.
- A monthly **AI governance committee** that decides on go-lives, extensions of autonomy and shutdowns.
- Written decision rights: who can change a prompt, add a tool, extend an action catalogue.

### 4. Plan the skills

For each role, define the skills, the training path and the internal talent pool. The roles must be held by the client's employees before the end of the mission.

### 5. Set the rituals

| Ritual | Frequency | Purpose |
| --- | --- | --- |
| Supervision review | Daily | Escalated cases, anomalies |
| Agent quality review | Weekly | Evaluation results, incidents, fixes |
| Value review | Weekly | Leading indicators in the register |
| AI governance committee | Monthly | Autonomy, go-lives, risks |
| Portfolio review | Quarterly | Use cases coming in and going out |

## Example

At Voxalis, the Operating model & governance dimension was scored 1.5 in the diagnosis.

- **Domain team**: Business Support & After-Sales, under Sophie Lambert. The 190 advisors become case supervisors; the tier-2 experts lead the expert lane.
- **Platform team**: under Karim Haddad, it operates the MCP gateway and its nine tools.
- **Centre of expertise**: carried by Thomas Nguyen's team, it takes over the evaluation methods at handover.
- **AgentOps**: 3 FTEs, funded in the recurring cost at €0.35M a year.
- **Evaluations leads**: the two seconded tier-2 experts, who annotated the 600 cases in the golden set.
- **Governance**: agent registry and a monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad.

The end-of-mission criterion, handover completed in W39, was checked role by role: each role held by a Voxalis employee, with no FDE support.

## Pitfalls to avoid

- **Centralising all the agents in the AI team.** The business does not take ownership of them. Countermeasure: agent ownership sits in the domain.
- **Forgetting the case supervisor.** Countermeasure: define the job, its description, its training and its tool before the pilot.
- **A committee without decision rights.** Countermeasure: write down what the committee decides, and what it delegates.
- **Roles held by the FDEs.** Countermeasure: a client counterpart on every role from day one.

## Going further

- Template: [target operating model](/templates/modele-operationnel-cible)
- Frameworks: [augmented RACI](/frameworks/raci-augmente), [AgentOps](/frameworks/agentops), [AI governance](/frameworks/gouvernance-ia)
- Template: [agent registry](/templates/registre-agents)
- Field knowledge: [FDE dependency](/savoir/dependance-fde), [the business-FDE pair](/savoir/binome-metier-fde)
