---
id: "organiser-passation"
titre: "Organise the handoff"
description: "Organises the formal handoff of a system to the client: takeover criteria checked, inventory of what is handed over, commitments and defects closed or transferred, team access removed and close-out. Use once the skills transfer is proven and the service validated in production, before closing the mission."
entrees: ["Evidence of self-sufficiency and transfer plan", "Statement of proper operation in production", "Mission logs (RAID, agents, value)"]
sorties: ["Signed handoff record", "Inventory of items handed over", "Mission close-out"]
---

## Mission

Hand over cleanly: the client knows what they are receiving, what remains open and who answers for it, and the team withdraws without leaving any hidden dependency. Design leads the handoff and the close-out; Build prepares the technical inventory and the removal of access. A mission without a formal handoff lives on through calls to the FDE.

## When to use it

- The service is validated in production and the evidence of self-sufficiency has been gathered.
- Gate G7 is being prepared.
- A mission stops before its term: the handoff is done on the state reached.

Do not use it to transfer skills: that is [Transfer skills](/skills/transferer-competences), which comes before it.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The observed evidence of self-sufficiency | Yes | Do not present the gate; tell the sponsor. |
| The statement of proper operation in production | Yes | Finish validation first. |
| The RAID log, the agent registry, the value register | Yes | Update them before the inventory. |
| The list of the team's access at the client | Yes | Reconstruct it with the client's security team. |
| The mission charter and its end criteria | No | Use the commitments in the contract. |

## Procedure

1. **Set the takeover criteria** with the client, from the charter: stable service in production, documentation proven in use, self-sufficient team, measured value, governance in place.
2. **Check each criterion** on evidence and record: met, met with a reservation, not met.
3. **Draw up the inventory of what is handed over**: code repositories, prompts and tool definitions, golden sets and evaluation reports, infrastructure and environments, pipeline, dashboards and alerts, documentation and runbooks, logs and registers, service accounts, related contracts and subscriptions. For each item: location and owner on the client side.
4. **Hand over the transferable skills.** The skills in the library whose distribution is “transferable to the client” are handed to the team and its agents; the others are not.
5. **Close out the RAID log.** Each risk, open issue and defect is closed, or transferred to a named person at the client with a date. Nothing stays assigned to the departing team.
6. **Transfer ownership**: each agent has a business owner and a technical lead on the client side in the registry; each alert reaches a person at the client.
7. **Remove the team's access**: accounts, permissions, secrets rotated, equipment. Have the client trace the revocation.
8. **Agree on what comes after**: what is owed under the warranty or support, through which channel, until when.
9. **Hold the handoff session** with the sponsor, the process owner and the operations manager; sign the record.
10. **Close the mission**: review, value delivered to date, possible follow-ons, then launch the capture of lessons learned.

## Deliverable

1. The handoff record: takeover criteria and their status, reservations, post-mission commitments, signatures.
2. The inventory of items handed over, with location and owner.
3. The closed-out RAID log, the [Agent registry](/templates/registre-agents) up to date.
4. The certificate of access removal.
5. The [Mission close-out](/templates/cloture-mission).

## Quality criteria

- Every takeover criterion has a status and evidence.
- Every item handed over has a location and an owner on the client side.
- No open issue remains assigned to the outgoing team.
- Every agent in production has its owners in the registry ([ARC-03](/standards#ARC-03)).
- The team's access is revoked and the revocation is traced ([SEC-06](/standards#SEC-06)).
- Post-mission commitments are written down and time-bound.

## Guardrails

- The client's self-sufficiency is confirmed by the sponsor at gate G7: the handoff cannot simply be declared.
- Hand over to the client no skill with internal distribution and no item from another mission.
- Keep no client data after the mission, except with written agreement; no access “just in case”.
- A major reservation that has not been lifted is taken to the sponsor before the session, not during it.

## Connections

- **Upstream**: [Transfer skills](/skills/transferer-competences), [Validate the go-live](/skills/valider-mise-en-production).
- **Downstream**: [Measure the value delivered](/skills/mesurer-valeur), [Capture lessons learned](/skills/capitaliser-rex).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [Skills transfer plan](/templates/plan-transfert), [RAID log: risks, assumptions, issues, decisions](/templates/registre-raid), [Sustain phase](/methode/perenniser), [AI and agent governance](/frameworks/gouvernance-ia).
