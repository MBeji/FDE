---
id: "identifier-exigences"
titre: "Identify and trace requirements"
description: "Extracts every requirement from a tender file, classifies it, links it to a scoring criterion and builds the compliance matrix that follows the bid through to submission. Use after analysing the specifications, then at every addendum or answer from the buyer."
entrees: ["Tender summary", "Tender file documents", "Buyer's answers to questions"]
sorties: ["Compliance matrix", "List of at-risk or elimination requirements"]
---

## Mission

Make sure no requirement is left unanswered. The skill produces the compliance matrix: every requirement in the file, its type, our position and the place in the bid that answers it. Design owns the business, service and contractual requirements; Build owns the technical, security and operations requirements.

## When to use it

- The tender summary is done and the response is starting.
- An addendum or an answer from the buyer adds, removes or clarifies requirements.
- Before submission, to check that every requirement has its answer.

Do not use it to decide on the solution: the matrix says what must be satisfied, [Develop the proposed solution](/skills/elaborer-solution) says how.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The specifications and their appendices | Yes | Stop. |
| The mandatory response template, if there is one | Yes if it exists | Ask for confirmation that there is none. |
| The tender summary | No | Note the scoring criteria and elimination criteria yourself. |
| The buyer's answers to questions | No | Record the date the matrix was last updated. |

## Procedure

1. **Split the file into statements.** Go through each document and isolate every sentence that creates an obligation: “must”, “shall”, “is required”, but also the implicit expectations of the appendices and the response template. One requirement per line; a sentence that contains two is split.
2. **Identify each requirement.** A stable identifier, the source document and page, the statement quoted verbatim.
3. **Classify.** Type: functional, technical, security, compliance, service and operations, contractual, deliverable. Strength: elimination, mandatory, desirable, information.
4. **Link to the scoring.** Show the scoring criterion the requirement feeds: this tells you where to invest.
5. **Assign.** Every requirement gets a respondent: FDE Design or FDE Build, or a named expert.
6. **Take a position.** Compliant, compliant with a reservation (which one), non-compliant (with the proposed alternative), to be clarified (with the question). No line is left empty.
7. **Isolate the at-risk requirements.** Any elimination requirement not secured, any outcome commitment, any requirement that contradicts the method (an agent imposed where a rule is enough, full autonomy without evidence) is escalated to the pair and the bid lead.
8. **Trace to the bid.** As the bid is written, fill in the section that answers each requirement. Before submission: zero lines without a section, zero “to be clarified” left.

## Deliverable

The compliance matrix, a table:

| Id | Source | Requirement | Type | Strength | Scoring criterion | Respondent | Position | Reservation or alternative | Bid section |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

With a one-page summary: number of requirements by type and by position, list of elimination requirements and their status, at-risk requirements and the decision expected for each.

## Quality criteria

- Every requirement cites its source, down to the page.
- No line groups two requirements.
- Every elimination requirement is flagged and has an explicit position.
- Every “compliant with a reservation” states the reservation in one sentence.
- On the eve of submission, every line points to a section of the bid.

## Guardrails

- Never declare “compliant” a requirement that feasibility has not confirmed: mark it “to be clarified” and send it to [Assess feasibility](/skills/etudier-faisabilite).
- A non-compliance is decided, not hidden: the bid lead decides whether to present it as a reservation or a variant.
- Do not reword a requirement to the point of changing its meaning: the quotation is authoritative.
- Contractual commitments are reviewed by the legal team before submission.

## Connections

- **Upstream**: [Analyse the specifications](/skills/analyser-cahier-des-charges).
- **Downstream**: [Develop the proposed solution](/skills/elaborer-solution), [Write the technical proposal](/skills/rediger-offre-technique).
- **Workflow**: [Responding to a tender](/skills/workflows/repondre-appel-offres).
- **Resources**: [MECE: splitting with no gaps and no overlaps](/frameworks/mece), [Design · Build RACI](/raci).
