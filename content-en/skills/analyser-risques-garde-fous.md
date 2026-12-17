---
id: "analyser-risques-garde-fous"
titre: "Analyse risks and set guardrails"
description: "Builds the threat model of an agent or an AI system, qualifies its regulatory risk level, scores the risks and defines layered guardrails, adversarial tests and the residual risks to be accepted. Use as soon as a use case is selected, then for every new tool or new data source."
entrees: ["Agent sheet and architecture document", "Data processed and the agent's actions with effects", "The client's security policy and compliance requirements"]
sorties: ["Risk analysis and guardrails", "Adversarial test plan", "Residual risks submitted for acceptance"]
---

## Mission

Know, before building, what can go wrong and what will prevent it. The skill produces for the FDE Build the risk analysis: threats, scoring, guardrails, tests, and what remains to be accepted. An agent reads content it does not control and acts in real systems: its risks are not those of a conventional application.

## When to use it

- A use case is selected: first qualification, before gate G2.
- The agent sheet is written: full analysis, before gate G4.
- A tool, a data source or an autonomy level changes.
- An incident reveals an unforeseen risk.

Do not use it as an end-of-project formality: done after the build, it no longer changes anything.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The agent sheet: mission, tools, autonomy, escalation | Yes | Go back through the agent specification. |
| The data processed, its sensitivity and its origin | Yes | Take it from the data review. |
| The actions with effects: what the agent can write, send, trigger | Yes | List them with the owner of each system. |
| The security policy and sector requirements | No | Ask the CISO and compliance for them. |

## Procedure

1. **Describe the system to protect**: what comes in (users, documents, tool results), what goes out, what the agent can do, with which permissions.
2. **Go through the threat surfaces.** Inputs: direct injection, and indirect injection through content it reads. Outputs: data leakage, false or inappropriate content. Tools: unintended action, abuse of permissions, cascading effects. Data and memory: poisoning, improper access. Supply chain: model, dependencies, third-party tools.
3. **Write the scenarios** in plain language: who, by what means, with what effect. Add failures with no attacker: a plausible but wrong error, a loop, cost drift.
4. **Qualify the regulatory level** of the use case: prohibited practice, high risk, transparency obligations, minimal risk; presence of personal data; decision with an effect on a person. Derive the obligations.
5. **Score each risk** for severity and likelihood, on the scale agreed with the client. Score before guardrails, then after.
6. **Set the guardrails in layers**: input filtering, output validation by schema and bounds, least privilege and approval of writes, execution bounds, isolation, human supervision. No major risk rests on a single layer, nor solely on the instruction given to the model.
7. **Link each guardrail** to the technical measure that implements it and the test that verifies it.
8. **Write the adversarial test plan**: injections, exfiltration, tool abuse, edge cases, built into the evaluation set.
9. **Present the residual risks** to those who can accept them, with their justification and their review date.

## Deliverable

The [Risk analysis and guardrails](/templates/analyse-risques-agent): threat model, scoring scales, risk register, regulatory qualification, adversarial test plan, accepted residual risks, review. Supplemented by the [Security and compliance checklist](/templates/checklist-securite-conformite).

## Quality criteria

- Every threat surface is examined, including injection through content the agent reads.
- Every risk is scored before and after guardrails.
- Every major risk is covered by at least two independent layers.
- Every guardrail points to a technical measure and a test ([ARC-07](/standards#ARC-07)).
- The adversarial tests are in the evaluation set ([SEC-03](/standards#SEC-03)).
- Every residual risk has a named acceptor and a review date.
- The analysis complies with [SEC-01](/standards#SEC-01), [AGT-05](/standards#AGT-05), [AGT-06](/standards#AGT-06) and [AGT-08](/standards#AGT-08).

## Guardrails

- Accepting a residual risk belongs to the client: the business owner for business risk, the CISO for security. The FDE does not accept it on their behalf.
- The regulatory qualification is proposed; it is settled by the client's legal team and DPO.
- Do not describe the details of an unfixed vulnerability in a widely circulated document.
- Run no adversarial test on a production environment without written authorisation.

## Connections

- **Upstream**: [Specify an agent](/skills/specifier-agent).
- **Downstream**: [Define the test strategy](/skills/definir-strategie-tests), [Run the technical tests](/skills/tester-technique), [Write an agent's system prompt](/skills/ecrire-system-prompt).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Agent security](/frameworks/securite-agents), [Guardrails: defence in depth](/frameworks/garde-fous), [EU AI Act: qualifying a use case](/frameworks/eu-ai-act), [NIST AI RMF and ISO/IEC 42001](/frameworks/nist-ai-rmf), [Responsible AI: from principles to requirements](/frameworks/ia-responsable), [AI and agent governance](/frameworks/gouvernance-ia).
