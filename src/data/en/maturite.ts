/**
 * English version of src/data/maturite.ts: same exports, same identifiers, translated text.
 * AI-Native maturity model: 7 dimensions, 4 questions per dimension, 5 levels described per question.
 */
import type * as FR from "../maturite";

export { EXEMPLE_VOXALIS } from "../maturite";

export const NIVEAUX_MATURITE: typeof FR.NIVEAUX_MATURITE = [
  {
    niveau: 1,
    nom: "Initial",
    seuil: 0,
    description: "Individual initiatives, with no framework and no measurement.",
    implication:
      "Start small: one domain, one sponsor, one quick win. Do not promise autonomous agents before laying the foundations.",
  },
  {
    niveau: 2,
    nom: "Experimenter",
    seuil: 1.5,
    description: "Proofs of concept, few go-lives, declared value.",
    implication:
      "Get out of POC purgatory: focus the effort on one flagship domain, measure against a baseline, put a first system into production.",
  },
  {
    niveau: 3,
    nom: "Practitioner",
    seuil: 2.5,
    description: "Use cases in production and measured, in a few domains.",
    implication:
      "Move from assistant to agent: redesign a process end to end, put evals and operations in place, structure governance.",
  },
  {
    niveau: 4,
    nom: "Industrial",
    seuil: 3.5,
    description: "A repeatable capability to design, deploy and run agents.",
    implication:
      "Scale: agent factory, autonomy widened on evidence, extension domain by domain.",
  },
  {
    niveau: 5,
    nom: "AI-Native",
    seuil: 4.5,
    description: "The organisation is designed around collaboration between humans and agents.",
    implication:
      "Invent: new products, new business models, agent ecosystems open to partners.",
  },
];

export const niveauPourScore: typeof FR.niveauPourScore = (score) => {
  let courant = NIVEAUX_MATURITE[0];
  for (const n of NIVEAUX_MATURITE) if (score >= n.seuil) courant = n;
  return courant;
};

export const DIMENSIONS_MATURITE: typeof FR.DIMENSIONS_MATURITE = [
  {
    id: "vision",
    nom: "Vision & strategy",
    description: "The ambition, its backing by leadership and its funding.",
    questions: [
      {
        id: "vision-ambition",
        intitule: "Ambition",
        niveaux: [
          "No AI ambition has been stated.",
          "General intentions, with no quantified target.",
          "A quantified ambition in one or two domains.",
          "A quantified ambition, broken down by domain and written into the budget.",
          "AI redefines the strategy and the business model.",
        ],
      },
      {
        id: "vision-sponsor",
        intitule: "Leadership backing",
        niveaux: [
          "The topic is driven by IT or innovation alone.",
          "An executive is interested, with no mandate.",
          "A sponsor on the executive committee for one domain.",
          "The executive committee steers the transformation with targets.",
          "Every executive is accountable for the transformation of their domain.",
        ],
      },
      {
        id: "vision-feuille-de-route",
        intitule: "Roadmap",
        niveaux: [
          "No roadmap.",
          "A list of initiatives, with no prioritisation.",
          "A roadmap prioritised by value for one domain.",
          "A funded multi-year roadmap by domain.",
          "A roadmap continuously revised according to measured value.",
        ],
      },
      {
        id: "vision-financement",
        intitule: "Funding",
        niveaux: [
          "One-off innovation budgets.",
          "An annual budget dedicated to experiments.",
          "Funding project by project, on application.",
          "Multi-year funding by domain, with gates.",
          "Continuous reallocation according to realised value.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Secure a sponsor on the executive committee and a quantified ambition for one domain before any technical investment. Without that, the mission will remain an experiment.",
      moyen:
        "Extend the flagship domain's ambition into a roadmap by domain, with multi-year funding conditional on value gates.",
      fort: "Link the roadmap to measured value and reallocate: stop what does not deliver, accelerate what does.",
    },
    liens: [
      { href: "/frameworks/rewired-six-capacites", libelle: "The six capabilities" },
      { href: "/frameworks/deploy-reshape-invent", libelle: "Deploy, Reshape, Invent" },
      { href: "/templates/charte-de-mission", libelle: "Mission charter" },
    ],
  },
  {
    id: "valeur",
    nom: "Use cases & value",
    description: "The portfolio, getting it into production and measuring what it delivers.",
    questions: [
      {
        id: "valeur-portefeuille",
        intitule: "Portfolio",
        niveaux: [
          "No use case identified.",
          "Scattered ideas, driven by individuals.",
          "A scored and prioritised portfolio.",
          "A portfolio per domain, reviewed every quarter.",
          "Whole domains redesigned end to end.",
        ],
      },
      {
        id: "valeur-production",
        intitule: "Go-live",
        niveaux: [
          "No case in production.",
          "Proofs of concept, rarely taken into production.",
          "A few cases in production.",
          "Regular go-lives, within a few months.",
          "Routine go-lives, within a few weeks.",
        ],
      },
      {
        id: "valeur-mesure",
        intitule: "Measuring value",
        niveaux: [
          "No measurement.",
          "Estimated, self-declared gains.",
          "Measured indicators for some cases.",
          "Baseline and actuals measured systematically.",
          "Value audited by finance and built into the budget.",
        ],
      },
      {
        id: "valeur-arbitrage",
        intitule: "Decision-making",
        niveaux: [
          "No decision process.",
          "Case-by-case decisions, depending on who is pushing.",
          "Explicit value and feasibility criteria.",
          "A regular decision body that knows how to stop a case.",
          "A portfolio managed as an investment, with stop criteria.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Choose one domain, build a scored portfolio there, and set up a value register with a measured baseline now.",
      moyen:
        "Make measurement against a baseline systematic and have finance validate the gains. Set up a portfolio review that stops what does not deliver.",
      fort: "Move from the use case to the domain redesigned end to end, and build realised value into the budget cycle.",
    },
    liens: [
      { href: "/frameworks/approche-par-domaine", libelle: "The domain-based approach" },
      { href: "/frameworks/registre-de-valeur", libelle: "Value register" },
      { href: "/outils/priorisation", libelle: "Prioritisation tool" },
    ],
  },
  {
    id: "donnees",
    nom: "Data & knowledge",
    description: "What the agents will be able to read: operational data and documented knowledge.",
    questions: [
      {
        id: "donnees-acces",
        intitule: "Accessibility",
        niveaux: [
          "Data in silos, accessible case by case.",
          "Manual extracts possible.",
          "APIs or a warehouse for the main data.",
          "Data exposed as documented products.",
          "Real-time, governed access, for humans and agents alike.",
        ],
      },
      {
        id: "donnees-qualite",
        intitule: "Quality",
        niveaux: [
          "Quality unknown.",
          "Known problems, not addressed.",
          "Quality measured on critical data.",
          "Quality monitored, with owners and fixes.",
          "Quality guaranteed by data contract.",
        ],
      },
      {
        id: "donnees-connaissance",
        intitule: "Documented knowledge",
        niveaux: [
          "Knowledge lives in people's heads and inboxes.",
          "Knowledge bases, largely out of date.",
          "A knowledge base kept up to date for the main processes.",
          "Structured, versioned knowledge, with owners.",
          "Knowledge continuously enriched by agents and experts.",
        ],
      },
      {
        id: "donnees-gouvernance",
        intitule: "Data governance",
        niveaux: [
          "No governance.",
          "Informal rules.",
          "Owners and classification defined.",
          "Tooled governance: catalogue, permissions, traceability.",
          "Permissions applied automatically to agents as well as humans.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Do not wait for a full data programme: make only the flagship domain's data accessible and reliable, and clean up the knowledge base the agents will consult.",
      moyen:
        "Appoint data and knowledge owners, measure quality, and expose the domain's data through stable interfaces.",
      fort: "Apply the same permissions to agents as to humans, automatically, and make knowledge updates a continuous loop.",
    },
    liens: [
      { href: "/frameworks/memoire-connaissance", libelle: "Memory and knowledge" },
      { href: "/templates/revue-donnees-si", libelle: "Data and IT systems review" },
    ],
  },
  {
    id: "techno",
    nom: "Technology & platform",
    description: "Access to models, integration with IT systems, tooling and security.",
    questions: [
      {
        id: "techno-modeles",
        intitule: "Model access",
        niveaux: [
          "No controlled access.",
          "Individual use of consumer tools.",
          "Enterprise access to one or more models.",
          "A model gateway: routing, quotas, cost tracking.",
          "Model chosen per task, driven by evals.",
        ],
      },
      {
        id: "techno-integration",
        intitule: "IT integration",
        niveaux: [
          "Closed applications.",
          "A few APIs, case-by-case integrations.",
          "APIs on the main applications.",
          "APIs and events, a tool catalogue for agents.",
          "Every business capability can be exposed to an agent, in a governed way.",
        ],
      },
      {
        id: "techno-outillage",
        intitule: "Engineering tooling",
        niveaux: [
          "No tooling.",
          "Individual scripts and notebooks.",
          "A deployment pipeline for AI applications.",
          "Tracing, automated evals, version management.",
          "An internal platform with paved roads and reusable components.",
        ],
      },
      {
        id: "techno-securite",
        intitule: "Security",
        niveaux: [
          "AI security is not addressed.",
          "General rules, with no specific measures.",
          "A security review per project.",
          "Standard guardrails, one identity per agent, adversarial testing.",
          "Security built into the platform and continuously monitored.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Get enterprise access to models and expose the flagship domain's two or three applications through APIs. Do not launch a platform programme.",
      moyen:
        "Put tracing and automated evals in place from the first agent, and have security approve a reusable baseline of guardrails.",
      fort: "Extract the common components from agents in production and offer them as paved roads: this is the start of the agent factory.",
    },
    liens: [
      { href: "/frameworks/architecture-reference", libelle: "Reference architecture" },
      { href: "/frameworks/agentops", libelle: "AgentOps" },
      { href: "/frameworks/securite-agents", libelle: "Agent security" },
    ],
  },
  {
    id: "talents",
    nom: "Talent & culture",
    description: "Skills, AI literacy in the business and attitudes to experimentation.",
    questions: [
      {
        id: "talents-techniques",
        intitule: "Technical skills",
        niveaux: [
          "No in-house skills.",
          "A few isolated profiles.",
          "A team able to deliver a use case.",
          "Several autonomous teams, including agent engineering.",
          "Skills spread across all product teams.",
        ],
      },
      {
        id: "talents-metiers",
        intitule: "AI literacy in the business",
        niveaux: [
          "Lack of awareness or mistrust.",
          "Curiosity, individual uses.",
          "Training for the teams involved in projects.",
          "A company-wide training programme, by business function.",
          "Business functions design their own uses.",
        ],
      },
      {
        id: "talents-managers",
        intitule: "Managers",
        niveaux: [
          "Managers are not involved.",
          "Managers are informed.",
          "Managers are trained and involved in projects.",
          "Managers have adoption-related objectives.",
          "Managers lead mixed teams of humans and agents.",
        ],
      },
      {
        id: "talents-culture",
        intitule: "Culture",
        niveaux: [
          "Mistakes are punished.",
          "Experiments are tolerated on the margins.",
          "Experiments are encouraged and framed.",
          "Decisions are based on measurement; stopping a failure is accepted.",
          "Continuous improvement, lessons shared across teams.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Form a mixed team with seconded business experts and plan the skills transfer from the charter onwards. Train front-line managers first.",
      moyen:
        "Train by business function, on real cases, and give managers adoption objectives. Build a network of champions within the teams.",
      fort: "Make the business functions the designers of their own uses, supported by a platform team.",
    },
    liens: [
      { href: "/frameworks/adkar", libelle: "ADKAR" },
      { href: "/frameworks/modele-influence", libelle: "Influence model" },
      { href: "/templates/plan-transfert", libelle: "Handover plan" },
    ],
  },
  {
    id: "organisation",
    nom: "Operating model & governance",
    description: "Organisation, accountability, risk control and change.",
    questions: [
      {
        id: "organisation-structure",
        intitule: "Organisation",
        niveaux: [
          "Individual initiatives.",
          "A central innovation or data science team.",
          "Mixed business and IT project teams.",
          "Product teams by domain, supported by a platform.",
          "An organisation designed around human-agent collaboration.",
        ],
      },
      {
        id: "organisation-responsabilite",
        intitule: "Accountability",
        niveaux: [
          "Nobody is accountable for AI systems.",
          "IT is accountable.",
          "One business lead per project.",
          "A named business owner for every agent.",
          "Accountabilities written into job descriptions and objectives.",
        ],
      },
      {
        id: "organisation-risques",
        intitule: "Risk governance",
        niveaux: [
          "No governance.",
          "A charter or principles, not applied.",
          "A risk review per project.",
          "A committee, a register of systems, reviews proportionate to risk.",
          "Tooled, audited governance, compliant with the standards.",
        ],
      },
      {
        id: "organisation-changement",
        intitule: "Change management",
        niveaux: [
          "Not addressed.",
          "Communication at the end of the project.",
          "Training and support project by project.",
          "A structured approach, measured adoption.",
          "A permanent capability to transform how the business works.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Appoint a business owner for every system, set up a simple risk review, and address change from the design of the target process.",
      moyen:
        "Set up a governance committee and an agent registry, with reviews proportionate to risk. Measure adoption.",
      fort: "Evolve job descriptions and the organisation to reflect work with agents, and have the governance audited.",
    },
    liens: [
      { href: "/frameworks/modele-operationnel-cible", libelle: "AI-Native operating model" },
      { href: "/frameworks/gouvernance-ia", libelle: "AI governance" },
      { href: "/templates/registre-agents", libelle: "Agent registry" },
    ],
  },
  {
    id: "agentique",
    nom: "Agentic maturity",
    description: "The level of solution reached, the autonomy granted, evaluation and operations.",
    questions: [
      {
        id: "agentique-solution",
        intitule: "Level of solution",
        niveaux: [
          "No use.",
          "Individual chat assistants.",
          "Assistants built into business tools, workflows.",
          "Agents in production, with write-access tools.",
          "Multi-agent systems that carry whole processes.",
        ],
      },
      {
        id: "agentique-autonomie",
        intitule: "Autonomy granted",
        niveaux: [
          "Not applicable.",
          "AI suggests, the human does everything.",
          "AI prepares, the human approves every action.",
          "Controlled autonomy within defined scopes.",
          "Autonomy widened on evidence, checked by sampling.",
        ],
      },
      {
        id: "agentique-evaluation",
        intitule: "Evaluation",
        niveaux: [
          "No evaluation.",
          "Manual tests on a few examples.",
          "A test set per use case.",
          "Golden sets, pass thresholds, automated regression testing.",
          "Continuous evaluation in production, linked to business indicators.",
        ],
      },
      {
        id: "agentique-exploitation",
        intitule: "Operations",
        niveaux: [
          "Not applicable.",
          "Ad hoc monitoring by the developers.",
          "Logging and cost tracking.",
          "Tracing, alerts, incident procedures, dedicated team.",
          "Industrialised operations, agent registry and agent lifecycle.",
        ],
      },
    ],
    recommandations: {
      faible:
        "Aim for a first narrow-scope agent, under human approval, with a golden set from the start. Do not begin with a multi-agent system.",
      moyen:
        "Put automated evals and operations in place, then widen autonomy tool by tool according to conditions written in advance.",
      fort: "Standardise what works and extend it to other domains: proven topologies, agent registry, governed lifecycle.",
    },
    liens: [
      { href: "/frameworks/faut-il-un-agent", libelle: "Do you need an agent?" },
      { href: "/frameworks/niveaux-autonomie", libelle: "Autonomy levels" },
      { href: "/frameworks/evaluation-agents", libelle: "Evaluating an agent" },
    ],
  },
];
