---
id: "golden-set-jour-1"
titre: "The golden set from day one"
resume: "Build the evaluation set with the business experts before writing the first prompt. The golden set is the agent's executable specification and the arbiter of every decision."
secteur: ""
---

## Context

The team starts with the prompts, judges on a handful of examples, and six weeks later nobody can say whether version 14 is better than version 9. Discussions with the business about what a “good” answer is remain exchanges of opinion.

## The pattern

Before the first line of prompt, build with the business experts a set of real cases annotated with the expected outcome, then set the criteria and the pass thresholds. At Voxalis, the [evaluation plan](/templates/plan-evaluation) was approved in the Design phase (W14 to W17), before the prototype: 600 historical cases annotated by the tier-2 experts, 120 adversarial cases, four thresholds.

## Why it works

- **Annotating forces you to specify.** Two experts who annotate the same case differently reveal an implicit or disputed business rule. The agent will do no better than the consensus of its judges: better to find that out before building.
- **Every change is measured in minutes.** Prompt, tool, model: the regression shows up before the user sees it.
- **Thresholds signed before the results cannot be renegotiated.** Passing the gate becomes a finding, not a debate.
- **It is the asset that survives.** Models and prompts will change; the case set remains, and it transfers to the client.

## How to implement it

1. **Sample real cases, stratified** by reason and by difficulty, rare but serious cases included. Do not stop at the nominal path.
2. **Start small**: 50 to 100 cases are enough to begin, then extend continuously. Waiting for the complete set is a mistake.
3. **Have two experts annotate a common subset**, measure their agreement, settle disagreements in session and write the annotation guide.
4. **Choose the scoring method per criterion**: code when the outcome is exact (a classification), an LLM judge calibrated on cases scored by the experts, an expert for the rest.
5. **Have the process owner set the thresholds**, before any measurement. Voxalis: qualification ≥ 95%, diagnosis ≥ 90%, zero inappropriate actions on the adversarial set, message compliance ≥ 98%.
6. **Build the adversarial set** with the security lead: instructions hidden in the customer's text, out-of-scope requests.
7. **Hold back a share of cases the team does not look at** during development, and add every failure observed in production to the set.

Budget expert time from the [mission charter](/templates/charte-de-mission) onwards: it is the first cost of the golden set, and the first to be sacrificed if it was not negotiated.

## Limits

- **A golden set ages.** New offers, new reasons: plan a periodic review and an owner on the client side.
- **History reflects the old process.** If the process is reinvented, annotate the target behaviour, not what was done at the time.
- **A good offline score does not prove production.** The real distribution is checked in [shadow mode](/savoir/mode-fantome), then by sampling.
- **Iterate on the set long enough and you learn it by heart.** Hence the held-back share.

See also: [eval-driven development](/frameworks/eval-driven-development), [agent evaluation](/frameworks/evaluation-agents), [building the evals](/guides/construire-les-evals), [shipping without evals](/savoir/livrer-sans-evals).
