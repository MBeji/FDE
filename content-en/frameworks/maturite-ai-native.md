---
id: "maturite-ai-native"
titre: "AI-Native maturity model"
resume: "Five levels and seven dimensions to measure an organisation's starting point, spot its weakest link and set a realistic target."
origine: "In-house"
---

## In short

The model assesses an organisation on **seven dimensions** — Vision & strategy; Use cases & value; Data & knowledge; Technology & platform; Talent & culture; Operating model & governance; Agentic maturity — against **five levels**: Initial, Experimenter, Practitioner, Industrial, AI-Native.

What matters is not the average but the **profile**. An organisation moves at the pace of its weakest dimension. The diagnosis tells the FDE where the mission will hit a wall and what it must build besides the agents.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, on the scope of the target domain, not on the whole company.
- In [Sustain](/methode/perenniser), to measure progress with the same grid.

Do not use it to rank entities against each other or as a performance score for teams: the score would become negotiated.

## How to apply it

### 1. Share the scale

| Level | Name | Signature |
| --- | --- | --- |
| 1 | Initial | Individual initiatives, no strategy, no measurement |
| 2 | Experimenter | Multiple POCs, few in production, value not measured |
| 3 | Practitioner | A few use cases in production and measured, an emerging platform, defined governance |
| 4 | Industrial | Common platform, AgentOps, continuous evaluations, portfolio managed by value |
| 5 | AI-Native | Processes designed around agents, autonomy extended on evidence, continuous improvement built in |

### 2. Gather the evidence

For each dimension, cross three sources: interviews (sponsor, business, IT department, data, CISO, DPO, HR director), artefacts (roadmap, use case inventory, API documentation, org chart, dashboards) and observation. Rule: **no evidence, no point**. A level is only reached if all its criteria are demonstrated.

### 3. Score and calibrate

Score each dimension to the half point. Two FDEs score separately, then compare their scores: any gap of more than one point is resolved with additional evidence. Play the provisional scores back to the interviewees before the synthesis: a score that is challenged and defended is worth more than one accepted out of politeness.

### 4. Read the profile

- **Weakest link**: the lowest dimension or dimensions set the ceiling for the mission.
- **A gap of more than one point** between two dimensions: an imbalance to address (a platform without use cases, ambition without governance).
- **Target**: one level higher on the domain in twelve to eighteen months is already ambitious.

### 5. Turn it into a roadmap

Each dimension below the target yields a workstream, an owner and an indicator. Non-agentic workstreams go into the charter or into the risk log.

## Example

Voxalis diagnosis, W3 to W6: average 2.1 out of 5, Experimenter level.

| Dimension | Score | Decisive evidence |
| --- | --- | --- |
| Vision & strategy | 2.5 | Stated ambition, no priority domain decided |
| Use cases & value | 2.0 | 7 POCs in two years, only one in production, none measured |
| Data & knowledge | 2.5 | 2,300 articles, 35% of them out of date |
| Technology & platform | 3.0 | 4 of the 6 applications expose APIs, no event bus |
| Talent & culture | 2.0 | Skills concentrated in the Data & AI team |
| Operating model & governance | 1.5 | No use case owner, no AI body |
| Agentic maturity | 1.5 | No agent in production, no evaluation |

Reading: technology (3.0) is not the brake. The weakest links are governance and agentic maturity (1.5). Hence three decisions: a monthly AI governance committee, a 3-FTE AgentOps team, autonomy earned in steps starting from shadow mode.

## Pitfalls to avoid

- **Scoring the whole company.** The average hides everything. Countermeasure: score the target domain.
- **Scoring on declarations.** Respondents overestimate. Countermeasure: require an artefact for each criterion.
- **Headlining the average.** It invites a false conclusion. Countermeasure: headline the weakest link.
- **Aiming for level 5 straight away.** Countermeasure: set a target one level up, dimension by dimension.
- **Never measuring again.** Countermeasure: schedule the new measurement in Sustain, with the same grid and the same evidence.

## Going further

- Interactive tool: [maturity self-assessment](/outils/maturite)
- Template: [maturity diagnosis](/templates/diagnostic-maturite)
- Frameworks: [the six capabilities of a successful transformation](/frameworks/rewired-six-capacites), [AI-Native operating model](/frameworks/modele-operationnel-cible), [autonomy levels](/frameworks/niveaux-autonomie)
- Guide: [running diagnosis interviews](/guides/mener-entretiens)
