---
id: "eliminer-automatiser-agentifier"
titre: "Eliminate, re-engineer, automate or agentify: the decision grid"
resume: "Four possible verdicts for each segment of a flow, in a fixed order, reached on measured facts. Avoids building an agent where removing a step, redesigning the flow or a simple script is enough."
origine: "In-house, after Lean, Michael Hammer and zero-based redesign (Bain)"
---

## In short

Faced with a step that costs time or money, there are four answers: **eliminate** it, **re-engineer** the flow that makes it necessary, **automate** it with a rule, or **agentify** it, that is, hand it to a model. Each costs more to build and to operate than the one before: the order is therefore fixed.

The grid gives one verdict per flow segment, on measured facts. It avoids the two most expensive mistakes: an agent where eliminating the step would have been enough, and an agent placed on a broken flow. It extends an old principle of re-engineering, which Michael Hammer summed up as “don't automate, obliterate”, and zero-based redesign: nothing survives just because it existed.

## When to use it

- In the [Target](/methode/cibler) phase, after the diagnosis, before writing a single use case sheet.
- In the [Reinvent](/methode/reinventer) phase, to review the target process: every step that remains must have passed the grid.
- When faced with the request “we need an agent for this step”.

Three tools fit together and must not be confused. This grid decides at the level of the **flow segment**. [Task decomposition](/frameworks/decomposition-taches) then allocates the **tasks of a job**. Finally, the [solution ladder](/frameworks/faut-il-un-agent) chooses the **level of solution**, from a single model call to a multi-agent system.

## How to apply it

### 1. Split the flow into segments, with their facts

A segment is one activity, or a group of activities between two handoffs. For each one, gather what the [trace-based diagnosis](/templates/diagnostic-flux-traces) measured: volume, lead time, share of waiting, rework rate, value category, stake in euros.

### 2. Ask four questions, in order

1. **Value.** Does the step survive the sort of the [value stream map](/frameworks/value-stream-mapping)? If it is waste: eliminate.
2. **Health of the flow.** Does the segment's lead time or cost come from the work itself, or from how it is organised: waiting, handoffs, rework, multiple paths for the same outcome? If it is the organisation: re-engineer first.
3. **Specifiability.** Are the inputs structured and the rule stable, written down and verifiable? If so: automate, deterministically.
4. **Bounded judgement.** Does the work require interpretation, and does it pass the six questions of the [solution ladder](/frameworks/faut-il-un-agent)? If so: agentify. Otherwise, the step stays with a human, who is given better tools.

### 3. Read the matrix

One filter comes before the matrix: whatever has neither value for the customer nor a real obligation is eliminated, whichever cell it falls in.

| | Specifiable work: written rules, structured data | Judgement work: free text, variable path |
| --- | --- | --- |
| **Healthy flow**: little waiting, little rework | **Automate** | **Agentify** |
| **Degraded flow**: waiting, handoffs, rework | **Re-engineer**, then automate what remains | **Re-engineer**, then agentify what remains |

The bottom-right cell is the most dangerous. That is where the sticking-plaster agent is born: it absorbs the flaws of the flow instead of making them disappear.

### 4. Check the signals for each verdict

| Verdict | Measured signals | What is delivered | Who builds it |
| --- | --- | --- | --- |
| Eliminate | Step classified as waste; a check that stopped nothing over the period; a handoff that exists only because of the org chart | A decision by the process owner and an updated procedure | Nobody |
| Re-engineer | Waiting exceeds handling; high rework or reopen rates; more than three handoffs; many paths for the same outcome | A [target process](/templates/processus-cible-ai-native) | The business, with the FDE Design |
| Automate | Logic entirely specifiable; data accessible through an API; high volume | A rule, a script, an integration: rung 1 of the ladder | The FDE Build or the IT department, in days |
| Agentify | Free text or attachments; order of checks that depends on what is found; the six questions of the solution ladder passed | A [design card](/templates/fiche-conception-processus-agentique), then the rung 2 to 5 set by the ladder | The pair, in weeks |
| Keep with the human | Relationship, arbitration, accountability; irreversible error | An equipped workstation: file prepared, search, summary | The pair |

The thresholds are benchmarks to calibrate on the domain, not constants.

### 5. Quantify the value by verdict

Present separately the value of eliminations and re-engineering, obtained without AI, and that of automations and agents. Three reasons: an elimination is the only gain with no recurring cost; the sponsor sees what AI really brings; the [business case](/templates/business-case) does not attribute to agents a gain they did not produce. Then rank the segments by their effect on the outcome, with the [value tree](/frameworks/arbre-de-valeur).

### 6. Have the verdicts validated at gate G2

The process owner validates each elimination: they are accountable for it. Discarded verdicts are written down, with their reason.

## Example

The verdicts reached at Voxalis on the handling of a technical incident, based on the process sheet and the traces.

| Segment | Measured fact | Verdict |
| --- | --- | --- |
| Queues between tier 1 and tier 2 | 12.7 h, i.e. 41% of the lead time, with no work at all | Re-engineer: three lanes replace the two tiers |
| Fresh information gathering by tier 2 | 2.4 h; checks redone on 41 of the 50 tickets reviewed | Eliminate |
| Writing the transfer to tier 2 | Exists only because of the change of tier | Eliminate |
| Additional information requested from the customer | 23% of incidents; 8.5 h including waiting | Re-engineer: gather the information as soon as the issue is reported |
| Ticket qualification | Customer's free text; 9% errors | Agentify, at rung 2 |
| Choice of lane | Written criteria: issue type, action risk, collective incident, open complaint | Automate: lane entry rules, coded and applied by the case orchestration |
| Information gathering and diagnosis, excluding rework | 4.5 h across 4 tools; the order of checks depends on the results | Agentify, at rung 4 |
| Remediation of recurring issue types | 12 documented issue types, 58% of incidents | Agentify on the catalogue of low-risk actions; human decision beyond it |
| Checking service restoration | One check, one expected result | Automate |
| Commercial gesture | A decision that commits the company | Keep with the human |
| Front-door chatbot, the initial request | Opening the ticket accounts for 0.1 h | Discarded |

Of eleven segments, two are eliminated, two call first for re-engineering and two for simple automation. Agents only come in afterwards, on three segments. It is the disappearance of the queues between tiers, not an agent, that removes the largest item of lead time.

## Pitfalls to avoid

- **The sticking-plaster agent.** An agent that chases, re-keys or reconciles hides a broken flow. Countermeasure: question 2 before question 4. See [Automating the as-is](/savoir/automatiser-l-existant).
- **Skipping elimination because it upsets people.** Eliminating a check or a handoff touches someone's territory. Countermeasure: bring the measured fact and let the process owner decide.
- **Crediting AI with the whole gain.** Countermeasure: two separate lines in the business case.
- **A verdict without a fact.** Countermeasure: no verdict on an unmeasured segment; write it down as a hypothesis to be checked.
- **A single verdict for the whole process.** “We are agentifying after-sales” is not a verdict. Countermeasure: one verdict per segment. See [Agents everywhere](/savoir/agent-partout).

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Interactive tool: [Agent or not?](/outils/agent-ou-pas), for the level of solution of the agentified segments
- Frameworks: [value stream mapping](/frameworks/value-stream-mapping), [do you need an agent?](/frameworks/faut-il-un-agent), [task decomposition](/frameworks/decomposition-taches), [zero-based reinvention](/frameworks/reinvention-zero-base)
- Templates: [trace-based flow diagnosis](/templates/diagnostic-flux-traces), [use case sheet](/templates/canevas-cas-usage)
- References: Michael Hammer, “Reengineering Work: Don't Automate, Obliterate” (Harvard Business Review, 1990); Bain, zero-based redesign.
