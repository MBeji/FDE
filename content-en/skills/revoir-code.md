---
id: "revoir-code"
titre: "Run a code review"
description: "Runs the review of a pull request: intent, correctness, security, tests, readability, compliance with the standards, plus the points specific to agent code (prompts, tools, guardrails, bounds). Returns ranked, reasoned comments. Use before any merge into the main branch, in support of the human reviewer."
entrees: ["Pull request and its description", "Design card and acceptance criteria", "Repository conventions and applicable standards"]
sorties: ["Ranked, reasoned review comments", "Verdict: approve, fix, reject"]
---

## Mission

Find what would break in production before it gets there, and leave the code clearer than you found it. The skill guides the review of a pull request and prepares the reviewer's verdict. A useful review says few things, true ones, and says why.

## When to use it

- A pull request is open, from a human or from an agent.
- The author wants a first look before asking their peer.

Do not use it to review your own work as if it were a review: authors do not approve themselves. To check a whole system against the reference, use [Apply the engineering standards](/skills/appliquer-standards).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The full diff and its description | Yes | Ask for the description: no intent, no review. |
| The design card or the originating ticket | Yes | Ask what the change must achieve. |
| The surrounding code and its tests | Yes | Read the calling files before commenting. |
| The pipeline result: tests, analysis, evals | No | Run it or ask for it; do not approve on a red pipeline. |

## Procedure

1. **Understand the intent.** Read the description and the specification. If the change does something other than what it claims, say so first.
2. **Judge the size.** A request that mixes several purposes or exceeds what can be seriously reviewed is sent back to be split.
3. **Check correctness first.** Follow the nominal path, then the edges: empty value, duplicate, failure of an external call, replay, concurrency. Look for what is not in the diff and should have been: a caller not adapted, a forgotten migration.
4. **Check the tests.** Do they cover the acceptance criteria and the error paths? A test that cannot fail proves nothing.
5. **Look at security**: inputs validated server-side, authorisation on every call, no secret, no personal data in the logs, new dependencies justified.
6. **For agent code**, also check: the prompt and the tools are versioned and the evals have run; every tool that writes has its approval rule and its idempotency; model outputs are validated before use; execution is bounded; external content cannot trigger an action on its own.
7. **Look at readability and design**: naming, duplication, needless complexity, consistency with the rest of the repository.
8. **Rank each comment**: blocking (bug, vulnerability, regression), to fix (real, non-critical defect), suggestion (optional improvement). Each comment states the problem, the case that triggers it and a lead.
9. **Give the verdict**: approve, approve after fixes, reject, with the three most important points first.

## Deliverable

1. A one-line verdict and its three main reasons.
2. The comments, attached to lines, ranked blocking, to fix or suggestion.
3. What was checked and what was not.

## Quality criteria

- Every blocking comment describes a concrete case that produces the defect.
- No style preference is presented as a defect: the repository's formatter is authoritative.
- Suggestions are few and clearly optional.
- The review says what it could not check.
- Agent-specific checks are done as soon as a prompt or a tool is touched ([AGT-03](/standards#AGT-03), [AGT-06](/standards#AGT-06), [AGT-07](/standards#AGT-07)).

## Guardrails

- Final approval is given by a human peer other than the author ([LOG-01](/standards#LOG-01)); a review done by an agent informs it, it does not replace it.
- The author of a change does not deploy it to production alone ([OPS-06](/standards#OPS-06)).
- Do not approve what you have not understood: ask.
- Report a security vulnerability through the designated channel, not in a public comment if the repository is widely open.
- Criticise the code, never its author.

## Connections

- **Upstream**: [Generate the code for an increment](/skills/generer-code).
- **Downstream**: [Guarantee non-regression](/skills/tester-non-regression), then merge.
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Engineering standards](/standards), [Agent security](/frameworks/securite-agents), [Guardrails: defence in depth](/frameworks/garde-fous).
