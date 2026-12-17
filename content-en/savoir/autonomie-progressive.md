---
id: "autonomie-progressive"
titre: "Progressive autonomy"
resume: "Start low, then widen autonomy tool by tool, on evidence, under conditions written in advance. Trust is built on a track record, not on a demo."
secteur: ""
---

## Context

Two symmetrical mistakes. Launching the agent autonomously “because the demo worked”: the first visible incident destroys trust that will take months to rebuild. Or leaving it under approval indefinitely “to be safe”: the value is never captured, and humans approve without reading.

## The pattern

Set the [autonomy level](/frameworks/niveaux-autonomie) **per tool and per situation**, start at the level the available evidence justifies, and write down in advance what triggers widening, and what triggers rollback. At Voxalis: two weeks of shadow mode, then the Resolution Agent at L3 on the low-risk remediation catalogue only and at L2 beyond it; the Communication Agent at L3 for status messages, at L2 for any commercial gesture.

## Why it works

- **The blast radius stays bounded** while the real failure modes are discovered.
- **Written conditions take the heat out of the decision.** Neither the impatient sponsor nor the worried CISO decides on gut feel: the threshold is met, or it is not.
- **Granularity captures value early.** Reads and status messages do not wait for network actions to prove themselves.
- **Human approval produces the evidence.** Every approval, correction or rejection at L2 is an evaluation data point.

## How to implement it

1. **Classify each tool by risk**: read, reversible write, irreversible write or write with customer or financial impact.
2. **Set the starting level** for each tool and situation pair, in the [agent sheet](/templates/fiche-agent) and the [human-agent matrix](/templates/matrice-humain-agent).
3. **Write the widening conditions**: volume observed, quality threshold, no serious incident, body that decides. At Voxalis, the Diagnostic Agent moves to L4 on a given reason after 500 consecutive diagnoses at least 95% accurate on that reason, on approval by the AI governance committee.
4. **Write the fallback conditions**: below which threshold the agent drops a level, without waiting for a meeting.
5. **Instrument L2**: rate of approval without modification, correction rate, decision time.
6. **Have the tool layer enforce approval**, not an instruction in the prompt.
7. **Log every level change** in the [agent registry](/templates/registre-agents).

## Limits

- **High-volume L2 breeds reflex approval.** An approval rate close to 100% with a few seconds per decision signals a sham control: prove and move up, or reduce the flow submitted.
- **Some actions will never move up** (commercial gestures, irreversible actions). Write it down, so the debate is not reopened every quarter.
- **An unreachable condition is a refusal.** Five hundred cases on a rare reason take years: calibrate the volume on the real flow.
- **Evidence expires.** After a change of model, prompt or tool, replay the evaluations before keeping the level reached.

See also: [guardrails](/frameworks/garde-fous), [AI governance](/frameworks/gouvernance-ia), [shadow mode](/savoir/mode-fantome).
