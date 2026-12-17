---
id: "mode-fantome"
titre: "Shadow mode"
resume: "Run the agent on the real flow, alongside the existing process and with no effect at all, then compare its decisions with the humans' before authorising the first action."
secteur: ""
---

## Context

The offline evaluations pass. But production is not the golden set: the real distribution of cases, system latency, incomplete data, situations nobody thought to annotate. Finding that out through a customer incident costs the trust of an entire site.

## The pattern

Connect the agent to the real flow, in real time, with its real read tools. Write actions are intercepted and logged instead of executed. Then compare, case by case, what the agent would have done with what the humans did. At Voxalis, two weeks of shadow mode preceded any real action on the Nantes site.

## Why it works

- **You test on the real distribution**, including cases missing from the golden set.
- **You produce the evidence for the first autonomy decision**: an agreement rate measured on the real flow, not an impression.
- **Disagreements teach in both directions.** The human is not the ground truth: manual qualification at Voxalis had a 9% error rate.
- **The plumbing gets tested**: load, latency, cost per case, behaviour when a tool does not respond.

## How to implement it

1. **Intercept writes in the tool layer.** The gateway replaces execution with a record of the intended action. Never rely on a “do not act” instruction. At Voxalis, three of the nine tools write: `crm.mettre_a_jour_ticket`, `reseau.executer_action`, `client.envoyer_message`.
2. **Hunt down reads with side effects.** `ligne.lancer_test` reads, but can cause a micro-outage: decide explicitly whether it runs in shadow mode.
3. **Define the comparison** step by step: qualification, diagnosis, intended action, message. Classify each disagreement: agent wrong, human wrong, both answers acceptable, undecidable.
4. **Review disagreements every day** with the business expert, and add the instructive cases to the golden set.
5. **Set the exit criteria in advance** in the [pilot plan](/templates/plan-pilote): duration, minimum volume, agreement rate per step, zero inappropriate intended actions, signatory.
6. **Tell the teams what is running**, and that nothing changes for the customer. A shadow agent discovered by chance becomes a rumour.

## Limits

- **The agent never sees the effect of its actions.** If the intended restart would have failed, the rest of the reasoning goes untested. Complement with a test environment, then start at L2.
- **Neither human-agent interaction nor adoption is tested.** That is what the pilot is for.
- **A dialogue cannot be replayed in shadow mode**: the customer's replies depend on the messages actually sent.
- **Shadow mode costs full inference without producing value.** Two to four weeks are usually enough. Beyond that, you are putting off a decision.

See also: [progressive autonomy](/savoir/autonomie-progressive), [POC, pilot, production](/frameworks/poc-pilote-production), [running a successful pilot](/guides/reussir-le-pilote), [AgentOps](/frameworks/agentops).
