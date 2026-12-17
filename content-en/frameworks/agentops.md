---
id: "agentops"
titre: "AgentOps: running agents in production"
resume: "The practices, roles and tools to operate agents day to day: trace, measure, version, roll out progressively, manage incidents and feed the evals."
origine: "Emerging practice, in the lineage of MLOps"
---

## In short

An agent degrades without a single line of code changing: a model evolves, a knowledge base ages, customer requests drift. AgentOps is the discipline that makes these drifts visible and correctable. It inherits from MLOps (version, monitor, retrain) but departs from it on one point: what you monitor is a multi-step behaviour, not a prediction. Without AgentOps, a successful pilot becomes, within six months, a system nobody dares to change.

## When to use it

- From the end of the pilot, to prepare for scale: the foundations (tracing, versions) are laid in [Build](/methode/construire), the organisation in [Industrialise](/methode/industrialiser).
- At handover: AgentOps is what the client's team must be able to do on its own.

Do not set up an AgentOps team for a prototype: one engineer reading the traces is enough.

## How to apply it

### 1. Trace every case end to end

Instrument with OpenTelemetry: one case identifier, then one span per model call, tool call and escalation decision. Keep inputs, outputs, versions and costs. Criterion: any case from the last 30 days can be replayed and explained in under ten minutes.

### 2. Keep four dashboards

| Axis | Indicators | Alert threshold (to calibrate) |
| --- | --- | --- |
| Quality | Online eval score, reopening rate, quality-control disagreements | Drop of more than 2 points over 7 days |
| Cost | Cost per case, tokens per case, cache share | Budget per case exceeded |
| Latency | Time per step and end to end | 95th percentile above the service level |
| Escalations | Escalation rate by reason, human takeovers | Deviation of more than 20% from the average |

### 3. Version everything that changes behaviour

Prompts, tool definitions, model configuration, knowledge sources: each combination carries a unique version recorded in the traces. No change without passing the golden set.

### 4. Roll out progressively

Shadow mode, then a small share of traffic, then general release, with a rollback criterion written in advance. A model change is treated as a go-live.

### 5. Manage incidents

Defined severity levels, a kill switch per agent and per tool, on-call, blameless post-mortems. The [runbook](/templates/runbook-agent) describes the moves: drop an autonomy level, disable a tool, fail over to the backup model.

### 6. Loop back to the golden set

Every incident and every quality-control disagreement becomes an annotated case added to the golden set. That is what makes the system improve instead of freezing it.

### 7. Name the roles

| Role | Responsibility |
| --- | --- |
| AgentOps lead | Prioritises, decides on go-lives, owns the budget |
| Agent engineer | Prompts, tools, evals, fixes |
| Quality analyst | Reads traces, annotates, enriches the golden set |
| Agent owner (business) | Approves behaviour changes |

## Example

In the Industrialise phase, Voxalis created an AgentOps team of 3 FTE (€0.35M a year in the business case): a lead, an agent engineer and a quality analyst. The Quality Agent checks every closed case and feeds the evals. The pilot's two incidents (messages sent twice, fixed in W24) produced two non-regression cases and an idempotency rule on `client.envoyer_message`. The handover criterion in W39: the team ships a new version of the Diagnostic Agent on its own, backed by a golden set of 600 cases and 120 adversarial cases.

## Pitfalls to avoid

- **Monitoring the infrastructure, not the behaviour.** An agent can answer fast and wrong. Countermeasure: online evals on a daily sample.
- **Editing a prompt in production “just to fix it”.** Countermeasure: every change goes through versioning, the golden set and progressive rollout.
- **Letting the golden set freeze.** After a few months it no longer reflects real traffic. Countermeasure: a systematic feedback loop from incidents.
- **Leaving AgentOps to the FDEs alone.** That is the recipe for [dependency](/savoir/dependance-fde). Countermeasure: pair with a client team from the pilot onwards.

## Going further

- Frameworks: [agent evaluation](/frameworks/evaluation-agents), [eval-driven development](/frameworks/eval-driven-development), [AI FinOps](/frameworks/finops-ia), [AI governance](/frameworks/gouvernance-ia)
- Templates: [agent runbook](/templates/runbook-agent), [go-live checklist](/templates/checklist-mise-en-production)
- Guide: [going to production](/guides/passer-en-production)
- References: OpenTelemetry semantic conventions for generative AI; MLOps practices.
