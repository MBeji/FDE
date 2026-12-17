---
id: "livrer-sans-evals"
titre: "Shipping without evals"
resume: "Judging quality “by eye” on a few examples. Without measurement, every fix breaks something else, every debate turns into anecdote and nobody can decide to widen autonomy."
secteur: ""
---

## Symptoms

- The acceptance criterion is “looks good”, on five to ten examples, always the same ones, chosen by the team.
- Nobody can answer two questions: what is the error rate? Is this version better than the previous one?
- Every prompt fix breaks another case, and it is the users who find out.
- Changing the model version is dreaded, so it is put off.
- In committee, quality is argued with anecdotes: one bad example against a good one.
- No threshold conditions the go-live.

## Why it happens

- **The first outputs impress.** They give a sense of safety that nothing justifies.
- **Expert time was not negotiated.** Without annotators, there is no case set.
- **Nobody knows how to define “good”.** That is the real problem: the specification is missing, and the lack of evaluation hides it.
- **Under schedule pressure**, evaluations look like a cost. They are half the product.

## Consequences

Regressions in production. Trust lost at the first visible incident, because nobody can say whether it is isolated. Autonomy blocked: no evidence to present for widening it. Transfer impossible: the client cannot evolve a system it does not know how to measure. And a model version frozen, for fear of what nobody would see.

## How to get out of it

1. **Freeze functional changes** for one to two weeks. Without that, the catch-up will never happen.
2. **Extract 50 to 100 real cases from the logs**, known failures included, and have two experts annotate them.
3. **Set three to five criteria and their thresholds** with the process owner.
4. **Automate the run and measure the version in service.** That is the baseline. Expect a nasty surprise, and present it as such in an [evaluation report](/templates/rapport-evaluation).
5. **Lay down two rules**: no change ships without replaying the set; every production incident becomes a case in the set.

## How to avoid it

- Build [the golden set from day one](/savoir/golden-set-jour-1), before the first prompt.
- Have the [evaluation plan](/templates/plan-evaluation) and its thresholds approved at gate G4.
- Write the experts' annotation time into the mission charter.
- Replay the set automatically. At Voxalis, the golden set runs every night, and a drop in score blocks deployment.
- Extend measurement into production. Every week, the Voxalis tier-2 experts review 5% of diagnoses; an alert fires below 88% accuracy.

See also: [eval-driven development](/frameworks/eval-driven-development), [agent evaluation](/frameworks/evaluation-agents), [building the evals](/guides/construire-les-evals), [the misleading demo](/savoir/demo-trompeuse).
