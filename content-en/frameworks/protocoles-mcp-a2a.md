---
id: "protocoles-mcp-a2a"
titre: "Interoperability protocols: MCP and A2A"
resume: "The respective roles of MCP (connecting an agent to tools and data) and A2A (getting agents to communicate), when to adopt them, and how to secure an enterprise MCP gateway."
origine: "Open standards"
---

## In short

Two open standards structure agent interoperability. **MCP (Model Context Protocol)**, initiated by Anthropic, standardises how an agent connects to tools and data: an MCP server exposes tools, resources and prompt templates; the application that hosts the agent connects to it as a client. **A2A (Agent2Agent)**, initiated by Google, standardises communication between agents: an agent publicly describes its capabilities and receives tasks from other agents, without exposing its tools or its inner workings. Both are now governed by open foundations.

In one sentence: **MCP connects an agent to its tools, A2A connects agents to each other.** For an FDE, these standards avoid proprietary integrations that the client would have to maintain alone, but they shift the security question to the gateway.

## When to use it

| Situation | Choice |
| --- | --- |
| Several agents or applications must access the same systems | MCP, behind an enterprise gateway |
| A single agent, a single tool, with no prospect of reuse | Direct call possible; MCP remains a good choice if the platform provides for it |
| Agents in the same system, designed and operated by the same team | Internal orchestration; A2A adds nothing |
| Agents from different domains, teams or vendors that must hand tasks to one another | A2A |

Do not adopt A2A to go “multi-agent”: an inter-agent protocol adds latency and attack surface inside a system that is better off staying centralised.

## How to apply it

### 1. Map the access

Build the agent × tool matrix: which agent calls which tool, read or write. It is the basis of authorisation.

### 2. Put an enterprise MCP gateway between the agents and the information system

Agents never connect directly to the MCP servers. The gateway provides:

- **Authentication**: the identity of the agent, and of the user or the case on whose behalf it acts.
- **Authorisation**: an allowlist of tools per agent, data filtered by scope (the case's customer), approval rules on writes.
- **Audit**: a log of every call (agent, case, parameters, result, duration), linked to the agent's traces.
- **Control**: quotas, rate limits, a catalogue of approved servers, frozen versions of the tool descriptions.

### 3. Address the risks specific to the protocol

| Risk | Countermeasure |
| --- | --- |
| Malicious tool description, or one modified after approval | Internal catalogue, versioned and reviewed descriptions, any change subject to validation |
| Indirect injection through a tool result | Results treated as data; writes subject to checks outside the model |
| Unverified third-party server (supply chain) | Only servers in the approved catalogue can be reached |
| Over-privilege: a server acts with broader rights than the agent | Narrowly scoped tokens, issued by the gateway for the current case |
| Exfiltration through a write tool to the outside | Recipients and content controlled and logged |

### 4. For A2A, put it in a contract

If agents from different teams must cooperate: declared capabilities, format of tasks and results, mutual authentication, each party's responsibility in the event of an error.

## Example

At Voxalis, the IT architect and Marc Dubois (CISO) designed a single MCP gateway, which exposes nine tools, three of them write tools.

| Agent | Authorised tools |
| --- | --- |
| Case Orchestrator | `crm.lire_ticket`, `crm.mettre_a_jour_ticket` |
| Qualification Agent | `crm.lire_ticket`, `crm.mettre_a_jour_ticket` |
| Diagnostic Agent | `supervision.etat_service`, `ligne.lancer_test`, `inventaire.lire_parc`, `incidents.rechercher_connus`, `kb.rechercher` |
| Resolution Agent | `reseau.executer_action`, `supervision.etat_service`, `kb.rechercher` |
| Communication Agent | `crm.lire_ticket`, `client.envoyer_message` |
| Quality Agent | `crm.lire_ticket`, `kb.rechercher` |

Every call carries the case identifier; the gateway filters data on the ticket's customer and refuses any out-of-scope call. `reseau.executer_action` outside the low-risk catalogue triggers an approval request. The audit log is kept for 13 months, like the agents' traces.

A2A was not adopted: the six agents form a system operated by a single team, under an orchestrator. The question will be reopened if an agent from another domain, billing for example, has to receive tasks from Augmented Support.

## Pitfalls to avoid

- **Plugging in MCP servers found online.** Countermeasure: an approved catalogue, a code and description review.
- **A gateway without agent identity.** All calls look alike, the audit is useless. Countermeasure: one service account per agent, the case identifier on every call.
- **Confusing protocol and security.** MCP standardises the connection, not the rights. Countermeasure: authorisation lives in the gateway.
- **A2A inside a single system.** Countermeasure: internal orchestration as long as the agents have a single owner.

## Going further

- Frameworks: [designing an agent's tools](/frameworks/conception-outils), [agent security](/frameworks/securite-agents), [reference architecture](/frameworks/architecture-reference)
- Templates: [tool specification](/templates/specification-outil), [risk analysis](/templates/analyse-risques-agent)
- References: public specifications of MCP and A2A; OWASP Top 10 for LLM Applications (excessive agency, supply chain).
