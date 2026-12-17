---
id: "communication-executive"
titre: "Executive communication"
resume: "Write and present so that an executive decides: the answer first, one page, headings that state the message, a sourced figure, an explicit request for a decision, and one-to-one conversations before the meeting."
origine: "Strategy consulting practice"
---

## In short

An executive has a few minutes per topic and must leave with a decision. Executive communication reverses the engineer's natural order: say what needs deciding, why, and what happens otherwise. The rest goes in the appendix.

For an FDE, this is what turns weeks of analysis into a decision. A mission that is right but badly presented loses its budget at the next gate.

## When to use it

- At every decision gate: steering committee, investment committee, AI governance committee.
- In the weekly check-in with the sponsor, in short form.
- For any bad news: delay, incident, value hypothesis revised downwards.

Do not apply it to workshops or technical reviews, where the detailed reasoning is the purpose of the session.

## How to apply it

1. **Write the answer in one sentence** before producing any slide. If it does not fit in one sentence, the work is not finished. Structure it with the [pyramid principle and SCQA](/frameworks/pyramide-scqa).
2. **Fit the decision on one page**: the message, three [MECE](/frameworks/mece) arguments, the decision requested, the risks. The analyses go in the appendix.
3. **Write action titles.** Each title is a sentence that states the page's conclusion. Read on their own, the titles in sequence must tell the whole story.

| Topic title (avoid) | Action title |
| --- | --- |
| “MTTR analysis” | “64% of resolution time is lost in our internal queues, not in contact with the customer” |
| “Pilot results” | “The pilot halves lead time and resolves 31% of tickets without human intervention” |

4. **One figure, its source, its baseline.** “MTTR of 14.5 h versus 31 h, on 9,400 pilot tickets, CRM timestamps.” Never a percentage without its base.
5. **Ask for an explicit decision**, phrased so it can be answered yes or no, with the recommended option and the cost of waiting.
6. **Prepare the meeting with one-to-one conversations** with each decision-maker and each holder of a veto. Nobody discovers an important piece of information in the meeting.
7. **Announce bad news fast and in full**, without adjectives: the fact, the impact, the cause, what is being done, what you are asking for. Within 24 hours, before the sponsor hears it through another channel.

## Example

**End-of-diagnosis steering committee at Voxalis (W6).** A single page handed to Claire Besson.

- **Message**: the time is lost in our internal queues; acting on coordination between tier 1 and tier 2 and on information gathering can halve MTTR, which a chatbot would not do.
- **Arguments**: 41% of the 31 h is waiting between tier 1 and tier 2, 23% is gathering information across 6 tools; 58% of incidents fall under 12 documented reasons; the knowledge base must be overhauled (35% of articles out of date).
- **Decision requested**: approve refocusing the mission on diagnosing and resolving SME incidents, and launch targeting in W7.

One-to-one conversations beforehand: Julien Faure, on the method used to break down MTTR; Sophie Lambert, so that she presents the finding on internal queues herself.

**Bad news during the pilot (W24).** Message to the sponsor the same day: “Some pilot customers received duplicate status messages. Impact: no commercial gesture, no network action, customer annoyance. Cause: an automatic resend with no check on the first send. Fix deployed this week and case added to the evaluations. No decision required, update at the next steering committee.”

## Pitfalls to avoid

- **Telling the story of the approach.** “We conducted 22 interviews…” Countermeasure: the conclusion on the first line.
- **Twenty pages for one decision.** Countermeasure: one page, with nothing that does not serve the decision.
- **Asking for nothing.** A steering committee with no decision requested is a progress review. Countermeasure: write the decision question before the slides.
- **Surprising people in the meeting.** A decision-maker caught off guard protects themselves by saying no. Countermeasure: systematic one-to-one conversations beforehand.

## Going further

- Templates: [steering committee deck](/templates/support-copil), [weekly check-in](/templates/point-hebdo)
- Frameworks: [pyramid principle and SCQA](/frameworks/pyramide-scqa), [MECE](/frameworks/mece), [value register](/frameworks/registre-de-valeur)
- Guides: [running a steering committee](/guides/piloter-copil), [talking to executives](/guides/dialoguer-avec-les-dirigeants)
- Reference: Barbara Minto, “The Pyramid Principle”.
