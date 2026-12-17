---
id: "creer-skill"
titre: "Create or update a skill"
description: "Creates a new skill or updates an existing skill in the library, in the required format: classification, eight sections, history, validation and pull request. Use when an activity keeps coming up on missions with no skill to carry it, when a skill has proved wrong or incomplete in the field, or when a skill is due for revision."
entrees: ["Activity to cover or skill to fix, with the field finding", "Real example of the expected deliverable", "Taxonomy and neighbouring skills in the library"]
sorties: ["Valid SKILL.md and CHANGELOG.md", "Pull request ready for the owner's review"]
---

## Mission

Turn know-how into a skill that an agent can execute without its author, and bring it into the library through the validation path. A badly classified skill will not be found; a vague skill will be executed wrongly. This skill guarantees the format, the classification and the history, and prepares the owner's review.

## When to use it

- An activity keeps coming back from one mission to the next and no skill covers it.
- A skill has produced a bad result: missing step, wrong criterion, absent guardrail.
- A skill is flagged “to be revised”, or a template, framework or standard it cites has changed.
- A skill must be deprecated in favour of another.

Do not create a skill for knowledge that is not executed: a lessons learned or a pattern belongs to [Capture lessons learned](/skills/capitaliser-rex). Do not duplicate: if a neighbouring skill covers 80% of the need, update it.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The activity to cover, or the skill to fix and the finding behind it | Yes | Stop: a skill with no real case is an assumption. |
| A real, anonymised example of the expected deliverable | Yes for a new skill | Ask the FDE who carried out the activity. |
| `skills/README.md` and `skills/taxonomie.json` | Yes | Read them in the repository: they are authoritative. |
| The neighbouring skills of the same stage | Yes | List them through the library's catalogue or search. |
| The likely owner | No | Use the owner of the skills of the same stage. |

## Procedure

1. **Look for what exists.** Query the library about the activity. Decide: creation, update of a neighbouring skill, or nothing to do. Record the skills examined.
2. **Place the skill.** Choose the stage and the sub-process in the taxonomy, then the role (design, build, binome), the domain, the phases, the technologies and the use cases. If no sub-process fits, propose adding one to the taxonomy in the same pull request.
3. **Name it.** A verb in the infinitive and its object, in lower case with hyphens, 64 characters at most: `qualifier-opportunite`. The name never changes once published.
4. **Write the description.** What the skill does and when to use it, naming the triggers: it is the only text an agent reads before loading it. Test it: read on its own, does it let you choose this skill over its neighbour?
5. **Write the eight sections**, in the required order. Start from the real deliverable to write the procedure: each step starting with a verb, with its result, its decision criteria and the cases where it goes wrong. Name in the guardrails who validates what.
6. **Declare the inputs, the outputs and the prerequisites** in the front matter. Check that each input is the output of an upstream skill or data the user provides.
7. **Link.** Upstream and downstream skills, the portal's templates, frameworks, guides and standards, as absolute paths. Link only to pages that exist.
8. **Version it.** Creation: `1.0.0`. Update: patch, minor or major according to the README rule, with a dated entry at the top of `CHANGELOG.md` saying what changes and why. A major version lists the workflows to review.
9. **Validate.** Run `npm run content` until there are zero errors, then `npm run skills:versions`.
10. **Test it.** Execute the skill on the original real case, with no context other than its inputs. Fix what was missing.
11. **Submit.** Open the pull request with the status `en-revue`, with the test case and its result. The owner reviews the substance; the status moves to `publie` in the same pull request, after their approval.

## Deliverable

A pull request containing:

1. `skills/<stage>/<name>/SKILL.md`, compliant with the format.
2. `skills/<stage>/<name>/CHANGELOG.md`, with the version entry.
3. The test case: inputs provided, deliverable obtained, gaps fixed.
4. If needed: the change to `taxonomie.json` and to the affected workflows.

## Quality criteria

- Validation passes with no error or warning on the skill.
- The description names at least one concrete trigger and distinguishes the skill from its neighbours.
- Every step of the procedure can be executed by an agent that does not have the author's context.
- Every commitment (decision, price, go-live, message to the client) names the person who validates it.
- The skill has been executed on a real case, and the result is attached.
- No client, person or product name; no unsourced figure.

## Guardrails

- An agent does not publish a skill: it prepares the pull request, a human owner approves and merges it.
- Never put a client's confidential information into a skill; anonymise the example before using it.
- Do not change the meaning of a published skill under cover of a patch: a breaking change is a major version, announced.
- Do not delete a skill: deprecate it, with `remplace-par` when a successor exists.
- `client` distribution only for a skill useful to the team that will run the system, and with no commercial element.

## Connections

- **Upstream**: [Capture lessons learned](/skills/capitaliser-rex), which reveals the skills to create or fix.
- **Downstream**: review by the owner, then publication through the merge.
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client), whose capitalisation step revises the skills used.
- **Resources**: [Governance of the library](/skills/gouvernance), [Capitalising: turning field work into shared knowledge](/guides/capitaliser).
