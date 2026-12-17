---
id: "analyser-besoin-client"
titre: "Analyse the client's need"
description: "Moves from the requested solution to the business problem: expected outcome, indicator, players, process affected, constraints, current situation and the client's success criteria. Produces a needs statement and the list of open questions. Use after a qualification go, when the request is phrased as a solution (“we need an agent”), and before any feasibility study or costing."
entrees: ["Client request and meeting notes", "Qualification sheet and go decision", "Documents supplied by the client (indicators, organisation, current situation)"]
sorties: ["Needs statement", "Ranked list of open questions"]
---

## Mission

Turn a request expressed as a solution into a written, measurable business problem that the client recognises. The skill produces a needs statement and the list of open questions, which the FDE Design validates; they are the basis for the feasibility study and the costing. Without them, you cost a solution and discover the problem during the mission.

## When to use it

- The opportunity has had a go and the client agrees to at least one discovery conversation.
- The request names a technology (“a chatbot”, “an agent for purchasing”) without stating the expected outcome.
- The scope has changed since qualification: the statement is updated before any new costing.

Do not use it on a tender file: go through [Analyse the specifications](/skills/analyser-cahier-des-charges), with questions then following the official channel. Do not turn it into a diagnosis: [Diagnose the existing process](/skills/diagnostiquer-processus) comes once the mission is signed.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The client's request, in their own words | Yes | Stop and ask the account owner for it. |
| The qualification sheet and the go decision | Yes | Refer back to [Qualify an opportunity](/skills/qualifier-opportunite). |
| A conversation with the requester or the likely sponsor | Yes | Get one scheduled; failing that, deliver a desk-based statement, with everything marked `[TO BE CONFIRMED]`. |
| Indicators, volumes and costs for the scope | No | Mark `[TO BE CONFIRMED]` and record the question, with the expected source. |
| Description of the current situation and past initiatives | No | Reuse the relevant blocks of the discovery questionnaire. |

## Procedure

1. **Separate the request from the problem.** Copy the request verbatim, then go up one level: “to achieve what?”. As long as the statement names a technology, it is still a solution. Result: two separate lines, the requested solution and the target business outcome.
2. **Write the problem statement** as a single question: “how”, an indicator, a size, a deadline. If the client has stated no indicator, offer them two wordings to choose between; do not choose for them.
3. **Set the baseline.** Current value of the indicator, source, period, and the cost of inaction if known. A figure heard in an interview stays “declared” until a document confirms it.
4. **Identify the players.** Who asks, who decides, who pays, who will use it, who can block (IT department, security, data protection, legal, human resources). For each: what they gain, what they fear. The decision-maker is a named person, not a committee.
5. **Bound the process affected.** Start event, end event, main steps, volumes, teams, exclusions. Split by steps of the flow, with no gaps and no overlaps.
6. **List the current situation and the constraints.** Applications and data involved, AI initiatives already attempted and why they stopped, budget, timeline, security, regulation, commitments to employee representatives. State for each constraint whether it is negotiable.
7. **Have the client state the success criteria.** “How will you know, twelve months from now, that it has worked? What would make the project fail?” Two or three criteria, quoted, with their target.
8. **Rank the open questions**: blocking for feasibility, blocking for costing, to be resolved during framing. Each names who it is for and what its answer changes.
9. **Prepare the restatement for the client**: five lines the FDE Design sends them for confirmation.

In conversation, start from the most recent real case, facts before opinions, and mention no solution before the close.

## Deliverable

A needs statement of no more than two pages:

1. Original request, quoted, and the restated problem.
2. Expected outcome: indicator, baseline (value, source, period, status), target, deadline.
3. Players: role, name, position, gain, fear.
4. Process affected: start, end, volumes, exclusions.
5. Current situation and past initiatives.
6. Constraints, negotiable or not.
7. The client's success criteria.
8. Ranked open questions, and assumptions marked `[TO BE CONFIRMED]`.

Facts are gathered with the [Client discovery questionnaire](/templates/questionnaire-decouverte), cut down to the relevant blocks.

## Quality criteria

- The problem statement contains an indicator and names no technology.
- Every figure carries its source, its period and its status: verified, declared or to be confirmed.
- The decision-maker is named, or their absence is written down as a risk.
- The scope has a start, an end and written exclusions.
- The success criteria are the client's, quoted, not the team's.
- Every open question states what its answer changes.

## Guardrails

- The FDE Design validates the statement and handles every exchange with the client: the agent prepares, it sends nothing.
- Invent nothing: no volume, cost, name or constraint. Anything missing is marked `[TO BE CONFIRMED]` and becomes a question.
- Propose no solution, price or timeline in the statement.
- A need that changes the stake or the scope is flagged to the bid lead: qualification is run again.
- What people said is not attributed outside the team; the client's documents stay in the tools they have authorised.

## Connections

- **Upstream**: [Qualify an opportunity](/skills/qualifier-opportunite).
- **Downstream**: [Assess feasibility](/skills/etudier-faisabilite); [Frame the mission](/skills/cadrer-mission) if the client signs.
- **Workflow**: [From opportunity to estimate](/skills/workflows/qualifier-et-chiffrer).
- **Resources**: [Hypothesis-driven problem solving](/frameworks/probleme-hypotheses), [MECE: splitting with no gaps and no overlaps](/frameworks/mece), [Mapping and engaging stakeholders](/frameworks/cartographie-parties-prenantes), [Running diagnosis interviews](/guides/mener-entretiens), [Talking with executives and with the front line](/guides/dialoguer-avec-les-dirigeants).
