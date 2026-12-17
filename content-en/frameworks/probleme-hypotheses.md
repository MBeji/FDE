---
id: "probleme-hypotheses"
titre: "Hypothesis-driven problem solving"
resume: "The working method of strategy consulting firms: write down the problem, break it into MECE questions, put forward an answer from day one, then prove it or kill it through analysis."
origine: "Strategy consulting practice"
---

## In short

A mission does not start with data collection, but with a provisional answer. Hypothesis-driven problem solving means writing down the problem, breaking it into questions with no overlaps and no gaps (MECE: mutually exclusive, collectively exhaustive), putting forward the most likely answer from day one, then running only the analyses capable of confirming it or killing it.

For an FDE, it is the guardrail against two drifts: executing the requested solution without checking the problem, and diagnosing for six weeks without concluding anything.

## When to use it

- In the [Frame](/methode/cadrer) phase, as soon as a request is phrased as a solution (“we need a chatbot”, “an agent for purchasing”).
- In the [Diagnose](/methode/diagnostiquer) phase, to decide which interviews, which data and which observations are worth the time spent.
- During the mission, when the team piles up analyses without knowing what they demonstrate.

Do not treat the hypothesis as a conclusion settled in advance: it is there to be attacked. On unfamiliar ground, allow two or three days of open exploration (interviews, observation) before setting it.

## How to apply it

### 1. Write the problem statement

A single question and four headings, validated by the sponsor before any work plan.

| Heading | Question to ask | Quality criterion |
| --- | --- | --- |
| Key question | What decision must this work enable? | Starts with “how”, contains a quantified outcome |
| Decision-maker | Who decides, who can block? | A named person, not a committee |
| Success criteria | How will we know the problem is solved? | Two or three indicators, with baseline and target |
| Constraints | What is non-negotiable? | Budget, timing, social and regulatory framework, existing information system |
| Scope | What is in, what is out? | The exclusions are written down |

Test: if the question names a technology, it describes a solution. Go up one level by asking “to achieve what?”.

### 2. Build the question tree

Break the key question into three to five MECE sub-questions, then each one into questions fine enough for one analysis to answer. Two breakdowns almost always work: by the mechanics of the outcome (a lead time breaks down into steps, a cost into volume × unit cost, see the [value tree](/frameworks/arbre-de-valeur)) or by the journey. Exhaustiveness test: “If every branch were solved, would the problem be solved?”

### 3. Set the initial answer hypothesis

From day 1, and at the latest by the end of the first week, write the most likely answer to the key question, then one hypothesis per branch. A good hypothesis is falsifiable (a piece of data can contradict it), decisive (it rules out options) and useful (if it is true, we know what to do).

### 4. Draw up the analysis plan

One line per hypothesis: the analysis that settles it, the source, the owner, the deadline, and the result that would bring it down. Any analysis not linked to a hypothesis comes out of the plan. Start with those whose result would change the recommendation.

### 5. Iterate and kill

Review the tree every week, at the [weekly check-in](/templates/point-hebdo). Each hypothesis receives a verdict: confirmed, qualified or killed. A killed hypothesis is a result: it is recorded with its evidence and replaced. If the initial answer falls, rewrite the key question rather than adjusting the analyses.

## Example

Voxalis's request was “deploy a chatbot for after-sales support”. The statement agreed in W2: **how do we halve the resolution time for SME incidents while cutting the cost per ticket by a third?** Decision-maker: Claire Besson. Criteria: MTTR (baseline 31 h) and cost per ticket (baseline €41). Scope: SME segment, technical incidents first.

Initial answer hypothesis, set on day 3: most of the lead time comes from waits between support tiers and from manual information gathering, not from handling time.

| Hypothesis | Analysis and source | Owner, deadline | Verdict |
| --- | --- | --- | --- |
| The lead time is mostly waiting between tier 1 and tier 2 | Breakdown of MTTR over 12 months of timestamped tickets | Hugo, W4 | Confirmed: 41% of MTTR |
| Information gathering weighs more than handling | Three days of observation on the Nantes site | Léo, W5 | Confirmed: 23% against 18% |
| Incidents are too varied to be standardised | Pareto of reasons, reviewed with the tier-2 experts | Inès, W4 | Killed: 58% fall under 12 documented reasons |
| The knowledge base is usable as it stands | Audit of the 2,300 articles | Inès, W5 | Killed: 35% of articles out of date |

Consequence: a chatbot would have acted on first contact, whereas 64% of the lead time is spent in internal waits and information gathering. The third hypothesis, once killed, opened up the use case with the highest value score: autonomous resolution of the 12 recurring reasons.

## Pitfalls to avoid

- **Taking the request for the problem.** Countermeasure: a written statement, validated by the sponsor, before any work plan.
- **A tree that is not MECE.** Overlapping branches produce duplicate analyses; a forgotten branch, a fragile recommendation. Countermeasure: break down by the mechanics of the outcome and pass the exhaustiveness test.
- **Getting attached to your hypothesis.** You then keep only the data that confirms it. Countermeasure: write down in advance the result that would kill it and hand the counter-analysis to a teammate.
- **Analysing everything.** Not knowing what to look for, the team explores everything. Countermeasure: no analysis without a hypothesis, no hypothesis without a deadline.
- **Unverifiable hypotheses.** “The organisation is not mature” cannot be tested. Countermeasure: rephrase with an indicator and a threshold.

## Going further

- Templates: [hypothesis tree](/templates/arbre-hypotheses), [mission charter](/templates/charte-de-mission)
- Frameworks: [pyramid principle and SCQA](/frameworks/pyramide-scqa) to present the answer, [value tree](/frameworks/arbre-de-valeur) to break down a financial outcome
- Guides: [the first days](/guides/premiers-jours), [running diagnosis interviews](/guides/mener-entretiens)
- Reference: the “hypothesis-driven” approach of strategy consulting firms; the MECE principle, formalised by Barbara Minto.
