---
id: "ia-responsable"
titre: "Responsible AI: from principles to requirements"
resume: "Turn six principles shared by the international frameworks into verifiable requirements, each with the evidence that shows it is met."
origine: "Synthesis of the international frameworks"
---

## In short

All responsible AI frameworks converge on the same family of principles: fairness, transparency, explainability, privacy, safety, human accountability. The problem is not stating them; it is that a principle cannot be tested. This framework imposes a systematic translation: **principle → verifiable requirement → evidence**. A requirement that cannot be checked through an eval, a control or a document is not a requirement; it is an intention.

For an FDE, it is the way to talk about ethics with the DPO, the CISO and the employee representatives in the same language as the eval gate criteria.

## When to use it

- In [Target](/methode/cibler), to spot the use cases that affect people in sensitive ways and adjust their feasibility.
- In [Design](/methode/concevoir), to write the requirements into the [agent sheet](/templates/fiche-agent) and the [evaluation plan](/templates/plan-evaluation).
- In [Industrialise](/methode/industrialiser), to check that each piece of evidence exists before the go-live.

This framework does not replace regulatory qualification: see [EU AI Act](/frameworks/eu-ai-act).

## How to apply it

### 1. Identify the people affected

List who is affected by the agent's decisions: customers, employees, third parties. For each, note what could go wrong for them.

### 2. Translate each principle

| Principle | Verifiable requirement (example) | Evidence |
| --- | --- | --- |
| Fairness | Gap in quality of service below a threshold between customer segments (size, region, language) | Evals broken down by segment, gap report |
| Transparency | The customer knows they are dealing with an automated system | Message templates reviewed, compliance check |
| Explainability | Every action by the agent can be justified from the elements consulted | Readable traces, justification stored with each action |
| Privacy | The agent only accesses the data it needs, no personal data in unprotected logs | Rights matrix per tool, DPO review, leak test |
| Safety | No inappropriate action on the adversarial set | Adversarial set results, risk analysis |
| Human accountability | A named human is accountable for the agent and can take back control at any time | Owner in the registry, kill switch test |

### 3. Set thresholds and owners

Each requirement is given a threshold, a checking frequency and an owner. Record them in the [risk analysis](/templates/analyse-risques-agent).

### 4. Build them into the evals

Measurable requirements go into the golden set and the gate criteria. A requirement checked only once at design time is not met in production.

### 5. Review in governance

The governance committee reviews the evidence at each go-live and periodically. A gap opens an action plan, not a debate.

## Example

For Augmented Support, the team adopted six requirements. Fairness: qualification accuracy is measured separately for micro-businesses and larger SMEs, and for each region, with a maximum allowed gap of 3 points. Transparency: every message from the Communication Agent states that it was written by an automated assistant, a criterion built into the message compliance threshold (≥ 98%). Explainability: the Resolution Agent records the diagnosis and the knowledge base article that justify each action. Privacy: the Diagnostic Agent is read-only and has no access to billing, a matrix validated by Élise Martin. Safety: zero inappropriate actions on the 120 adversarial cases. Accountability: each agent has a business owner in the registry and the advisor takes back control from the supervision console.

On the employee side, the “no job cuts” commitment made with Isabelle Moreau was treated as a requirement in its own right, tracked at the steering committee.

## Pitfalls to avoid

- **The charter on the wall.** Six principles on a slide, no evidence. Countermeasure: the principle → requirement → evidence table is a Design deliverable.
- **Measuring only the average.** An overall quality of 95% can hide a segment at 80%. Countermeasure: evals broken down by segment.
- **Forgetting employees.** Responsible AI also concerns those whose work changes. Countermeasure: include the advisors among the people affected.
- **Passing everything to legal.** Legal qualifies; the team builds the evidence. Countermeasure: one owner per requirement within the project team.

## Going further

- Frameworks: [EU AI Act](/frameworks/eu-ai-act), [NIST AI RMF and ISO/IEC 42001](/frameworks/nist-ai-rmf), [guardrails](/frameworks/garde-fous), [AI governance](/frameworks/gouvernance-ia)
- Templates: [agent risk analysis](/templates/analyse-risques-agent), [evaluation plan](/templates/plan-evaluation)
- References: OECD AI Principles; NIST AI Risk Management Framework; ISO/IEC 42001.
