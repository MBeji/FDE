---
id: "dependance-fde"
titre: "FDE dependency"
resume: "A production system that only the FDE team knows how to operate, evaluate and evolve. The mission cannot end without the value degrading."
secteur: ""
---

## Symptoms

- Every change to a prompt, a tool or a threshold goes through an FDE.
- Incidents are diagnosed by the FDE team; the client team opens a ticket and waits.
- The golden set and the evaluations run on a laptop or a pipeline the client does not control.
- Documentation exists, but nobody on the client side has used it to make a real change.
- The mission is extended “while things stabilise”, for the second time.
- The client has neither hired nor appointed an agent operations team.

## Why it happens

- **Transfer is planned for the end of the mission**, when the team is under go-live pressure.
- **FDEs go faster on their own.** Getting the client to do it slows every sprint down, so it is postponed.
- **The mission's business model pushes for extension**, and the client finds it comfortable.
- **The skills do not exist at the client** and nobody has budgeted for building them.
- **The system is too idiosyncratic**: technical choices specific to the team, with no documented conventions.

## Consequences

Once the FDEs leave, the evaluations stop running, the knowledge base degrades and drift is no longer detected. Measured value falls within a few months. The client, unable to evolve the system, freezes or replaces it. The mission has failed even though the go-live succeeded.

## How to get out of it

1. **Appoint the client-side owners now**: product owner, operations, evaluations.
2. **Reverse the roles**: the client does, the FDE reviews. Every change, every incident, every evaluation review.
3. **Measure self-sufficiency** with concrete tests: modify a tool, add a reason to the catalogue, handle an incident end to end without help.
4. **Set an exit date** and keep to it, with a [transfer plan](/templates/plan-transfert).

## How to avoid it

- Write into the [mission charter](/templates/charte-de-mission) that the end criterion is the client's self-sufficiency, not the go-live.
- Build a mixed team from the start. At Voxalis: tier-2 experts, IT architect, data engineer, product owner and security lead, all seconded.
- Budget for the operations team in the business case: 3 AgentOps FTEs, €0.35M a year at Voxalis, in place from industrialisation onwards.
- Start the transfer before the end: from W36, completed in W39.
- Equip operations with a [runbook](/templates/runbook-agent), an [agent registry](/templates/registre-agents) and [AgentOps](/frameworks/agentops) practices.

See also: [FDE posture](/guides/posture-fde), [capitalising](/guides/capitaliser), [target operating model](/frameworks/modele-operationnel-cible).
