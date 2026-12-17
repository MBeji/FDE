---
id: "observation-terrain"
titre: "Field observation (Gemba)"
resume: "Go and see the real work where it happens: prepare, observe without judging, ask “show me”, record the gaps between procedure and practice, and report back to the field teams first."
origine: "Lean"
---

## In short

The Gemba, in the lean tradition, is the place where value is created: the workshop, the contact centre floor, the counter. Field observation means seeing the work there as it is done, not as the procedures describe it. The gaps between the two are the most valuable material in the diagnosis: workarounds, parallel tools, tacit knowledge.

For an FDE, it is a technical necessity: an agent designed on the official procedure fails on real practice, and the operators' implicit rules become its instructions and its test cases.

## When to use it

- In [Diagnose](/methode/diagnostiquer), systematically, after the first interviews and before mapping the process.
- When the interviews and the data tell different stories.
- Before designing an agent that takes over a human task, to capture the edge cases.

Do not replace it with a demonstration organised by management, which shows the ideal process. Never use it to assess people.

## How to apply it

1. **Prepare.** Set two or three questions drawn from the hypothesis tree. Get the site manager's agreement, inform the teams and their representatives, check with the DPO the conditions for access to calls and to screens containing customer data.
2. **Observe without judging.** Sit next to an operator and follow real cases end to end. Note the facts: duration, tools open, copy-paste, waits, interruptions.
3. **Question through action.** The questions that work: “Show me how you handle this one.”, “What do you do when information is missing?”, “What made you lose time today?”, “Who do you call when you are stuck?”.
4. **Record the gaps** between procedure and practice in a single grid.

| Step | Procedure | Observed practice | Reason given | Consequence for design |
| --- | --- | --- | --- | --- |
| _[step]_ | _[what is written]_ | _[what is done]_ | _[why]_ | _[rule, tool or test case]_ |

5. **Quantify what can be quantified**: time per step, number of tool switches per case, share of cases with a workaround, over at least twenty cases.
6. **Report back to the field teams first.** Present the findings to the team observed and its manager before any committee: they correct misinterpretations and do not discover at the steering committee what was said about their work.

## Example

At Voxalis, three days of observation on the Nantes site in W5, with Nadia Cherif's agreement, to test the hypothesis “information gathering weighs more than handling”.

| Day | Observed | Main finding |
| --- | --- | --- |
| 1 | Tier-1 advisors, call handling and written tickets | Up to six applications open for the same case, customer references re-keyed from the CRM into the installed-base inventory |
| 2 | Tier-2 experts and back office | A significant share of the cases received are incomplete; the expert chases tier 1 or the customer before starting |
| 3 | Following complete cases, immediate debrief | Experienced advisors keep their own resolution notes, because the official base is not up to date |

Three gaps changed the design. The personal notes, collected with their authors' agreement, were used to rebuild the documentation for the 12 recurring reasons, in a base where 35% of the articles were out of date. Informal calls to a well-known tier-2 expert, to bypass the queue, showed the value of a shared diagnosis. Re-keying between tools confirmed the weight of information gathering: 23% of MTTR against 18% for handling. Nadia Cherif and her team validated the debrief before the steering committee.

## Pitfalls to avoid

- **Observing only the best.** Countermeasure: ask for a panel varied in seniority and results.
- **Correcting on the spot.** Suggesting a tip changes the behaviour observed. Countermeasure: take notes, and give them back at the end of the day.
- **Betraying trust.** A workaround reported to management by name closes the field for what comes next. Countermeasure: report practices, never people.
- **Half a day to tick the box.** Countermeasure: at least twenty cases, several profiles.

## Going further

- Templates: [as-is process sheet](/templates/fiche-processus-existant), [interview guide](/templates/guide-entretien)
- Frameworks: [process mapping](/frameworks/cartographie-processus), [root cause analysis](/frameworks/analyse-causes-racines), [task decomposition](/frameworks/decomposition-taches)
- Guides: [running diagnosis interviews](/guides/mener-entretiens), [the first days](/guides/premiers-jours)
- Reference: the practice of the Gemba in the Toyota Production System and lean management.
