---
id: "rewired-six-capacites"
titre: "The six capabilities of a successful transformation"
resume: "The six capabilities McKinsey identifies in “Rewired”, used as a diagnostic grid and as the backbone of an AI-Native transformation roadmap."
origine: "McKinsey (Rewired)"
---

## In short

“Rewired” (McKinsey, 2023) starts from an observation: digital and AI transformations rarely fail on technology, and almost always fail on organisation. The book identifies six capabilities to build together: a **value-aligned roadmap, by domain**; **talent**; the **operating model**; **technology**; **data**; **adoption and scaling**.

For an FDE, the grid serves twice. At framing, it reveals what the mission does not cover and what will make it fail. At diagnosis, it structures the assessment and the roadmap. An excellent agent placed on an organisation with no owner, no governed data and no adoption plan remains a POC.

## When to use it

- At [framing](/methode/cadrer), to check that the charter addresses all six capabilities or explicitly names those that stay out of scope, with their owner.
- At [diagnosis](/methode/diagnostiquer), as a summary reading of the seven maturity dimensions.
- When a client has multiplied POCs without scaling: the cause almost always lies in capabilities 3, 5 or 6.

Do not use it as a detailed score: the grid is too broad for fine scoring. For that, use the [AI-Native maturity model](/frameworks/maturite-ai-native).

## How to apply it

### 1. Map the six capabilities onto our seven dimensions

| Rewired capability | Corresponding maturity dimensions | Decisive question |
| --- | --- | --- |
| Value-aligned roadmap, by domain | Vision & strategy; Use cases & value | Has the executive committee chosen one or two domains and quantified the expected value? |
| Talent | Talent & culture | Who, in-house, will be able to operate and evolve the agents after we leave? |
| Operating model | Operating model & governance | Are there multidisciplinary teams with a business owner? |
| Technology | Technology & platform | Can a team ship to production without raising tickets with three departments? |
| Data | Data & knowledge | Are the domain's data and knowledge base reliable and owned? |
| Adoption and scaling | Agentic maturity; Use cases & value | Has a use case already been rolled out at scale and measured? |

The **Agentic maturity** dimension is an addition from our method: Rewired does not specifically address agent autonomy, evaluations or supervision.

### 2. Collect evidence, not opinions

For each capability, ask for an artefact: a signed roadmap, the org chart of a product team, a deployment pipeline, a data dictionary, an adoption dashboard. No artefact = weak capability, whatever the narrative.

### 3. Identify the limiting capability

The transformation moves at the pace of its weakest capability. Rate the six capabilities in three states: in place, partial, absent. Any capability absent in the target domain becomes a roadmap workstream or a stop criterion.

### 4. Build the roadmap on all six fronts

For each wave of use cases, plan what moves forward in parallel on the other five capabilities. Expected result: a roadmap in which the “agents” line is only one line out of six.

## Example

At Voxalis, the Rewired reading of the diagnosis (average 2.1 out of 5) is clear.

| Capability | State | Finding | Response in the mission |
| --- | --- | --- | --- |
| Roadmap by domain | Partial | 7 POCs in two years, scattered, none measured | A single domain: Business Support & After-Sales |
| Talent | Partial | Talent & culture at 2.0 | Seconded Voxalis team, handover in W39 |
| Operating model | Absent | Governance at 1.5 | AgentOps team of 3 FTE, monthly AI governance committee |
| Technology | In place | 3.0, 4 applications out of 6 expose APIs | MCP gateway exposing nine tools |
| Data | Partial | 35% of the 2,300 articles out of date | Knowledge base clean-up, Quality Agent feeding it |
| Adoption and scaling | Absent | A single POC in production | Shadow mode, pilot in Nantes, 3 waves, 190 advisors trained |

The operating model, not the technology, was the limiting capability. That is why the Reinvent phase weighed as much as the Build phase.

## Pitfalls to avoid

- **Handling the six capabilities in sequence.** Waiting for the platform before launching use cases kills the momentum. Countermeasure: move each capability forward at the pace of the domain's use cases.
- **Confusing capability with investment.** A platform budget does not make a technology capability. Countermeasure: demand evidence of use.
- **Leaving out what is uncomfortable.** Talent and the operating model are often excluded from the mandate. Countermeasure: write them into the charter, with a client-side owner.
- **Forgetting the agentic side.** The Rewired grid says nothing about agent autonomy. Countermeasure: complete it with the Agentic maturity dimension.

## Going further

- Frameworks: [AI-Native maturity model](/frameworks/maturite-ai-native), [10-20-70 rule](/frameworks/regle-10-20-70), [domain approach](/frameworks/approche-par-domaine), [AI-Native operating model](/frameworks/modele-operationnel-cible)
- Templates: [maturity diagnosis](/templates/diagnostic-maturite), [mission charter](/templates/charte-de-mission)
- Tool: [maturity self-assessment](/outils/maturite)
- Reference: McKinsey, “Rewired: The McKinsey Guide to Outcompeting in the Age of Digital and AI” (2023).
