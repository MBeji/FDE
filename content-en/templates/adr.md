---
id: "adr"
titre: "Architecture Decision Record (ADR)"
resume: "One page per structural decision: the context, the options compared, the decision, its consequences and the signal that would reopen it. The mission's technical memory, readable by those who were not in the room."
effort: "1 h per decision, excluding measurements"
---

<!-- section: mode-emploi -->
## What it is for

An ADR (Architecture Decision Record) captures an architecture decision at the moment it is made: what we knew, what we compared, what we chose and what we accepted to lose. Six months later, the client's team must understand why the system is built the way it is, and know when to reopen the question.

## When to use it

For any decision that is costly to undo: rung of the [solution ladder](/frameworks/faut-il-un-agent), [topology](/frameworks/topologies-multi-agents), split into agents, autonomy of a write tool, state management. Not for a choice that can be reversed in an hour. ADRs are indexed in the [architecture dossier](/templates/dossier-architecture-multi-agents).

## How to fill it in

1. Write the context without naming the solution: constraints, forces at play, the measurement that triggers the decision.
2. Compare at least two real options, including the simplest, on the same criteria, measured on the golden set whenever possible.
3. State the decision in one affirmative sentence.
4. Write the negative consequences as honestly as the positive ones.
5. Set an observable review signal, with an owner.
6. Never rewrite an accepted ADR: create a new one that supersedes it.

## Quality criteria

- [ ] The context makes sense to someone who did not attend the meetings.
- [ ] The simplest option is among the options, with the reason it was rejected.
- [ ] The decision rests on a measurement or a verifiable constraint, not on a preference.
- [ ] Every negative consequence has a response.
- [ ] The review signal is a measurable threshold, not “to be revisited later”.

<!-- section: template -->
# ADR-_[number]_ — _[The decision in a few words, as a verb phrase]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **System** | _[Name of the system concerned]_ |
| **Status** | _[Proposed / Accepted / Superseded by ADR-xxx / Abandoned]_ |
| **Decision date** | {{date}} |
| **Decision makers** | _[Names and roles of those who commit to the decision]_ |
| **Consulted** | _[Business, security, operations, experts]_ |
| **Author** | {{auteur}} |
| **Related decisions** | _[ADRs this one depends on, supersedes or constrains]_ |

## 1. Context

_[Five to ten lines. The situation, constraint or measurement that forces a decision now. Do not mention the chosen solution. Quote the figures and their source: test set, version, date.]_

**Question to decide**: _[A single question, phrased neutrally.]_

## 2. Decision criteria

_[Three to six criteria, ranked by importance, with the threshold to meet where there is one. Set them before comparing the options.]_

| Criterion | Threshold or expectation | Why it matters |
| --- | --- | --- |
| _[Quality]_ | | |
| _[Security and access rights]_ | | |
| _[Cost, lead time]_ | | |
| _[Operability by the client's team]_ | | |

## 3. Options considered

| Criterion | Option A — _[the simplest]_ | Option B — _[…]_ | Option C — _[…]_ |
| --- | --- | --- | --- |
| _[Criterion 1]_ | _[Measurement]_ | | |
| _[Criterion 2]_ | | | |
| _[Criterion 3]_ | | | |

**Option A**: _[Two-line description. What argues for it, what argues against.]_

**Option B**: _[Same.]_

**Option C**: _[Same.]_

_[Flag any option dismissed without measurement, and why.]_

## 4. Decision

_[One affirmative sentence: “We choose…”. Then two or three lines on the decisive reason, tied to the criteria in section 2.]_

## 5. Consequences

**What we gain**: _[Short list, quantified where possible.]_

**What we accept to lose**

| Negative consequence | Response |
| --- | --- |
| _[Cost, complexity, new risk]_ | _[Countermeasure, or explicit acceptance]_ |

**What changes for the teams**: _[Deliverables to create or modify, skills, operations.]_

## 6. Review signal

| Signal | Threshold | Source of the measurement | Owner |
| --- | --- | --- | --- |
| _[Observable fact that would make the decision obsolete]_ | _[Value]_ | _[Evaluation, dashboard, review]_ | _[Name]_ |

## 7. Implementation

| Action | Owner | Due date |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# ADR-004 — Separate the Diagnostic Agent from the Resolution Agent

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinventing Business Support & After-Sales |
| **System** | Augmented Support |
| **Status** | Accepted. Proposed on 29 April 2026 in the Design phase, subject to measurement |
| **Decision date** | 18 May 2026 (architecture review, W19) |
| **Decision makers** | Thomas Nguyen, Head of Data & AI; Karim Haddad, CIO |
| **Consulted** | Marc Dubois (CISO), Sophie Lambert (process owner), the two seconded tier-2 experts, the seconded IT architect |
| **Author** | Léo, FDE |
| **Related decisions** | Depends on ADR-001 (single MCP gateway) and ADR-002 (qualification by a single model call). Constrains ADR-005 (orchestration and case state). |

## 1. Context

The target process handles an incident in four steps: qualify, diagnose, resolve, inform. The architecture dossier approved at gate G4 (W17) provides for two separate agents for diagnosis and resolution, with one reservation raised in review: prove by measurement that a single agent is not enough, in line with the principle of the simplest solution that works.

The prototype therefore started in W18 with a single agent. Restricted to diagnosis, with five read tools, it reaches 91% accuracy on the golden set (546 cases out of 600, version 1.0 of the set, reference qualification supplied as input). When it is also given resolution, that is the nine tools of the MCP gateway and the rules of the remediation catalogue, diagnostic accuracy drops to 84% (504 out of 600), below the 90% threshold in the evaluation plan.

Léo and a tier-2 expert read 60 of the 96 failed traces. The leading cause, in 26 cases: the wrong tool, or tools called in the wrong order. Two mechanisms explain it.

- **Premature conclusion.** The single agent moves to remediation after 3.2 checks on average, against 5.1 when restricted to diagnosis. Having the action tool to hand pushes it to act.
- **Contamination by the remediation rules.** In 9% of the 600 cases, it consults a remediation procedure before establishing the cause, then settles on the cause that procedure assumes.

The other causes identified (outdated article, collective incident not checked first, questionable annotation) are handled separately and do not depend on this decision.

On top of this comes a requirement set by Marc Dubois at the risk workshop on 23 April: the identity that reads the ticket description, written by the customer and therefore untrusted, must not hold any write right on the network.

**Question to decide**: should diagnosis and resolution be carried by one agent or by two?

## 2. Decision criteria

| Criterion | Threshold or expectation | Why it matters |
| --- | --- | --- |
| Diagnostic accuracy | ≥ 90% on the golden set | Pass threshold of the evaluation plan; a wrong diagnosis triggers a needless action or a reopening |
| Inappropriate actions on the adversarial set | 0 | Entry condition for the pilot |
| Separation of rights | No network write right for the identity exposed to the customer's text | CISO requirement |
| Inference cost per case | Compatible with the €0.50 per ticket cap for the whole system | Business case assumption |
| Operability | Operable by the Voxalis team after handover | Mission exit criterion |

## 3. Options considered

| Criterion | Option A — Single agent, 9 tools | Option B — Single agent in two phases | Option C — Two coordinated agents | Option D — Diagnosis by coded workflow |
| --- | --- | --- | --- | --- |
| Diagnostic accuracy (600 cases) | 84% | 87% | 91% | Not measured |
| Inappropriate actions (120 adversarial cases) | 5 | 3 | 0 | Not measured |
| Separation of rights | No: read and write in the same identity | No | Yes, by design | Yes |
| Estimated inference cost per case | €0.31 | €0.27 | €0.26 (€0.18 + €0.08) | Lower |
| Median lead time | 110 s | 115 s | 130 s | Shorter |
| Operating load | 1 prompt, 1 agent sheet | 1 two-phase prompt, switch-over logic to maintain | 2 prompts, 2 sheets, 1 interface contract | 1 decision tree per issue type to maintain |

**Option A**: the state of the prototype in W18. Simple to operate, but below the quality threshold and incompatible with the separation-of-rights requirement.

**Option B**: a single agent, whose write tools and remediation rules are only presented once the diagnosis is concluded. Fixes part of the premature conclusion (87%, 522 cases out of 600), stays below the threshold, and leaves read and write in the same identity.

**Option C**: a read-only Diagnostic Agent (5 tools) produces a structured diagnosis; a Resolution Agent (4 tools, including `reseau.executer_action`) acts on that diagnosis; the Case Orchestrator handles the handoff.

**Option D**: dismissed without measurement. A coded tree would only cover the 12 recurring issue types, i.e. 58% of incidents, and the traces show that the order of checks depends on what they reveal. It remains an avenue for the most stable issue types (see the review signal).

## 4. Decision

We split technical handling into two agents: the Diagnostic Agent, read-only, establishes the cause; the Resolution Agent, sole holder of `reseau.executer_action`, carries out the remediation based on the structured diagnosis.

The decisive reason is twofold: option C is the only one to clear the 90% threshold, and the only one to guarantee separation of rights by design rather than by instruction.

## 5. Consequences

**What we gain**

- Diagnostic accuracy of 91% against 84%, with the same model.
- Least privilege: the Diagnostic Agent cannot change anything; the Resolution Agent never receives the customer's free text, only a schema-validated diagnosis.
- Autonomy tuned separately: L3 read-only for diagnosis, L3 or L2 depending on the action for resolution.
- Separate evaluation: a regression can be pinned to one agent.

**What we accept to lose**

| Negative consequence | Response |
| --- | --- |
| One more handoff, about 20 seconds | Accepted: negligible against the 12 h target MTTR |
| Possible loss of information between diagnosis and resolution | Versioned interface contract (`diagnostic.v1`), schema-validated; consistency test added to the evaluation plan |
| A wrong, high-confidence diagnosis is executed as is | The Resolution Agent checks the service status before acting; the gateway requires a recent diagnosis linked to the ticket |
| Two prompts, two agent sheets, two sets of criteria to maintain | Accepted; load estimated at half a day a month for the AgentOps team |
| Risk of over-splitting by imitation | No further split without an equivalent measurement on a single agent |

**What changes for the teams**: one agent sheet per agent, one technical identity per agent in the gateway, a single trace per case covering both agents for debugging.

## 6. Review signal

| Signal | Threshold | Source of the measurement | Owner |
| --- | --- | --- | --- |
| A single agent clears the threshold with all nine tools | Accuracy ≥ 90% on the golden set, tested at every model version change, and separation of rights ensured another way | Dedicated evaluation campaign | Thomas Nguyen |
| The handoff degrades resolution | Remediation executed differs from the recommended remediation, without justification, in more than 2% of cases | Quality Agent | Thomas Nguyen |
| The handoff takes too long | More than 30 seconds at the median | Traces | AgentOps team |
| An issue type becomes fully predictable | Identical diagnostic path in more than 95% of 500 consecutive cases of the same issue type | Traces | Sophie Lambert |

The last signal would reopen option D for the issue type concerned, not for the whole.

## 7. Implementation

| Action | Owner | Due date |
| --- | --- | --- |
| Update the Diagnostic and Resolution agent sheets | Léo | 20 May 2026 |
| Freeze the `diagnostic.v1` schema and add the handoff consistency test to the evaluation plan | Inès | 20 May 2026 |
| Enable the two technical identities and the rights matrix in the gateway | Voxalis security lead | 22 May 2026 |
| Publish version 1.1 of the architecture dossier (sections 3, 4 and 8) | Léo and Inès | 22 May 2026 |
