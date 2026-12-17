---
id: "appliquer-standards"
titre: "Apply the engineering standards"
description: "Screens an increment, a service or an agent against the portal's engineering standards: applicable domains, mandatory then recommended standards, conditions of the contextual standards, gaps logged with an owner and a date. Use before a significant pull request, before each technical gate and before go-live."
entrees: ["Increment or system to examine", "Engineering standards reference", "Client's technical policies"]
sorties: ["Standards compliance report", "Gaps entered in the RAID log"]
---

## Mission

Check that what is being built meets the pool's requirements, and make gaps visible instead of discovering them in production. The skill guides the FDE Build, or the agent assisting them, through a compliance review, standard by standard. A gap that is logged and decided is acceptable; a gap kept quiet is not.

## When to use it

- Before opening a pull request that touches security, data, an agent or deployment.
- Before a technical gate: G4, G5, G6.
- Before go-live, for the readiness review.
- When taking over an existing system.

Do not use it in place of code review: the standards say what must be true, [Run a code review](/skills/revoir-code) checks that the change is right.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The scope under review: repository, service, agent, pipeline | Yes | Have it specified. |
| The [standards reference](/standards), with the expected check for each standard | Yes | Read it in the portal: it is authoritative. |
| Access to the evidence: code, configuration, pipeline, traces, documents | Yes | Record “not verifiable”; that is not “compliant”. |
| The client's technical policies | No | Ask for them: the stricter rule applies. |

## Procedure

1. **Set the boundary.** State what is examined and what is not.
2. **Select the applicable domains** among the ten: software, cloud, data, API, DevSecOps, LLMOps, agents, observability, cybersecurity, architecture. A domain set aside is set aside in writing, with its reason.
3. **Check the mandatory standards** one by one. For each, look for the evidence its “verification” section describes: a file, a configuration, a trace, a test. Conclude: compliant, non-compliant, not verifiable.
4. **Check the recommended standards.** A gap is accepted if it is justified in writing and reviewed by a peer.
5. **Rule on the contextual standards.** Read the condition: if it is met, the standard becomes expected; otherwise, mark it not applicable, with the reason.
6. **Qualify each gap**: what is missing, the risk it creates, the fix, its cost.
7. **Fix what can be fixed straight away**, in the same pull request. The rest is logged.
8. **Log.** Every gap against a mandatory standard goes into the RAID log with an owner, a resolution date and a decision from the mission lead and the client.
9. **Conclude**: ready, ready with decided gaps, not ready.

## Deliverable

A compliance report:

| Standard | Level | Status | Evidence | Gap and risk | Action, owner, date |
| --- | --- | --- | --- | --- | --- |

Preceded by a summary: scope, domains kept and set aside, number of standards per status, open mandatory gaps, conclusion. The review mode of the [Engineering standards](/standards) page produces this table.

## Quality criteria

- Every “compliant” status cites evidence that can be consulted.
- “Not verifiable” is never counted as compliant.
- Every contextual standard set aside states why its condition is not met.
- Every mandatory gap has an owner, a date and a decision.
- The conclusion follows from the table.

## Guardrails

- Accepting a gap against a mandatory standard belongs to the mission lead and the client, not to the reviewer.
- Do not declare compliance on someone's word: only evidence counts.
- When a standard and a client policy diverge, apply the stricter one and flag the divergence.
- Security findings circulate only to those who must deal with them.

## Connections

- **Upstream**: [Generate the code for an increment](/skills/generer-code).
- **Downstream**: [Run a code review](/skills/revoir-code), [Go live](/skills/mettre-en-production).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Engineering standards](/standards), [RAID log: risks, assumptions, issues, decisions](/templates/registre-raid), [LLMOps and AgentOps checklist](/templates/checklist-llmops), [Security and compliance checklist](/templates/checklist-securite-conformite).
