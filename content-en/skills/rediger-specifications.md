---
id: "rediger-specifications"
titre: "Write the specifications"
description: "Writes, segment by segment, the specifications of a target process: outcome, business rules, decision rights, data, exceptions and testable acceptance criteria, until the segment is declared ready to build. Use when the target is validated by the business, before the detailed architecture and development."
entrees: ["Validated target process and human-agent matrix", "Business rules and real examples supplied by the experts", "Questions from the FDE Build"]
sorties: ["Signed design card per segment", "Testable acceptance criteria", "Set of real examples for the golden set"]
---

## Mission

Tell Build, without ambiguity, what each segment of the process must produce and under which rules. The skill helps the FDE Design write the specifications and declare a segment ready to build. A business rule left implicit will be guessed by a developer or by a model: it must be written down by the business.

## When to use it

- The target is validated at gate G3 and must be split into buildable segments.
- Build raises a question the specifications do not answer.
- A business rule changes: the card is updated before the code.

Do not use it to describe the technical solution: the specifications say what and under which rules, not how. The detailed design of an agent belongs to [Specify an agent](/skills/specifier-agent).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The target process and the human-agent matrix | Yes | Go back through designing the target process. |
| The business experts who hold the rules | Yes | Have the process owner second them. |
| At least ten real cases per segment, including difficult ones | Yes | Collect them before writing the criteria. |
| The procedures and reference documents in force | No | Reconstruct the rules in interviews, with the source noted. |
| The FDE Build's open questions | No | Ask for them before declaring the segment ready. |

## Procedure

1. **Split the target into segments.** A segment produces a verifiable outcome and can be built and tested on its own. Order them: the one that crosses the whole flow on a narrow case goes first.
2. **Write the segment's expected outcome** and the indicator it moves, with its baseline.
3. **Keep the rules register.** One rule per line: statement, source, example, owner. Distinguish firm rules, rules with a tolerance, and assessments left to judgement. A rule without a source is a question for the business.
4. **Set the decision rights.** For each decision in the segment: who decides (agent, human, human on the agent's proposal), within which limits of amount or case type, and who approves.
5. **Describe the data**: what comes in, what goes out, where it comes from, what must be traced to reconstruct a decision.
6. **Write the exceptions and the time limits**: out-of-scope cases, missing data, disagreement, time limit exceeded, and the human takeover point.
7. **Write the acceptance criteria** with the business, in testable form: “given this case, the expected outcome is…”. Cover the nominal path, the limits, the errors and the legitimate refusals.
8. **Attach the examples.** At least ten real cases, with the outcome an expert expects: they seed the golden set.
9. **Apply the definition of ready**: problem and indicator written, examples supplied, testable criteria, sourced rules, access obtained or dated, Build's questions answered, card signed.

## Deliverable

One [Agentic Process Design Card](/templates/fiche-conception-processus-agentique) per segment: expected outcome, indicators and acceptance criteria, flow, rules register, decision rights and approvals, time limits and exceptions, data and digital thread, ready for build.

## Quality criteria

- Every rule has a source and an example.
- Every acceptance criterion can be checked with a yes or a no on a case.
- The decision rights cover every decision in the segment, limits included.
- Every exception has a handling and a human takeover point.
- At least ten real cases are attached, difficult cases included.
- The card is signed by the process owner, Design and Build.

## Guardrails

- Business rules belong to the business: the skill gathers and words them, it invents none. Anything missing becomes a question, not an assumption.
- The FDE Build co-signs the acceptance criteria: a criterion they cannot test is rewritten.
- Real cases are anonymised before they leave their source system.
- A rule change after signature goes through a new version of the card.

## Connections

- **Upstream**: [Design the target process](/skills/concevoir-processus-cible).
- **Downstream**: [Design the functional architecture](/skills/concevoir-architecture-fonctionnelle), [Specify an agent](/skills/specifier-agent), [Define the test strategy](/skills/definir-strategie-tests), [Generate the code for an increment](/skills/generer-code).
- **Workflow**: [From target to approved design](/skills/workflows/concevoir-la-solution).
- **Resources**: [Augmented BPMN for agentic processes](/frameworks/bpmn-agentique), [Augmented RACI](/frameworks/raci-augmente), [Digital thread: data continuity and decision traceability](/frameworks/fil-numerique), [Design · Build RACI](/raci).
