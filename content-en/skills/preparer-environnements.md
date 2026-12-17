---
id: "preparer-environnements"
titre: "Prepare the environments"
description: "Prepares a project's environments (development, staging, pre-production, production): isolated, described as code, close to production, with identities, secrets, authorised test data, budgets and access that comply with the client's policy. Use from the start of the build, well before the first go-live."
entrees: ["Architecture document", "Client's security, hosting and access policy", "Test data needs"]
sorties: ["Operational environments described as code", "Access and identity matrix", "Authorised test data sets"]
---

## Mission

Give the team environments in which to build and prove, that resemble production and that can be recreated. The skill guides the FDE Build from the access request to usable environments. An environment set up by hand cannot be reproduced: what was tested in it proves nothing for production.

## When to use it

- At the start of the build, as soon as the architecture is sketched out.
- When a new environment, a new component or a new region is added.
- When a discrepancy between staging and production has caused a defect.

Access requests are launched as early as mission preparation: they are the leading cause of delay. Do not wait for this skill to submit them.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The architecture document: components, flows, dependencies | Yes | Start from the sketch and mark `[TO BE CONFIRMED]` whatever depends on it. |
| The client's policy: hosting, regions, remote access, classification | Yes | Ask the CISO and the infrastructure team for it before creating anything. |
| The accounts or projects made available by the client | Yes | Date the request and enter it in the risk log. |
| The test data needs | No | Gather them from Design and from the test strategy. |

## Procedure

1. **List the environments needed** and the use of each: development, staging, pre-production if the risk justifies it, production. Do not create any that nobody will maintain.
2. **Separate strictly.** Separate accounts or projects, separate networks, no path from staging to production data.
3. **Describe all the infrastructure as code**, versioned, applied by the pipeline. No manual change in the console on a shared environment.
4. **Aim for parity.** Same components, same versions, same security configuration as production; only size and data differ. Write down the remaining differences.
5. **Set up the identities.** One workload identity per service, least privilege, per environment. Named accounts and multi-factor authentication for people. No shared account, no long-lived key.
6. **Manage secrets** in a vault, with rotation. Nothing in the repository, the logs or the prompts.
7. **Prepare the test data.** Synthetic or anonymised, representative, versioned and reloadable. Never production data outside production without validated anonymisation.
8. **Respect data residency**, including for logs, backups, indexes and calls to the model provider.
9. **Tag and cap costs**: standardised tags, budget and alert per environment, shutdown of whatever is not in use.
10. **Instrument now**: traces, metrics and logs in every environment.
11. **Prove reproducibility**: destroy and recreate the staging environment from the code.

## Deliverable

1. The infrastructure code, in the repository, with its user guide.
2. A table of the environments: use, location, known differences from production.
3. The access matrix: people and service identities, permissions, review date.
4. The test data sets: origin, anonymisation method, version.
5. The cost budgets and alerts per environment.

## Quality criteria

- All the infrastructure is described as code and applied by the pipeline ([CLD-01](/standards#CLD-01)).
- Development, staging and production are separated, with no non-anonymised production data outside production ([CLD-02](/standards#CLD-02)).
- Every service has a dedicated least-privilege identity ([CLD-03](/standards#CLD-03)); people's access is named and multi-factor ([SEC-04](/standards#SEC-04)).
- Data resides in the authorised regions ([CLD-04](/standards#CLD-04)).
- No secret outside the vault ([OPS-01](/standards#OPS-01)).
- Cost budgets and alerts are active ([CLD-08](/standards#CLD-08)).
- The staging environment has been recreated from the code.

## Guardrails

- No environment is created outside the client's accounts or outside its policy: no resource on a personal account or on the consulting firm's account.
- Using an extract of real data requires the agreement of the data owner and the DPO.
- Validating flows and hosting belongs to the client's CISO.
- The team's access is reviewed at fixed intervals and removed at the end of the mission.

## Connections

- **Upstream**: [Design the technical architecture](/skills/concevoir-architecture-technique).
- **Downstream**: [Set up the CI/CD pipeline](/skills/mettre-en-place-ci-cd).
- **Workflow**: [From validation to go-live](/skills/workflows/mettre-en-production).
- **Resources**: [Mission preparation file](/templates/dossier-preparation-mission), [Security and compliance checklist](/templates/checklist-securite-conformite), [Design · Build RACI](/raci).
