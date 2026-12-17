---
id: "chiffrer-la-valeur"
titre: "Quantifying the value of a use case in two days"
resume: "A two-day method to move from a gut feeling to a value range you can defend in front of finance: value tree, volume × unit gain × capture rate, baseline and sign-off."
duree: "9 min"
---

## The goal

In two days, an annual value expressed as a range, where every assumption has a source and an owner, anchored on a baseline that finance recognises. Not a full business case: enough to decide at gate G2 of the [Target](/methode/cibler) phase, complete the [use case canvas](/templates/canevas-cas-usage) and open the [value register](/frameworks/registre-de-valeur).

The formula fits on one line: **annual value = volume × unit gain × capture rate.**

| Term | Definition | Expected source |
| --- | --- | --- |
| Volume | Number of units handled per year: tickets, files, orders | Management system, confirmed by finance |
| Unit gain | Difference between the cost (or margin) per unit today and in the target | Signed baseline, reasoned target |
| Capture rate | Share of the theoretical gain that actually shows up in the accounts | A management decision, not a calculation |

## The two-day approach

### Day 1, morning: build the value tree

Link the use case to a P&L line with a [value tree](/frameworks/arbre-de-valeur): costs, revenue, risks. Quantify only the branches you will be able to measure, two at most.

To ask the process owner: “If this use case succeeds, which number on your dashboard moves, and which budget line follows?”

At [Voxalis](/guides/cas-fil-rouge), two branches: efficiency (cost per ticket) and retention (SME churn). NPS is tracked but not converted into euros: its economic effect is already counted in churn.

### Day 1, afternoon: establish the baseline

Get from finance the volume and the fully loaded cost of the scope. To ask management control: “What fully loaded cost do you recognise for this domain, over which period, with which allocation keys?”

Voxalis: 420,000 tickets a year, €17.2M fully loaded cost, i.e. €41 per ticket. This figure becomes the baseline for the whole mission.

### Day 2, morning: unit gain, capture, range

1. **Unit gain.** Start from the [task decomposition](/frameworks/decomposition-taches): which tasks disappear, which get shorter, over what share of the volume. Voxalis targets €26 per ticket, a gain of €15, in line with the ambition set at framing (one third less).
2. **Potential.** €15 × 420,000 tickets = €6.3M a year. That is not the value; it is the ceiling.
3. **Capture.** Time saved becomes a financial gain only if a decision converts it: leavers not replaced, outsourcing reduced, extra volume absorbed without hiring. Voxalis assumes 60%, i.e. €3.8M a year. The rest is not lost: part of the freed capacity is reassigned to proactive customer support, and the levers chosen (not replacing leavers, reducing overflow outsourcing) do not act overnight.
4. **Second branch.** Retention: churn brought down from 11.5% to 10.0% on €240M of recurring revenue preserves €3.6M of revenue, i.e. €1.6M at a 45% margin. Count margin, never revenue.
5. **Total.** €3.8M + €1.6M = €5.4M a year at steady state.
6. **Range.** Vary the most fragile assumption and show what it gives. Here, capture:

| Capture rate | Annual efficiency gain |
| --- | --- |
| 40% (low) | €2.5M |
| 60% (chosen) | €3.8M |
| 80% (high) | €5.0M |

Retention is added in all three cases. Present the range and say which of the three values you recommend booking, and why.

### Day 2, afternoon: get finance to sign off

One hour with the CFO or their management controller. You do not present a result there: you get assumptions validated, one by one.

What to say: “Here are our assumptions. For each one, I give you the source and our level of confidence. Which would you agree to put into a budget trajectory, and which do you want us to firm up?”

At Voxalis, Julien Faure validated prudent assumptions: 60% capture, a three-year ramp-up (€1.2M, then €4.3M, then €5.4M of benefits) and fully loaded costs (€3.1M initial investment, €1.2M recurring cost a year). Result over three years: €10.9M of benefits for €5.9M of costs, a net gain of €5.0M, an 85% ROI and payback in month 21. This full calculation belongs to the [business case](/templates/business-case) and the [Business case](/outils/business-case) tool.

Confirmation message, to send the same evening:

> “Thank you for the session. We are keeping: a baseline of €41 per ticket on 420,000 tickets (source: management control); a target of €26; 60% capture; retention counted as margin, at 45%. Annual value at steady state: €5.4M. Unless we hear from you by Friday, we will enter these assumptions in the value register.”

## Classic mistakes

- **Double counting.** Three use cases claim the same minutes saved on the same ticket; an FCR gain and an MTTR gain are converted twice into the same FTEs. Countermeasure: quantify at domain level, then allocate across the cases. Voxalis's five use cases share a single envelope of €5.4M.
- **Uncaptured time savings.** “Minutes saved × volume × hourly cost” shows up nowhere if nobody decides what happens to the freed time. Countermeasure: name the capture mechanism and who decides it; failing that, count zero.
- **Steady state from year one.** Countermeasure: an explicit ramp. Voxalis counts only €1.2M in the first year.
- **Forgotten recurring costs.** Inference, operations, maintenance: €1.2M a year at Voxalis, including a 3-FTE AgentOps team. See [business case and TCO](/frameworks/business-case-tco).
- **False precision.** Writing €3.78M suggests an accuracy the assumptions do not have. Countermeasure: one decimal place, and a range.
- **The imported ratio.** A gain observed elsewhere is an order of magnitude to check, not an assumption. Countermeasure: recompute it on the client's volumes and costs.
- **The unsigned baseline.** Without a recognised starting point, value remains [declared](/savoir/valeur-declarative) and will be contested at [impact measurement](/frameworks/mesure-impact) time.

> [!TIP]
> Quantified value is not realised value. Three months after roll-out, Voxalis measures €29 per ticket against an 18-month target of €26. The [value dashboard](/templates/tableau-de-bord-valeur) tracks that gap: that is its job.

## Checklist

- [ ] The use case is linked to a P&L line by a value tree.
- [ ] Two branches at most are quantified; the other indicators are tracked without being converted into euros.
- [ ] The baseline volume and unit cost come from finance, with source and period stated.
- [ ] The unit gain is reasoned through the task decomposition, not an imported ratio.
- [ ] The capture rate is explicit, with its mechanism and its decision-maker.
- [ ] Revenue is counted as margin.
- [ ] Value is presented as a range, with a ramp-up.
- [ ] Recurring costs are in the calculation.
- [ ] No gain is counted in two use cases.
- [ ] Finance has validated each assumption; the written confirmation has gone out.
- [ ] The assumptions are entered in the value register.
