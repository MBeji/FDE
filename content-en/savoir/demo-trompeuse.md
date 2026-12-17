---
id: "demo-trompeuse"
titre: "The misleading demo"
resume: "A demonstration on an ideal path, prepared and replayed, that wins over the committee and hides how the system really behaves on the production flow."
secteur: ""
---

## Symptoms

- The demo always follows the same scenario, chosen because it works. Failing cases are never shown.
- The demo data is clean, complete and recent; the real flow contains badly filled-in tickets, multi-site customers, contradictory information.
- The tools are mocked or the responses from upstream systems are frozen.
- Nobody can state the success rate on a representative sample, only that “it works”.
- The committee reacts to how smooth the conversation looks, not to the numbers.
- A demo has been “rehearsed” several times because it failed now and then.

## Why it happens

- **A model-based system almost always gets the nominal case right.** The difficulty lies in the tail of the distribution: rare cases, incomplete data, adversarial inputs.
- **The demo is the only visible deliverable** of a build phase. The team is judged on it.
- **There is no evaluation set**, so there is no other evidence to show.
- **Non-determinism is underestimated.** A path that succeeded once says nothing about the variance.

## Consequences

The sponsor commits to a rollout schedule on the strength of an impression. The first contact with the real flow sends quality down, and trust with it. The team spends the pilot firefighting instead of learning. Worse: an autonomy decision (acting alone, writing to IT systems, talking to the customer) is taken on the basis of a demo.

## How to get out of it

1. **Replace the demo with an evaluation report** on a representative sample: success rate by category, typical errors, escalation cases ([evaluation report](/templates/rapport-evaluation)).
2. **Show failures to the committee**, selected and explained, with what is being done about each.
3. **Replay on real data** in [shadow mode](/savoir/mode-fantome): the system processes the real flow without acting, and its proposals are compared with human decisions.
4. **Revisit the schedule commitments** made on the basis of the demo.

## How to avoid it

- Build the [golden set from day one](/savoir/golden-set-jour-1). At Voxalis: 600 historical cases annotated by the tier-2 experts and 120 adversarial cases, ready before the first line of prompt.
- Present every demonstration with its numbers: “3.8% qualification error on 9,400 tickets” is worth more than a smooth walkthrough.
- Have the business pick the demo case at random, from the day's flow.
- Set gate criteria before building (qualification accuracy ≥ 95%, zero inappropriate actions on the adversarial set) in the [evaluation plan](/templates/plan-evaluation).
- Never widen autonomy on the strength of a demo: [autonomy is earned on evidence](/savoir/autonomie-progressive).

See also: [shipping without evals](/savoir/livrer-sans-evals), [agent evaluation](/frameworks/evaluation-agents), [building the evals](/guides/construire-les-evals).
