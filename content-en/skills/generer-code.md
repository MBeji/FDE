---
id: "generer-code"
titre: "Generate the code for an increment"
description: "Generates the code for an increment from the specifications and the architecture: reading the repository's conventions, plan before code, small tested changes, verification by execution and a described pull request. Use to build a vertical slice or a change, in the client's repository."
entrees: ["Segment design card and acceptance criteria", "Architecture document and decisions", "Code repository and its conventions"]
sorties: ["Pull request with code and tests", "Description of the change and points to review"]
---

## Mission

Produce an increment that works, reads well and can be reviewed quickly. The skill guides a development agent, under the FDE Build's responsibility, from the specification to the pull request. Code generated fast and poorly verified costs more to review than to write: the value lies in the proof that it does what is specified.

## When to use it

- A segment is declared ready to build.
- A change or a fix has been decided and logged.

Do not use it without acceptance criteria: go back through [Write the specifications](/skills/rediger-specifications). An agent's prompt is written with [Write an agent's system prompt](/skills/ecrire-system-prompt); connecting to a client system with [Integrate with the client's information system](/skills/integrer-au-si).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The design card and its acceptance criteria | Yes | Stop and ask. |
| Access to the repository and to an environment to run in | Yes | Stop: code that has not been run is not delivered. |
| The repository's conventions: structure, style, tests, contribution guide | Yes | Infer them from the existing code and have them confirmed. |
| The architecture document and the written decisions | No | Ask the FDE Build before any structural choice. |

## Procedure

1. **Read before writing.** Go through the repository structure, the getting-started guide, the conventions, a neighbouring module and its tests. Run the test suite: it must pass before any change.
2. **Restate the increment**: what must work at the end, on which cases, and what is not part of it.
3. **Write the plan.** Files touched, order of changes, tests to add. A plan that goes beyond ten or so files is split into several pull requests.
4. **Aim for the vertical slice.** Take a narrow case through the whole system rather than finishing one layer: input, processing, effect, trace.
5. **Write the tests with the code.** One test per acceptance criterion, plus the error paths. The test fails first, then passes.
6. **Code in the repository's style.** Reuse what exists, keep deterministic logic out of model calls, handle errors explicitly: a timeout on every external call, bounded retries.
7. **Introduce nothing without a reason.** No new dependency without a written justification and a pinned version. No secret in the code, the logs or the prompts.
8. **Verify by running.** Run the tests, the formatter and static analysis. Run the increment on the real cases attached to the specifications. Review your own diff and remove what is not needed.
9. **Open the pull request**: what changes and why, how it was verified, what is not covered, where the reviewer must look closely.

## Deliverable

A pull request containing:

1. The increment's code, limited to its purpose.
2. The tests matching the acceptance criteria and the error paths.
3. The documentation affected, updated in the same pull request.
4. A description: purpose, link to the design card, checks performed and their results, known limits, points of attention.

## Quality criteria

- The test suite passes, and every acceptance criterion has its test ([LOG-03](/standards#LOG-03)).
- Formatter and static analysis pass with no added exception ([LOG-07](/standards#LOG-07)).
- No undeclared or unpinned dependency ([LOG-05](/standards#LOG-05)).
- Errors and external calls are handled explicitly ([LOG-06](/standards#LOG-06)).
- No secret in the repository ([OPS-01](/standards#OPS-01)).
- The description says what was run, and what was not.

## Guardrails

- The code is reviewed and approved by a human peer before reaching the main branch ([LOG-01](/standards#LOG-01)): the agent does not merge its own work.
- The code lives in the client's repository, under its access rules ([LOG-02](/standards#LOG-02)).
- Never declare “tested” what has not been run; never disable a test to make the suite pass.
- No production data in tests or examples.
- A business rule missing from the specifications is a question for the FDE Design, not an assumption in the code.

## Connections

- **Upstream**: [Write the specifications](/skills/rediger-specifications), [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Downstream**: [Apply the engineering standards](/skills/appliquer-standards), [Run a code review](/skills/revoir-code).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [The vertical slice](/savoir/tranche-verticale), [Tools before prompts](/savoir/outils-avant-prompts), [Eval-driven development](/frameworks/eval-driven-development), [Engineering standards](/standards).
