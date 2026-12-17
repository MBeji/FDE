---
id: "assurer-support"
titre: "Provide support"
description: "Organises and runs the support for a service in production: support tiers, qualification of requests (assistance, defect, incident, change), knowledge base, response times and use of the error reports about an agent. Use before the release into service to organise it, then day to day to handle requests."
entrees: ["Request or report from a user", "Service runbook and documentation", "Support organisation and response-time commitments"]
sorties: ["Request qualified, handled or passed on", "Knowledge base enriched", "Periodic summary of requests"]
---

## Mission

Answer users quickly and correctly, and turn every request into information about the service. The skill guides the operations team, and the agent assisting it, in organising support and then handling requests. For an agent-based system, a report of a wrong answer is the most valuable improvement data there is: it must not get lost.

## When to use it

- Before the release into service: define tiers, channels, response times and knowledge base.
- For every request or report.
- Every week or every month: summary of requests.

Do not use it for a degraded service or an error with an effect: that is [Manage an incident](/skills/gerer-incident).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The request: who, what, when, on which case | Yes | Ask for the case identifier or the time: without it, there is no trace to find. |
| The runbook and the knowledge base | Yes | Handle the request, then write the missing entry. |
| Access to the traces of the case concerned | Yes for a disputed agent answer | Pass it on to the tier that has access. |
| The response-time commitments by type of request | No | Apply the default times agreed with the process owner. |

## Procedure

1. **Organise the tiers.** Tier 1: lead users in the teams, for usage questions. Tier 2: operations team, for diagnosis and defects. Tier 3: engineers and business experts, for fixes. A single entry channel, a named owner per tier.
2. **Qualify each request** in less than one working hour:

   | Type | Sign | Next step |
   | --- | --- | --- |
   | Assistance | The user does not know how to do something | Answer, enrich the knowledge base. |
   | Defect | The service does not do what is specified, not urgent | Fix ticket, prioritised. |
   | Wrong answer from an agent | Result wrong, incomplete or inappropriate | Find the trace, correct the case, add it to the evaluation set. |
   | Incident | Degraded service, error with an effect, security risk | Switch immediately to incident management. |
   | Change request | New expectation, outside the specifications | Pass it on to the process owner. |

3. **Find the case.** For any disputed answer, open the execution trace: inputs, steps, tools called, output. Do not answer on the user's description alone.
4. **Handle or pass on**, within the time for the type. Tell the user what will happen and when.
5. **Fix the effect first.** If a case was handled badly, have a human take it over before looking for the cause.
6. **Capitalise.** Any question asked twice becomes a knowledge base entry. Any confirmed wrong answer becomes a candidate case for the evaluation set.
7. **Close with the user**: confirm that the problem is solved from their point of view.
8. **Summarise.** Volumes by type, response times, recurring issue types, agent errors by category; present them at the periodic review with the process owner.

## Deliverable

1. For each request: a ticket with type, case concerned, diagnosis, action, time taken, closure.
2. The knowledge base: frequently asked questions, procedures, known limits of the service.
3. The periodic summary: volumes, response times, main causes, proposed actions.
4. The list of cases added to the evaluation set.

## Quality criteria

- Every request is qualified and carries the case identifier when there is one.
- Response times by type are measured.
- Every confirmed wrong answer is traced through to its addition to the evaluation set ([MLO-07](/standards#MLO-07)).
- The knowledge base is dated and reviewed.
- The summary links requests to decided actions.

## Guardrails

- When in doubt between a defect and an incident, treat it as an incident.
- Never fix directly in production to help a user out: every fix goes through the normal path.
- A change request is decided by the process owner, not granted by support.
- Do not give a user data they are not entitled to, even to explain an answer.
- Reports are used to improve the service, not to judge the person reporting.

## Connections

- **Upstream**: [Write the documentation](/skills/rediger-documentation).
- **Downstream**: [Manage an incident](/skills/gerer-incident), [Improve continuously](/skills/ameliorer-en-continu).
- **Workflow**: [From go-live to a self-sufficient client](/skills/workflows/transferer-au-client).
- **Resources**: [Operations runbook](/templates/runbook-agent), [AgentOps: running agents in production](/frameworks/agentops).
