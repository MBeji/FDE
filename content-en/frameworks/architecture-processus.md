---
id: "architecture-processus"
titre: "Process architecture: locating the scope"
resume: "Organise the client's processes by level, from macro-process to activity, with the APQC framework as a common language. Used to set a scope nobody disputes, to spot the interfaces and to reuse work from one domain to the next."
origine: "APQC (Process Classification Framework)"
---

## In short

Before measuring a process, you need to know which one. A process architecture is the map of a company's processes, organised by level: from macro-process to activity. The most widely used framework is the APQC Process Classification Framework (PCF): thirteen categories at the first level, then process groups, processes, activities and tasks. It exists as a cross-industry version and as industry-specific versions.

For an FDE, the map does three jobs. It sets a scope that nobody will reopen at the third steering committee. It gives the business, the IT department and the following missions a common language. It shows the interfaces, that is, the places where an agent will have to hand over to another process.

## When to use it

- In the [Frame](/methode/cadrer) phase, to write the scope of the [mission charter](/templates/charte-de-mission).
- In the [Diagnose](/methode/diagnostiquer) phase, to choose which processes to measure and which to leave aside.
- In the [Sustain](/methode/perenniser) phase, to choose the next domain and spot what can be reused.

Do not map the whole company: the map is for locating, not for inventorying. Do not impose the framework's vocabulary on a client that already has its own: keep their words and note the mapping. Do not read the map as a flow: the order of the items at one level says nothing about their order of execution.

## How to apply it

### 1. Start from what exists

Ask for the client's process map: quality, internal control and audit often maintain one. Failing that, start from the PCF, in its industry version if one exists.

### 2. Locate the domain on four levels

| Level | Name in the PCF | Question | What the mission does with it |
| --- | --- | --- | --- |
| L1 | Category | Which major function of the company are we in? | The ground of the sponsor and the portfolio |
| L2 | Process group | Which coherent whole, with an owner and a budget? | The scope of the charter: the domain |
| L3 | Process | Which end-to-end flow, from a trigger to an outcome? | The unit of measurement and reinvention: one sheet, one model, one baseline |
| L4 | Activity | Which step, carried out by which actor? | The unit of verdict and of allocation between humans and agents |

The next level, the task, is the elementary action: it is the grain of the [task decomposition](/frameworks/decomposition-taches) and of an agent's tools.

### 3. Apply the three-grain rule

The mission **commits to an L2, is measured on L3s, is built on L4s**. A scope set at L1 is too broad to prove anything within the timeframe of a mission. A scope set directly at L4 is an isolated use case, without the flow that gives it its value.

### 4. Bound each process in scope

For each L3 process in scope, write five lines: the event that triggers it, the outcome it produces, its owner, the upstream and downstream processes, the applications that support it. If nobody answers for the process end to end, record it as a risk: it is the first topic of [process governance](/frameworks/gouvernance-processus).

### 5. Mark the interfaces

List the points where the process touches another process or another department. Each interface is a handoff where data and decisions must cross: it will reappear in the exceptions of the target process and in the [digital thread](/frameworks/fil-numerique).

### 6. Write the scope down and keep it

Carry the four levels, the exclusions and the interfaces over into the charter. For the next domain, start again from the same map: activities of the same nature (qualifying a request, checking a document, informing a customer) recur from one process to another, and with them the agents and tools already built.

## Example

At Voxalis, the initial request talked about a chatbot for “after-sales support”. Located on the map, it becomes a scope.

| Level | At Voxalis | In the mission |
| --- | --- | --- |
| L1 | Manage customer service (category 6.0 of the cross-industry PCF, label to be checked against the current version) | The ground of Claire Besson, sponsor |
| L2 | Business Support & After-Sales | Scope of the charter: 420,000 tickets, 310 FTE, €17.2M a year |
| L3 | Handling a technical incident for an SME, from report to confirmed restoration | 260,000 incidents a year; first process measured and rebuilt. Left for later: change requests (23% of tickets), complaints and billing (15%) |
| L4 | The nine steps of the [process sheet](/templates/fiche-processus-existant), from ticket opening to closure | Unit of the verdicts and of the human-agent matrix |

Four interfaces are identified before design: the Network Department (collective incidents, equipment shared between customers), the back office (on-site interventions), collections (suspended accounts, taken out of the flow at qualification), security (suspected incident, Marc Dubois's team). Collective incidents, on-site interventions and security reappear as exceptions in the target process; the suspended account leaves the scope.

For the next domain, the same map is used to look for neighbouring processes that can reuse qualification, the tool gateway and the evaluation pipeline.

## Pitfalls to avoid

- **Naming the scope after the org chart.** “The tier-2 department” is not a process: the flow runs through it. Countermeasure: name a trigger and an outcome.
- **Going too deep too early.** Detailing tasks before the process has been chosen produces weeks of useless mapping. Countermeasure: the three-grain rule.
- **Mistaking the taxonomy for a flow.** The map says what exists, not what follows what. Countermeasure: the flow is measured through [traces](/frameworks/process-mining-dmaic).
- **Forgetting the interfaces.** Production incidents are born at the boundaries. Countermeasure: one line per interface in the charter, with a named contact.
- **Forcing the framework on the client.** A business does not recognise itself in generic labels. Countermeasure: their words in the deliverables, the mapping in an appendix.

## Going further

- Guide: [business transformation foundation](/guides/socle-transformation-metier)
- Frameworks: [the domain-based approach](/frameworks/approche-par-domaine), [value chain analysis](/frameworks/chaine-de-valeur), [mapping the current process](/frameworks/cartographie-processus), [process governance](/frameworks/gouvernance-processus)
- Templates: [mission charter](/templates/charte-de-mission), [trace-based flow diagnosis](/templates/diagnostic-flux-traces)
- Reference: APQC, Process Classification Framework — the five-level taxonomy, in cross-industry and industry versions.
