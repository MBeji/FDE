/**
 * English version of src/data/glossaire.ts: same identifiers and links, translated terms and definitions,
 * sorted alphabetically by the English term.
 */
import type * as FR from "../glossaire";

export const glossaire: typeof FR.glossaire = [
  {
    id: "a2a",
    terme: "A2A",
    alias: "Agent2Agent",
    definition:
      "Open standard, initiated by Google and governed by an open foundation, that lets agents from different systems or vendors discover each other, delegate tasks to each other and track their progress. Worth considering when agents must cooperate beyond a single team or platform; within a single system, an orchestrator and direct calls are usually enough.",
    categorie: "agents",
    voir: ["/frameworks/protocoles-mcp-a2a", "/frameworks/topologies-multi-agents"],
  },
  {
    id: "titre-message",
    terme: "Action title",
    definition:
      "Slide title that states the slide's conclusion in a full sentence, instead of announcing its topic. Read in sequence, a deck's action titles must tell the whole story: that is the test to run before sending a steering committee document.",
    categorie: "conseil",
    voir: ["/frameworks/pyramide-scqa", "/templates/support-copil"],
  },
  {
    id: "adr",
    terme: "ADR",
    alias: "Architecture Decision Record",
    definition:
      "Short note recording an architecture decision: the context, the options rejected, the choice made and its consequences. On a mission, it is the memory of the trade-offs (rung on the solution ladder, topology, protocol) and of the signal that would lead to reopening them; it stops the debate being replayed every time the team changes.",
    categorie: "delivery",
    voir: ["/templates/adr", "/frameworks/faut-il-un-agent"],
  },
  {
    id: "cas-adverse",
    terme: "Adversarial case",
    definition:
      "Test case built to make the agent fail or push it outside its scope: an instruction hidden in an input, an out-of-mandate request, contradictory data, pressure to obtain a forbidden action. The adversarial set complements the golden set and its threshold is usually zero deviations; Voxalis has 120.",
    categorie: "delivery",
    voir: ["/frameworks/evaluation-agents", "/frameworks/securite-agents", "/templates/plan-evaluation"],
  },
  {
    id: "agent",
    terme: "Agent",
    definition:
      "System in which a language model itself chooses, in a loop, its steps and its tools to reach a goal, whereas a workflow follows a path written in code. It trades cost, latency and unpredictability for the ability to handle cases that cannot be described in advance: to be chosen only when the lower rungs of the solution ladder have shown their limits.",
    categorie: "agents",
    voir: ["/frameworks/faut-il-un-agent", "/frameworks/anatomie-agent", "/templates/fiche-agent"],
  },
  {
    id: "boucle-agentique",
    terme: "Agent loop",
    definition:
      "Cycle an agent runs: the model reads the context, decides on an action, calls a tool, observes the result, and starts again until the goal or a limit is reached. Every loop must carry explicit bounds (number of steps, budget, time limit); without them, neither the cost nor the duration of a case is under control.",
    categorie: "agents",
    voir: ["/frameworks/anatomie-agent", "/frameworks/patterns-agentiques"],
  },
  {
    id: "proprietaire-d-agent",
    terme: "Agent owner",
    definition:
      "Named business lead accountable for the results of an agent in production: validates its mission and limits, decides on widening its autonomy and on stopping it. An agent without an owner is not brought into service; the owner's name appears on the agent sheet and in the agent registry.",
    categorie: "methode",
    voir: ["/templates/fiche-agent", "/templates/registre-agents", "/frameworks/raci-augmente"],
  },
  {
    id: "registre-des-agents",
    terme: "Agent registry",
    definition:
      "Inventory of the agents in service at the client: mission, owner, autonomy level, tools and permissions, version, evaluation results, incidents. It is the working tool of the AI governance committee and the cornerstone of any audit.",
    categorie: "methode",
    voir: ["/templates/registre-agents", "/frameworks/gouvernance-ia"],
  },
  {
    id: "fiche-de-conception-de-processus-agentique",
    terme: "Agentic Process Design Card",
    definition:
      "Contract handed by the FDE Design to the FDE Build for a segment of the target process: expected outcome, acceptance criteria, flow, classified rules, decision rights, data. It is signed before gate G3.",
    categorie: "methode",
    voir: ["/templates/fiche-conception-processus-agentique", "/raci"],
  },
  {
    id: "agentops",
    terme: "AgentOps",
    definition:
      "Practices and team that run agents in production: tracing, continuous evals, incident management, cost tracking, evolution of prompts and tools. A go-live without properly sized and funded AgentOps does not last; at Voxalis, 3 FTE and €0.35M a year are written into the business case.",
    categorie: "delivery",
    voir: ["/frameworks/agentops", "/templates/runbook-agent"],
  },
  {
    id: "comite-de-gouvernance-ia",
    terme: "AI governance committee",
    definition:
      "Client body that decides on bringing agents into service, widening their autonomy and withdrawing them, based on the agent registry, evaluation results and incidents. It must outlive the mission: at Voxalis, it meets monthly and is co-chaired by the business and the IT department.",
    categorie: "gouvernance",
    voir: ["/frameworks/gouvernance-ia", "/templates/registre-agents"],
  },
  {
    id: "ai-native",
    terme: "AI-Native",
    definition:
      "Describes an organisation whose processes, roles and governance are designed around collaboration between humans and agents, as opposed to one that has added AI to unchanged processes. It is level 5 of the maturity scale and the destination of the 8-phase journey.",
    categorie: "methode",
    voir: ["/methode", "/frameworks/maturite-ai-native", "/outils/maturite"],
  },
  {
    id: "apqc-pcf",
    terme: "APQC PCF",
    alias: "Process Classification Framework",
    definition:
      "Reference taxonomy of a company's processes, published by APQC: thirteen categories, then process groups, processes, activities and tasks. On a mission, it is used to position a scope and to speak the same language as the client: you commit on a process group, measure processes, build on activities.",
    categorie: "conseil",
    voir: ["/frameworks/architecture-processus"],
  },
  {
    id: "voies-autonome-assistee-experte",
    terme: "Autonomous, assisted and expert lanes",
    definition:
      "The three lanes across which an AI-Native target process distributes cases according to their risk and complexity: autonomous (agents resolve, the human checks by sampling), assisted (agents prepare, the human decides) and expert (the expert leads the case, agents execute on request). At Voxalis, they target 35%, 45% and 20% of tickets respectively.",
    categorie: "methode",
    voir: ["/templates/processus-cible-ai-native", "/frameworks/collaboration-humain-agent", "/guides/repenser-un-processus"],
  },
  {
    id: "niveau-d-autonomie",
    terme: "Autonomy level",
    definition:
      "Degree of freedom given to an agent, from L0 (manual) to L5 (full autonomy), by way of L2 (the human approves every action) and L3 (the agent acts within a defined scope, the human supervises). It is set per tool and per situation, not globally, and is widened only on evidence.",
    categorie: "agents",
    voir: ["/frameworks/niveaux-autonomie", "/savoir/autonomie-progressive", "/templates/matrice-humain-agent"],
  },
  {
    id: "reference",
    terme: "Baseline",
    definition:
      "Measurement of the starting point, on the indicators the mission wants to move, established before any intervention and signed off by the client's finance function. Without it, value is declared instead of measured; at Voxalis: MTTR of 31 h, FCR of 54%, €41 per ticket.",
    categorie: "conseil",
    voir: ["/frameworks/mesure-impact", "/guides/chiffrer-la-valeur", "/savoir/valeur-declarative"],
  },
  {
    id: "bpm",
    terme: "BPM",
    alias: "Business Process Management",
    definition:
      "Discipline that manages a process as an asset: an owner, a reference model, indicators, continuous improvement. It is what holds the result once the agents are in production.",
    categorie: "gouvernance",
    voir: ["/frameworks/gouvernance-processus", "/templates/plan-de-controle-processus"],
  },
  {
    id: "bpmn",
    terme: "BPMN",
    alias: "Business Process Model and Notation",
    definition:
      "Standard process notation: events, tasks, gateways, lanes. The portal extends it with conventions for agents: typed tasks, gateways marked deterministic or probabilistic, human approvals drawn in.",
    categorie: "conseil",
    voir: ["/frameworks/bpmn-agentique"],
  },
  {
    id: "business-case",
    terme: "Business case",
    definition:
      "Quantified case that sets the expected benefits of a portfolio of use cases against its full cost, investment and recurring, with explicit assumptions and their sensitivity. It only commits anyone once validated by the client's finance function; at Voxalis, €5.4M of annual value at cruising speed for €3.1M of initial investment.",
    categorie: "conseil",
    voir: ["/templates/business-case", "/frameworks/business-case-tco", "/outils/business-case"],
  },
  {
    id: "taux-de-captation",
    terme: "Capture rate",
    definition:
      "Share of a potential gain that actually turns into savings or revenue visible in the accounts. Time freed up is not a saving until it is either redeployed or taken out of the budget: at Voxalis, 60% of the €6.3M of potential efficiency gain, i.e. €3.8M.",
    categorie: "conseil",
    voir: ["/frameworks/business-case-tco", "/guides/chiffrer-la-valeur"],
  },
  {
    id: "superviseur-de-cas",
    terme: "Case supervisor",
    definition:
      "The advisor's target role in an AI-Native process: no longer handling every case end to end, but supervising the agents, approving risky actions, taking over exceptions and contributing to evals. The role is designed with the people concerned and HR, skills and career paths included.",
    categorie: "methode",
    voir: ["/frameworks/collaboration-humain-agent", "/templates/modele-operationnel-cible", "/savoir/humain-oublie"],
  },
  {
    id: "churn",
    terme: "Churn",
    alias: "Attrition",
    definition:
      "Share of customers, or of revenue, lost over a period. A slow indicator, influenced by many factors other than the mission: attributing it requires a counterfactual and patience. At Voxalis, 11.5% a year among SMEs against a target of 10.0%, and a measurement judged inconclusive at +3 months.",
    categorie: "conseil",
    voir: ["/frameworks/mesure-impact", "/guides/cas-fil-rouge"],
  },
  {
    id: "context-engineering",
    terme: "Context engineering",
    definition:
      "Discipline of deciding what the model sees at each step: instructions, tool definitions, retrieved knowledge, history, memory, all within a limited context window. An agent's quality depends on it more than on the wording of the prompt alone: with too little context it guesses, with too much it loses focus.",
    categorie: "agents",
    voir: ["/frameworks/context-engineering", "/guides/ecrire-system-prompt"],
  },
  {
    id: "fenetre-de-contexte",
    terme: "Context window",
    definition:
      "Maximum amount of text, measured in tokens, that a model can take into account in one call: instructions, tools, documents, history and the answer included. It bounds what an agent can keep in mind; an overloaded context degrades accuracy and drives up cost well before the limit is reached.",
    categorie: "ia",
    voir: ["/frameworks/context-engineering", "/frameworks/memoire-connaissance"],
  },
  {
    id: "plan-de-controle",
    terme: "Control plan",
    definition:
      "The process owner's document: for each indicator, its source, its alert threshold, the planned response and the person who triggers it. It is required at gate G6.",
    categorie: "gouvernance",
    voir: ["/templates/plan-de-controle-processus", "/frameworks/gouvernance-processus"],
  },
  {
    id: "cout-par-cas",
    terme: "Cost per case",
    definition:
      "Full cost of handling one unit of work (a ticket, a file, a request): inference, platform, human supervision and operations. It is the unit of account shared by the business case and FinOps; at Voxalis, €41 per ticket at baseline against a target of €26, not to be confused with the inference cost alone (€0.38 per ticket during the pilot).",
    categorie: "delivery",
    voir: ["/frameworks/finops-ia", "/frameworks/business-case-tco"],
  },
  {
    id: "contrefactuel",
    terme: "Counterfactual",
    definition:
      "What would have happened without the intervention. Measuring an impact means comparing actuals with this counterfactual (control group, scope not deployed, corrected prior trend) and not just with the starting point; without it, AI gets the credit for what comes from seasonality or another project.",
    categorie: "conseil",
    voir: ["/frameworks/mesure-impact", "/guides/chiffrer-la-valeur"],
  },
  {
    id: "fil-transverse",
    terme: "Cross-cutting thread",
    definition:
      "A concern handled in each of the eight phases rather than at the end of the project. The method has three: Value (quantified hypothesis, baseline, register), Trust (risk, security, compliance, governance) and Adoption (the people whose work changes).",
    categorie: "methode",
    voir: ["/methode", "/frameworks/registre-de-valeur", "/frameworks/pilotage-adoption"],
  },
  {
    id: "csat",
    terme: "CSAT",
    alias: "Customer Satisfaction Score",
    definition:
      "Satisfaction score collected straight after an interaction, here out of 5. It reacts quickly and is tied to a specific case, which makes it a good pilot indicator; at Voxalis, it rises from 3.6 to 4.3 during the pilot.",
    categorie: "conseil",
    voir: ["/frameworks/mesure-impact", "/templates/bilan-pilote"],
  },
  {
    id: "hypothese-de-reponse-initiale",
    terme: "Day-one answer",
    alias: "Initial answer hypothesis",
    definition:
      "Provisional answer to the mission's central question, stated in the first days to steer the diagnosis towards what can confirm or overturn it. It is shared as a hypothesis, not as a conclusion; at Voxalis, it is set on day 3: the delay comes from waiting between support tiers, not from handling time.",
    categorie: "conseil",
    voir: ["/frameworks/probleme-hypotheses", "/templates/arbre-hypotheses"],
  },
  {
    id: "passerelle-deterministe-ou-probabiliste",
    terme: "Deterministic or probabilistic gateway",
    definition:
      "Branching point in a process model. Deterministic: its condition is on data and lives in code. Probabilistic: the branch depends on a model's output, and it requires a threshold, a default branch to a human and an evaluation criterion.",
    categorie: "agents",
    voir: ["/frameworks/bpmn-agentique"],
  },
  {
    id: "fil-numerique",
    terme: "Digital thread",
    definition:
      "Continuity that makes a case carry the same identifier from one system to the next and links every decision, human or agent, to that case. The same thread is used to operate, to measure and to learn.",
    categorie: "delivery",
    voir: ["/frameworks/fil-numerique"],
  },
  {
    id: "dmaic",
    terme: "DMAIC",
    alias: "Define, Measure, Analyse, Improve, Control",
    definition:
      "Lean Six Sigma improvement cycle. In its augmented version, measurement relies on application traces, improvement can include agents and control continues in production.",
    categorie: "conseil",
    voir: ["/frameworks/process-mining-dmaic"],
  },
  {
    id: "domaine",
    terme: "Domain",
    definition:
      "A business scope that is coherent end to end, with its own lead, flow and indicators: Business Support & After-Sales at Voxalis, for example. The method transforms a whole domain rather than scattering use cases, because value comes from cases that reinforce each other on the same flow.",
    categorie: "methode",
    voir: ["/frameworks/approche-par-domaine", "/savoir/lighthouse-d-abord"],
  },
  {
    id: "dpo",
    terme: "DPO",
    alias: "Data Protection Officer",
    definition:
      "The person responsible, at the client, for the compliance of personal data processing. To be involved from the diagnosis, not on the eve of go-live: the DPO validates the legal basis, the masking rules and the retention period of traces.",
    categorie: "gouvernance",
    voir: ["/frameworks/ia-responsable", "/templates/analyse-risques-agent"],
  },
  {
    id: "derive",
    terme: "Drift",
    definition:
      "Gradual or sudden degradation of an agent's quality in production, with no change to its code: changes in requests, in the knowledge base, in a tool or in the underlying model. It is detected by regularly replaying the golden set and sampling production, not by waiting for complaints.",
    categorie: "delivery",
    voir: ["/frameworks/agentops", "/frameworks/evaluation-agents"],
  },
  {
    id: "embedding",
    terme: "Embedding",
    alias: "Vector embedding",
    definition:
      "Representation of a text as a vector, such that two pieces of content with similar meaning have similar vectors. It is the basis of semantic search in RAG; the result depends as much on how documents are chunked and how fresh they are as on the embedding model itself.",
    categorie: "ia",
    voir: ["/frameworks/memoire-connaissance"],
  },
  {
    id: "escalade",
    terme: "Escalation",
    definition:
      "Transfer of a case from the agent to a human, or from one level of supervision to another, when a condition defined in advance is met: low confidence, risky action, too many attempts, tool unavailable. Escalation conditions must be explicit and testable, and the human must receive a complete file, not a case to restart from scratch.",
    categorie: "agents",
    voir: ["/frameworks/collaboration-humain-agent", "/templates/fiche-agent"],
  },
  {
    id: "eu-ai-act",
    terme: "EU AI Act",
    alias: "European Union Artificial Intelligence Act",
    definition:
      "European Union regulation that governs AI by risk level: prohibited practices, high-risk systems, transparency obligations, minimal risk, with specific obligations for general-purpose AI models. In force since August 2024, it applies in stages: classify each use case early and have the client's legal team confirm the applicable timeline.",
    categorie: "gouvernance",
    voir: ["/frameworks/eu-ai-act", "/frameworks/gouvernance-ia"],
  },
  {
    id: "evals",
    terme: "Evals",
    alias: "Evaluations",
    definition:
      "Reproducible tests that measure the quality of an AI system on representative cases, scored by code, by a judge model or by experts. They are built before the agents: without evals, you know neither whether a change improves the system nor when to widen autonomy.",
    categorie: "delivery",
    voir: ["/frameworks/evaluation-agents", "/frameworks/eval-driven-development", "/guides/construire-les-evals"],
  },
  {
    id: "journal-d-evenements",
    terme: "Event log",
    definition:
      "Trace left by an application at every change of state of a case: at minimum a case identifier, an activity and a timestamp. It is the raw material of process mining.",
    categorie: "delivery",
    voir: ["/frameworks/process-mining-dmaic", "/templates/diagnostic-flux-traces"],
  },
  {
    id: "agentivite-excessive",
    terme: "Excessive agency",
    definition:
      "Risk listed by OWASP: an agent has more tools, permissions or autonomy than its mission requires, so that a mistake or a manipulation causes real damage. The defence is played out at design time: least privilege, write tools subject to approval, hard limits per case.",
    categorie: "agents",
    voir: ["/frameworks/securite-agents", "/frameworks/garde-fous", "/frameworks/niveaux-autonomie"],
  },
  {
    id: "fcr",
    terme: "FCR",
    alias: "First Contact Resolution",
    definition:
      "Share of requests resolved at the first contact, with no callback or transfer. An indicator of both efficiency and experience; at Voxalis, 54% at baseline, 71% during the pilot, against a target of 75%.",
    categorie: "conseil",
    voir: ["/guides/cas-fil-rouge", "/templates/tableau-de-bord-valeur"],
  },
  {
    id: "fde",
    terme: "FDE",
    alias: "Forward Deployed Engineer",
    definition:
      "Engineer-consultant deployed at the client, within a mixed team, who holds together the business problem, the design of the agents and their go-live. Success is judged by how self-sufficient the client is at the end of the mission, not by the number of agents delivered.",
    categorie: "methode",
    voir: ["/guides/posture-fde", "/guides/premiers-jours", "/savoir/binome-metier-fde"],
  },
  {
    id: "fine-tuning",
    terme: "Fine-tuning",
    definition:
      "Partial retraining of a model on examples specific to a task. On a mission, it is rarely the first lever: the prompt, the context, the tools and RAG are quicker to correct and easier to maintain. Keep it for a stable need, measured by evals, that these levers cannot reach.",
    categorie: "ia",
    voir: ["/frameworks/context-engineering", "/frameworks/memoire-connaissance"],
  },
  {
    id: "finops",
    terme: "FinOps",
    definition:
      "Managing the running cost of AI: cost per case, per agent and per step, budgets and alerts, trade-offs between quality, latency and spend (model size, prompt caching, context length). It links technical consumption to the assumptions of the business case.",
    categorie: "delivery",
    voir: ["/frameworks/finops-ia", "/frameworks/business-case-tco"],
  },
  {
    id: "efficience-de-flux",
    terme: "Flow efficiency",
    definition:
      "Value-adding time divided by end-to-end lead time. While it stays low, speeding up handling changes little for the customer: the delay lies in the waiting. At Voxalis, it is 30% at most.",
    categorie: "conseil",
    voir: ["/frameworks/value-stream-mapping"],
  },
  {
    id: "jalon",
    terme: "Gate",
    definition:
      "Decision point that closes each phase, from G0 (clear mandate) to G7 (client self-sufficient): a committee answers a precise question, on criteria known in advance, and decides to continue, redirect or stop. A gate passed without its mandatory deliverables is a debt paid in the next phase.",
    categorie: "methode",
    voir: ["/methode", "/templates/support-copil"],
  },
  {
    id: "rgpd",
    terme: "GDPR",
    alias: "General Data Protection Regulation",
    definition:
      "European regulation governing the processing of personal data: legal basis, minimisation, retention period, individuals' rights, safeguards on fully automated decisions. An agent's traces and memory are processing operations in their own right, to be examined with the DPO from the design stage.",
    categorie: "gouvernance",
    voir: ["/frameworks/ia-responsable", "/templates/revue-donnees-si"],
  },
  {
    id: "golden-set",
    terme: "Golden set",
    alias: "Reference set",
    definition:
      "Set of real, representative cases, annotated by business experts with the expected result, against which every change to the system is measured. It is built before the first line of prompt and grows with every production error; Voxalis annotated 600, plus 120 adversarial cases.",
    categorie: "methode",
    voir: ["/savoir/golden-set-jour-1", "/templates/plan-evaluation", "/guides/construire-les-evals"],
  },
  {
    id: "ancrage",
    terme: "Grounding",
    definition:
      "Requiring the model to base its answer on supplied sources (documents, tool results, data from IT systems) rather than on its training memory. It is the first defence against hallucination, and it can be checked: at Voxalis, every diagnostic cause must cite at least one tool result, verified in code.",
    categorie: "ia",
    voir: ["/frameworks/memoire-connaissance", "/frameworks/garde-fous"],
  },
  {
    id: "garde-fou",
    terme: "Guardrail",
    definition:
      "Control placed around an agent to bound what it receives, produces or executes: input filtering, output validation, restriction of tools and permissions, budget limits. An effective guardrail is verifiable code, not an instruction in the prompt, and it is tested on the adversarial set.",
    categorie: "agents",
    voir: ["/frameworks/garde-fous", "/frameworks/securite-agents", "/templates/analyse-risques-agent"],
  },
  {
    id: "hallucination",
    terme: "Hallucination",
    definition:
      "A wrong or invented answer, stated with the same confidence as a correct one. It cannot be eliminated, only reduced and detected: grounding in sources, a requirement to cite, checks in code, and explicit permission for the model to say it does not know.",
    categorie: "ia",
    voir: ["/frameworks/garde-fous", "/frameworks/evaluation-agents"],
  },
  {
    id: "passage-de-relais",
    terme: "Handoff",
    definition:
      "Transfer of a case from one actor to another, human or agent. Every handoff creates waiting and a loss of information: that is where most of the delay lay at Voxalis. Count them in the current process, then remove them or equip them in the target process.",
    categorie: "methode",
    voir: ["/frameworks/cartographie-processus", "/frameworks/reinvention-zero-base"],
  },
  {
    id: "human-in-the-loop",
    terme: "Human-in-the-loop",
    definition:
      "Supervision mode in which a human approves every action before it is executed: autonomy level L2. Suited to risky or irreversible actions, but costly in attention: as volume rises, approval becomes a reflex and no longer protects.",
    categorie: "agents",
    voir: ["/frameworks/niveaux-autonomie", "/frameworks/collaboration-humain-agent"],
  },
  {
    id: "human-on-the-loop",
    terme: "Human-on-the-loop",
    definition:
      "Supervision mode in which the agent acts alone within a defined scope while a human monitors in real time and can take back control: autonomy level L3. It requires a readable supervision console, useful alerts and clear escalation conditions.",
    categorie: "agents",
    voir: ["/frameworks/niveaux-autonomie", "/frameworks/collaboration-humain-agent"],
  },
  {
    id: "inference",
    terme: "Inference",
    definition:
      "Running a model to produce an answer, as opposed to training it. It is what is paid for by usage, per token, and what determines latency: its cost per case is a line in the business case and an operations indicator.",
    categorie: "ia",
    voir: ["/frameworks/finops-ia"],
  },
  {
    id: "iso-iec-42001",
    terme: "ISO/IEC 42001",
    alias: "AI management system",
    definition:
      "International standard that defines an AI management system: policy, roles, risk management, lifecycle, continuous improvement. It provides a governance backbone familiar to a client already working with management system standards, and can lead to certification.",
    categorie: "gouvernance",
    voir: ["/frameworks/gouvernance-ia", "/frameworks/nist-ai-rmf"],
  },
  {
    id: "arbre-de-questions",
    terme: "Issue tree",
    definition:
      "MECE breakdown of the mission's central question into sub-questions, down to analyses that can be assigned and scheduled. Phrased as statements to confirm or refute, it becomes the hypothesis tree and serves as the work plan for the diagnosis.",
    categorie: "conseil",
    voir: ["/frameworks/probleme-hypotheses", "/templates/arbre-hypotheses"],
  },
  {
    id: "modele-de-langage",
    terme: "Language model",
    alias: "LLM, Large Language Model",
    definition:
      "Model trained on very large volumes of text, which produces text by predicting the most likely continuation of a sequence of tokens. It reasons on what it is given, knows by default neither the client nor its data, and keeps nothing from one call to the next: everything that matters must be put into its context.",
    categorie: "ia",
    voir: ["/frameworks/anatomie-agent", "/frameworks/context-engineering"],
  },
  {
    id: "moindre-privilege",
    terme: "Least privilege",
    definition:
      "Security principle: each agent receives only the tools, permissions and data strictly necessary for its mission. It is also a criterion for splitting work across several agents: at Voxalis, the Diagnostic Agent is read-only, and only the Resolution Agent can act on the network.",
    categorie: "gouvernance",
    voir: ["/frameworks/securite-agents", "/frameworks/conception-outils"],
  },
  {
    id: "modele-juge",
    terme: "LLM-as-a-judge",
    alias: "Judge model",
    definition:
      "Model tasked with scoring another model's outputs against an explicit grid, to evaluate what code cannot check: relevance, tone, quality of a justification. It is only worth anything once calibrated: compare its scores with experts' scores on a sample before relying on it, like the 50 cases scored by the tier-2 experts at Voxalis.",
    categorie: "delivery",
    voir: ["/frameworks/evaluation-agents", "/guides/construire-les-evals"],
  },
  {
    id: "llmops",
    terme: "LLMOps",
    definition:
      "Practices for running applications built on language models: versioning of prompts and models, evals, tracing, cost tracking. AgentOps extends it to systems that act, adding the management of tools, permissions and autonomy.",
    categorie: "delivery",
    voir: ["/frameworks/agentops", "/frameworks/architecture-reference"],
  },
  {
    id: "mcp",
    terme: "MCP",
    alias: "Model Context Protocol",
    definition:
      "Open standard, initiated by Anthropic and governed by an open foundation, that connects an agent to tools and data through a common interface. It avoids recoding every integration and centralises access controls; at Voxalis, an MCP gateway exposes nine tools, only three of which write.",
    categorie: "agents",
    voir: ["/frameworks/protocoles-mcp-a2a", "/frameworks/conception-outils"],
  },
  {
    id: "mece",
    terme: "MECE",
    alias: "Mutually exclusive, collectively exhaustive",
    definition:
      "Quality of a breakdown whose parts do not overlap and cover the whole subject. It is the test to apply to an issue tree, a list of options or the arguments of a recommendation: an overlap creates double counting, a gap leaves an objection unanswered.",
    categorie: "conseil",
    voir: ["/frameworks/probleme-hypotheses", "/frameworks/pyramide-scqa"],
  },
  {
    id: "memoire",
    terme: "Memory",
    definition:
      "What an agent keeps beyond a single call: the state of the current case (working memory) and, possibly, information from one case to the next (persistent memory). Every item remembered must have a reason, a lifetime and an owner, because memory also propagates errors and sensitive data.",
    categorie: "agents",
    voir: ["/frameworks/memoire-connaissance", "/frameworks/context-engineering"],
  },
  {
    id: "mttr",
    terme: "MTTR",
    alias: "Mean Time To Resolution",
    definition:
      "Average time between an incident being opened and its resolution. It only becomes actionable once broken down: at Voxalis, of the 31 h, 41% is waiting between support tiers and only 18% actual handling, which shifted the mission's target.",
    categorie: "conseil",
    voir: ["/guides/cas-fil-rouge", "/frameworks/cartographie-processus"],
  },
  {
    id: "systeme-multi-agents",
    terme: "Multi-agent system",
    definition:
      "Set of specialised agents that cooperate according to a defined topology, for example an orchestrator and specialised agents, each with its own context, tools and permissions. It is rung 5 of the solution ladder: justified only by a measured finding (saturated context, distinct permissions, parallel processing), never by default.",
    categorie: "agents",
    voir: ["/frameworks/topologies-multi-agents", "/templates/dossier-architecture-multi-agents", "/savoir/multi-agents-premature"],
  },
  {
    id: "nist-ai-rmf",
    terme: "NIST AI RMF",
    alias: "AI Risk Management Framework",
    definition:
      "AI risk management framework published by NIST, voluntary, organised into four functions: Govern, Map, Measure, Manage. It gives structure to an agent's risk analysis and a vocabulary that risk and security teams recognise.",
    categorie: "gouvernance",
    voir: ["/frameworks/nist-ai-rmf", "/templates/analyse-risques-agent"],
  },
  {
    id: "nps",
    terme: "NPS",
    alias: "Net Promoter Score",
    definition:
      "Recommendation indicator: share of promoters minus share of detractors, from −100 to +100. It measures the relationship over time, moves slowly and depends on many factors beyond the mission's scope; at Voxalis, +8 at baseline, +22 at +3 months, against a target of +30.",
    categorie: "conseil",
    voir: ["/frameworks/mesure-impact", "/templates/tableau-de-bord-valeur"],
  },
  {
    id: "observabilite",
    terme: "Observability",
    definition:
      "Ability to understand what a system in production is doing from what it emits: traces, metrics, logs, evaluation results. For agents, it must make it possible to answer three questions about any case: what did it do, why, and what did it cost.",
    categorie: "delivery",
    voir: ["/frameworks/agentops", "/frameworks/architecture-reference"],
  },
  {
    id: "orchestrateur",
    terme: "Orchestrator",
    definition:
      "Component, agent or code, that holds the state of a case, distributes work among specialised agents and triggers escalations. It is the control point of a multi-agent system and also its weak point: its decision scope must be written down. At Voxalis, the Case Orchestrator chooses the handling lane and operates at L3.",
    categorie: "agents",
    voir: ["/frameworks/topologies-multi-agents", "/templates/dossier-architecture-multi-agents"],
  },
  {
    id: "delai-de-retour",
    terme: "Payback period",
    alias: "Payback",
    definition:
      "Time needed for cumulative benefits to cover cumulative costs. More telling than ROI for a committee, because it says when the investment stops being at risk; at Voxalis, month 21.",
    categorie: "conseil",
    voir: ["/frameworks/business-case-tco", "/outils/business-case"],
  },
  {
    id: "pilote",
    terme: "Pilot",
    definition:
      "Real-world trial on a limited scope (one site, one segment, a few weeks), with real users, real cases and measurement against the baseline. It must end with a decision; at Voxalis, 8 weeks in Nantes, 18 advisors and 9,400 tickets.",
    categorie: "delivery",
    voir: ["/templates/plan-pilote", "/templates/bilan-pilote", "/guides/reussir-le-pilote"],
  },
  {
    id: "poc",
    terme: "POC",
    alias: "Proof of Concept",
    definition:
      "Short experiment that answers a precise feasibility question, on chosen data, without real users. It proves neither value nor operability: without a written question and a success criterion set in advance, it leads to POC purgatory.",
    categorie: "delivery",
    voir: ["/frameworks/poc-pilote-production", "/savoir/poc-purgatoire"],
  },
  {
    id: "process-mining",
    terme: "Process mining",
    definition:
      "Reconstruction of the real flow of a process from the applications' event logs: paths taken, waits, rework loops, deviations from the procedure. It replaces declarative mapping with facts.",
    categorie: "conseil",
    voir: ["/frameworks/process-mining-dmaic", "/templates/diagnostic-flux-traces"],
  },
  {
    id: "proprietaire-de-processus",
    terme: "Process owner",
    definition:
      "Business person accountable for a process end to end: its indicators, its rules, its trade-offs between teams. Not to be confused with the agent owner, who is accountable for a single agent.",
    categorie: "gouvernance",
    voir: ["/frameworks/gouvernance-processus", "/templates/plan-de-controle-processus"],
  },
  {
    id: "deploiement-progressif",
    terme: "Progressive rollout",
    definition:
      "Bringing into service in stages (a share of the flow, a population or a region at a time), with gate criteria and a rollback ready at each stage. It limits the reach of an incident and leaves time for training; Voxalis rolls out in three regional waves.",
    categorie: "delivery",
    voir: ["/guides/passer-en-production", "/templates/checklist-mise-en-production", "/frameworks/poc-pilote-production"],
  },
  {
    id: "cache-de-prompt",
    terme: "Prompt caching",
    definition:
      "Mechanism that avoids reprocessing the stable part of a prompt (instructions, tool definitions, reference documents) on every call, which cuts cost and latency. It requires ordering the context from the most stable to the most variable: a FinOps lever to plan for from the design stage.",
    categorie: "ia",
    voir: ["/frameworks/finops-ia", "/frameworks/context-engineering"],
  },
  {
    id: "injection-de-prompt",
    terme: "Prompt injection",
    definition:
      "Attack that slips instructions into content the agent will read (a customer message, a document, a web page, a tool result) to hijack its behaviour; it tops the risks listed by OWASP for LLM applications. No instruction is enough to guard against it: treat all external content as data, limit tool permissions and test on an adversarial set.",
    categorie: "agents",
    voir: ["/frameworks/securite-agents", "/frameworks/garde-fous"],
  },
  {
    id: "prototype",
    terme: "Prototype",
    definition:
      "Working but incomplete version of the system, built to learn fast on a narrow scope before the pilot. The method builds it as a vertical slice: at Voxalis, four weeks on a single incident reason, handled end to end.",
    categorie: "delivery",
    voir: ["/frameworks/poc-pilote-production", "/savoir/tranche-verticale"],
  },
  {
    id: "principe-de-la-pyramide",
    terme: "Pyramid principle",
    definition:
      "Structuring method devised by Barbara Minto: state the conclusion first, then the arguments supporting it, grouped and MECE, each backed by its evidence. An executive who reads only the first line must leave with the message.",
    categorie: "conseil",
    voir: ["/frameworks/pyramide-scqa", "/templates/support-copil"],
  },
  {
    id: "raci",
    terme: "RACI",
    alias: "Responsible, Accountable, Consulted, Informed",
    definition:
      "Matrix that sets out, for each activity, who does it (R), who is accountable (A), who is consulted (C) and who is informed (I). With agents, it must say which human is accountable for what the agent does: that is the purpose of the augmented RACI.",
    categorie: "conseil",
    voir: ["/frameworks/raci-augmente", "/templates/modele-operationnel-cible"],
  },
  {
    id: "rag",
    terme: "RAG",
    alias: "Retrieval-Augmented Generation",
    definition:
      "Technique that searches a document base for relevant passages and gives them to the model so that it answers from them. Its quality is capped by that of the base: at Voxalis, 35% of the 2,300 articles were out of date, hence a search restricted to articles validated within the last 12 months.",
    categorie: "ia",
    voir: ["/frameworks/memoire-connaissance", "/templates/revue-donnees-si"],
  },
  {
    id: "red-teaming",
    terme: "Red teaming",
    definition:
      "Exercise in which a team deliberately tries to make an AI system fail or to subvert it: prompt injections, guardrail bypasses, data exfiltration, out-of-scope actions. Its findings feed the adversarial set and are replayed with every version.",
    categorie: "gouvernance",
    voir: ["/frameworks/securite-agents", "/templates/analyse-risques-agent"],
  },
  {
    id: "non-regression",
    terme: "Regression testing",
    definition:
      "Checking that a change (prompt, tool, model, knowledge base) does not degrade what used to work. For an agent, it means replaying the golden set and the adversarial set before every release, and blocking deployment below the thresholds.",
    categorie: "delivery",
    voir: ["/frameworks/eval-driven-development", "/templates/rapport-evaluation"],
  },
  {
    id: "ia-responsable",
    terme: "Responsible AI",
    definition:
      "The set of requirements an AI system must meet beyond performance: fairness, transparency, human oversight, data protection, robustness, named accountability. In the method, it belongs to the Trust thread and translates into concrete controls at every phase, not into a charter of principles.",
    categorie: "gouvernance",
    voir: ["/frameworks/ia-responsable", "/frameworks/gouvernance-ia"],
  },
  {
    id: "roi",
    terme: "ROI",
    alias: "Return on Investment",
    definition:
      "Net gain divided by costs over a given period. Always state the horizon and the cost scope: at Voxalis, €5.0M of net gain for €5.9M of costs over 3 years, i.e. 85%.",
    categorie: "conseil",
    voir: ["/frameworks/business-case-tco", "/templates/business-case", "/outils/business-case"],
  },
  {
    id: "runbook",
    terme: "Runbook",
    alias: "Operations manual",
    definition:
      "An agent's operations manual: monitoring, alerts, diagnosis of common failures, procedures for shutdown, degraded mode and rollback, on-call contacts. It is tested before go-live, with the client team that will use it.",
    categorie: "delivery",
    voir: ["/templates/runbook-agent", "/frameworks/agentops"],
  },
  {
    id: "scqa",
    terme: "SCQA",
    alias: "Situation, Complication, Question, Answer",
    definition:
      "Introduction outline devised by Barbara Minto: recall an accepted situation, name what disrupts it, ask the question that follows, give the answer. It opens a steering committee deck or a summary note, bringing the reader to the recommendation in four sentences.",
    categorie: "conseil",
    voir: ["/frameworks/pyramide-scqa", "/templates/support-copil"],
  },
  {
    id: "mode-fantome",
    terme: "Shadow mode",
    definition:
      "Period during which the agent handles real cases in parallel with the teams, without its actions being executed or its messages sent: its decisions are compared with the humans'. It is the lowest-risk proof before any real action; Voxalis spent two weeks on it before opening up the pilot's actions.",
    categorie: "methode",
    voir: ["/savoir/mode-fantome", "/guides/reussir-le-pilote", "/templates/plan-pilote"],
  },
  {
    id: "sipoc",
    terme: "SIPOC",
    alias: "Suppliers, Inputs, Process, Outputs, Customers",
    definition:
      "Overview of a process in five columns: suppliers, inputs, main steps, outputs, customers. It is used to set the process boundaries and agree on its outcome before mapping it in detail.",
    categorie: "conseil",
    voir: ["/frameworks/cartographie-processus", "/templates/fiche-processus-existant"],
  },
  {
    id: "echelle-des-solutions",
    terme: "Solution ladder",
    definition:
      "Five rungs, from the simplest to the most autonomous: deterministic rule, single model call, workflow, agent, multi-agent system. The rule is to keep the lowest rung that is enough and to climb only on evidence, measured on the golden set.",
    categorie: "methode",
    voir: ["/frameworks/faut-il-un-agent", "/outils/agent-ou-pas"],
  },
  {
    id: "sponsor",
    terme: "Sponsor",
    definition:
      "The executive who backs the mission, is accountable for its outcome, makes the calls and removes obstacles; the sponsor chairs the steering committee. A sponsor who delegates every decision or stops showing up is a mission's first risk. At Voxalis: Claire Besson, Deputy CEO, Business Market.",
    categorie: "conseil",
    voir: ["/templates/carte-parties-prenantes", "/savoir/sponsor-fantome", "/guides/piloter-copil"],
  },
  {
    id: "copil",
    terme: "Steering committee",
    alias: "SteerCo",
    definition:
      "The mission's decision-making body, chaired by the sponsor, where gates are passed and scope, resources and risks are decided. A steering committee is prepared to obtain a decision, not to inform: one question asked, one recommendation, the options rejected.",
    categorie: "conseil",
    voir: ["/templates/support-copil", "/guides/piloter-copil"],
  },
  {
    id: "critere-d-arret",
    terme: "Stop criterion",
    alias: "Kill criterion",
    definition:
      "Condition, set in advance in the mission charter or the pilot plan, that leads to stopping or redirecting the work if it occurs. Writing it at framing makes the decision possible when the day comes, when the investment already made pushes to carry on.",
    categorie: "methode",
    voir: ["/templates/charte-de-mission", "/templates/plan-pilote", "/frameworks/poc-pilote-production"],
  },
  {
    id: "sous-agent",
    terme: "Subagent",
    definition:
      "Agent called by another to handle a subtask in its own context, with its own tools, and which returns only a condensed result. It protects the calling agent's context and makes it possible to separate permissions, at the price of extra cost and coordination.",
    categorie: "agents",
    voir: ["/frameworks/topologies-multi-agents", "/frameworks/patterns-agentiques"],
  },
  {
    id: "system-prompt",
    terme: "System prompt",
    definition:
      "Standing instructions given to the model: its mission, its scope, its decision rules, how to use its tools, the format of its outputs. It is written from the agent sheet, like a brief to a capable colleague, then versioned and tested like code.",
    categorie: "agents",
    voir: ["/guides/ecrire-system-prompt", "/templates/system-prompt-agent", "/frameworks/context-engineering"],
  },
  {
    id: "tco",
    terme: "TCO",
    alias: "Total Cost of Ownership",
    definition:
      "Full cost of a solution over its lifetime: build, integration, change management, then inference, platform, operations team and evolutive maintenance. Recurring cost is the item most easily forgotten; at Voxalis, €1.2M a year after €3.1M of initial investment.",
    categorie: "conseil",
    voir: ["/frameworks/business-case-tco", "/frameworks/finops-ia"],
  },
  {
    id: "token",
    terme: "Token",
    definition:
      "Unit into which text is split for a model, roughly a short word or a fragment of a word. It is the unit of account for the context window, for billing and, in part, for latency: everything added to the context is paid for on every call.",
    categorie: "ia",
    voir: ["/frameworks/finops-ia", "/frameworks/context-engineering"],
  },
  {
    id: "outil",
    terme: "Tool",
    definition:
      "Function the agent can call to read information or act on a system, described by a name, a description and a parameter schema. The agent can only do what its tools allow: their design (granularity, error messages, read or write) weighs on quality and security at least as much as the prompt.",
    categorie: "agents",
    voir: ["/frameworks/conception-outils", "/templates/specification-outil", "/savoir/outils-avant-prompts"],
  },
  {
    id: "appel-d-outil",
    terme: "Tool call",
    alias: "Function calling",
    definition:
      "Structured request through which the model asks for a tool to be executed, with its parameters; the application executes it and returns the result to the model. This is where controls are placed (permissions, approval, limits) and where you can read what the agent actually did.",
    categorie: "agents",
    voir: ["/frameworks/conception-outils", "/frameworks/anatomie-agent"],
  },
  {
    id: "tracage",
    terme: "Tracing",
    definition:
      "Recording, for each case, the complete sequence of model and tool calls, with their inputs, outputs, durations and costs. It is the raw material for debugging, error analysis and audit; it relies on open standards such as OpenTelemetry and is designed with the DPO, because traces contain personal data.",
    categorie: "delivery",
    voir: ["/frameworks/agentops", "/frameworks/architecture-reference"],
  },
  {
    id: "cas-d-usage",
    terme: "Use case",
    definition:
      "A precise application of AI to a task or a decision within a process, described by its problem, its user, its value, its feasibility and the target rung of solution. The method never treats it in isolation: it is chosen within a domain, where several use cases reinforce each other on the same flow.",
    categorie: "methode",
    voir: ["/templates/canevas-cas-usage", "/frameworks/matrice-valeur-faisabilite", "/cas-usage"],
  },
  {
    id: "registre-de-valeur",
    terme: "Value register",
    definition:
      "Table kept up to date from framing to the final measurement, tracking for each source of value the hypothesis, the baseline, the target, the actuals and the person responsible. It links the business case to the results observed, and is reviewed every week.",
    categorie: "methode",
    voir: ["/frameworks/registre-de-valeur", "/templates/tableau-de-bord-valeur", "/savoir/revue-de-valeur-hebdo"],
  },
  {
    id: "tranche-verticale",
    terme: "Vertical slice",
    definition:
      "Narrow but complete prototype scope: a single type of case, handled end to end through every layer (data, tools, agents, supervision, evaluation). It reveals the integration problems that a broad, shallow prototype hides; at Voxalis, the “loss of access synchronisation” reason.",
    categorie: "methode",
    voir: ["/savoir/tranche-verticale", "/guides/reussir-le-pilote"],
  },
  {
    id: "vsm",
    terme: "VSM",
    alias: "Value Stream Mapping",
    definition:
      "Map that follows a case end to end and classifies each step: value-adding, necessary but non-value-adding, waste. It decides what to remove before deciding what to hand to an agent.",
    categorie: "conseil",
    voir: ["/frameworks/value-stream-mapping"],
  },
  {
    id: "gaspillage",
    terme: "Waste",
    alias: "Muda",
    definition:
      "A step or a wait that brings nothing to the customer and that no obligation requires: queue, rework, re-keying, redundant check. Waste is removed; it is not handed to an agent.",
    categorie: "conseil",
    voir: ["/frameworks/value-stream-mapping", "/frameworks/eliminer-automatiser-agentifier"],
  },
  {
    id: "workflow",
    terme: "Workflow",
    definition:
      "Chain of model calls and code whose path is set in advance by the developer: sequence, routing, parallelisation. It is rung 3 of the solution ladder, more predictable, cheaper and easier to evaluate than an agent: to be preferred whenever the steps are known.",
    categorie: "agents",
    voir: ["/frameworks/patterns-agentiques", "/frameworks/faut-il-un-agent"],
  },
  {
    id: "reinvention-a-base-zero",
    terme: "Zero-based reinvention",
    alias: "Zero-based redesign",
    definition:
      "Approach that rebuilds a process from the outcome expected by the end customer, assuming agents are available from the outset, instead of automating the existing steps. At Voxalis, it replaces a 9-step process with 4 handoffs by three handling lanes.",
    categorie: "methode",
    voir: ["/frameworks/reinvention-zero-base", "/guides/repenser-un-processus", "/savoir/automatiser-l-existant"],
  },
];
