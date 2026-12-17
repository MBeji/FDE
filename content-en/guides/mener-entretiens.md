---
id: "mener-entretiens"
titre: "Running diagnosis interviews"
resume: "Prepare, run and synthesise an interview that brings out the actual work: verifiable facts, not opinions about AI."
duree: "9 min"
---

## The goal

Every interview produces three things: verifiable facts about the actual work, a hypothesis confirmed or weakened, a summary note written within the hour. Taken together, and cross-checked with observation and data, they give a diagnosis that nobody contests at gate G1 of the [Diagnose](/methode/diagnostiquer) phase. At [Voxalis](/guides/cas-fil-rouge): twenty-two interviews, three days of observation on the Nantes site and twelve months of tickets, in four weeks.

## Prepare (30 minutes per interview)

1. **Choose whom to see.** At least half of the interviews with the people who do the work, the rest with frontline managers, leadership and support functions (IT, finance, quality). A diagnosis built on leadership alone describes the prescribed process.
2. **Write down the hypothesis to test.** One per interview, taken from the [hypothesis tree](/templates/arbre-hypotheses): “I want to find out whether the wait between tier 1 and tier 2 comes from missing information at the moment of escalation.”
3. **Prepare five questions, not twenty.** The [interview guide](/templates/guide-entretien) is an outline, not a questionnaire.
4. **List what you want to see**: a screen, a personal file, a case in progress.
5. **Sort out the logistics.** 45 minutes, at the person's workstation, in pairs (one leads, the other takes notes), never with their line manager present.

## Open (2 minutes)

Say where you come from, what you are looking for and what will become of what they say.

> “Thank you for making the time. We are trying to understand how the work really happens, not to assess anyone. Nothing you say will be attributed to anyone. I am not here to present a tool: today, you are the expert. We have 45 minutes, and I would like you to show me one or two cases on screen.”

## Question: facts before opinions

Start with the last real case, end with views. An opinion is worth only the fact behind it.

| To get | Ask | Avoid |
| --- | --- | --- |
| The actual sequence | “Walk me through the last ticket you handled, from start to finish.” | “How does handling usually go?” |
| The evidence | “Show me. Can we open that case on screen?” | “You do use the diagnosis tool, don't you?” |
| Frequencies | “Of your last ten cases, how many went like that?” | “Does that happen often?” |
| Waits | “At what point did you wait for someone or something? For how long?” | “Does the process run smoothly?” |
| Workarounds | “What do you do that is not written in any procedure?” | “Do you follow the procedure?” |
| Expert judgement | “How can you tell a case is going to go wrong?” | “What are the decision rules?” |
| Pain points | “What wastes most of your time every day?” | “What do you expect from AI?” |

“Show me” is the highest-yield question: it brings out the six open windows, the personal spreadsheet, the colleague you call directly.

## Follow up

- **Silence.** Count to five before speaking again. What comes next is often the useful part.
- **“For example?”** after every generality.
- **“And then?”** until the case is closed.
- **“When was the last time?”** as soon as you hear “always” or “never”.
- **The quantified rephrase**: “If I understand correctly, on an access incident, you check four tools before you can escalate. Is that right?”

## Bring out the actual work

The prescribed process lives in the procedures, the actual process in what people do. Three gaps to look for in every interview:

- **Shadow tools**: personal spreadsheets, notebooks, messaging. They signal information the IT systems do not provide.
- **Informal channels**: “I call a tier-2 colleague directly”. They signal a queue nobody wants to sit in.
- **Tacit knowledge**: what the expert knows without ever having put it into words. Draw it out on a case: “What did you look at first, and why?” This is the raw material of the future agents and of the golden set.

Add observation: half a day next to an operator, stopwatch in hand, feeds the [as-is process sheet](/templates/fiche-processus-existant), the [process map](/frameworks/cartographie-processus) and the [task decomposition](/frameworks/decomposition-taches).

## Close (3 minutes)

1. “What have I not asked you that I should know?”
2. “Who else should I see?”
3. “Could you send me the file you showed me?”
4. Say what happens next: when and how the diagnosis will be presented back to the people met. Keeping that promise is the first act of adoption.

## Synthesise within the hour

After an hour, verbatims turn into impressions. The note fits on half a page.

| Section | Content |
| --- | --- |
| Facts | What was seen or quantified, with the source |
| Verbatims | Two or three exact sentences, unattributed |
| Hypotheses | Confirmed, weakened, new ([problem and hypotheses](/frameworks/probleme-hypotheses)) |
| To verify | Declared figures, to be checked against the data |
| Next steps | Documents expected, people to see |

Every evening, ten minutes as a team to compare notes and adjust the next day's interviews.

## Triangulate

A finding enters the diagnosis if it rests on two sources out of three: what people say, what you observed, what the data shows.

At Voxalis, several advisors blamed the slowness of tier 2. Ticket analysis showed something else: of the 31 h of MTTR, 41% is waiting between tier 1 and tier 2, 23% manual information gathering and diagnosis across six tools, only 18% actual handling. The opinion was sincere, the problem was elsewhere: in the queue, not with the experts.

## Common mistakes

- **Closed questions.** They produce “yes” and no information. Countermeasure: open every question with “tell me”, “show me” or “how many”.
- **Selling the solution.** As soon as you describe an agent, the interviewee comments on your idea instead of describing their work. Countermeasure: no mention of a solution before the close.
- **Asking what should be automated.** You collect technology ideas, not problems. Countermeasure: start from pain points and waits.
- **The group interview in front of the manager.** Nobody describes their workarounds there. Countermeasure: one-to-one interviews, at the workstation.
- **Postponing the synthesis.** Ten unsynthesised interviews are ten lost interviews.
- **Taking a declared figure for a measurement.** Countermeasure: every interview figure stays “to verify” until triangulated.

## Checklist

- [ ] Panel set: at least half operational staff, every level of the process covered.
- [ ] One hypothesis to test and five questions written for each interview.
- [ ] Interview held at the workstation, in pairs, without the line manager.
- [ ] Frame set at the opening: purpose, non-attribution, duration.
- [ ] At least one real case shown on screen.
- [ ] No solution mentioned before the close.
- [ ] Closing questions asked, feedback session announced.
- [ ] Summary note written within the hour, declared figures marked “to verify”.
- [ ] Every diagnosis finding backed by two sources out of three.
