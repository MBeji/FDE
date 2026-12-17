/**
 * English version of src/data/referentiels.ts: same exports, same identifiers, translated text.
 * The terminology fixed here (phase names, gates, threads) is the reference for every English page.
 */
import type * as FR from "../referentiels";

export const PHASE_IDS: typeof FR.PHASE_IDS = [
  "cadrer",
  "diagnostiquer",
  "cibler",
  "reinventer",
  "concevoir",
  "construire",
  "industrialiser",
  "perenniser",
];

export const PHASES_RESUME: typeof FR.PHASES_RESUME = {
  cadrer: { numero: 0, nom: "Frame", promesse: "Pose the right problem", temps: "Strategy", jalon: "G0 — Clear mandate", duree: "1 to 2 wks" },
  diagnostiquer: {
    numero: 1,
    nom: "Diagnose",
    promesse: "Understand the business and measure the starting point",
    temps: "Strategy",
    jalon: "G1 — Shared diagnosis",
    duree: "3 to 4 wks",
  },
  cibler: { numero: 2, nom: "Target", promesse: "Choose where to create value", temps: "Strategy", jalon: "G2 — Bets decided", duree: "2 to 3 wks" },
  reinventer: {
    numero: 3,
    nom: "Reinvent",
    promesse: "Rebuild the process and the organisation around agents",
    temps: "Design",
    jalon: "G3 — Target validated by the business",
    duree: "3 to 4 wks",
  },
  concevoir: { numero: 4, nom: "Design", promesse: "Specify the agents and the system", temps: "Design", jalon: "G4 — Design approved", duree: "3 to 4 wks" },
  construire: { numero: 5, nom: "Build", promesse: "Prove it in real conditions", temps: "Delivery", jalon: "G5 — Proof of value", duree: "8 to 12 wks" },
  industrialiser: {
    numero: 6,
    nom: "Industrialise",
    promesse: "Scale with confidence",
    temps: "Delivery",
    jalon: "G6 — Ready to scale",
    duree: "8 to 12 wks",
  },
  perenniser: { numero: 7, nom: "Sustain", promesse: "Measure, hand over, capitalise", temps: "Value", jalon: "G7 — Client self-sufficient", duree: "Ongoing" },
};

export const TEMPS: typeof FR.TEMPS = ["Strategy", "Design", "Delivery", "Value"];

export const FILS: typeof FR.FILS = {
  valeur: {
    nom: "Value",
    principe:
      "A value hypothesis quantified at framing, a baseline signed off by finance, a register kept up to date until realised value is measured.",
  },
  confiance: {
    nom: "Trust",
    principe: "Risk, security, compliance and governance are handled at every phase, not on the eve of go-live.",
  },
  adoption: {
    nom: "Adoption",
    principe: "The people whose work changes are involved from the diagnosis onwards, and adoption is steered with indicators.",
  },
};

export const CONVICTIONS: typeof FR.CONVICTIONS = [
  {
    titre: "The problem before the solution",
    texte: "A client request almost always arrives as a solution. Our first deliverable is to reframe it as a quantified business problem.",
  },
  {
    titre: "The domain before the use case",
    texte: "Five use cases that reinforce each other on one flow are worth more than fifteen scattered ones. We transform a domain end to end.",
  },
  {
    titre: "Reinvent, don't automate",
    texte: "Bolting agents onto a process designed for humans freezes its flaws. We start again from the expected outcome.",
  },
  {
    titre: "The simplest solution that works",
    texte: "A rule before a model, a workflow before an agent, one agent before several. We move up a rung only on evidence.",
  },
  {
    titre: "Evals before agents",
    texte: "We do not build what we cannot judge. The evaluation set exists before the first line of prompt.",
  },
  {
    titre: "Autonomy is earned on evidence",
    texte: "An agent starts under supervision and widens its scope tool by tool, under conditions written in advance.",
  },
  {
    titre: "Value is measured, not declared",
    texte: "Every claimed gain has a baseline, a measurement method and an owner. Finance signs off.",
  },
  {
    titre: "Success means a self-sufficient client",
    texte: "The end-of-mission criterion is not go-live: it is a client team that runs and evolves the system on its own.",
  },
];

export const CATEGORIES_FRAMEWORK: typeof FR.CATEGORIES_FRAMEWORK = {
  strategie: { nom: "Strategy & problem solving", description: "Pose the problem, structure the thinking, set the ambition." },
  opportunites: { nom: "Opportunities", description: "Find where AI creates value and choose your bets." },
  processus: { nom: "Process & organisation", description: "Rebuild work around human-agent collaboration." },
  agents: { nom: "Agents & multi-agent systems", description: "Design reliable agents and make them work together." },
  industrialisation: { nom: "Delivery & industrialisation", description: "Move from prototype to operations at scale." },
  confiance: { nom: "Trust & governance", description: "Control risk, security and compliance." },
  adoption: { nom: "Adoption & change", description: "Make sure the system is actually used." },
  valeur: { nom: "Value measurement", description: "Quantify, track and prove the value created." },
};

export const TYPES_TEMPLATE: typeof FR.TYPES_TEMPLATE = {
  livrable: "Deliverable",
  canevas: "Canvas",
  grille: "Grid",
  checklist: "Checklist",
  trame: "Outline",
};

export const FORMATS_TEMPLATE: typeof FR.FORMATS_TEMPLATE = {
  document: "Document",
  tableau: "Table",
  atelier: "Workshop",
  presentation: "Presentation",
};

export const TYPES_SAVOIR: typeof FR.TYPES_SAVOIR = {
  pattern: { nom: "Pattern", pluriel: "Patterns", description: "What works, mission after mission." },
  "anti-pattern": { nom: "Anti-pattern", pluriel: "Anti-patterns", description: "The traps we keep falling into." },
  rex: { nom: "Lessons learned", pluriel: "Lessons learned", description: "What the field has taught us." },
};

export const NIVEAUX: typeof FR.NIVEAUX = {
  fondamental: "Foundational",
  avance: "Advanced",
};

export const SECTEURS: typeof FR.SECTEURS = {
  telecoms: "Telecoms",
  banque: "Banking",
  assurance: "Insurance",
  distribution: "Retail & e-commerce",
  industrie: "Manufacturing",
  energie: "Energy & utilities",
  "secteur-public": "Public sector",
  sante: "Healthcare",
  transverse: "Cross-functional",
};

export const FONCTIONS: typeof FR.FONCTIONS = {
  "service-client": "Customer service",
  "ventes-marketing": "Sales & marketing",
  operations: "Operations",
  finance: "Finance",
  rh: "Human resources",
  it: "IT",
  "juridique-conformite": "Legal & compliance",
  "achats-supply": "Procurement & supply chain",
  "produit-rd": "Product & R&D",
};

export const SOLUTIONS: typeof FR.SOLUTIONS = {
  assistant: { nom: "Assistant", barreau: "Rung 2 — model call" },
  workflow: { nom: "Workflow", barreau: "Rung 3 — workflow" },
  agent: { nom: "Agent", barreau: "Rung 4 — agent" },
  "multi-agents": { nom: "Multi-agent", barreau: "Rung 5 — multi-agent system" },
};

export const LEVIERS: typeof FR.LEVIERS = {
  cout: "Cost",
  revenu: "Revenue",
  qualite: "Quality",
  delai: "Lead time",
  risque: "Risk",
  experience: "Experience",
};

export const HORIZONS: typeof FR.HORIZONS = {
  "gain-rapide": "Quick win",
  coeur: "Core",
  pari: "Bet",
};

export const AUTONOMIE: typeof FR.AUTONOMIE = [
  { niveau: 0, code: "L0", nom: "Manual", agent: "Does not act", humain: "Does everything" },
  { niveau: 1, code: "L1", nom: "Assistance", agent: "Informs and suggests", humain: "Decides and executes" },
  { niveau: 2, code: "L2", nom: "Proposal", agent: "Prepares the complete action", humain: "Approves each action before execution" },
  {
    niveau: 3,
    code: "L3",
    nom: "Bounded autonomy",
    agent: "Acts alone within a defined scope, escalates exceptions",
    humain: "Supervises in real time, can take back control",
  },
  { niveau: 4, code: "L4", nom: "Controlled autonomy", agent: "Acts alone across the whole scope", humain: "Checks after the fact by sampling and on alert" },
  { niveau: 5, code: "L5", nom: "Full autonomy", agent: "Plans and handles its own exceptions", humain: "Sets objectives and audits" },
];

export const CATEGORIES_GLOSSAIRE: typeof FR.CATEGORIES_GLOSSAIRE = {
  ia: "Generative AI",
  agents: "Agents",
  methode: "Method",
  conseil: "Consulting",
  delivery: "Delivery",
  gouvernance: "Governance",
};

export const MODES_COPILOTE: typeof FR.MODES_COPILOTE = {
  guide: { nom: "Guide", description: "Tell me what to do, in what order, with what." },
  redacteur: { nom: "Writer", description: "Produce a first draft of a deliverable." },
  challenger: { nom: "Challenger", description: "Critique my work like a demanding partner." },
  coach: { nom: "Coach", description: "Prepare me for a meeting or a difficult conversation." },
};

export const OUTILS: typeof FR.OUTILS = [
  {
    id: "maturite",
    nom: "Maturity diagnostic",
    resume: "Assess the client on seven dimensions, get its AI-Native profile and the priorities that follow.",
    phases: ["diagnostiquer"],
    duree: "20 min",
  },
  {
    id: "agent-ou-pas",
    nom: "Agent or not?",
    resume: "Six questions to place a need on the solution ladder and avoid building something too complicated.",
    phases: ["cibler", "concevoir"],
    duree: "5 min",
  },
  {
    id: "priorisation",
    nom: "Use case prioritisation",
    resume: "Score use cases on value and feasibility, see the matrix and come out with a decided portfolio.",
    phases: ["cibler"],
    duree: "30 min",
  },
  {
    id: "business-case",
    nom: "Business case",
    resume: "Quantify benefits and costs over three years, with capture rate, ramp-up and scenarios.",
    phases: ["cibler", "perenniser"],
    duree: "30 min",
  },
  {
    id: "redesign-processus",
    nom: "Process redesign",
    resume: "Break a process into steps, decide the fate of each and measure the gain of the target process.",
    phases: ["diagnostiquer", "reinventer"],
    duree: "40 min",
  },
  {
    id: "agent-designer",
    nom: "Agent Designer",
    resume: "Specify an agent step by step and generate its agent sheet and the skeleton of its system prompt.",
    phases: ["concevoir"],
    duree: "30 min",
  },
];
