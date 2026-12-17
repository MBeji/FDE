---
id: "conception-outils"
titre: "Designing an agent's tools"
resume: "The rules for designing tools an agent uses correctly: task-oriented, unambiguous, with usable responses, safe by construction and tested with the agent itself."
origine: "In-house, after Anthropic"
---

## In short

A tool is the interface between a model and the information system. All the agent sees of the tool is its name, its description, its parameters and what it returns: that is its only documentation. A badly designed tool produces errors no prompt can recover. Anthropic recommends taking as much care over the agent-tool interface as over a human-computer interface; field experience confirms it: **it is the highest-return investment you can make in an agent.**

For an FDE, the tool is also the security boundary: what the tool does not allow, the agent cannot do.

## When to use it

- In the [Design](/methode/concevoir) phase, for each tool listed in the [agent sheet](/templates/fiche-agent), before writing the system prompt.
- When an agent chooses the wrong tool, invents parameters or chains unnecessary calls.
- Before exposing an existing API to an agent through a gateway.

## How to apply it

### 1. Apply the nine rules

| Rule | In practice | Error avoided |
| --- | --- | --- |
| **Task-oriented** | One tool per business intent, not one per API endpoint; it aggregates the calls required | The agent orchestrates five low-level calls and gets lost |
| **Explicit name** | `domaine.verbe_objet`, with no synonyms between tools | Confusion between two similar tools |
| **Complete description** | What it does, when to use it, when not to use it, side effects | Use out of context |
| **Unambiguous parameters** | Strict types, enumerations, units, formats; identifiers rather than free text | Invented or badly formatted parameters |
| **Concise, usable response** | Fields useful to the decision, readable labels, pagination | Saturated context, key information buried |
| **Actionable errors** | Say what failed and what to do next | Loops of identical retries |
| **Idempotence** | Idempotency key on every write | Actions executed twice |
| **Read and write separated** | Never one tool that both reads and writes | A write triggered by a simple lookup |
| **Least privilege** | Scope filtered by the case context, rights specific to each agent | Access to out-of-scope data |

### 2. Classify the risk and set the approval

For each write tool: reversibility, impact, approval rule. The check runs in the tool or the gateway, not in the prompt. See [guardrails](/frameworks/garde-fous).

### 3. Test with the agent

Replay the golden set and read the traces: tool chosen, parameters passed, number of calls, errors. Measure the rate of erroneous calls per tool. Rewrite the tool's description or response, then measure again. Also have the agent read the specification and ask it what it understands: ambiguities show up quickly.

### 4. Document

One [tool specification](/templates/specification-outil) per tool: contract, risk, owner, approval rule, example calls.

## Example

`reseau.executer_action` is the most sensitive tool in Augmented Support: it acts on the network. The first version exposed the configuration API directly; it was redesigned.

| Aspect | Design chosen |
| --- | --- |
| Intent | Execute **one action from the remediation catalogue** on a customer's service, not an arbitrary command |
| Parameters | `action_id` (enumeration from the catalogue), `service_id` (identifier of the current ticket, imposed by the gateway), `motif` (short traced text), `cle_idempotence`, `simulation` (boolean) |
| Response | Status, result of the post-action check, service state before and after, execution identifier |
| Errors | “Action outside the low-risk catalogue: human approval required, request created”; “Action already executed with this key: previous result returned” |
| Risk and approval | Low-risk catalogue executed at L3; any other action moves to L2, approval by the case supervisor |
| Privilege | Granted to the Resolution Agent only; the Diagnostic Agent has no access to it |

The `simulation` parameter was used during the two weeks of shadow mode: the agent prepared and “executed” its actions with no real effect, which made it possible to compare its decisions with the advisors'. The same idempotency logic, applied after the fact to `client.envoyer_message`, fixed the two incidents of duplicate messages in W24.

## Pitfalls to avoid

- **Exposing the API as it is.** Countermeasure: start from the business intents in the agent sheet, not from the API catalogue.
- **Descriptions written for developers.** Countermeasure: write for a reader who does not know the information system and must choose between nine tools.
- **Returning everything the API returns.** Countermeasure: keep only the fields useful to the decision; the rest remains accessible by identifier.
- **Technical error messages.** An HTTP code teaches the agent nothing. Countermeasure: every error says what to do next.
- **Writing without idempotence.** Countermeasure: a mandatory key on every tool that writes, tested by replay.

## Going further

- Frameworks: [anatomy of an agent](/frameworks/anatomie-agent), [guardrails](/frameworks/garde-fous), [MCP and A2A protocols](/frameworks/protocoles-mcp-a2a)
- Template: [tool specification](/templates/specification-outil)
- Field knowledge: [tools before prompts](/savoir/outils-avant-prompts), [shadow mode](/savoir/mode-fantome)
- Reference: Anthropic, “Building Effective Agents” — the care to take over the agent-tool interface.
