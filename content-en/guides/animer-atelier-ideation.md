---
id: "animer-atelier-ideation"
titre: "Running an opportunity identification workshop"
resume: "How to run a three-hour workshop that starts from the business's pain points and ends with use cases written up, scored on value and feasibility, each with an owner."
duree: "9 min"
---

## The goal

In three hours, come out with ten to fifteen use cases written in the same format, scored on the spot for value and feasibility, each with a business owner, and a shortlist of five or six cases to investigate. Not forty ideas, not a wall of sticky notes. At [Voxalis](/guides/cas-fil-rouge), the [Target](/methode/cibler) phase identified fourteen use cases in the Business Support & After-Sales domain; five were kept.

The workshop comes after the diagnosis, never before: without shared facts, the group scores gut feelings.

## Before the workshop

1. **Set the scope: one domain.** An “AI for the whole company” workshop produces scattered cases. The [domain-based approach](/frameworks/approche-par-domaine) yields cases that reinforce each other on one flow.
2. **Compose the group: eight to twelve people.** One third operational staff (at Voxalis: tier-1 advisors, tier-2 experts, back office), one third managers including the process owner, one third IT, data, finance and security. Without operational staff, the pain points are second-hand; without IT, feasibility is made up.
3. **Pre-wire the process owner** on the scoring criteria and on what will be done with the output. They open the session.
4. **Send a one-page pre-read on D-3**: three facts from the diagnosis and one instruction. “Come with two situations from last week where you lost time or waited for someone.”
5. **Prepare the material**: the [process map](/frameworks/cartographie-processus) on the wall, the pain points gathered in interviews, the scoring grid printed out, and three or four back-up cases taken from the [use case library](/cas-usage) to restart a group that has run dry.

The [workshop template](/templates/atelier-ideation) provides the detailed run sheet and materials.

## During: three timed hours

| Time | Sequence | Technique |
| --- | --- | --- |
| 0:00 | Opening by the process owner, ground rules | Say what will be decided, and by whom |
| 0:10 | Diagnosis recap: three quantified facts | Clarifying questions only |
| 0:25 | Divergence 1: pain points and decisions | Individual and silent, one idea per note |
| 0:45 | Clustering on the displayed process | Participants place, the facilitator names the clusters |
| 1:05 | Divergence 2: write up the use cases | Mixed sub-groups of three or four, one cluster each |
| 1:40 | Break | The FDE team merges duplicates |
| 1:50 | Read-out: two minutes per case | Clarifications only |
| 2:15 | Convergence: on-the-spot scoring | Simultaneous vote, discussion of gaps |
| 2:45 | Reading the matrix, owners, next steps | One name per case kept |

### Start from pain points and decisions, not from technology

The instruction for the first divergence contains neither “AI” nor “agent”:

- “Where do you wait for someone or something?”
- “What information do you go and fetch by hand, across several tools?”
- “What decision do you make with too little to go on, or too late?”
- “What do you do ten times a day that does not need your expertise?”

The solution comes in only in the second divergence, through a set sentence taken from the [use case canvas](/templates/canevas-cas-usage):

> “For [who], who today [pain point, with its figure], we want [outcome], measured by [indicator].”

Voxalis example: “For the tier-1 advisor, who checks up to six tools before being able to escalate an incident, we want a technical diagnosis ready as soon as the ticket is opened, measured by resolution time.” A case without an indicator does not go on the wall.

### Diverge, then converge, without mixing the two

During divergence, no criticism: “We write everything down; we sort at 2:15.” Silent work before any discussion stops the group aligning on the most senior person's first idea.

### Score on the spot

Each participant scores each case from 1 to 5 on two axes, on a card; everyone reveals at the same time.

| Axis | What is scored | Score 1 | Score 5 |
| --- | --- | --- | --- |
| Value | Volume concerned, measured pain point, link with the sponsor's indicator | Marginal, no link | Massive, at the heart of the objective |
| Feasibility | Data available, access to IT systems, risk in case of error, acceptance by the field | No data, high risk | Data and APIs ready, error reversible |

Discuss only gaps of two points or more: they signal information the whole room does not have. “You give 2 for feasibility when the room gives 4: what do you know that we don't?” Plot the averages on the [value × feasibility matrix](/frameworks/matrice-valeur-faisabilite) and read the quadrants out loud. Announce that these scores are provisional.

At Voxalis, predictive fault detection, scored 4.4 for value, got only 2.0 for feasibility for lack of sufficient data: deferred, not abandoned. Automatic credit note generation (2.8 and 2.6) was dropped for its financial risk.

### Manage personalities

| Profile | What happens | Response |
| --- | --- | --- |
| The dominant one | Speaks first, anchors the group | Silent work, simultaneous vote; “I'll take those we haven't heard from first.” |
| The sceptic | “We've already tried that.” | “What was missing last time? Let's note it as a feasibility condition.” |
| The tech enthusiast | Proposes an agent for everything | “Which pain point does that solve, and for whom?” The [solution ladder](/frameworks/faut-il-un-agent) is dealt with after the workshop |
| The quiet one | Writes nothing; often operational staff | Have them do the read-out for their sub-group; go and talk to them at the break |
| The boss | Their presence freezes the answers | Give them the opening and the close; ask them to score last |

## After: the 48 hours that count

1. **That evening**: photograph the matrix, transcribe the cases, send written thanks with the shortlist attached.
2. **Within 48 h**: a one-page write-up with the scored cases, the owners and the date of the decision.
3. **Within the week**: fill in a canvas per shortlisted case, recalibrate the scores against the data with the [prioritisation](/outils/priorisation) tool, then [quantify the value](/guides/chiffrer-la-valeur) of the best ones.
4. **At gate G2**: present the [prioritised portfolio](/templates/portefeuille-priorise), including the cases dropped and the reasons.

## Common mistakes

- **Opening with a technology demo.** The group then looks for uses for the tool: the [technology-first](/savoir/techno-d-abord) anti-pattern.
- **Inviting twenty people.** Beyond twelve, half the room watches.
- **Scoring by spoken consensus.** The most senior person's score becomes the group's.
- **Leaving without owners.** A case with no name against it will never be investigated.
- **Letting people believe everything will be done.** Say at the opening: “We will keep five or six cases.”
- **Taking on-the-spot scores as a decision.** They open the investigation; they do not replace it.

## Checklist

- [ ] Scope limited to one domain; diagnosis shared before the workshop.
- [ ] Eight to twelve participants, one third of them operational staff, with IT and finance.
- [ ] Process owner pre-wired; pre-read sent on D-3.
- [ ] Process displayed, scoring grid printed, back-up cases ready.
- [ ] First divergence with no mention of technology at all.
- [ ] Each case written with the set sentence and an indicator.
- [ ] Simultaneous vote; only gaps of two points or more are discussed.
- [ ] One owner named per case kept before the close.
- [ ] Write-up sent within 48 h; scores recalibrated against the data within the week.
