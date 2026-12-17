---
id: "tranche-verticale"
titre: "The vertical slice"
resume: "Take a single case end to end, under real conditions, rather than building every component halfway. Narrow and complete beats broad and hollow."
secteur: ""
---

## Context

At the start of the Build phase, the reflex is to move forward layer by layer: all the connectors, then all the agents, then the workstation. Eight weeks later, six components are “60% done”, nothing works end to end and no user has seen anything. The integration problems, meanwhile, are waiting at the end.

## The pattern

Take **a single case** (one reason, one segment) and push it through every layer: real input, real tools, guardrails, evaluation, tracing, end user. At Voxalis, the prototype (W18 to W21) handled only one of the twelve recurring reasons, “access synchronisation loss”, but all the way from the ticket's arrival to the message confirming to the customer that service was restored.

## Why it works

- **Integration risks surface in week 2, not week 10**: access rights, API latency, data quality, security sign-off.
- **Every layer is forced to decide**: output schema, escalation conditions, logging, shutdown procedure.
- **Architecture decisions are taken on measurements.** It was on the slice, started with a single agent, that Voxalis observed diagnosis accuracy dropping from 91% to 84% when the same agent carried the nine tools and the remediation rules. The split between Diagnosis and Resolution comes from there.
- **The business judges an outcome**: an incident resolved, not a diagram.
- **The skeleton is in place.** The next reasons are added by extension, going through the same evaluation gate again.

## How to implement it

1. **Choose the slice**: a frequent case (enough volume to evaluate), a documented resolution, low risk, and **at least one write action**. A read-only slice dodges the hard part.
2. **Define “done” before starting**: the case is handled on real inputs, measured on its subset of the golden set, traced, with an escalation path and an emergency stop.
3. **Time-box it to three or four weeks.** If it slips, narrow the case's scope, never the number of layers crossed.
4. **Stub what is off the path**, nothing that is on it.
5. **Demo every week** on cases drawn at random by the business, not chosen by the team.
6. **Then widen reason by reason**, and record in an [ADR](/templates/adr) what is throwaway and what becomes the architecture.

## Limits

- **The slice is not the pilot.** One reason proves feasibility and the technical chain, not the value of the domain: that took the 9,400 tickets of the Nantes pilot. See [POC, pilot, production](/frameworks/poc-pilote-production).
- **A slice that is too easy hides structural problems.** If it touches neither a write system nor an escalation case, choose another one.
- **Some foundations cannot be sliced**: identity, secrets management, traceability. Do them minimally, but properly, from the slice onwards.
- **The slice's code becomes production without review.** Plan a week of consolidation before the pilot.

See also: [running a successful pilot](/guides/reussir-le-pilote), [pilot plan](/templates/plan-pilote), [shadow mode](/savoir/mode-fantome), [platform before use cases](/savoir/plateforme-avant-usages).
