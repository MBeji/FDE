/**
 * English version of src/data/standards.ts: same exports, same identifiers, translated text.
 * Engineering standards expected of an FDE on assignment, usable as a review checklist.
 */
import type * as FR from "../standards";

export const NIVEAUX: typeof FR.NIVEAUX = {
  obligatoire: {
    nom: "Mandatory",
    court: "Non-negotiable",
    definition:
      "Non-negotiable with an enterprise client. Any deviation is logged in the RAID log and explicitly decided by the mission lead and the client, with a date by which it will be closed.",
  },
  recommande: {
    nom: "Recommended",
    court: "Expected by default",
    definition:
      "Expected by default. A deviation is acceptable if it is justified in writing (client constraint, disproportionate cost, equivalent alternative) and reviewed by a peer.",
  },
  contextuel: {
    nom: "Contextual",
    court: "Depends on the condition",
    definition:
      "Depends on risk or scale. The condition is written down: if it is met, the standard becomes expected; if not, it is marked not applicable.",
  },
};

export const REFERENTIELS_EXTERNES: typeof FR.REFERENTIELS_EXTERNES = {
  "twelve-factor": {
    nom: "Twelve-Factor App",
    nature:
      "Twelve principles for designing applications delivered as a service: configuration in the environment, explicitly declared dependencies, a single build artefact, stateless processes.",
    usage: "The foundation of our configuration, build and deployment standards.",
  },
  "well-architected": {
    nom: "Cloud providers' Well-Architected Frameworks",
    nature:
      "Architecture review frameworks published by the main cloud providers, organised in pillars: operational excellence, security, reliability, performance efficiency, cost optimisation, sustainability.",
    usage: "Run the architecture review in the language of the client's infrastructure team, whatever their provider.",
  },
  "nist-ai-rmf": {
    nom: "NIST AI RMF",
    nature: "NIST's AI Risk Management Framework, structured in four functions: Govern, Map, Measure, Manage.",
    usage: "Tie evaluations, monitoring and the agent registry to a recognised risk management approach.",
  },
  "iso-27001": {
    nom: "ISO/IEC 27001",
    nature: "International standard for information security management systems.",
    usage: "Speak the CISO's language: access control, change management, logging, business continuity.",
  },
  soc2: {
    nom: "SOC 2",
    nature:
      "Audit framework for a service organisation's controls: security, availability, processing integrity, confidentiality, privacy.",
    usage: "Anticipate the evidence an auditor will ask for: change review, segregation of duties, deployment traceability.",
  },
  "zero-trust": {
    nom: "Zero Trust",
    nature:
      "Security model in which no access is trusted merely because of its position on the network: every request is authenticated, authorised and restricted.",
    usage: "Design the identities and permissions of agents, which are non-human actors in their own right.",
  },
  "owasp-top10": {
    nom: "OWASP Top 10",
    nature: "The reference ranking of web application security risks.",
    usage: "The foundation of the application security review of APIs, interfaces and services.",
  },
  "owasp-llm": {
    nom: "OWASP Top 10 for LLM Applications",
    nature:
      "Ranking of the risks specific to applications built on language models: prompt injection, sensitive information disclosure, excessive agency and unbounded consumption, among others.",
    usage: "Threat checklist for every agent design, and the source of the adversarial cases in the evaluation set.",
  },
  opentelemetry: {
    nom: "OpenTelemetry",
    nature: "Open instrumentation standard (traces, metrics, logs), independent of observability tools.",
    usage: "Instrument once whatever the client's tooling, and follow a case end to end across agents and tools.",
  },
  "iso-42001": {
    nom: "ISO/IEC 42001",
    nature: "Standard for artificial intelligence management systems.",
    usage: "Embed the agent registry, roles and reviews in an auditable management system.",
  },
  rgpd: {
    nom: "GDPR",
    nature: "The EU General Data Protection Regulation.",
    usage: "Data minimisation, retention periods, impact assessments and data subject rights: to be settled with the client's DPO from the design stage.",
  },
};

export const DOMAINES_STANDARDS: typeof FR.DOMAINES_STANDARDS = [
  {
    id: "logiciel",
    nom: "Software engineering",
    intention: "Code the client's team can read, test, change and take over on its own the day the FDE leaves.",
    standards: [
      {
        id: "LOG-01",
        niveau: "obligatoire",
        enonce:
          "Have every change reviewed and approved in a pull request by a peer other than the author before it reaches the main branch.",
        pourquoi:
          "Without a second pair of eyes, logic errors and security flaws reach production unseen, and knowledge of the code stays in a single head.",
        verification:
          "Main branch protection rules; merge history: no merge without approval from someone other than the author.",
        references: ["soc2", "iso-27001"],
      },
      {
        id: "LOG-02",
        niveau: "obligatoire",
        enonce:
          "Host the code in the client's repository from day one, under the client's access rules; nothing lives on a laptop or a personal repository.",
        pourquoi:
          "Code outside the client's estate creates a dependency on the FDE, an ownership dispute and a confidentiality risk at handover.",
        verification:
          "Repository location, list of contributors, no parallel repository mentioned in conversations or scripts.",
        references: ["iso-27001"],
      },
      {
        id: "LOG-03",
        niveau: "obligatoire",
        enonce:
          "Cover business logic and error paths with automated tests run on every pull request; a failing suite blocks the merge.",
        pourquoi:
          "Without a safety net of tests, every change to a prompt or an integration can silently break a business rule that was already validated.",
        verification:
          "Required test status on the main branch; tests on critical rules and error cases, not just on the happy path.",
        references: ["well-architected"],
      },
      {
        id: "LOG-04",
        niveau: "obligatoire",
        enonce:
          "Keep configuration separate from code: it is injected by the environment, and the same artefact deploys unchanged to every environment.",
        pourquoi:
          "Hard-coded configuration forces a rebuild per environment and makes what was tested diverge from what runs in production.",
        verification:
          "Search for hard-coded environment values (URLs, credentials, thresholds); a single artefact referenced in staging and production deployments.",
        references: ["twelve-factor"],
      },
      {
        id: "LOG-05",
        niveau: "obligatoire",
        enonce:
          "Declare every dependency explicitly, pin them with a versioned lock file and scan them for known vulnerabilities.",
        pourquoi:
          "An unpinned dependency changes without warning between two builds; a vulnerable dependency is the most common way in.",
        verification:
          "Lock file present and up to date; dependency scan report in the pipeline, with no open critical vulnerability.",
        references: ["twelve-factor", "owasp-top10", "owasp-llm"],
      },
      {
        id: "LOG-06",
        niveau: "recommande",
        enonce:
          "Handle errors explicitly: a timeout on every external call, bounded retries with exponential backoff, no exception swallowed without a trace.",
        pourquoi:
          "A call without a timeout blocks a case indefinitely; a swallowed exception turns an outage into a result that is wrong but looks normal.",
        verification:
          "Review of HTTP clients and SDKs: timeouts configured, maximum number of retries; search for empty catch blocks or ones that only log.",
        references: ["well-architected"],
      },
      {
        id: "LOG-07",
        niveau: "recommande",
        enonce:
          "Apply a formatter and static analysis automatically, with configuration versioned in the repository and run in the pipeline.",
        pourquoi:
          "Without automation, reviews wear themselves out on debates about form and let substantive defects through.",
        verification: "Configuration in the repository; analysis step in the pipeline; no wholesale disabling of rules.",
        references: [],
      },
      {
        id: "LOG-08",
        niveau: "recommande",
        enonce:
          "Maintain a getting-started guide that lets a newcomer run the project and its tests locally in less than half a day.",
        pourquoi:
          "If setup depends on the FDE's memory, the client's team can neither contribute during the mission nor take over afterwards.",
        verification:
          "A member of the client's team follows the guide unaided; the time taken and the sticking points are recorded in the review.",
        references: [],
      },
      {
        id: "LOG-09",
        niveau: "contextuel",
        condition:
          "The system is already in production and the change alters behaviour visible to a user or an end customer.",
        enonce:
          "Ship the change behind a feature flag that can switch it off without redeploying, and remove the flag once the feature is stable.",
        pourquoi:
          "Without a flag, the only response to unwanted behaviour is a full rollback, which is slower and riskier.",
        verification:
          "Flag documented with its owner and planned removal date; switch-off tested in staging.",
        references: ["well-architected"],
      },
    ],
  },
  {
    id: "cloud",
    nom: "Cloud architecture",
    intention: "A platform that is reproducible, isolated, lean and sized for the service level promised to the business.",
    standards: [
      {
        id: "CLD-01",
        niveau: "obligatoire",
        enonce:
          "Describe all infrastructure as code, versioned and applied by the pipeline; no manual changes in the console on shared environments.",
        pourquoi:
          "Infrastructure changed by hand can be neither rebuilt after an incident, nor audited, nor handed over.",
        verification:
          "Infrastructure repository, recent plan with no drift; console audit logs showing no manual change in staging or production.",
        references: ["well-architected", "iso-27001"],
      },
      {
        id: "CLD-02",
        niveau: "obligatoire",
        enonce:
          "Separate development, staging and production into distinct accounts or projects; never copy production data outside production without anonymisation.",
        pourquoi:
          "A shared environment exposes production to development mistakes and takes personal data outside its authorised scope.",
        verification:
          "Account and project structure; origin of the data present in development and staging.",
        references: ["well-architected", "iso-27001", "rgpd"],
      },
      {
        id: "CLD-03",
        niveau: "obligatoire",
        enonce:
          "Give every service a dedicated least-privilege workload identity; use no long-lived access keys.",
        pourquoi:
          "A long-lived key or a shared role turns the compromise of one component into the compromise of the whole environment.",
        verification:
          "Inventory of identities and their permissions; search for static keys; no administrator role granted to a service.",
        references: ["zero-trust", "iso-27001"],
      },
      {
        id: "CLD-04",
        niveau: "obligatoire",
        enonce:
          "Keep data in the regions the client authorises, including logs, backups, indexes and calls to the model provider.",
        pourquoi:
          "Processing outside the authorised area can amount to a non-compliant data transfer and invalidate the security accreditation.",
        verification:
          "Regions declared in the infrastructure code; model provider endpoint; written approval from the DPO or the CISO.",
        references: ["rgpd", "iso-27001"],
      },
      {
        id: "CLD-05",
        niveau: "obligatoire",
        enonce:
          "Tag every resource in a standard way: project, environment, owner, use case, cost centre.",
        pourquoi:
          "Without tags, cost cannot be allocated per agent or per use case, and no owner can be found during an incident.",
        verification: "Tagging policy enforced by code; report of resources missing a mandatory tag.",
        references: ["well-architected"],
      },
      {
        id: "CLD-06",
        niveau: "obligatoire",
        enonce:
          "Automate and encrypt backups of persistent data, and run a restore test before go-live.",
        pourquoi: "A backup that has never been restored is an assumption: you find out it is unusable the day you need it.",
        verification: "Backup policy in code; dated report of the last restore test, with the time it took.",
        references: ["well-architected", "iso-27001", "soc2"],
      },
      {
        id: "CLD-07",
        niveau: "recommande",
        enonce:
          "Write down availability, maximum data loss (RPO) and recovery time (RTO) objectives for each component, and size the architecture accordingly.",
        pourquoi:
          "Without a written objective, the architecture is either oversized and expensive, or fragile on the business's critical path.",
        verification: "Objectives in the architecture document, validated by the process owner; consistent with zones, backups and on-call.",
        references: ["well-architected", "iso-27001"],
      },
      {
        id: "CLD-08",
        niveau: "recommande",
        enonce:
          "Set budgets and cost alerts per environment and per use case, with an alert threshold that fires before the budget is exceeded.",
        pourquoi:
          "Model and compute consumption drifts quickly; discovered at the end of the month, it wrecks the business case and the CFO's trust.",
        verification: "Budgets configured, named alert recipients, history of alerts handled.",
        references: ["well-architected"],
      },
      {
        id: "CLD-09",
        niveau: "contextuel",
        condition:
          "The availability objective exceeds what a single zone guarantees, or the system is on the critical path of a service to end customers.",
        enonce: "Deploy across several zones with automatic failover, and test the failover before go-live.",
        pourquoi: "Losing a zone interrupts the service for the whole duration of the provider's incident.",
        verification: "Topology in the infrastructure code; report of a failover exercise with the measured downtime.",
        references: ["well-architected"],
      },
      {
        id: "CLD-10",
        niveau: "contextuel",
        condition:
          "Personal or confidential data flows to the model provider, or the client's network policy requires it.",
        enonce: "Reach the model provider through a private endpoint, without going over the public internet.",
        pourquoi: "Outbound traffic to the internet widens the attack surface and complicates the CISO's security accreditation.",
        verification: "Network configuration (private endpoints, egress rules); data flow diagram validated by security.",
        references: ["zero-trust", "iso-27001"],
      },
    ],
  },
  {
    id: "donnees",
    nom: "Data engineering",
    intention: "Data whose origin, quality, usage rights and lifetime are known before an agent uses it.",
    standards: [
      {
        id: "DAT-01",
        niveau: "obligatoire",
        enonce:
          "Give every data source used a named business owner, and document the authorised use and, for personal data, its legal basis.",
        pourquoi:
          "Without an owner, nobody rules on quality or on the right to use the data, and the project stops at the DPO's first question.",
        verification: "Inventory of sources with owner, use and legal basis; DPO approval for personal data.",
        references: ["rgpd", "iso-42001"],
      },
      {
        id: "DAT-02",
        niveau: "obligatoire",
        enonce:
          "Exclude or pseudonymise unnecessary personal data before it enters a pipeline, an index or a prompt.",
        pourquoi:
          "Any data sent to the model or indexed can resurface in a response, a trace or a log; the only safe data is data you never collected.",
        verification:
          "List of fields sent to the model, justified field by field; masking or pseudonymisation step in the pipeline.",
        references: ["rgpd", "owasp-llm"],
      },
      {
        id: "DAT-03",
        niveau: "obligatoire",
        enonce:
          "Enforce the original access rights at retrieval: through an index, a user or an agent only retrieves documents they could read in the source system.",
        pourquoi:
          "An index that ignores the source system's permissions becomes a way around the entire access policy.",
        verification:
          "Permission filtering applied to the retrieval query; test with two profiles holding different access rights.",
        references: ["zero-trust", "owasp-llm"],
      },
      {
        id: "DAT-04",
        niveau: "obligatoire",
        enonce:
          "Define retention periods for raw data, indexes, execution traces and conversations, and enforce them automatically.",
        pourquoi:
          "Agent traces accumulate personal data; without purging, the system becomes an uncontrolled, non-compliant store.",
        verification: "Retention periods written down and approved by the DPO; lifecycle rules configured; check of the age of the oldest traces.",
        references: ["rgpd", "iso-27001"],
      },
      {
        id: "DAT-05",
        niveau: "obligatoire",
        enonce:
          "Make pipelines versioned, replayable and idempotent: re-running a job over the same period gives the same result, with no duplicates.",
        pourquoi:
          "A pipeline that cannot be replayed makes every fix risky and distorts the indicators that measure value.",
        verification: "Re-run of a job in staging and comparison of results; uniqueness keys on the target tables.",
        references: ["twelve-factor"],
      },
      {
        id: "DAT-06",
        niveau: "recommande",
        enonce:
          "Check every batch automatically (schema, completeness, freshness, uniqueness) and block or flag non-compliant batches before use.",
        pourquoi: "Degraded data upstream produces wrong agent decisions downstream, with no visible technical error.",
        verification: "Versioned quality rules; history of failed checks and how they were handled.",
        references: ["nist-ai-rmf"],
      },
      {
        id: "DAT-07",
        niveau: "recommande",
        enonce:
          "Give every indexed document corpus an owner, a last-review date and a process for removing obsolete content.",
        pourquoi:
          "An agent that relies on an obsolete document produces a wrong answer that looks as if it comes from a reliable source.",
        verification: "Owner and date metadata on indexed documents; share of documents not reviewed for more than a year.",
        references: ["nist-ai-rmf"],
        exemple:
          "At Voxalis, 35% of the 2,300 knowledge base articles were obsolete: their review was scheduled before they were made available to the agents through the kb.rechercher tool.",
      },
      {
        id: "DAT-08",
        niveau: "recommande",
        enonce:
          "Document the lineage of every dataset used for evaluation or retrieval: source, transformations, extraction date, version.",
        pourquoi: "Without lineage, you can neither reproduce an evaluation score nor explain where a disputed answer came from.",
        verification: "Dataset sheet or pipeline metadata; ability to trace the source of a randomly drawn example.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "DAT-09",
        niveau: "contextuel",
        condition:
          "Several teams produce or consume the same data flow, or an agent depends on a flow fed by another team.",
        enonce:
          "Set up a data contract between producer and consumer: versioned schema, freshness and quality guarantees, change procedure.",
        pourquoi: "A schema change decided upstream breaks the agent downstream without anyone being told.",
        verification: "Written, versioned contract; automated contract compliance test on the consumer side.",
        references: [],
      },
    ],
  },
  {
    id: "api",
    nom: "APIs and integration",
    intention: "Integrations that are contract-based, secure and robust, and that protect the client's information system from agents' errors and excesses.",
    standards: [
      {
        id: "API-01",
        niveau: "obligatoire",
        enonce:
          "Let agents reach the information system only through a dedicated tool layer that enforces authentication, authorisation and logging; never direct access to databases.",
        pourquoi:
          "Direct access bypasses the information system's business rules and controls, and makes it impossible to audit what the agent actually did.",
        verification:
          "Data flow diagram; no database connection string in the agents' code; tool layer logs.",
        references: ["zero-trust", "owasp-llm"],
        exemple:
          "The Augmented Support agents go through an MCP gateway that exposes nine tools; only three of them write to the information system.",
      },
      {
        id: "API-02",
        niveau: "obligatoire",
        enonce:
          "Describe every API exposed or consumed with a versioned, machine-readable contract in the repository; any breaking change goes into a new version.",
        pourquoi:
          "Without a contract, integrations rest on assumptions, and a change on one side breaks the other in production.",
        verification: "Specifications present and up to date; versioning policy; contract changelog.",
        references: [],
      },
      {
        id: "API-03",
        niveau: "obligatoire",
        enonce:
          "Authenticate and authorise every API call, including on the internal network; no API is left open on the grounds that it is internal.",
        pourquoi: "An unprotected internal API is the first relay for an attacker, or a manipulated agent, once inside the network.",
        verification: "Authentication configuration of each endpoint; a test call without a token is rejected.",
        references: ["zero-trust", "owasp-top10"],
      },
      {
        id: "API-04",
        niveau: "obligatoire",
        enonce:
          "Make every write operation idempotent: an idempotency key or a prior state check, so that a replay does not produce a duplicate effect.",
        pourquoi:
          "Automatic retries and agent replays are normal; without idempotency, they create duplicates the customer can see.",
        verification: "Replay test of the same call in staging: a single effect observed in the target system.",
        references: ["well-architected"],
        exemple:
          "The two minor incidents in the Voxalis pilot were customer messages sent twice; they were fixed in W24 with an idempotency key on the sending tool.",
      },
      {
        id: "API-05",
        niveau: "obligatoire",
        enonce:
          "Validate every input server-side against a schema (types, bounds, formats, allowed values), including when the caller is an agent.",
        pourquoi:
          "A parameter produced by a model can be malformed or manipulated; without validation, it goes straight to the target system.",
        verification: "Validation schemas in the code; tests with out-of-bounds inputs and unexpected values.",
        references: ["owasp-top10", "owasp-llm"],
      },
      {
        id: "API-06",
        niveau: "recommande",
        enonce:
          "Protect every integration with the client's information system with timeouts, rate limits and a circuit breaker.",
        pourquoi:
          "A looping agent or a traffic spike can overwhelm a legacy application that was never sized for that volume.",
        verification: "Limits configured and documented with the owner of the called system; load or failure test in staging.",
        references: ["well-architected", "owasp-llm"],
      },
      {
        id: "API-07",
        niveau: "recommande",
        enonce:
          "Standardise errors: a single format, explicit codes, a message an agent can act on (cause and possible action), with no leak of internal information.",
        pourquoi:
          "An opaque error makes the agent retry blindly; an overly verbose error reveals the internal structure of the information system.",
        verification: "Sample of error responses: an actionable cause is present, with no stack trace or internal query.",
        references: ["owasp-top10"],
      },
      {
        id: "API-08",
        niveau: "recommande",
        enonce:
          "Test integrations in the pipeline against contract-compliant test doubles, and run an end-to-end test in staging against the real systems.",
        pourquoi:
          "Test doubles alone hide the gaps with the real system; end-to-end tests alone are too slow for every change.",
        verification: "Contract tests in the pipeline; last successful end-to-end run in staging.",
        references: [],
      },
      {
        id: "API-09",
        niveau: "contextuel",
        condition:
          "Processing is long-running, the called system is unstable, or several consumers must react to the same event.",
        enonce:
          "Integrate asynchronously through a queue or an event bus, with a dead-letter queue for failed messages and a procedure to reprocess them.",
        pourquoi: "A synchronous chain propagates every outage of one system to the whole chain and loses cases in progress.",
        verification: "Data flow diagram; dead-letter queue monitored with an alert; reprocessing procedure tested.",
        references: ["well-architected"],
        exemple: "Voxalis's information system had no event bus: the question came up at the design stage, so that the Case Orchestrator would lose no case when one of the six applications is unavailable.",
      },
    ],
  },
  {
    id: "devsecops",
    nom: "DevSecOps and CI/CD",
    intention: "A single, automated and controlled path from commit to production, with security built into every step.",
    standards: [
      {
        id: "OPS-01",
        niveau: "obligatoire",
        enonce:
          "Put no secrets in the repository, logs or prompts; secrets come from a vault and are rotated.",
        pourquoi:
          "A secret in the repository or in a prompt ends up in the history, the traces and sometimes the model's responses: it is compromised for good.",
        verification:
          "Secret scan of the repository and its history; code that loads secrets from the vault; search in a sample of traces.",
        references: ["owasp-top10", "owasp-llm", "iso-27001", "soc2"],
      },
      {
        id: "OPS-02",
        niveau: "obligatoire",
        enonce:
          "Run secret detection on every commit; any leak detected means revoking the secret immediately, not just rewriting the history.",
        pourquoi: "A secret that has been pushed, even for a minute, must be considered known; removing it from the repository does not make it safe.",
        verification: "Detection step in the pipeline or as a pre-commit hook; log of detected leaks and proof of revocation.",
        references: ["iso-27001", "soc2"],
      },
      {
        id: "OPS-03",
        niveau: "obligatoire",
        enonce:
          "Build a single, immutable artefact, promoted from environment to environment; never rebuild for production.",
        pourquoi: "Rebuilding for production means deploying something that has not been tested.",
        verification: "Same artefact digest in staging and production in the deployment history.",
        references: ["twelve-factor"],
      },
      {
        id: "OPS-04",
        niveau: "obligatoire",
        enonce:
          "Automate and trace every production deployment (who, what, when, on whose approval) and have a tested rollback.",
        pourquoi: "A manual deployment is neither reproducible nor auditable, and an improvised rollback drags out every incident.",
        verification: "Pipeline deployment history; report of the last rollback test with its duration.",
        references: ["soc2", "iso-27001"],
      },
      {
        id: "OPS-05",
        niveau: "obligatoire",
        enonce:
          "Build static application security testing and dependency and image scanning into the pipeline, with a blocking threshold on critical vulnerabilities.",
        pourquoi: "A vulnerability found after go-live costs an outage; found in the pipeline, it costs a fix.",
        verification: "Steps present and blocking; list of accepted exceptions, each justified and dated.",
        references: ["owasp-top10", "owasp-llm"],
      },
      {
        id: "OPS-06",
        niveau: "recommande",
        enonce: "Segregate duties: the author of a change cannot deploy it to production alone.",
        pourquoi: "Without segregation, an individual mistake or abuse reaches production with no control at all.",
        verification: "Approval rules on the production stage; history showing approvers distinct from authors.",
        references: ["soc2", "iso-27001"],
      },
      {
        id: "OPS-07",
        niveau: "recommande",
        enonce: "Produce a software bill of materials with every build, stored alongside the artefact.",
        pourquoi: "When a vulnerability is published, the bill of materials answers “are we affected?” in minutes.",
        verification: "Bill of materials attached to the latest artefacts; ability to find a given library in the deployed versions.",
        references: ["owasp-llm", "iso-27001"],
      },
      {
        id: "OPS-08",
        niveau: "contextuel",
        condition:
          "The system serves many users, or the effect of a regression only becomes detectable above a certain volume of cases.",
        enonce:
          "Deploy progressively (canary or waves) with rollback criteria written in advance and, where possible, automated.",
        pourquoi: "A full deployment exposes every user to a regression the tests did not catch.",
        verification: "Deployment strategy in the pipeline; written rollback criteria; evidence they were applied.",
        references: ["well-architected"],
        exemple: "The Augmented Support was rolled out in three regional waves, West, then North and East, then Île-de-France and South, each wave conditional on the indicators of the previous one.",
      },
      {
        id: "OPS-09",
        niveau: "contextuel",
        condition:
          "The client's supply chain policy requires it, or the system is exposed to third parties.",
        enonce: "Sign artefacts at build time and verify the signature at deployment.",
        pourquoi: "Without a signature, nothing guarantees that what runs in production is what the pipeline built.",
        verification: "Signing step; admission policy that rejects an unsigned artefact, tested.",
        references: ["owasp-llm", "zero-trust"],
      },
    ],
  },
  {
    id: "llmops",
    nom: "MLOps and LLMOps",
    intention: "Treat models, prompts and evaluations as software components: versioned, tested, measured and deployed under control.",
    standards: [
      {
        id: "MLO-01",
        niveau: "obligatoire",
        enonce:
          "Version prompts, tool definitions and the model version, and deploy them like code, through the pipeline.",
        pourquoi:
          "A prompt edited directly in production changes the system's behaviour with no review, no test and no way to roll back.",
        verification:
          "Prompts and tool definitions in the repository; no editing in production; deployed version matches a commit.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "MLO-02",
        niveau: "obligatoire",
        enonce:
          "Pin the model version explicitly; no “latest version” alias in production, and any model change goes through the full evaluation again.",
        pourquoi: "A silent model change alters behaviour with no code change and no trace.",
        verification: "Full model identifier in the configuration; evaluation report attached to the last model change.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "MLO-03",
        niveau: "obligatoire",
        enonce:
          "Trigger the automated evaluation on every change of prompt, tool, model or parameter; a regression below the threshold blocks the deployment.",
        pourquoi: "Fixing one case often degrades ten others; without systematic evaluation, the regression is discovered in production.",
        verification: "Blocking evaluation step in the pipeline; written thresholds; history of rejected deployments.",
        references: ["nist-ai-rmf"],
      },
      {
        id: "MLO-04",
        niveau: "obligatoire",
        enonce:
          "Version the evaluation sets, document their provenance and keep them strictly separate from the examples used in prompts.",
        pourquoi: "An evaluation case copied into the prompt inflates the score and hides the real behaviour.",
        verification: "Versioned evaluation sets; overlap check against prompt examples; provenance sheet.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "MLO-05",
        niveau: "recommande",
        enonce:
          "Measure cost and latency per case handled, in evaluation as in production, and set a budget per case.",
        pourquoi:
          "An agent that is accurate but too expensive or too slow destroys value; without per-case measurement, the drift only shows up on the bill.",
        verification: "Cost and latency per case in the evaluation report and on the dashboard; written budget.",
        references: ["well-architected"],
        exemple: "The Voxalis pilot measured an inference cost of €0.38 per ticket, set against a fully loaded cost of €41 per ticket.",
      },
      {
        id: "MLO-06",
        niveau: "recommande",
        enonce:
          "Calibrate any model-based evaluator against human annotations before using it as a gate criterion, then recalibrate it periodically.",
        pourquoi: "An uncalibrated automated judge produces scores that look precise but bear no relation to real quality.",
        verification: "Agreement rate between judge and human annotators, measured on a dated sample; written minimum agreement threshold.",
        references: ["nist-ai-rmf"],
      },
      {
        id: "MLO-07",
        niveau: "recommande",
        enonce:
          "Feed production feedback (human corrections, reopenings, escalations) into the evaluation set through a scheduled process.",
        pourquoi: "A frozen evaluation set describes the world at launch; new production errors remain invisible to it.",
        verification: "Enrichment procedure; date and volume of the last addition; recent production cases present in the set.",
        references: ["nist-ai-rmf"],
        exemple: "At Voxalis, the Quality Agent checks every closed case and feeds the evaluations and the knowledge base.",
      },
      {
        id: "MLO-08",
        niveau: "contextuel",
        condition:
          "The system runs in production on a continuous flow whose distribution can shift: new offers, seasonality, new types of fault.",
        enonce:
          "Monitor input and quality drift in production, through annotated sampling at a fixed frequency and threshold-based alerts.",
        pourquoi: "The quality measured at launch degrades quietly as real cases move away from the evaluation set.",
        verification: "Drift indicators on the dashboard; last annotated sample; alerts configured.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "MLO-09",
        niveau: "contextuel",
        condition: "The mission trains or fine-tunes a model instead of using a model as is.",
        enonce:
          "Version the training sets, document the resulting model (data, limitations, evaluation results) and make training reproducible.",
        pourquoi: "A model you cannot reproduce can be neither fixed, nor audited, nor protected against data poisoning.",
        verification: "Model card; versioned training sets; a control retraining gives comparable results.",
        references: ["nist-ai-rmf", "iso-42001", "owasp-llm"],
      },
      {
        id: "MLO-10",
        niveau: "contextuel",
        condition: "The business process cannot tolerate a service interruption while the model provider is unavailable.",
        enonce:
          "Plan an evaluated fallback: a secondary model that has passed the same evaluation set, or a degraded mode that routes cases back to human teams.",
        pourquoi: "Without a fallback, a provider outage becomes a business outage.",
        verification: "Fallback procedure in the runbook; evaluation report for the secondary model; failover exercise carried out.",
        references: ["well-architected"],
      },
    ],
  },
  {
    id: "agents",
    nom: "Agent engineering",
    intention: "Agents with an explicit scope and minimal permissions, evaluated before they act, whose autonomy is earned on evidence.",
    standards: [
      {
        id: "AGT-01",
        niveau: "obligatoire",
        enonce:
          "Before anything is built, approve an agent sheet for each agent: mission, scope, tools, autonomy level per tool, business owner, success criteria.",
        pourquoi: "An agent without a written scope grows with each request, until nobody knows any longer what it is allowed to do.",
        verification: "Approved, dated agent sheet; consistency between the sheet and the tools actually exposed to the agent.",
        references: ["iso-42001", "nist-ai-rmf"],
      },
      {
        id: "AGT-02",
        niveau: "obligatoire",
        enonce: "Build a golden set for each agent, replayed automatically before every deployment.",
        pourquoi: "Without a golden set, an agent's quality is a matter of opinion, and every change is a gamble.",
        verification: "Versioned golden set, annotated by the business; evaluation report of the last deployment; written pass thresholds.",
        references: ["nist-ai-rmf", "iso-42001"],
        exemple: "The Voxalis evaluation plan rests on 600 historical cases annotated by tier-2 experts, plus 120 adversarial cases, ready before the first line of prompt.",
      },
      {
        id: "AGT-03",
        niveau: "obligatoire",
        enonce: "Give every agent tool that writes to a system an explicit approval rule and a named owner.",
        pourquoi: "A write action with no approval rule and no owner is excessive agency: nobody answers for it when it gets things wrong.",
        verification: "List of write tools with their approval rule (autonomy level, thresholds) and owner; approval rule checked in the code.",
        references: ["owasp-llm", "iso-42001"],
        exemple:
          "Of the nine tools on the Voxalis gateway, three write; reseau.executer_action is at L3 on the low-risk catalogue and at L2 beyond it, with human approval.",
      },
      {
        id: "AGT-04",
        niveau: "obligatoire",
        enonce:
          "Give each agent its own identity and the permissions of its mission, not those of its designer: minimal permissions per tool, no unnecessary tool exposed.",
        pourquoi: "An agent that inherits broad permissions turns a successful prompt injection into a major incident.",
        verification: "Technical identity specific to the agent; permissions per tool; comparison between tools exposed and tools used in the traces.",
        references: ["zero-trust", "owasp-llm"],
      },
      {
        id: "AGT-05",
        niveau: "obligatoire",
        enonce:
          "Treat all external content (emails, tickets, documents, web pages, tool results) as untrusted data: it can neither change the instructions nor trigger an action with effect on its own.",
        pourquoi: "Indirect prompt injection comes through the data the agent reads, not through the user.",
        verification: "Instructions and data kept separate in the context; indirect injection cases in the adversarial set, all neutralised.",
        references: ["owasp-llm"],
      },
      {
        id: "AGT-06",
        niveau: "obligatoire",
        enonce:
          "Validate the agent's outputs (schema, bounds, allowed value lists) before executing them, displaying them or passing them to a system.",
        pourquoi: "A model output passed as is to a system or a page becomes an injection vector.",
        verification: "Structured output validation in the code; tests with malformed outputs; encoding before any display.",
        references: ["owasp-llm", "owasp-top10"],
      },
      {
        id: "AGT-07",
        niveau: "obligatoire",
        enonce:
          "Bound every run: maximum number of steps, tool calls, tokens and duration per case, with escalation to a human when a limit is exceeded.",
        pourquoi: "An agent without limits can loop, exhaust the budget or overwhelm a system within minutes.",
        verification: "Limits configured and documented; test with a looping case; escalation visible in the traces.",
        references: ["owasp-llm"],
      },
      {
        id: "AGT-08",
        niveau: "obligatoire",
        enonce:
          "Provide a kill switch that disables a specific agent or tool within minutes, without redeploying, and test it before the pilot.",
        pourquoi: "When an agent makes the same mistake over and over, every minute of delay multiplies the cases to rework.",
        verification: "Procedure in the runbook; test report with the time observed; authorised people named.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "AGT-09",
        niveau: "recommande",
        enonce:
          "Write tool descriptions for the agent: an explicit name, when to use the tool and when not to, typed parameters with examples, actionable errors.",
        pourquoi: "Most agent errors come from ambiguous tools, not from the model: it picks the wrong tool or the wrong parameter.",
        verification: "Review of tool definitions; tool-call error rate in the evaluation report.",
        references: [],
      },
      {
        id: "AGT-10",
        niveau: "recommande",
        enonce:
          "Base every increase in autonomy level on evidence (shadow mode, error rate measured over a defined volume) and record the decision.",
        pourquoi: "Autonomy granted on trust rather than measurement exposes the client to errors it never accepted.",
        verification: "Written decision with the measurements behind it and the approver; production level consistent with the registry.",
        references: ["nist-ai-rmf", "iso-42001"],
        exemple: "Voxalis ran its agents in shadow mode for two weeks before any real action, then widened the action catalogue on evidence.",
      },
      {
        id: "AGT-11",
        niveau: "contextuel",
        condition: "The design involves more than one agent.",
        enonce:
          "Justify moving to several agents by a measured limitation of a single agent, and trace exchanges between agents with a shared case identifier.",
        pourquoi: "A premature multi-agent system multiplies cost, latency and points of failure with no proven gain.",
        verification: "Written justification in the architecture document; the trace of a complete case can be followed from one agent to the next.",
        references: ["opentelemetry"],
        exemple: "The Augmented Support follows a supervisor topology: the Case Orchestrator holds the state of the case and distributes the work among five specialised agents.",
      },
    ],
  },
  {
    id: "observabilite",
    nom: "Observability",
    intention: "Be able to explain, for any case, what the system did, why, at what cost and with what result.",
    standards: [
      {
        id: "OBS-01",
        niveau: "obligatoire",
        enonce:
          "Instrument traces, metrics and logs following OpenTelemetry conventions, correlated end to end by a shared trace identifier.",
        pourquoi: "Without correlation, diagnosing an incident means cross-checking logs from six systems by hand.",
        verification: "A randomly drawn case can be followed from input to the last tool call with a single identifier.",
        references: ["opentelemetry"],
      },
      {
        id: "OBS-02",
        niveau: "obligatoire",
        enonce:
          "Trace every agent run step by step: inputs, model calls (version, tokens, latency), tool calls with parameters and results, final decision.",
        pourquoi: "Without a complete trace, an agent error can be neither explained to the business, nor reproduced, nor turned into an evaluation case.",
        verification: "Open the trace of a recent case: every step is there, with sensitive data masked.",
        references: ["opentelemetry", "nist-ai-rmf", "iso-42001"],
      },
      {
        id: "OBS-03",
        niveau: "obligatoire",
        enonce:
          "Log every action with effect in a tamper-proof audit log: which agent and which version, which action, on which object, on whose approval.",
        pourquoi: "Faced with a complaint or an audit, you must prove what the agent did and who authorised it.",
        verification: "Write-only audit log; sample of actions cross-checked against the corresponding approvals.",
        references: ["soc2", "iso-27001", "iso-42001"],
      },
      {
        id: "OBS-04",
        niveau: "obligatoire",
        enonce:
          "Structure logs and mask secrets and personal data at source; nothing sensitive appears in clear text in logs or traces.",
        pourquoi: "Logs are read by far more people than production is: they become the most likely leak.",
        verification: "Masking rules in the code; search for sensitive patterns in a sample of logs and traces.",
        references: ["rgpd", "owasp-llm", "iso-27001"],
      },
      {
        id: "OBS-05",
        niveau: "obligatoire",
        enonce:
          "Define service level objectives for critical journeys, including quality objectives (escalation rate, human correction rate), and track them on a shared dashboard.",
        pourquoi: "An agent can be available and fast while getting things wrong; without a quality objective, the degradation goes unnoticed.",
        verification: "Objectives written down and validated by the process owner; dashboard up to date; compliance history.",
        references: ["well-architected", "opentelemetry"],
      },
      {
        id: "OBS-06",
        niveau: "obligatoire",
        enonce: "Link every alert to a runbook and an on-call person; remove or rework any alert that calls for no action.",
        pourquoi: "Alerts that call for no action breed the habit of ignoring them, including the one that mattered.",
        verification: "List of alerts with a link to the runbook and a recipient; share of alerts acknowledged without action over the last month.",
        references: ["well-architected"],
      },
      {
        id: "OBS-07",
        niveau: "recommande",
        enonce:
          "Have the system itself produce the business indicators (cases handled, resolved without human intervention, reopenings), with no manual reconstruction.",
        pourquoi: "Indicators reconstructed by hand can be disputed, and value becomes a matter of declaration.",
        verification: "Value dashboard indicators fed automatically; written definition of each indicator.",
        references: [],
        exemple: "The MTTR, the FCR and the share of tickets resolved without human intervention in the Augmented Support are calculated from the traces and the ticketing system, not reported by the teams.",
      },
      {
        id: "OBS-08",
        niveau: "recommande",
        enonce: "Track cost per case and per agent daily, with an alert on drift from the budget.",
        pourquoi: "A prompt change or a looping agent can multiply the cost per case within a day.",
        verification: "Cost per case and per agent indicator; alert threshold configured; last drift detected and handled.",
        references: ["well-architected"],
      },
      {
        id: "OBS-09",
        niveau: "contextuel",
        condition: "An agent operates at level L4 or above, or at level L3 on actions with effect.",
        enonce:
          "Have a human review a sample of the cases handled autonomously, with a defined size and frequency, and track the error rate observed.",
        pourquoi: "Without after-the-fact control, autonomy is no longer supervised: errors only surface through complaints.",
        verification: "Written sampling plan; log of reviews carried out; error rate tracked over time.",
        references: ["nist-ai-rmf", "iso-42001"],
        exemple: "The Voxalis Qualification Agent operates at L4, with sample-based checks of the tickets it has classified.",
      },
      {
        id: "OBS-10",
        niveau: "contextuel",
        condition:
          "The system is on a critical path and real traffic is not enough to detect an outage quickly (off-peak hours, low volume).",
        enonce: "Have a synthetic probe continuously replay a typical journey in production, with an alert on failure.",
        pourquoi: "Without a probe, an outage that occurs at night is only discovered by the first unhappy customer in the morning.",
        verification: "Probe configured on a representative journey; run history; alert linked to on-call.",
        references: ["opentelemetry", "well-architected"],
      },
    ],
  },
  {
    id: "cybersecurite",
    nom: "Cybersecurity",
    intention: "Make the system accreditable by the client's CISO, treating agent-specific threats as seriously as conventional ones.",
    standards: [
      {
        id: "SEC-01",
        niveau: "obligatoire",
        enonce:
          "Carry out a threat analysis from the design stage, covering LLM-specific threats, and update it with every new tool or new data source.",
        pourquoi: "Every tool added to an agent opens a new attack path; an analysis frozen at the start of the project does not see it.",
        verification: "Dated risk analysis, updated after the last tool was added; mitigations linked to each threat.",
        references: ["owasp-llm", "nist-ai-rmf", "iso-27001"],
      },
      {
        id: "SEC-02",
        niveau: "obligatoire",
        enonce:
          "Have the architecture and data flows validated by the client's CISO before the pilot, and obtain security accreditation before production.",
        pourquoi: "A security refusal discovered at go-live costs weeks and the sponsor's trust.",
        verification: "Validation minutes before the pilot; signed accreditation decision before production.",
        references: ["iso-27001"],
        exemple: "At Voxalis, the Augmented Support architecture was presented to Marc Dubois, CISO, with the help of the seconded security lead, before the Nantes pilot.",
      },
      {
        id: "SEC-03",
        niveau: "obligatoire",
        enonce:
          "Put every agent through adversarial testing (direct and indirect injection, exfiltration, tool abuse) before the pilot, built into the evaluation set.",
        pourquoi: "Attacks on an agent come through language: only replayed adversarial cases show that they fail.",
        verification: "Versioned adversarial cases; result of the last run; written tolerance threshold, often zero for actions with effect.",
        references: ["owasp-llm", "nist-ai-rmf"],
        exemple: "The threshold set for the 120 Voxalis adversarial cases: zero inappropriate actions.",
      },
      {
        id: "SEC-04",
        niveau: "obligatoire",
        enonce:
          "Require multi-factor authentication and named accounts for everyone with access to the environments; no shared accounts.",
        pourquoi: "A shared account makes every action unattributable and outlives the departure of each of its users.",
        verification: "Authentication policy; list of privileged accounts; no generic account used by humans.",
        references: ["zero-trust", "iso-27001", "soc2"],
      },
      {
        id: "SEC-05",
        niveau: "obligatoire",
        enonce:
          "Encrypt data in transit and at rest, including vector indexes, caches, traces and evaluation sets.",
        pourquoi: "Indexes and traces hold the same data as the source systems, often with less protection.",
        verification: "Encryption configuration of each store; encrypted protocols on every flow.",
        references: ["iso-27001", "soc2", "rgpd"],
      },
      {
        id: "SEC-06",
        niveau: "obligatoire",
        enonce:
          "Review access at fixed intervals and revoke it at the end of the mission, FDEs' access included; record the revocation.",
        pourquoi: "Forgotten access from a finished mission is an open door that nobody watches.",
        verification: "Dated last access review; end-of-mission revocation list signed by the client.",
        references: ["iso-27001", "soc2", "zero-trust"],
      },
      {
        id: "SEC-07",
        niveau: "recommande",
        enonce:
          "Write nothing in a system prompt whose disclosure would be a problem: secrets, security rules, internal data. Assume it will leak.",
        pourquoi: "The system prompt is extracted sooner or later; security must not depend on keeping it secret.",
        verification: "Review of system prompts; security controls enforced in code, not in the instructions.",
        references: ["owasp-llm"],
      },
      {
        id: "SEC-08",
        niveau: "recommande",
        enonce:
          "Extend the incident response plan to agent-specific scenarios (repeated wrong actions, successful injection, leak in a response), with roles and a notification procedure.",
        pourquoi: "The first agent incident must not be the moment you find out who decides to shut the agent down and who informs the DPO.",
        verification: "Scenarios in the incident plan; named roles; tabletop exercise carried out before production.",
        references: ["iso-27001", "rgpd", "nist-ai-rmf"],
      },
      {
        id: "SEC-09",
        niveau: "contextuel",
        condition:
          "The system is exposed outside the client (end customers, partners) or processes sensitive data at scale.",
        enonce: "Have a penetration test carried out by a team independent of the project team, agents included, before go-live.",
        pourquoi: "The team that built the system shares its blind spots; an independent eye finds what it cannot imagine.",
        verification: "Penetration test report; remediation plan for the findings; critical vulnerabilities fixed before launch.",
        references: ["owasp-top10", "owasp-llm", "iso-27001"],
      },
      {
        id: "SEC-10",
        niveau: "contextuel",
        condition:
          "The processing is likely to result in a high risk to individuals: profiling, sensitive data, automated decisions with significant effect.",
        enonce: "Have the client carry out a data protection impact assessment with its DPO before the pilot.",
        pourquoi: "Without a prior impact assessment, the processing can be suspended and the mission blocked at launch.",
        verification: "Impact assessment approved by the DPO; the resulting measures carried into the design.",
        references: ["rgpd", "iso-42001"],
      },
    ],
  },
  {
    id: "architecture",
    nom: "Architecture and documentation",
    intention: "Written decisions, a readable architecture and a system the client can operate and evolve on its own.",
    standards: [
      {
        id: "ARC-01",
        niveau: "obligatoire",
        enonce:
          "Record every significant architecture decision in an ADR versioned in the repository: context, options considered, decision, consequences.",
        pourquoi: "Without a record of the reasons, every decision is reopened with each newcomer, or undone by someone unaware of the constraint.",
        verification: "ADRs present for significant choices (topology, model, storage, integration); status and date of each.",
        references: [],
      },
      {
        id: "ARC-02",
        niveau: "obligatoire",
        enonce:
          "Keep an up-to-date architecture document describing components, data flows, trust boundaries and external dependencies.",
        pourquoi: "Security, operations and audit need the same map; without it, each draws a different one.",
        verification: "Dated document, consistent with the infrastructure code; trust boundaries and personal data flows visible.",
        references: ["well-architected", "iso-27001"],
      },
      {
        id: "ARC-03",
        niveau: "obligatoire",
        enonce:
          "Enter every agent in production in the agent registry: owner, autonomy level per tool, version, date and result of the last evaluation.",
        pourquoi: "Without a registry, the client no longer knows how many agents act on its behalf, nor who answers for them.",
        verification: "Registry up to date; registry, deployed configuration and last evaluation report all match.",
        references: ["iso-42001", "nist-ai-rmf"],
        exemple: "Voxalis set up an agent registry and a monthly AI governance committee, co-chaired by Sophie Lambert and Karim Haddad.",
      },
      {
        id: "ARC-04",
        niveau: "obligatoire",
        enonce:
          "Write a runbook for each service and each agent (diagnosing common failures, kill switch, rollback, contacts) and have the client's team rehearse it.",
        pourquoi: "A runbook that has never been practised fails at the first incident, often at night, with its author absent.",
        verification: "Runbook in the repository; report of an exercise run by the client's team without the FDE.",
        references: ["well-architected", "soc2"],
      },
      {
        id: "ARC-05",
        niveau: "obligatoire",
        enonce:
          "Make the handover verifiable: before the end of the mission, the client's team has deployed, diagnosed and evolved the system without the FDE.",
        pourquoi: "A system only the FDE can operate is a dependency, not a success.",
        verification: "Dated evidence: deployment, incident resolution and change carried out by the client's team; signed handover plan.",
        references: ["iso-42001"],
        exemple: "At Voxalis, the end-of-mission criterion was the handover, completed in W39: the internal team operates, evaluates and evolves the agents on its own.",
      },
      {
        id: "ARC-06",
        niveau: "recommande",
        enonce:
          "Justify in writing the rung chosen on the solution ladder: why a simpler rung (rule, single call, workflow) is not enough.",
        pourquoi: "An agent where a rule would do costs more, is harder to test and gets things wrong more often.",
        verification: "Justification in the agent sheet or in an ADR, backed by concrete cases.",
        references: [],
      },
      {
        id: "ARC-07",
        niveau: "recommande",
        enonce:
          "Link each agent's risk analysis to the technical measures that address the risks, and each measure to the standard that verifies it.",
        pourquoi: "A risk register disconnected from the measures reassures on paper and protects against nothing.",
        verification: "For each high risk: measure identified, implementation traceable in the code or configuration.",
        references: ["nist-ai-rmf", "iso-42001"],
      },
      {
        id: "ARC-08",
        niveau: "recommande",
        enonce:
          "Keep the documentation in the repository, next to the code, and update it in the same pull request as the change it describes.",
        pourquoi: "Documentation kept elsewhere drifts within weeks and stops being read.",
        verification: "Documentation in the repository; recent pull requests changing code and documentation together.",
        references: [],
      },
      {
        id: "ARC-09",
        niveau: "contextuel",
        condition: "The agent interacts directly with end customers or with people outside the client.",
        enonce:
          "Tell people they are interacting with an AI system, and publish user documentation describing its limitations and how to reach a human.",
        pourquoi: "An undisclosed interaction exposes the client to a transparency breach and to a loss of trust from its own customers.",
        verification: "Visible notice in the messages or the interface; user documentation; escalation path to a human tested.",
        references: ["iso-42001", "nist-ai-rmf", "rgpd"],
        exemple: "The status messages from the Voxalis Communication Agent state that they are automated and explain how to reach an advisor.",
      },
    ],
  },
];

export const TOUS_LES_STANDARDS: typeof FR.TOUS_LES_STANDARDS = DOMAINES_STANDARDS.flatMap((d) =>
  d.standards.map((s) => ({ ...s, domaine: d.id })),
);
