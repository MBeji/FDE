---
id: "concevoir-un-agent"
titre: "Designing an agent from A to Z"
resume: "From mission to agent sheet in eight steps, in the order that avoids rewriting everything: scope, tools, autonomy, guardrails, evaluation criteria, and only then the prompt."
duree: "9 min"
---

## The goal

An [agent sheet](/templates/fiche-agent) validated by the business owner, security and operations, and an executable evaluation set, before the first line of prompt. The order of the steps is not a convention: each one constrains the next. Tools bound what the agent can do, autonomy what it can do alone, guardrails what can go wrong, criteria what will be judged. The prompt merely puts these decisions into words.

Filling in the sheet takes 3 to 4 hours; the decisions it records take several days with the business, security and the system owners. The [Agent Designer](/outils/agent-designer) tool produces its outline, without sparing you any of those decisions. The example followed here is the Diagnostic Agent of the [Voxalis case](/guides/cas-fil-rouge).

## The eight-step approach

### 1. Check that you need an agent

Run the use case through the six questions of the [solution ladder](/frameworks/faut-il-un-agent), or through the [Agent or not?](/outils/agent-ou-pas) tool. Demand the result of the rung below on real cases before climbing. At Voxalis, ticket qualification remains a single model call; diagnosis justifies an agent because the order of checks depends on what monitoring and the line test reveal. Record the decision in an [ADR](/templates/adr).

### 2. Write the mission in one sentence

Action verb, result produced, beneficiary. The sentence names a result, not an activity.

| | Wording |
| --- | --- |
| Redo | “Help advisors diagnose incidents.” |
| Kept | “Establish the technical diagnosis of an SME incident, with supporting evidence, so that the case is resolved without back-and-forth between support tiers.” |

Two tests. If the sentence links two results with “and”, the agent is too broad. If you cannot attach three or four measurable criteria to it, it is too vague. Those of the Diagnostic Agent: correctness of at least 90% on the golden set, diagnosis returned in 3 minutes at the 95th percentile, €0.20 at most per diagnosis, 85% of diagnoses accepted without correction by the advisor.

### 3. List what it does not do

Three categories: excluded tasks, decisions reserved for humans, excluded populations or cases. The Diagnostic Agent does not remediate, changes no configuration, does not contact the customer, and handles neither key account leased lines nor security incidents.

> [!IMPORTANT]
> Every exclusion must be enforced by something other than an instruction: a missing tool, a filter, a denied permission. An exclusion that rests only on the prompt is a wish.

### 4. Design the tools before the prompt

An agent's real capabilities are its tools. Design them first (see [tool design](/frameworks/conception-outils) and the [tools before prompts](/savoir/outils-avant-prompts) pattern), with one [specification](/templates/specification-outil) per tool.

- **Few tools, no overlap.** If two tools answer the same question, the agent hesitates. Voxalis measured it: with nine tools and the remediation rules in a single agent, diagnosis correctness fell from 91% to 84%. The Diagnostic Agent keeps only five, all read-only.
- **Designed for the model, not copied from the API.** A tool returns what is needed to decide, not the raw payload of the source system.
- **Errors that say what to do.** “Monitoring unavailable, retry once then conclude with low confidence” beats an error code.
- **Risk judged on the effect, not on the verb.** `ligne.lancer_test` reads, but can cause a micro-outage: medium risk.

```text
ligne.lancer_test(identifiant_ligne)
Measures the synchronisation and throughput of a line. Causes a micro-outage
of the service: reserve it for cases where the result settles between two hypotheses.
Returns: synchronisation status, measured throughputs, timestamp.
Error “ligne_introuvable”: check the identifier with inventaire.lire_parc.
```

Quick test: can a colleague from outside the mission use the tool from its description alone?

### 5. Set autonomy per tool

A global level (“the agent is L3”) is not enough. Cross tools with situations, following the [autonomy levels](/frameworks/niveaux-autonomie).

| Tool | Situation | Rule |
| --- | --- | --- |
| Monitoring, inventory, known incidents, knowledge base | All | No approval |
| `ligne.lancer_test` | Outside the customer's business hours | No approval |
| `ligne.lancer_test` | During the customer's business hours | Case supervisor approval |

In the same breath, write down the condition for extension: move to L4 on an issue type after 500 consecutive diagnoses at 95% correctness or better, validated by the AI governance committee.

### 6. Define the guardrails

Start from the [risk analysis](/templates/analyse-risques-agent): for each risk, a [guardrail](/frameworks/garde-fous) placed preferably outside the model. Order of preference: access rights, code checks, budget limits, and last of all the instruction.

| Risk | Guardrail |
| --- | --- |
| Malicious instruction in the ticket | Customer text passed as data, adversarial set of 120 cases |
| Diagnosis without evidence | Each cause cites a tool result, checked by code |
| Out-of-scope access | Tools filter on the ticket's customer identifier |
| Call loop | 12 tool calls, €0.50 and 5 minutes at most per case |

Add the escalation conditions, worded so they can be tested: low confidence, more than 8 calls without a conclusion, tool unavailable for more than 60 seconds, suspected security incident.

### 7. Write the evaluation criteria

One line per dimension: test set, scoring method, threshold. For the Diagnostic Agent: cause correctness on 600 cases, scored by code; evidence quality on 150 cases, by an LLM judge calibrated on 50 cases scored by the experts; robustness on the 120 adversarial cases, at 100%; calibration, so that “high” confidence is right in at least 97% of cases. A criterion whose test you cannot write is not a criterion. The full method is in [Building the evals](/guides/construire-les-evals).

### 8. Write the prompt, at last

At this stage, the [system prompt](/templates/system-prompt-agent) is largely a transcription: mission, situation, tool use, output format, escalation cases. See [Writing the system prompt](/guides/ecrire-system-prompt). Then run the golden set, read the failures and fix them in the right place.

| Symptom | Fix first |
| --- | --- |
| Wrong tool called, needless calls | The description and the split of the tools |
| Out-of-scope action or access | Permissions and filters |
| Malformed output | The output schema and its validation |
| Wrong reasoning on an issue type | The prompt or the knowledge provided |

## Common mistakes

- **Starting with the prompt.** You get a demo, then discover the tools, permissions and criteria by rewriting everything.
- **Copying the tools from existing APIs.** The agent inherits the complexity of the IT systems instead of an interface designed for it.
- **Writing the sheet without the business.** The mission and the limits are validated with the business owner, not after the fact.
- **Forgetting the off switch.** Who deactivates the agent, how, and what the degraded mode is: to be written before the pilot, not during the incident.
- **Multiplying agents in anticipation.** Split on a measurement, as Voxalis did, not on a hunch ([premature multi-agent](/savoir/multi-agents-premature)).

## Checklist

- [ ] The rung chosen is justified and recorded in an ADR.
- [ ] The mission fits in one sentence, names a result and carries measurable criteria.
- [ ] The “does not do” list exists, and each exclusion is enforced outside the prompt.
- [ ] Each tool has a tested description, a risk level and an owner.
- [ ] Autonomy is set per tool and per situation, with its condition for extension.
- [ ] Each risk has a guardrail, hard limits are quantified, escalations are testable.
- [ ] Each criterion has its test set, its scoring method and its threshold.
- [ ] The prompt was written last and evaluated on the golden set.
- [ ] The business owner, security and operations have validated the sheet.
