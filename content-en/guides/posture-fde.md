---
id: "posture-fde"
titre: "The FDE stance"
resume: "What a Forward Deployed Engineer is, their three hats, the five principles that govern their conduct at the client, and the behaviours by which you recognise a good FDE."
duree: "8 min"
---

## The goal

Be able to say in one minute what you have come to do at the client and what you will not do, then prove it through your conduct. After three weeks, the sponsor must have seen for themselves that you are neither one more consultant nor one more contractor.

## What an FDE is

A Forward Deployed Engineer (FDE) is an engineer embedded at the client, who delivers to production and is accountable for the outcome. The model was born at data platform vendors, who sent their engineers to work among users rather than hand them a product and documentation. AI labs adopted it for the same reason: between a capable model and a transformed process lies a body of framing, integration and adoption work that neither an API nor a report can do on its own.

Three traits set them apart:

- their unit of work is the client's problem, not the deliverable;
- their success criterion is a business indicator measured in production, not a signed acceptance test;
- their mission ends when the client operates on its own (gate G7 of the [method](/methode)), not when the budget is spent.

## Three hats, worn at the same time

| Hat | Its question | What it produces | The drift if it dominates |
| --- | --- | --- | --- |
| Advisory | Which problem is worth solving, and who decides? | Reframed problem, [hypotheses](/frameworks/probleme-hypotheses), quantified value, decisions prepared | Sound recommendations that nobody executes |
| Engineering | What works on real cases, with measurements to show it? | Agents, tools, evals, go-live | An elegant system nobody wanted |
| Product | For which user, and what do we not build? | Scope decided, working experience, adoption tracked | An endless backlog and no date |

You do not switch hats by phase but by who you are talking to, several times a day: in the morning with the CFO on the baseline, in the afternoon in an agent's traces, in the evening deciding what comes out of the pilot. A team splits the main focus (at [Voxalis](/guides/cas-fil-rouge), Hugo carries strategy and product, Léo and Inès agent engineering), but everyone must be able to hold all three conversations. The [10-20-70 rule](/frameworks/regle-10-20-70) says why: most of the value is won or lost in people and processes, where engineering alone does not reach.

## Five principles of stance

### 1. Work at the client's site

Your office is the site floor, not the meeting room. You see there what no interview tells you. At Voxalis, three days of observation in Nantes showed advisors rebuilding every case file across six tools: 23% of resolution time. From the first week, ask for a badge, a desk on the floor and read access to the tools.

What to say: “Where can I sit to be as close as possible to the team handling the tickets?”

### 2. Deliver something real, fast

Real means: the client's data, its cases, its users. A mock-up on dummy data is not a delivery, it is a [misleading demo](/savoir/demo-trompeuse). At Voxalis, the first real object was an analysis, the breakdown of the 31 h MTTR over twelve months of tickets; the second, a four-week prototype on a [vertical slice](/savoir/tranche-verticale), a single issue type handled end to end. Rule: never more than two weeks without showing something that runs or can be measured.

### 3. Tell the sponsor the truth

The sponsor needs you to hear what their organisation does not tell them. At Voxalis: turning down the initial request (“deploy a chatbot for after-sales”), announcing that 35% of the knowledge base is out of date, pointing out that of seven POCs none was measured. The format has three beats, conclusion first ([pyramid principle](/frameworks/pyramide-scqa)): the fact, the consequence, the proposal. And never in a meeting for the first time (see [Preparing and running a steering committee](/guides/piloter-copil)).

What to say: “I would rather tell you now than in committee: [fact]. If nothing changes, [consequence]. I propose [option] and I need you to [decision].”

### 4. Make the client self-sufficient

Self-sufficiency is built from day one, not during the last month. Every FDE works in a [pair](/savoir/binome-metier-fde) with someone from the client, every decision is written down, every component is operated with the client's team before departure. At Voxalis, six seconded people built alongside the FDE team, and the mission's exit criterion was the handover, completed in W39.

The weekly test: “If we disappear on Friday, what stops?” Every answer is a debt to log in the [handover plan](/templates/plan-transfert). Otherwise, the mission slides into [FDE dependency](/savoir/dependance-fde).

### 5. Bring the field back

In two directions. Towards the sponsor: what the site is living through, as facts, not rumours. Towards the FDE pool: what worked, what failed, what the method is missing. A lesson left in one FDE's head is lost by the next mission: take notes as you go, then [capitalise](/guides/capitaliser) in a [mission lessons learned](/templates/rex-mission).

## What the FDE is not

- **A consultant who recommends and leaves.** They stay until the outcome is measured.
- **An integrator executing a specification.** They challenge the request when it does not serve the problem.
- **A time-and-materials resource.** They do not wait to be handed tasks: they are accountable for an outcome.
- **A pre-sales engineer.** They promise nothing the evals have not shown.
- **A lone hero.** What only they can keep running is a risk, not a merit.

## Observable behaviours

| Situation | A good FDE | The opposite signal |
| --- | --- | --- |
| They are asked for a solution (“we need an agent”) | Goes back to the problem and the indicator before answering | Draws the architecture |
| A piece of data is missing | Goes and gets it at the source; escalates the blocker within 48 h | Waits, or assumes without saying so |
| An eval comes out badly | Shows it the same day, with error analysis | Massages it for the demo |
| A user works around the tool | Sits down next to them | Asks the manager to call them to order |
| A decision drags on | Prepares options and a recommendation, gets the decision within the week | Flags it in meeting minutes |
| The day ends | Writes down what was learned and decided | Keeps it all in their head |

## Common mistakes

- **Hiding in the code.** It is comfortable, and the problem moves on without you. Countermeasure: half a day a week in the field, non-negotiable.
- **Doing the client's work for them.** Faster today, ruinous at handover. Countermeasure: the counterpart holds the keyboard every other time.
- **Softening bad news.** The sponsor ends up hearing it, from someone else. Countermeasure: announce it within 24 h, with an option.
- **Taking sides in internal politics.** You lose access to half the organisation. Countermeasure: stick to the facts and to the mandate in the [mission charter](/templates/charte-de-mission).

## Checklist

- [ ] I can state the client's problem and the target indicator in one sentence.
- [ ] I work on site, alongside the users, several days a week.
- [ ] I have shown something real in the last two weeks.
- [ ] The sponsor heard the latest bad news from me, before any committee.
- [ ] I have a named counterpart on the client side, and they can redo what I did this week.
- [ ] My decisions and lessons of the week are written down and shared ([weekly check-in](/templates/point-hebdo)).
- [ ] I can answer the question “what stops if we leave on Friday?”.
