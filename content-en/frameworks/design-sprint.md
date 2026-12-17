---
id: "design-sprint"
titre: "Design sprint"
resume: "Five stages in four or five days (understand, diverge, decide, prototype, test) to design a target process or an agent and put it in front of real users before investing in building it."
origine: "Google Ventures"
---

## In short

The design sprint, formalised at Google Ventures, answers a critical design question in five days: understand, produce solutions, choose one, prototype it, test it with real users. It replaces weeks of debate with observed evidence.

For an FDE, it is a way to design a target process with the business rather than for it, and to test the interaction between human and agent before writing production code. It proves neither the agent's reliability nor the value: that is the job of the evaluations and the pilot.

## When to use it

- In [Reinvent](/methode/reinventer), when several target process options are in conflict and the debate is going round in circles.
- At the start of [Build](/methode/construire), to test the human workstation before launching the agent prototype.
- When operator buy-in is uncertain: having them take part and test beats a presentation.

It is out of proportion for a question already settled, a local improvement or a purely technical topic, and impossible without an available decision-maker and real users.

## How to apply it

| Stage | Objective | End-of-day deliverable |
| --- | --- | --- |
| 1. Understand | Set the expected outcome, map the journey, listen to the experts | Long-term goal, sprint questions, target step |
| 2. Diverge | Each participant sketches a complete solution on their own | Individual, anonymous sketches |
| 3. Decide | Choose, without endless debate | Chosen solution, frame-by-frame storyboard |
| 4. Prototype | Build a realistic façade, just enough to be tested | Prototype, test script |
| 5. Test | Five one-to-one interviews with real users | Findings per sprint question, decision on next steps |

1. **Prepare**: one sprint question, a decision-maker in the room, five to seven participants (business, operators, experts, engineering), five testers recruited in advance, real anonymised cases.
2. **Adapt the prototype to an agent.** Three options, from the lightest to the most realistic: an agent simulated by a human behind the screen, model outputs prepared on the test cases, a first prompt wired to read-only data. The prototype tests how work is shared between human and agent, not the quality of the model.
3. **Test on real cases**: watch what the user does, not what they say they prefer.
4. **Decide what comes next**: build, retest, or drop the option.
5. **Compress to four days** once the team is experienced, by merging diverge and decide.

## Example

In W11 at Voxalis, the team was undecided about the assisted lane (45% of tickets): should the agent present a single diagnosis with a proposed action, or several ranked hypotheses for the advisor to choose between?

- **Participants**: Sophie Lambert (decision-maker), Nadia Cherif, two advisors and two tier-2 experts from the Nantes site, the seconded IT architect; Hugo facilitates, Léo prototypes.
- **Prototype**: a mock-up of the advisor's supervision console, fed with outputs prepared on 10 real historical tickets, two of them traps.
- **Test**: five Nantes advisors not involved in the sprint.

Result: with several ranked hypotheses, the testers were slower and two out of five got a trap wrong. With a single diagnosis, its evidence and a “challenge” button, they decided faster and spotted the traps thanks to the evidence. This option was written into the [target process](/templates/processus-cible-ai-native). It was then measured where a sprint cannot: diagnosis accuracy on the golden set of 600 cases (threshold ≥ 90%), then an 8-week pilot on 9,400 tickets.

## Pitfalls to avoid

- **A sprint without a decision-maker.** The chosen solution is reopened the following week. Countermeasure: no sprint if the decision-maker is not available.
- **Testing with colleagues.** Countermeasure: five real users, recruited in advance.
- **Mistaking the test for an evaluation.** Ten cases show usage, not reliability. Countermeasure: refer every quality question to the [evaluation plan](/templates/plan-evaluation).
- **Prototyping the model instead of the interaction.** Countermeasure: simulate the agent, prototype what the human sees and decides.

## Going further

- Templates: [ideation workshop](/templates/atelier-ideation), [AI-Native target process](/templates/processus-cible-ai-native)
- Frameworks: [zero-based reinvention](/frameworks/reinvention-zero-base), [human-agent collaboration](/frameworks/collaboration-humain-agent), [from POC to production](/frameworks/poc-pilote-production)
- Tool: [process redesign](/outils/redesign-processus)
- Guide: [running an ideation workshop](/guides/animer-atelier-ideation)
- Reference: Jake Knapp, John Zeratsky and Braden Kowitz, “Sprint” (2016).
