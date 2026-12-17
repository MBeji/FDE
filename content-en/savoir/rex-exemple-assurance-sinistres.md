---
id: "rex-exemple-assurance-sinistres"
titre: "Lessons learned — Claims handling at an insurer (example)"
resume: "A mission that set out to automate claims settlement decisions, refocused during design on triage, file preparation and anomaly detection, with a human decision. What did not work, and why the refocus saved the value."
secteur: "Insurance"
---

> [!NOTE]
> Fictional example, provided as a model for writing up lessons learned. It illustrates a mission refocused along the way. The orders of magnitude are plausible but describe no real client.

## Context

A European multi-line insurer, personal lines business. Domain: handling of low-value home and motor claims, processed by several regional platforms. The executive committee was asking for “automatic settlement of simple claims”, on the model of what newer market players were announcing. The initial business case, prepared before we arrived, rested almost entirely on reducing claims-handling headcount.

## What we did

- **Frame.** We accepted the ambition as it stood, with a single written caveat: “automatic decision subject to regulatory feasibility and data quality”. A mistake we detail below.
- **Diagnose.** Interviews with claims handlers, loss adjusters, lawyers and the anti-fraud team; analysis of a year of closed files. Main finding: most of the lead time came from back-and-forth over missing documents and from searching for the applicable cover in heterogeneous policy schedules, often scanned as images.
- **Target.** A portfolio centred on automatic decisions for low-value claims, plus two supporting use cases: triage of claim notifications and file completeness.
- **Reinvent.** A two-lane target process: automatic for “simple” files, claims handler for the rest.
- **Design.** This is where the ambition gave way, for three reasons established in four weeks:
  1. **No stable ground truth.** To build the golden set, we had the same files annotated by several experienced claims handlers. On the files deemed simple, they diverged on the decision or the amount in a significant share of cases, because of differing interpretations of the exclusions. You cannot evaluate an agent against a reference the experts do not share.
  2. **An unbounded legal risk.** Legal and compliance required, for any adverse decision, an enforceable statement of reasons and a human route of appeal. The [risk analysis](/templates/analyse-risques-agent) classified the “decide and pay” action as irreversible and of high individual impact.
  3. **Contract data unusable as it stood.** The applicable cover was not structured; extracting it was a project in its own right.

  We put an explicit choice to the committee: pursue automatic decisions on a scope reduced to the bare minimum, or refocus on three use cases with a human decision. The sponsor chose to refocus.
- **Build.** A pilot on two regional platforms: a claim notification triage agent (L3), a file preparation agent that requests missing documents, identifies candidate cover and drafts a summary (L2), and anomaly detection that alerts the anti-fraud team without ever blocking a payment (L1). The settlement decision stays with the claims handler.

## Results

- Average processing time for claims in the pilot scope cut by about a third, driven mainly by fewer back-and-forths over missing documents.
- Files complete when first picked up by a claims handler: a clear majority, against a minority before.
- High acceptance rate of the summaries by claims handlers after three weeks of tuning; candidate cover remains the most corrected element.
- Anomaly detection: useful, but too noisy at first (see below).
- The financial gain is lower than the initial business case, which did not hold up. It is, however, measured against a baseline validated by finance.

## What worked

- **The golden set as an instrument of truth.** It was the annotation exercise, not an expert opinion, that showed the automated decision could not be evaluated. The argument convinced the committee because it came from the insurer's own claims handlers.
- **A choice presented to the committee, not a retreat endured.** Two quantified options, a recommendation, a decision by the sponsor.
- **Targeting preparation rather than decision.** The value lay in the lead time, and the lead time lay in the gathering.
- **The claims handlers involved in annotation** became the pilot's first users.

## What we would do differently

- **Refuse, at framing, an ambition phrased as a solution.** “Automatic settlement” was a case of [technology first](/savoir/techno-d-abord). Reframing it as a problem (“reduce settlement lead time without degrading decision quality”) would have avoided five weeks of targeting on an impracticable use case.
- **Test the ground truth from the diagnosis onwards.** A sample of fifty files annotated by three claims handlers is enough to measure agreement. We did it in design; it should have been done in phase 1.
- **Involve legal and compliance in targeting**, not in design.
- **Do not let a business case based on headcount live on.** It fed the platforms' mistrust right up to the refocus.
- **Calibrate anomaly detection with the anti-fraud team before the pilot.** The first threshold generated more alerts than the team could handle; two weeks were lost raising it.

## Key takeaways

1. Before automating a decision, measure whether the experts agree on it. If they diverge, there is nothing evaluable to automate.
2. Autonomy is set per action: triage at L3, prepare at L2, alert at L1, decide as a human. See the [autonomy levels](/frameworks/niveaux-autonomie).
3. A refocus presented as a quantified choice strengthens the mission; endured, it discredits it. See [turning a mission around](/guides/redresser-mission).
4. Legal is a player in targeting, not a check at the end of design. See [EU AI Act](/frameworks/eu-ai-act) and [responsible AI](/frameworks/ia-responsable).

See also: [golden set from day one](/savoir/golden-set-jour-1), [human-agent collaboration](/frameworks/collaboration-humain-agent), [mission lessons learned](/templates/rex-mission).
