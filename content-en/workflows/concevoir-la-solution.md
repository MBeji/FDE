---
id: "concevoir-la-solution"
titre: "From target to approved design"
resume: "Rebuild the process around human-agent collaboration, specify it, settle the architecture and the choices, detail the agents and say how it will be proven to work."
declencheur: "A bet selected at gate G2."
resultat: "A target process validated by the business, specifications, an architecture document, agent sheets, a risk analysis and a test strategy, ready for gate G4."
etapes:
  - intention: "Start again from the expected outcome and allocate the work between humans and agents."
    controle: "Gate G3: target validated by the process owner."
  - intention: "Write, segment by segment, the business rules, the decision rights and the acceptance criteria."
  - intention: "Break the solution down into functional blocks, flows and data, independently of the technology."
  - intention: "Translate the blocks into components, integrations and environments, within the constraints of the client's information system."
  - intention: "Settle each structural choice with a written architecture decision, with its alternatives."
    controle: "Decisions reviewed by the client's architect."
  - intention: "Detail each agent: mission, tools, autonomy, escalation, failure modes."
  - intention: "Establish the threat model and the guardrails before writing a line of code."
    controle: "Analysis validated by the client's security and compliance teams."
  - intention: "Set the test levels, the golden set and the thresholds that will say whether the solution is ready."
    controle: "Gate G4: design approved."
---

## When to launch it

For each bet in the portfolio, once the quantified baseline is known. A bet classified as “rule” or “workflow” on the solution ladder follows the same sequence without the agent specification step.

## Orchestration rules

- **The business validates the target before any architecture.** Nothing is designed technically on a process its owner has not approved.
- **Specifications and test strategy move forward together.** An acceptance criterion that cannot be tested is rewritten; the test strategy can start as soon as the first specifications exist.
- **Every structural choice leaves a trace.** A decision taken in a meeting without a written architecture decision does not exist for the team that will take over the system.
- **Evals before agents.** The failure modes in each agent sheet feed the golden set; no build starts without it.
- **Build answers for the architecture, Design for the process and the business rules**, according to the [Design · Build RACI](/raci).

## Workflow exit

The approved design opens [Building a verified increment](/skills/workflows/construire-un-increment), replayed for each vertical slice.
