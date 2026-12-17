---
id: "piloter-copil"
titre: "Preparing and running a steering committee"
resume: "Make the steering committee a decision meeting: decisions pre-wired, storyline in SCQA, a page of decisions required, running the meeting, handling objections and minutes within 24 hours."
duree: "9 min"
---

## The goal

A steering committee is not an information session: it is where decisions are made. Three success criteria: the decisions requested are made, they are written down with an owner and a deadline, and nobody discovered anything in the meeting. A committee that ends with “very interesting, thank you” has failed.

At [Voxalis](/guides/cas-fil-rouge), the steering committee is monthly, chaired by Claire Besson, and the gates of the [method](/methode) are passed there.

## The countdown

| Deadline | Action |
| --- | --- |
| D-10 | List the decisions required with the process owner |
| D-7 | Write the storyline, titles only |
| D-6 to D-3 | Pre-wire each member concerned |
| D-2 | Send the deck, page of decisions first |
| D | Hold the meeting in 60 minutes |
| D+1 | Send the minutes |

## 1. Write the page of decisions required

This is the first page of the [steering committee deck](/templates/support-copil), and the only one everyone will read. Three decisions at most per meeting, each written as a closed question with a recommendation.

| Heading | Example: Voxalis steering committee in W9 |
| --- | --- |
| Decision requested | Keep five use cases out of the fourteen identified and defer predictive fault detection |
| Recommendation | Yes: the five cases reinforce each other on the same flow; predictive detection lacks the data (feasibility of 2.0) |
| What it commits | €3.1M of initial investment for €5.4M of annual value at steady state |
| Without a decision | The Reinvent phase does not start in W10 |

Formula: “We are asking you to decide [X]. We recommend [A], because [reason]. Without a decision today, [consequence].”

## 2. Pre-wire

Before the meeting, meet one to one with each member who could block the decision or who is affected by it. Twenty minutes is enough. An objection discovered in the meeting is a preparation failure.

What to say: “I wanted to show you what we will recommend on Thursday and hear your reaction beforehand. What would bother you? What would you need to support this decision?”

Start with the most exposed, finish with the sponsor, to whom you bring the map of positions. For the W9 steering committee: Julien Faure first, on the business case assumptions and the 60% capture; Karim Haddad next, on the integration workload; Claire Besson last, with what remains to be settled.

Three possible outcomes: agreement (note it), a reservation that can be lifted (deal with it before the meeting or record it as a condition), fundamental disagreement (warn the sponsor, who arbitrates or takes the item off the agenda).

## 3. Build the storyline

First write the story in four sentences, following the SCQA scheme of the [pyramid principle](/frameworks/pyramide-scqa). Example, for the diagnosis steering committee in W6:

- **Situation.** Business After-Sales handles 420,000 tickets a year for €17.2M.
- **Complication.** Resolution time is 31 h and SME churn is 11.5%; seven POCs in two years have changed nothing.
- **Question.** Where should we act to halve that time?
- **Answer.** On waiting and manual information gathering, which make up 64% of the time, starting with the 12 issue types that account for 58% of incidents.

Then write the titles. Each page carries an action title: a full sentence stating the conclusion. Read in sequence, the titles tell the story without the pages.

| Label title | Action title |
| --- | --- |
| MTTR analysis | 64% of resolution time comes from waiting and manual information gathering, not from handling |
| Knowledge base | 35% of the knowledge base is out of date: it must be cleaned up before it is handed to an agent |
| Pilot results | The pilot halves resolution time, from 31 h to 14.5 h, without a single inappropriate action |

Ten pages at most: decisions required, summary, progress, value (extract from the [value register](/frameworks/registre-de-valeur) or the [value dashboard](/templates/tableau-de-bord-valeur)), top three risks from the [RAID log](/templates/registre-raid), one file per decision, next steps. The rest goes in the appendix.

## 4. Run the meeting

| Duration | Sequence |
| --- | --- |
| 5 min | Opening by the sponsor; reminder of the decisions required |
| 10 min | Summary: the story in four sentences, the key figures |
| 30 min | The decisions, one by one |
| 10 min | Risks and items needing arbitration |
| 5 min | Decisions and actions read back aloud |

- Do not walk through the deck: it has been sent, it is assumed to have been read.
- Have the client's team present the results as soon as possible. A Voxalis product owner presenting the pilot prepares the handover better than any plan.
- Close each item with: “I'm noting: decision [X], owner [name], deadline [date]. Is that right?”
- Keep to time. A debate that drifts becomes a separate item, with an owner and a date.

## 5. Handle an objection

1. **Restate it** without defending: “If I understand correctly, your concern is that…”
2. **Qualify it**: a fact, a risk, or an interest to protect?
3. **Answer with a fact**, or admit you do not have it: “I don't have that figure. I'll bring it to you on Friday.”
4. **Isolate the decision**: “Does this reservation prevent a decision, or can we decide subject to this condition?”

Never improvise a figure, and never argue one to one in front of the committee.

## 6. Break bad news

The sponsor hears it from you, one to one, within 24 hours, never in the meeting. In the steering committee, it is told in five beats: the fact, the impact, the cause, what has already been done, what you are asking for.

Example, during the Voxalis pilot: “We had two minor incidents: customer messages sent twice. No inappropriate action was executed. The cause has been identified and fixed since W24. We are not asking for any decision and the pilot calendar is unchanged.”

An indicator in the red is shown in red. A committee that discovers a green was amber no longer believes any green. If bad news piles up, see [Turning a mission around](/guides/redresser-mission).

## 7. Send the minutes within 24 hours

One page: the decisions made, in the wording read back in the meeting; the actions with owner and deadline; the open items. Have the sponsor review it before circulating, then carry the actions over into the [weekly update](/templates/point-hebdo) and the RAID log.

Standard message: “Below are the decisions made this morning and the resulting actions. Unless we hear from you by Thursday noon, this record stands.”

## Common mistakes

- **The information steering committee.** No decision on the agenda: cancel the meeting and send a note.
- **The decision discovered in the meeting.** It will be postponed, out of caution. Countermeasure: pre-wiring.
- **Forty pages.** Countermeasure: ten pages, action titles, appendices.
- **The cosmetic green.** Countermeasure: thresholds set in advance for each indicator.
- **Minutes at D+7.** Everyone already has their own version of the decisions.
- **The sponsor absent or represented.** Postpone: a committee without a decision-maker decides nothing. See [The ghost sponsor](/savoir/sponsor-fantome).

## Checklist

- [ ] Three decisions at most, written as closed questions with a recommendation.
- [ ] Each member concerned pre-wired one to one; the sponsor knows the map of positions.
- [ ] Storyline written in SCQA before any page.
- [ ] Each page carries an action title; the titles read alone tell the story.
- [ ] Deck of ten pages at most, sent at D-2, page of decisions first.
- [ ] All bad news broken to the sponsor before the meeting.
- [ ] Each decision read back aloud, with owner and deadline.
- [ ] One-page minutes sent within 24 hours, reviewed by the sponsor.
- [ ] Actions carried over into the weekly update and the RAID log.
