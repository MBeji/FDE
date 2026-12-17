/**
 * English version of src/data/aide.ts: same exports, same identifiers, translated text.
 * Page names follow the English menu (nomEn in src/lib/navigation.ts).
 */
import type * as FR from "../aide";
import { OUTILS, PHASE_IDS, PHASES_RESUME } from "./referentiels";

export const AIDE_PAGES: typeof FR.AIDE_PAGES = {
  "/": {
    resume:
      "The home page: the active mission, the most common situations, the AI-Native Journey, the workshops and access to the libraries.",
    quand: "you open the portal and want to pick up where you left off.",
  },
  "/situations": {
    resume:
      "Everyday situations (joining the pool, preparing a mission, carrying out a diagnosis…), each with a starting point, ordered steps and the resources to open.",
    quand: "you know what you need to do, but not which page to start with.",
    sousLiens: [
      { href: "/situations#rejoindre-le-pool", nom: "I am joining the pool" },
      { href: "/situations#preparer-une-mission", nom: "I am preparing a mission" },
      { href: "/situations#realiser-un-diagnostic", nom: "I am carrying out a diagnosis" },
      { href: "/situations#rencontrer-une-difficulte", nom: "I have run into a difficulty" },
    ],
  },
  "/missions": {
    resume:
      "Your mission portfolio: creation, sample mission, JSON import and export. Each mission follows the AI-Native Journey with its activities, deliverables, gates, value register and log.",
    quand: "you are starting a mission, or want to track its progress and produce a progress update.",
    sousLiens: [{ href: "/missions/active", nom: "Active mission" }],
  },
  "/copilote": {
    resume:
      "An assistant that knows the portal's content, the page you are viewing and, if you allow it, your active mission; with a library of ready-to-use prompts.",
    quand: "you want a first draft of a deliverable, a critical look at your work or help preparing a meeting.",
  },
  "/metier": {
    resume:
      "The FDE role, how it compares with other roles, the pool charter, the operating rules and playbook cards for tricky situations.",
    quand: "you want to know what is expected of an FDE, or to respond to a situation that is getting tense at the client.",
  },
  "/onboarding": {
    resume:
      "The five-step onboarding path, with exercises on the Voxalis case, a 30 / 60 / 90-day plan and mentoring. Your progress is saved on this device.",
    quand: "you have just joined the pool, or are supporting someone who is arriving.",
  },
  "/competences": {
    resume:
      "The skills matrix on four levels, the self-assessment, the readiness grid for working on site at a client and the development plan.",
    quand: "you are taking stock of your level or preparing a development review.",
  },
  "/raci": {
    resume:
      "Who does what in the FDE Design (at the client) · FDE Build (remote) pair: RACI matrix for every activity, deliverable and gate, handoffs, rituals, data access constraints and escalation. Exportable to Markdown and printable.",
    quand: "you are starting a mission as a pair, or need to settle who owns an activity or a deliverable.",
    sousLiens: [
      { href: "/raci#matrice", nom: "RACI matrix" },
      { href: "/raci#relais", nom: "Handoffs" },
      { href: "/raci#distance", nom: "Remote working" },
    ],
  },
  "/methode": {
    resume:
      "The eight-phase method: for each phase, objectives, activities, questions to ask the client, deliverables, gate with gate criteria and stop signals, pitfalls and remedies.",
    quand: "you need to know what to do at the mission's current stage, and on what conditions to move to the next.",
    sousLiens: PHASE_IDS.map((id) => ({
      href: `/methode/${id}`,
      nom: `${PHASES_RESUME[id].numero}. ${PHASES_RESUME[id].nom}`,
    })),
  },
  "/guides/socle-transformation-metier": {
    resume:
      "The business transformation and operational excellence foundation: the chain that runs from re-engineering and process mining through to build, in five steps aligned with the gates, with the “eliminate, re-engineer, automate, agentify” grid.",
    quand: "you need to reinvent a process before building an agent, or check that an agent really is the right answer.",
    sousLiens: [
      { href: "/frameworks/eliminer-automatiser-agentifier", nom: "Decision grid" },
      { href: "/frameworks/process-mining-dmaic", nom: "Process mining and DMAIC" },
      { href: "/frameworks/bpmn-agentique", nom: "Augmented BPMN" },
      { href: "/templates/fiche-conception-processus-agentique", nom: "Agentic Process Design Card" },
      { href: "/templates/plan-de-controle-processus", nom: "Control plan" },
    ],
  },
  "/guides/cas-fil-rouge": {
    resume:
      "A complete mission at Voxalis, the fictional client from which the examples in the templates, frameworks and exercises are drawn.",
    quand: "you want to see what the method looks like applied end to end, before your first mission.",
  },
  "/outils": {
    resume:
      "Interactive workshops that each produce a result you can export to Markdown and save to the active mission.",
    quand: "you need to produce a diagnosis, a prioritisation, a business case or an agent sheet during the mission.",
    sousLiens: OUTILS.map((o) => ({ href: `/outils/${o.id}`, nom: o.nom })),
  },
  "/frameworks": {
    resume:
      "The thinking frameworks used on missions, from strategy consulting to agent engineering: when to use them, how to apply them, pitfalls to avoid.",
    quand: "you need to structure a problem, an analysis or a decision.",
    sousLiens: [{ href: "/frameworks/faut-il-un-agent", nom: "Do you need an agent?" }],
  },
  "/templates": {
    resume:
      "The method's deliverables: blank document, example filled in on the running case and instructions for use. With an active mission, the document is pre-filled with its name.",
    quand: "you need to write a deliverable and want to start from a proven outline.",
    sousLiens: [{ href: "/templates/fiche-agent", nom: "Agent sheet" }],
  },
  "/guides": {
    resume:
      "The core practices of the job, step by step: interviews, workshops, quantifying value, designing agents, evals, pilot, steering committee.",
    quand: "you have a meeting, a workshop or a tricky step to prepare.",
    sousLiens: [
      { href: "/guides/posture-fde", nom: "The FDE stance" },
      { href: "/guides/premiers-jours", nom: "Getting the first ten days right" },
      { href: "/guides/redresser-mission", nom: "Turning a mission around" },
    ],
  },
  "/standards": {
    resume:
      "Engineering standards across ten domains, classed as mandatory, recommended or contextual, with an exportable compliance review mode.",
    quand: "you are designing a system, or need to check its compliance before a technical gate.",
  },
  "/cas-usage": {
    resume:
      "Use cases by industry and by function, with orders of magnitude for value and feasibility, ready to send to the prioritisation workshop.",
    quand: "you are preparing an ideation workshop or looking for examples in the client's industry.",
  },
  "/skills": {
    resume:
      "The shared library of AI skills: one skill per activity in a project's life cycle, from pre-sales to operations, with its inputs, procedure, deliverable and guardrails. Filterable by role (Design, Build), domain, technology and use case; each SKILL.md can be copied or downloaded.",
    quand: "you are handing an activity to an agent, or want the pool's reference procedure to carry it out yourself.",
    sousLiens: [
      { href: "/skills?role=design", nom: "FDE Design skills" },
      { href: "/skills?role=build", nom: "FDE Build skills" },
      { href: "/skills#agents", nom: "Connecting an agent" },
    ],
  },
  "/skills/workflows": {
    resume:
      "Chains of skills that handle a situation end to end (responding to a tender, designing the solution, going live, handling an incident), with the intent of each step and the decisions that stay human.",
    quand: "you are orchestrating several skills, or want to know where an agent must stop and let someone decide.",
  },
  "/skills/gouvernance": {
    resume:
      "How the library is maintained: a skill's format and classification, statuses, versioning rules, roles and permissions, publication workflow through pull requests, and how agents access it (MCP server, catalogue, export).",
    quand: "you want to propose or fix a skill, or connect an agent to the library.",
    sousLiens: [
      { href: "/skills/gouvernance#cycle", nom: "Life cycle of a skill" },
      { href: "/skills/gouvernance#droits", nom: "Roles and permissions" },
      { href: "/skills/gouvernance#acces", nom: "Agent access" },
    ],
  },
  "/savoir": {
    resume: "Patterns, anti-patterns and lessons learned from missions.",
    quand: "you want to know what worked, or failed, in a situation close to yours.",
  },
  "/savoir/contribuer": {
    resume:
      "An assistant that helps you write lessons learned, a pattern or an anti-pattern that is compliant and anonymised, ready to propose through a pull request.",
    quand: "a mission has taught you something that will be useful to others.",
  },
  "/glossaire": {
    resume:
      "The pool's shared vocabulary: generative AI, agents, method, consulting, delivery and governance, with what each term means on a mission.",
    quand: "a term escapes you, or you want to use the same word as the rest of the pool.",
  },
};

/** Entry points for the “Where to start” section. */
export const POINTS_ENTREE: typeof FR.POINTS_ENTREE = [
  {
    titre: "I am joining the pool",
    texte: "Understand the job, follow the onboarding path and see the method applied on a complete case.",
    principal: { href: "/onboarding", nom: "Start onboarding" },
    autres: [
      { href: "/metier", nom: "FDE role & charter" },
      { href: "/guides/cas-fil-rouge", nom: "Running case" },
    ],
  },
  {
    titre: "I am preparing a mission",
    texte: "Create the mission in the portal, then prepare the framing: questions for the client, deliverables, gate G0.",
    principal: { href: "/situations#preparer-une-mission", nom: "Prepare a mission" },
    autres: [
      { href: "/missions", nom: "My missions" },
      { href: "/methode/cadrer", nom: "Phase 0 · Frame" },
    ],
  },
  {
    titre: "I am on a mission",
    texte: "Track the active mission's progress, produce your deliverables with the workshops and templates, ask the copilot for a critical review.",
    principal: { href: "/missions/active", nom: "Open the active mission" },
    autres: [
      { href: "/outils", nom: "Workshops" },
      { href: "/templates", nom: "Templates" },
      { href: "/copilote", nom: "Copilot" },
    ],
  },
  {
    titre: "I am capitalising",
    texte: "Turn what the mission taught you into a field knowledge card, reviewed then published for the whole pool.",
    principal: { href: "/savoir/contribuer", nom: "Write a card" },
    autres: [
      { href: "/situations#partager-un-retour-d-experience", nom: "Share lessons learned" },
      { href: "/savoir", nom: "Field knowledge" },
    ],
  },
];
