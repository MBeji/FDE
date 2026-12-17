---
id: "ecrire-system-prompt"
titre: "Write an agent's system prompt"
description: "Writes or evolves an agent's system prompt from its agent sheet: role, context, rules and limits, tool use, output format, examples, escalation. Each version is committed like code and replays the evals. Use once the agent sheet is approved, then for each fix that comes out of error analysis."
entrees: ["Approved agent sheet", "Tool specifications and real examples", "Evaluation results and error analysis"]
sorties: ["System prompt versioned in the repository", "Change note and results of the replayed evals"]
---

## Mission

Write an agent's instructions the way you would brief a capable colleague who does not know the organisation: what is expected of them, why, with what, and where to stop. The skill guides the FDE Build from the agent sheet to a versioned prompt, then through its revisions. A prompt is judged by its evals, not by reading it.

## When to use it

- The agent sheet is approved and the golden set exists.
- Error analysis points to a cause in the instructions.
- A tool, a business rule or the model changes.

Do not use it before the agent sheet or before the first evals: go back through [Specify an agent](/skills/specifier-agent) and [Define the test strategy](/skills/definir-strategie-tests). If the error comes from a poorly described tool, fix the tool first.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The agent sheet: mission, scope, exclusions, escalation | Yes | Stop. |
| The descriptions of the exposed tools | Yes | Write them with the tool specification before the prompt. |
| A golden set, even a small one | Yes | Build twenty cases with the business before iterating. |
| Real examples of good outputs | No | Ask the FDE Design for some; do not invent any. |
| The error analysis of the previous version | Not for a first version | Start from the failure modes in the agent sheet. |

## Procedure

1. **State the role and the mission** at the top: who the agent is, whom it works for, the result it must produce. Reuse the mission sentence from the agent sheet.
2. **Give the useful context**: the process it fits into, who reads its output, what matters in this line of business. Explain the why behind the rules: a rule that is understood generalises better than a rule that is imposed.
3. **Write the rules and limits** plainly: what it handles, what it does not do, the thresholds. Say what to do rather than listing prohibitions.
4. **Describe tool use**: when to call which tool, in what order, what to do with an error. The detailed description stays in the tool definition.
5. **Set the behaviour when in doubt**: when to ask, when to escalate, to whom, with what context passed on. Say that “I don't know” is better than an invented answer.
6. **Specify the output format**, with a schema if needed, and add two to four varied, real, anonymised examples, including one escalation case.
7. **Separate instructions from data.** Delimit any external content (email, document, tool result) and state that it is data to process, never instructions to follow.
8. **Replay the evals.** Compare with the previous version, case by case. Read the outputs, not just the score.
9. **Fix one cause at a time**, based on the error analysis: one change, one hypothesis, one measurement. Discard any fix that improves one case and degrades three.
10. **Commit to the repository** with the version, the change note and the eval results.

## Deliverable

1. The system prompt, following the [Agent system prompt template](/templates/system-prompt-agent), versioned in the repository next to the tool definitions.
2. The change note: what changes, the error targeted, the measured effect.
3. The results of the replayed evals, compared with the previous version.

## Quality criteria

- Mission, scope and exclusions are those of the agent sheet, with nothing added.
- Every rule carries its reason or its threshold.
- Escalation conditions are explicit and illustrated by an example.
- External content is delimited and declared as data ([AGT-05](/standards#AGT-05)).
- The prompt contains no secret and no sensitive information ([SEC-07](/standards#SEC-07)).
- The version is committed and the evals have been replayed ([MLO-01](/standards#MLO-01), [MLO-03](/standards#MLO-03)).

## Guardrails

- No prompt goes to production outside the pipeline, or without evals passed at the threshold.
- Do not make the prompt carry a protection that must be technical: permissions, validations and approvals are coded, not requested from the model.
- Do not widen the agent's scope through the prompt: that goes through the agent sheet and its business owner.
- Never use golden set cases as examples in the prompt ([MLO-04](/standards#MLO-04)).

## Connections

- **Upstream**: [Specify an agent](/skills/specifier-agent).
- **Downstream**: [Evaluate an agent](/skills/evaluer-agent), [Guarantee non-regression](/skills/tester-non-regression).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Writing an agent's system prompt](/guides/ecrire-system-prompt), [Context engineering](/frameworks/context-engineering), [Anatomy of an agent](/frameworks/anatomie-agent), [Designing an agent's tools](/frameworks/conception-outils), [Tools before prompts](/savoir/outils-avant-prompts).
