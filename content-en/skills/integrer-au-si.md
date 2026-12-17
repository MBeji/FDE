---
id: "integrer-au-si"
titre: "Integrate with the client's information system"
description: "Connects the solution to the client's systems: interface contract, least-privilege service identity, agent tools described for the agent, idempotent and approved writes, failure handling, integration tests. Use as soon as an increment must read from or write to an existing system."
entrees: ["Architecture document and identified interfaces", "Documentation and test environment of the target system", "Agent sheet and granted permissions"]
sorties: ["Integrated and tested tools and connectors", "Versioned tool specifications and interface contracts"]
---

## Mission

Get the solution talking to the client's information system without making it fragile. The skill guides the FDE Build through building the connectors and the agent tools: a contract, minimal permissions, actionable errors, tests. An agent is only useful through what it can read and do; it is only safe if every action is bounded.

## When to use it

- An increment must read from or write to a client system.
- A new tool is added to an agent.
- An existing interface changes version.

Do not use it before access to the system is planned in the architecture document: go back through [Design the technical architecture](/skills/concevoir-architecture-technique).

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The target system, its owner and its documentation | Yes | Have them named; do not reverse-engineer an interface without agreement. |
| A representative test environment | Yes for any write | Log the risk and limit yourself to reads. |
| The agent sheet: planned tools, autonomy, approvals | Yes for an agent tool | Go back through the agent specification. |
| The system's limits: throughput, maintenance windows, volumes | No | Ask for them; assume low limits in the meantime. |

## Procedure

1. **Inventory the interactions**: for each need, read or write, object concerned, frequency, sensitivity.
2. **Choose the most controlled access mode** the system offers: a documented interface first and foremost; never direct access to a database or a screen when an interface exists.
3. **Write the contract**: operations, input and output schemas, errors, version. Commit it to the repository.
4. **Obtain a dedicated service identity**, with only the permissions needed, per environment. No personal account, no long-lived key.
5. **Design each tool for the agent.** One tool per business task rather than per technical call; an explicit name; a description that says when to use it and when not to; typed parameters with examples; short, useful results.
6. **Secure the writes.** Idempotency through a key or a state check; server-side input validation; a human approval rule according to the autonomy level; a named owner.
7. **Handle failure.** Timeout, bounded retries, rate limit, circuit breaker. Errors returned to the agent state the cause and the possible action, without revealing anything internal.
8. **Log** every call and every action with an effect, correlated with the execution trace.
9. **Test.** In the pipeline against test doubles that conform to the contract; in staging, an end-to-end journey on the real systems; then the failure cases.
10. **Have it validated** by the system owner before any write in production.

## Deliverable

1. The connectors and tools, with their tests.
2. One [Tool specification](/templates/specification-outil) per tool exposed to an agent.
3. The interface contracts, versioned in the repository.
4. The table of service identities and their permissions.
5. The integration test report, failures included.

## Quality criteria

- Agents reach the information system only through the tool layer ([API-01](/standards#API-01)).
- Every interface has a versioned contract ([API-02](/standards#API-02)) and every call is authenticated and authorised ([API-03](/standards#API-03)).
- Every write is idempotent ([API-04](/standards#API-04)), validated ([API-05](/standards#API-05)), approved according to its rule and has an owner ([AGT-03](/standards#AGT-03)).
- Timeouts, limits and circuit breaker are in place ([API-06](/standards#API-06)); errors are actionable by an agent ([API-07](/standards#API-07)).
- Every agent has its own identity and no superfluous tool ([AGT-04](/standards#AGT-04)); tool descriptions are written for it ([AGT-09](/standards#AGT-09)).
- Integration tests run in the pipeline and in staging ([API-08](/standards#API-08)).

## Guardrails

- No write to a production system without its owner's written agreement and without a prior trial in a test environment.
- Never bypass a client access control, not even temporarily.
- Do not expose to an agent a tool its mission does not need.
- Load tests on a client system are scheduled with its team.

## Connections

- **Upstream**: [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Downstream**: [Automate the tests](/skills/automatiser-tests), [Run the technical tests](/skills/tester-technique).
- **Workflow**: [Building a verified increment](/skills/workflows/construire-un-increment).
- **Resources**: [Designing an agent's tools](/frameworks/conception-outils), [Interoperability protocols: MCP and A2A](/frameworks/protocoles-mcp-a2a), [Data and IT systems readiness review](/templates/revue-donnees-si), [Tools before prompts](/savoir/outils-avant-prompts).
