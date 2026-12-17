---
id: "passer-en-production"
titre: "Going to production and scaling up"
resume: "From pilot to business as usual: readiness review, deployment in waves, tracing, alerts and on-call, autonomy widened on evidence, cost control, governance and training."
duree: "10 min"
---

## The goal

A system run by the client's team, observable, with its costs under control, whose autonomy evolves by decision of a governance body, and which users know how to supervise. The difference from the [pilot](/guides/reussir-le-pilote) is not volume: the FDE team is no longer behind every case. Everything that depended on its presence must become a tool, a procedure or a client skill ([from POC to production](/frameworks/poc-pilote-production)).

## 1. Hold the readiness review

A formal review before the first wave, based on the [go-live checklist](/templates/checklist-mise-en-production). Each area brings evidence, not a statement, and has a signatory.

| Area | Evidence required | Signatory at Voxalis |
| --- | --- | --- |
| Quality | Evaluation plan thresholds met on the candidate version, golden set enriched with the pilot cases | Sophie Lambert |
| Security | Adversarial set with no inappropriate action, permissions reviewed tool by tool ([agent security](/frameworks/securite-agents)) | Marc Dubois |
| Personal data | Masking in logs, retention periods | Élise Martin |
| Operations | Runbook, alerts, on-call, shutdown and degraded mode tested | Karim Haddad |
| Capacity and costs | Load test at target volume, budget per case | Karim Haddad, Julien Faure |
| Adoption | Training scheduled before each switchover, managers prepared | Sophie Lambert, Isabelle Moreau |

A “no” on any line postpones the wave.

## 2. Deploy in waves

Each wave is a small pilot, with its entry and exit criteria, and also serves to hand over operations.

| Wave | Scope | Weeks | Who leads |
| --- | --- | --- | --- |
| 1 | West | W30 to W32 | FDE team, paired with the Voxalis team |
| 2 | North and East | W33 to W35 | Voxalis team, FDE in support |
| 3 | Île-de-France and South | W36 to W39 | Voxalis team alone, FDE observing |

Conditions for launching the next wave: quality indicators stable on the current wave, no major incident open, support load absorbed, training for the next wave completed. Each wave has its rollback: tickets go back to the assisted lane. Start with the pilot region, and keep the least familiar contexts for when operations have bedded in.

## 3. Organise operations

The framework is described in [AgentOps](/frameworks/agentops); the [runbook](/templates/runbook-agent) is its deliverable.

- **Tracing.** One end-to-end trace per case (orchestrator, agents, tool calls, outputs), correlated by ticket ID, in an open format such as OpenTelemetry. Personal data masked, retention defined (13 months at Voxalis).
- **Indicators.** Three families: quality (accuracy on the weekly 5% sample reviewed by the experts, escalation rate, rate of corrections by advisors), service (95th percentile latency, tool errors), cost (per ticket, per agent).
- **Alerts.** Few of them, and each one calls for an action. At Voxalis: weekly accuracy below 88%; more than 5 identical diagnoses in one area within 30 minutes, a sign of an undeclared collective incident; a drop in the score on the golden set replayed every night, which blocks any deployment.
- **On-call.** Who is called, how quickly, with which runbook: for each alert, the diagnosis, the immediate action, the degraded mode, the people to notify. Shutting down an agent is possible for both operations and the business, and is tested regularly.
- **Changes.** Every change to a prompt, a tool or the model is a go-live: evaluation set replayed, progressive deployment, rollback in one command, model version pinned.

At Voxalis, an AgentOps team of 3 FTE carries all of this.

## 4. Widen autonomy on evidence

Autonomy is widened neither by the calendar nor at the request of a manager in a hurry ([autonomy levels](/frameworks/niveaux-autonomie)). A request to widen it is a file: scope (which tool, which issue type), evidence (volume, quality, incidents), residual risk, planned monitoring, rollback condition. Example: the Diagnostic Agent moves to L4 on an issue type after 500 consecutive diagnoses at 95% accuracy or more on that issue type. Likewise, an action only joins the Resolution Agent's low-risk catalogue after proving itself under human approval. The reverse movement is planned for: an incident brings the scope back to the previous level without waiting for the committee. Every decision is recorded in the [agent registry](/templates/registre-agents).

## 5. Control costs

Track the cost per ticket, per agent and per lane, not just the bill ([AI FinOps](/frameworks/finops-ia)). The Voxalis pilot gave €0.38 of inference per ticket: on 420,000 tickets, about €0.16M a year, within the €0.55M planned for inference and platform. Redo this calculation at every wave.

Levers, in order: remove unnecessary calls by reading trajectories, reduce the context passed, cache its stable parts, hand simple tasks to lighter models, defer what is not urgent. Every optimisation goes through the evaluation set, like any change. Keep a budget limit per case and an alert on unit cost drift.

## 6. Set up governance

Two objects are enough to start ([AI governance](/frameworks/gouvernance-ia)). The agent registry: for each agent, business owner, version, tools, autonomy levels, date of last evaluation. And a body that decides: at Voxalis, a monthly AI governance committee co-chaired by Sophie Lambert and Karim Haddad. Fixed agenda: quality and incidents, requests to widen autonomy, upcoming changes, costs, new agents. For regulatory obligations, rely on the client's legal team.

## 7. Train

Train for the job that is changing, not for the tool ([change management plan](/templates/plan-conduite-changement)). The advisor becomes a case supervisor: when to trust, when to take back control, how to report. Three rules: managers first, since they will steer with new indicators; real cases rather than a presentation; training before each wave's switchover. Voxalis trained its 190 advisors at the pace of the waves. The AgentOps team, for its part, learns by doing: reading a trace, replaying an evaluation, changing a prompt, running an incident.

## Common mistakes

- **Switching over in one go.** A defect then hits every site on the same day.
- **Alerting on everything.** After two weeks, nobody looks any more. An alert with no associated action gets deleted.
- **Leaving on-call to the FDEs.** The client does not learn to operate and the mission cannot end ([FDE dependency](/savoir/dependance-fde)).
- **Being at the mercy of model updates.** Without a pinned version and a golden set replay, a regression reaches production without warning.
- **Discovering costs on the bill.** Unit cost is tracked every week, alongside quality.

## Checklist

- [ ] The readiness review has been held; each area has its evidence and its signatory.
- [ ] The waves have entry and exit criteria and a tested rollback.
- [ ] Every case produces a complete, correlated and masked trace.
- [ ] Every alert has a threshold, a recipient and an action in the runbook.
- [ ] On-call and emergency shutdown are handled by the client and have been tested.
- [ ] Every change to a prompt, tool or model replays the evaluation set.
- [ ] The rules for widening and withdrawing autonomy are written down and applied by the committee.
- [ ] The cost per ticket is tracked and compared with the business case envelope.
- [ ] The agent registry is up to date and the governance committee meets.
- [ ] Users and the operations team are trained before each switchover.
