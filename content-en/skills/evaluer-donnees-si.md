---
id: "evaluer-donnees-si"
titre: "Review the data and the information system"
description: "Reviews the client's data, systems, interfaces, access rights and security constraints, and states what they make possible or not, use case by use case. Use during the diagnosis, before prioritising the use cases and designing the architecture."
entrees: ["Mission charter and scope", "Access to the data sources and their owners", "The client's application map and security policy"]
sorties: ["Data and IT readiness review", "Verdict per use case and remediation plan"]
---

## Mission

Establish the real state of the data and the information system before choosing what to build. The skill produces for the FDE Build the readiness review: inventory of sources, application map, constraints, and a verdict for each use case under consideration. It is what stops you prioritising a use case the data rules out.

## When to use it

- The mission is framed and the diagnosis is starting.
- A new use case enters the portfolio: the review extends to its sources.
- A source or a system changes status: access refused, migration announced.

In pre-sales, without access to the information system, use [Assess feasibility](/skills/etudier-faisabilite): the review rests on findings, not on statements.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The scope and the likely use cases | Yes | Take them from the mission charter. |
| Read access to the sources, or a representative extract | Yes | Date the request, record it as a risk, mark the source “not seen”. |
| The business and technical owners of the sources | Yes | Have the sponsor appoint them. |
| The application map and existing interfaces | No | Reconstruct it in an interview with the IT team. |
| The security, classification and hosting policy | No | Ask the CISO for it; assume the strictest regime in the meantime. |

## Procedure

1. **Start from the business questions.** Ask the FDE Design what the data must make it possible to decide or measure for each use case. Result: the list of sources to examine, and only those.
2. **Inventory each source.** Owner, content, volume, freshness, available history, access method, presence of personal or sensitive data, legal basis for the intended use.
3. **Measure quality on the evidence.** Draw a sample yourself, never an extract chosen by the client. Measure completeness, consistency, duplicates, free-text fields, the gap between what the documentation says and what the database contains.
4. **Map the systems involved.** For each: read interface, write interface, test environment, rate limits, responsible team, change calendar.
5. **List the constraints.** Classification, data residency, remote access rules, accreditation requirements, mandatory logging, committee lead times.
6. **Examine the existing AI set-up**: platform, approved models, evaluation and observability tools already in place. Reuse before adding.
7. **Give a verdict per use case**: ready, ready under conditions, not ready. Each condition is an action with an owner and a date.
8. **Cost the remediation.** What must be fixed, by whom, how long it takes, and what can be done without waiting.
9. **Play it back** to the FDE Design before gate G1: what the information system makes possible, what it rules out, what it delays.

## Deliverable

The [Data and IT readiness review](/templates/revue-donnees-si): summary, inventory of sources, application map, security and compliance constraints, existing AI platform, verdict per use case, remediation plan, and what the review does not cover.

## Quality criteria

- Every source has a named owner and a quality measurement made on a sample we drew.
- Sources not seen are marked as such, with no favourable verdict.
- Every system to be written to has an identified interface and test environment, or a recorded risk.
- Personal data is identified, with its legal basis or the question put to the DPO.
- Every “under conditions” verdict carries dated, assigned actions.
- The review complies with [DAT-01](/standards#DAT-01), [DAT-02](/standards#DAT-02) and [CLD-04](/standards#CLD-04).

## Guardrails

- Take no data out of the client's environment; copy no production data outside production without anonymisation.
- Ask only for the access you need, named to individuals, and have it logged.
- The legal qualification of a processing operation belongs to the client's DPO; approval of data flows, to their CISO.
- A “not ready” verdict is given early and in writing to the FDE Design: it is not softened to protect an expected use case.

## Connections

- **Upstream**: [Frame the mission](/skills/cadrer-mission).
- **Downstream**: [Prioritise the use cases](/skills/prioriser-cas-usage), [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Workflow**: [From mandate to a decided portfolio](/skills/workflows/cadrer-et-cibler).
- **Resources**: [Reference architecture for an agentic system](/frameworks/architecture-reference), [Digital thread: data continuity and decision traceability](/frameworks/fil-numerique), [Design · Build RACI](/raci).
