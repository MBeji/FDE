---
id: "eu-ai-act"
titre: "EU AI Act: qualifying a use case"
resume: "A five-question approach to place a use case within the risk-based approach of the European regulation on AI, identify the client's role and prepare the file for its legal team."
origine: "European Union"
---

> [!WARNING]
> This sheet is not legal advice. It helps the FDE prepare a qualification and ask the right questions. The final qualification, the application timeline and the precise obligations are for the client's legal and compliance teams.

## In short

The European regulation on AI (AI Act), which entered into force in August 2024 with staged application, classifies AI systems by the risk they pose: **prohibited practices**, **high-risk systems**, **transparency obligations**, **minimal risk**. It adds obligations specific to providers of general-purpose AI models. Obligations vary by level and by the organisation's role: provider or deployer.

For an FDE, the stakes are twofold: not discovering in Industrialise that a use case is high-risk, and handing legal a factual file rather than a vague question.

## When to use it

- In [Target](/methode/cibler), for each use case in the portfolio: high risk changes feasibility and cost.
- In [Design](/methode/concevoir), to build the resulting requirements into the design.
- At every extension of scope: a new use can change the qualification.

## How to apply it

### 1. Ask the five questions

| No. | Question | If yes |
| --- | --- | --- |
| 1 | Does the system fall under a practice the regulation prohibits (manipulation, exploitation of vulnerabilities, social scoring, etc.)? | Stop, immediate escalation to legal |
| 2 | Is it used in an area the regulation classifies as high-risk (for example certain decisions relating to employment or access to essential services) or as a safety component of a regulated product? | Presumption of high risk, legal qualification mandatory |
| 3 | Does it interact directly with people, or generate content they could mistake for human? | Transparency obligations likely |
| 4 | Does the client develop the system and place it on the market or put it into service under its own name, or does it use a system supplied by a third party? | Determines the role: provider or deployer |
| 5 | Does the system rely on a general-purpose AI model? | Check the model provider's documentation and commitments |

### 2. Establish the role

The **provider** develops a system and places it on the market or puts it into service under its own name: it carries most of the compliance obligations. The **deployer** uses a system under its authority: it has its own obligations, notably compliant use and human oversight for high risk. A client that builds its agents with its own teams and FDEs may be the provider of its own system; have legal settle this point.

### 3. Build the qualification file

What the FDE hands to legal, in two to three pages: description of the use case and of the people concerned; decisions taken by the system and their reversibility; autonomy level per tool; data processed; models used and their provider; reasoned answers to the five questions; proposed qualification and points of uncertainty.

### 4. Translate into design requirements

Transparency: inform people. High risk: risk management, data quality, technical documentation, logging, human oversight, robustness, to be scoped precisely with legal. Record these requirements in the [risk analysis](/templates/analyse-risques-agent).

### 5. Review at every change of use

The qualification applies to a use, not to a technology. Redo it at every extension.

## Example

For Augmented Support, the analysis prepared in W8 concludes: no prohibited practice; no high-risk area, as the agents handle technical incidents and do not decide on access to an essential service; direct interaction with SME customers through the Communication Agent, hence a **transparency obligation**. Voxalis develops and puts the system into service for its own use: legal concludes that it is both provider and deployer of its system, and checks the commitments of the model providers.

One point of attention was flagged: using data from the supervision console to assess advisors' individual performance could fall under a use in the employment area. The steering committee explicitly excluded it from the scope; the exclusion was then recorded in the agent registry.

## Pitfalls to avoid

- **Qualifying the technology instead of the use.** The same agent can be minimal-risk or high-risk depending on what it is used for. Countermeasure: reason use case by use case.
- **Waiting until the end of the project.** Countermeasure: qualification in Target, review in Design.
- **Playing lawyer.** Countermeasure: the FDE documents the facts, legal qualifies.
- **Forgetting derived uses.** An agent's data is quickly put to other uses. Countermeasure: written exclusions in the agent registry.

## Going further

- Frameworks: [responsible AI](/frameworks/ia-responsable), [NIST AI RMF and ISO/IEC 42001](/frameworks/nist-ai-rmf), [AI governance](/frameworks/gouvernance-ia)
- Templates: [use case canvas](/templates/canevas-cas-usage), [agent risk analysis](/templates/analyse-risques-agent)
- Reference: Regulation (EU) on artificial intelligence, official text published in the Official Journal of the European Union.
