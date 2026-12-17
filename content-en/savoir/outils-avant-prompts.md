---
id: "outils-avant-prompts"
titre: "Tools before prompts"
resume: "Invest first in the quality of the tools and context given to the agent. Most of the errors people try to fix in the prompt originate at the interface between the agent and its tools."
secteur: ""
---

## Context

The agent gets something wrong; the team adds a paragraph to the system prompt. Six weeks later, the prompt runs to four pages of contradictory exceptions, and the agent still calls the wrong tool with the wrong identifier. The cause lies elsewhere: ambiguous tool names, raw API responses with three hundred fields, unreadable error messages.

## The pattern

Treat the agent-tool interface as a product. First design tools built for the agent (not a mirror of the existing APIs) and take care over what goes into its context. The prompt comes afterwards, and it stays short.

## Why it works

- **The agent chooses on the name, the description and the parameters.** Ambiguity there cannot be reliably fixed with an instruction.
- **Tool results take up most of the context.** Their noise degrades reasoning and drives up cost.
- **A constraint in the tool is deterministic; an instruction is probabilistic.** Filtering on the ticket's customer ID inside the tool beats forbidding it in the prompt.
- **Fewer, better-designed tools per agent reduce selection errors.** At Voxalis, diagnosis accuracy fell from 91% to 84% when a single agent carried all nine tools and the remediation rules.

## How to implement it

1. **Read the traces before touching the prompt.** Classify fifty errors: wrong tool, wrong parameters, result misread, missing information, faulty reasoning. Fix the error where it originates.
2. **Design the tool at task level.** `supervision.etat_service` returns the service status and the alarms for the ticket's customer, not an export of the monitoring system.
3. **Describe the tool as you would to a new colleague**: when to use it, when not to, parameter format with an example, what comes back. Prefix by system (`crm.`, `reseau.`).
4. **Return little, and make it readable**: plainly named fields, calculations done by the code, pagination, stable identifiers.
5. **Write errors that say what to do**: “site not found, check the site identifier format” rather than a 500 code.
6. **Put the guardrails in the tool**: scope filter, approval, deduplication. The duplicate messages sent during the Voxalis pilot belong at this level: a check in `client.envoyer_message`, not one more instruction.
7. **Evaluate tool selection** on a dedicated set, replayed whenever a description changes.

Record each tool in a [tool specification](/templates/specification-outil), with its owner on the IT side.

## Limits

- **A clear prompt is still needed**: role, priorities, escalation conditions. It is short because the tools carry the rest.
- **A tool that does everything hides a workflow.** If the sequence is always the same, own it; see [do you need an agent?](/frameworks/faut-il-un-agent)
- **The cost sits with IT.** Every tool has an owner, permissions and maintenance. Negotiate it in the Design phase.
- **Some errors are genuine knowledge gaps.** They are addressed through context: rules, examples, up-to-date documents.

See also: [tool design](/frameworks/conception-outils), [context engineering](/frameworks/context-engineering), [MCP and A2A protocols](/frameworks/protocoles-mcp-a2a), [writing a system prompt](/guides/ecrire-system-prompt).
