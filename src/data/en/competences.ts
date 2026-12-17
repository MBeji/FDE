/**
 * English version of src/data/competences.ts: same exports, same identifiers, translated text.
 * Minimum levels and critical skills are a proposed framework, to be adjusted by the pool's leadership.
 */
import type * as FR from "../competences";

export const NIVEAUX: typeof FR.NIVEAUX = [
  { niveau: 1, nom: "Discovery", definition: "Knows the concepts and where to find the method; has not yet applied them alone." },
  { niveau: 2, nom: "Supervised practice", definition: "Applies the method to a real case with review; the deliverable still needs rework." },
  { niveau: 3, nom: "Autonomous", definition: "Produces a result to the pool's standard alone, knows when to ask for help." },
  { niveau: 4, nom: "Expert", definition: "Handles difficult cases, trains others and evolves the method." },
];

export const FAMILLES: typeof FR.FAMILLES = [
  { id: "conseil", nom: "Consulting and business", description: "Pose the right problem, diagnose, target the value and defend it." },
  { id: "agents", nom: "Agent and AI engineering", description: "Choose the right level of solution, design, evaluate and secure agents." },
  { id: "ingenierie", nom: "Software, data and platform engineering", description: "Build, integrate and run reliable systems in production." },
  { id: "posture", nom: "Stance and client relationship", description: "Earn trust, win buy-in, change practices and make the client self-sufficient." },
];

export const COMPETENCES: typeof FR.COMPETENCES = [
  /* ------------------------ Consulting and business ------------------------ */
  {
    id: "cadrage",
    famille: "conseil",
    nom: "Framing and problem structuring",
    description: "Turn a request into a measurable business problem, structured into testable hypotheses.",
    niveaux: [
      "Can tell a solution request from a business problem and knows the hypothesis tree.",
      "Reframes a request as a quantified problem and builds a MECE hypothesis tree, with review.",
      "Sets out an answer hypothesis alone in the first week and has the sponsor validate it; writes a charter with stop criteria.",
      "Reframes a mission that set off on the wrong problem and trains others in structuring.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "Problem and hypotheses", href: "/frameworks/probleme-hypotheses" },
      { libelle: "MECE", href: "/frameworks/mece" },
      { libelle: "Mission charter", href: "/templates/charte-de-mission" },
    ],
  },
  {
    id: "diagnostic",
    famille: "conseil",
    nom: "Business diagnosis and process analysis",
    description: "Understand how the work is really done and measure the starting point.",
    niveaux: [
      "Knows the diagnosis tools: interviews, observation, mapping, data analysis.",
      "Maps an existing process and draws quantified findings from it, with review.",
      "Runs a full diagnosis alone and separates causes from symptoms, as in the MTTR breakdown at Voxalis.",
      "Diagnoses complex or politically sensitive domains and designs new analysis grids.",
    ],
    minimum: 3,
    critique: false,
    ressources: [
      { libelle: "Process mapping", href: "/frameworks/cartographie-processus" },
      { libelle: "Root cause analysis", href: "/frameworks/analyse-causes-racines" },
      { libelle: "Maturity workshop", href: "/outils/maturite" },
    ],
  },
  {
    id: "valeur",
    famille: "conseil",
    nom: "Quantifying and managing value",
    description: "Quantify a value hypothesis, have finance sign it off and measure what is realised.",
    niveaux: [
      "Knows the value tree and the difference between declared value and measured value.",
      "Builds a business case from explicit assumptions, with review.",
      "Sets a baseline signed off by finance alone, tests sensitivity and keeps the value register.",
      "Defends a contested business case before a finance committee and designs new measurement mechanisms.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Quantifying value", href: "/guides/chiffrer-la-valeur" },
      { libelle: "Value register", href: "/frameworks/registre-de-valeur" },
      { libelle: "Business case workshop", href: "/outils/business-case" },
    ],
  },
  {
    id: "reinvention",
    famille: "conseil",
    nom: "Process reinvention and operating model",
    description: "Rebuild a process and the organisation around agents rather than automate the existing one.",
    niveaux: [
      "Knows zero-based reinvention and the autonomy levels.",
      "Designs a target process and a human-agent matrix, with review.",
      "Designs a target process alone with lanes differentiated by risk, and measures the impact on roles.",
      "Designs a target operating model across a whole division and negotiates its social impact.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Zero-based reinvention", href: "/frameworks/reinvention-zero-base" },
      { libelle: "Redesign workshop", href: "/outils/redesign-processus" },
      { libelle: "Target operating model", href: "/frameworks/modele-operationnel-cible" },
    ],
  },
  {
    id: "communication",
    famille: "conseil",
    nom: "Executive communication",
    description: "Get an executive to decide: conclusion first, grouped evidence, explicit decision.",
    niveaux: [
      "Knows the pyramid and SCQA.",
      "Writes a structured note or deck whose synthesis still needs rework.",
      "Prepares and holds a steering committee item alone, getting a decision and handling objections.",
      "Leads executive-committee discussions on difficult trade-offs and trains others.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "Executive communication", href: "/frameworks/communication-executive" },
      { libelle: "Talking to executives", href: "/guides/dialoguer-avec-les-dirigeants" },
      { libelle: "Steering committee deck", href: "/templates/support-copil" },
    ],
  },

  /* --------------------------- Agent engineering --------------------------- */
  {
    id: "niveau-solution",
    famille: "agents",
    nom: "Choosing the level of solution",
    description: "Keep the lowest rung that is enough: rule, single call, workflow, agent, multi-agent.",
    niveaux: [
      "Knows the solution ladder and the difference between a workflow and an agent.",
      "Applies the ladder to a given need and justifies the choice, with review.",
      "Decides alone, including against the client's request, and records the decision in an ADR.",
      "Arbitrates multi-agent architectures and dismantles over-engineering with evidence.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "Do you need an agent?", href: "/frameworks/faut-il-un-agent" },
      { libelle: "Agent or not workshop", href: "/outils/agent-ou-pas" },
      { libelle: "Premature multi-agent", href: "/savoir/multi-agents-premature" },
    ],
  },
  {
    id: "conception-agents",
    famille: "agents",
    nom: "Agent design and context engineering",
    description: "Specify an agent's mission, context, memory, autonomy and escalation.",
    niveaux: [
      "Knows the anatomy of an agent and the agentic patterns.",
      "Writes a complete agent sheet and system prompt, with review.",
      "Designs an agent alone whose autonomy is set per tool and per situation, and controls the context supplied.",
      "Designs multi-agent systems and improves the pool's design templates.",
    ],
    minimum: 3,
    critique: false,
    ressources: [
      { libelle: "Designing an agent", href: "/guides/concevoir-un-agent" },
      { libelle: "Context engineering", href: "/frameworks/context-engineering" },
      { libelle: "Agent Designer workshop", href: "/outils/agent-designer" },
    ],
  },
  {
    id: "outils-integration",
    famille: "agents",
    nom: "Tool and protocol design",
    description: "Design the agent-tool interface and access to IT systems through open standards such as MCP and A2A.",
    niveaux: [
      "Knows what an agent tool is and the role of MCP and A2A.",
      "Specifies a tool (inputs, outputs, effects, errors), with review.",
      "Designs a minimal tool set alone, separates read from write and sets the permissions.",
      "Designs a reusable tool gateway for several agents and several clients.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Tool design", href: "/frameworks/conception-outils" },
      { libelle: "MCP and A2A protocols", href: "/frameworks/protocoles-mcp-a2a" },
      { libelle: "Tool specification", href: "/templates/specification-outil" },
    ],
  },
  {
    id: "evaluation",
    famille: "agents",
    nom: "Agent evaluation",
    description: "Build the evals before the agents and decide on evidence.",
    niveaux: [
      "Knows what a golden set, a pass threshold and an adversarial case are.",
      "Builds a golden set and an evaluation plan, with review.",
      "Runs eval-driven development alone and refuses an unproven go-live.",
      "Designs new evaluation methods (multi-agent, calibrated automated judges) and passes them on.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "Building evals", href: "/guides/construire-les-evals" },
      { libelle: "Eval-driven development", href: "/frameworks/eval-driven-development" },
      { libelle: "Evaluation plan", href: "/templates/plan-evaluation" },
    ],
  },
  {
    id: "confiance",
    famille: "agents",
    nom: "Guardrails, security and responsible AI",
    description: "Handle risk, security and compliance at every phase, not at the end of the project.",
    niveaux: [
      "Knows the main risks of LLM applications and the risk-based approach of the EU AI Act.",
      "Runs an agent risk analysis and proposes guardrails, with review.",
      "Sets the guardrails alone (permissions, limits, human approval) and defends them before a CISO and a DPO.",
      "Designs a client's AI governance and trains teams on agentic risks.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "Agent security", href: "/frameworks/securite-agents" },
      { libelle: "Guardrails", href: "/frameworks/garde-fous" },
      { libelle: "Security and compliance checklist", href: "/templates/checklist-securite-conformite" },
    ],
  },

  /* ------------------ Software engineering and platform ------------------- */
  {
    id: "code",
    famille: "ingenierie",
    nom: "Production software engineering",
    description: "Write, test and ship maintainable code to the pool's standards.",
    niveaux: [
      "Reads and modifies existing code with help.",
      "Ships tested features, with systematic code review.",
      "Ships tested, observable and documented production code alone, compliant with the standards.",
      "Sets the standards of a mixed team and trains the client's engineers.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Engineering standards", href: "/standards" },
      { libelle: "Vertical slice", href: "/savoir/tranche-verticale" },
      { libelle: "ADR", href: "/templates/adr" },
    ],
  },
  {
    id: "donnees",
    famille: "ingenierie",
    nom: "Data and knowledge",
    description: "Assess, prepare and govern the data and the knowledge base that agents depend on.",
    niveaux: [
      "Knows the issues of data quality, freshness and rights.",
      "Carries out a data and IT systems review, with review.",
      "Qualifies sources alone, identifies outdated knowledge and designs agent access.",
      "Designs an enterprise knowledge strategy that serves the agents.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Memory and knowledge", href: "/frameworks/memoire-connaissance" },
      { libelle: "Data and IT systems review", href: "/templates/revue-donnees-si" },
    ],
  },
  {
    id: "architecture",
    famille: "ingenierie",
    nom: "Architecture and IT integration",
    description: "Design an agent architecture integrated with existing IT systems, secure and scalable.",
    niveaux: [
      "Knows the pool's reference architecture.",
      "Writes an architecture document for a limited scope, with review.",
      "Designs the architecture of an agent system alone and gets it approved by the IT department.",
      "Designs enterprise-scale agent platforms.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Reference architecture", href: "/frameworks/architecture-reference" },
      { libelle: "Architecture document", href: "/templates/dossier-architecture-multi-agents" },
    ],
  },
  {
    id: "industrialisation",
    famille: "ingenierie",
    nom: "Industrialisation, AgentOps and FinOps",
    description: "Take a pilot into production and run it: monitoring, incidents, costs.",
    niveaux: [
      "Knows the steps from POC to production and the concepts of AgentOps.",
      "Prepares a go-live with the checklist, with review.",
      "Takes an agent live and runs it alone: runbook, monitoring, cost tracking, incident management.",
      "Designs an agent factory and a client's operating model for running agents.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Going into production", href: "/guides/passer-en-production" },
      { libelle: "AgentOps", href: "/frameworks/agentops" },
      { libelle: "LLMOps checklist", href: "/templates/checklist-llmops" },
    ],
  },

  /* -------------------- Stance and client relationship -------------------- */
  {
    id: "posture",
    famille: "posture",
    nom: "Consulting stance and ethics",
    description: "Act as a trusted adviser: independence, confidentiality, candour, focus on results.",
    niveaux: [
      "Knows the FDE charter and the pool's rules.",
      "Applies the charter on a mission, with a mentor for tricky situations.",
      "Says no to a client when needed, protects their data and flags an ethical risk alone.",
      "Is sought out by peers on tricky situations and evolves the charter.",
    ],
    minimum: 3,
    critique: true,
    ressources: [
      { libelle: "The FDE role", href: "/metier" },
      { libelle: "The FDE stance", href: "/guides/posture-fde" },
      { libelle: "Responsible AI", href: "/frameworks/ia-responsable" },
    ],
  },
  {
    id: "animation",
    famille: "posture",
    nom: "Interviews and workshop facilitation",
    description: "Get the front line talking and get a group producing.",
    niveaux: [
      "Knows interview techniques and workshop formats.",
      "Conducts interviews and co-facilitates workshops in a pair.",
      "Conducts interviews and workshops alone, and turns them into usable deliverables.",
      "Facilitates high-stakes workshops with executives and trains facilitators.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Conducting interviews", href: "/guides/mener-entretiens" },
      { libelle: "Facilitating an ideation workshop", href: "/guides/animer-atelier-ideation" },
      { libelle: "Field observation", href: "/frameworks/observation-terrain" },
    ],
  },
  {
    id: "changement",
    famille: "posture",
    nom: "Change management and adoption",
    description: "Involve the people whose work changes and manage adoption with indicators.",
    niveaux: [
      "Knows the 10-20-70 rule, ADKAR and the levers of influence.",
      "Contributes to a change management plan and tracks its indicators.",
      "Manages adoption alone on a scope and handles resistance.",
      "Designs the transformation of roles across a whole division with employee representatives.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "Managing adoption", href: "/frameworks/pilotage-adoption" },
      { libelle: "Managing resistance", href: "/guides/gerer-resistances" },
      { libelle: "Change management plan", href: "/templates/plan-conduite-changement" },
    ],
  },
  {
    id: "pilotage",
    famille: "posture",
    nom: "Mission management and handover",
    description: "Keep the rituals, risks and calendar on track, and make the client self-sufficient.",
    niveaux: [
      "Knows the steering rituals and the principle of handover.",
      "Keeps the weekly update and the RAID log, with review.",
      "Runs a workstream alone, anticipates risks and organises the handover of what they build.",
      "Turns round a struggling mission and designs complete handover plans.",
    ],
    minimum: 2,
    critique: false,
    ressources: [
      { libelle: "RAID log", href: "/templates/registre-raid" },
      { libelle: "Handover plan", href: "/templates/plan-transfert" },
      { libelle: "Turning round a mission", href: "/guides/redresser-mission" },
    ],
  },
];

/** Beyond this number of non-blocking gaps, working alone is not recommended. */
export const SEUIL_ECARTS_NON_BLOQUANTS: typeof FR.SEUIL_ECARTS_NON_BLOQUANTS = 3;
