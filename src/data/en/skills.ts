/**
 * English version of src/data/skills.ts: same exports, same identifiers, translated text.
 * Governance of the skills library: who can do what, publication workflow, versioning rules
 * and agent access routes. A proposed framework: role holders and thresholds are set by the pool's leadership.
 */
import type * as FR from "../skills";

export { ORDRE_ROLES } from "../skills";

/* ------------------------------------------------------------------ */
/* 1. Roles and permissions                                            */
/* ------------------------------------------------------------------ */

export const ROLES_GOUVERNANCE: typeof FR.ROLES_GOUVERNANCE = {
  lecteur: {
    nom: "Reader",
    qui: "Any member of the pool with access to the portal.",
    responsabilite: "Consults and applies the skills; reports anything wrong or missing.",
  },
  contributeur: {
    nom: "Contributor",
    qui: "Any member of the pool with access to the repository, and the agents that assist them.",
    responsabilite: "Proposes a skill or a change by pull request, with a test case.",
  },
  proprietaire: {
    nom: "Owner",
    qui: "The leads designated for a stage of the lifecycle (the skill's “proprietaire” field).",
    responsabilite: "Accountable for substance: reviews and approves changes, revises the skill when due, decides to deprecate it.",
  },
  gardien: {
    nom: "Library steward",
    qui: "A small group appointed by the pool's leadership.",
    responsabilite: "Accountable for form and consistency: format, taxonomy, duplicates, workflow composition, merging.",
  },
  agent: {
    nom: "AI agent",
    qui: "Any agent holding the library's access token, and the portal's copilot.",
    responsabilite: "Discovers, loads and runs published skills; changes nothing.",
  },
};

export const LIBELLES_DROIT: typeof FR.LIBELLES_DROIT = {
  oui: "Yes",
  non: "No",
  pr: "By pull request",
};

export const DROITS: typeof FR.DROITS = [
  {
    action: "View published skills",
    precision: "Portal, catalogue, MCP server.",
    droits: { lecteur: "oui", contributeur: "oui", proprietaire: "oui", gardien: "oui", agent: "oui" },
  },
  {
    action: "View drafts and skills under review",
    precision: "Visible in the portal and the repository, never served to agents.",
    droits: { lecteur: "oui", contributeur: "oui", proprietaire: "oui", gardien: "oui", agent: "non" },
  },
  {
    action: "Use a skill in a mission or a workflow",
    precision: "Within its guardrails.",
    droits: { lecteur: "oui", contributeur: "oui", proprietaire: "oui", gardien: "oui", agent: "oui" },
  },
  {
    action: "Create or modify a skill",
    precision: "Always on a branch; never directly on the main branch.",
    droits: { lecteur: "non", contributeur: "pr", proprietaire: "pr", gardien: "pr", agent: "non" },
  },
  {
    action: "Approve a change",
    precision: "Mandatory review by the stage owner (CODEOWNERS).",
    droits: { lecteur: "non", contributeur: "non", proprietaire: "oui", gardien: "oui", agent: "non" },
  },
  {
    action: "Publish",
    precision: "Merging into the main branch, after automated validation and approval.",
    droits: { lecteur: "non", contributeur: "non", proprietaire: "non", gardien: "oui", agent: "non" },
  },
  {
    action: "Deprecate a skill",
    precision: "The owner's decision, applied by pull request.",
    droits: { lecteur: "non", contributeur: "non", proprietaire: "pr", gardien: "pr", agent: "non" },
  },
  {
    action: "Change the taxonomy or the format",
    precision: "Affects every skill: the stewards' decision.",
    droits: { lecteur: "non", contributeur: "non", proprietaire: "non", gardien: "pr", agent: "non" },
  },
  {
    action: "Hand a skill over to a client",
    precision: "Only skills whose distribution is “transferable to the client”.",
    droits: { lecteur: "non", contributeur: "oui", proprietaire: "oui", gardien: "oui", agent: "non" },
  },
];

/* ------------------------------------------------------------------ */
/* 2. Publication workflow                                             */
/* ------------------------------------------------------------------ */

export const CIRCUIT: typeof FR.CIRCUIT = [
  {
    etape: "Propose",
    qui: "Contributor",
    quoi: "Create or modify the skill on a branch, starting from a real case. The “Create or evolve a skill” skill guides the exercise.",
    preuve: "Pull request with the test case and its result.",
  },
  {
    etape: "Validate automatically",
    qui: "Continuous integration",
    quoi: "Format, classification, sections, internal links, history, sub-process coverage, version bump.",
    preuve: "Green checks on the pull request.",
  },
  {
    etape: "Review",
    qui: "Owner, then steward",
    quoi: "The owner judges the substance: is this the procedure we want to see executed? The steward judges the form and the consistency with neighbouring skills.",
    preuve: "Owner's approval on the pull request.",
  },
  {
    etape: "Publish",
    qui: "Steward",
    quoi: "Merge. The deployment updates the portal, the catalogue and the MCP server: agents see the new version at their next search.",
    preuve: "“Published” status, version and date in the history.",
  },
  {
    etape: "Revise",
    qui: "Owner",
    quoi: "When the revision date falls due, or as soon as a mission reports a gap: confirm, correct or deprecate.",
    preuve: "New history entry, or “deprecated” status with its replacement.",
  },
];

/* ------------------------------------------------------------------ */
/* 3. Versioning rules                                                 */
/* ------------------------------------------------------------------ */

export const VERSIONS: typeof FR.VERSIONS = [
  {
    type: "Patch",
    forme: "1.2.3 → 1.2.4",
    quand: "Rewording, a fixed link, a clarification that changes neither the inputs nor the deliverable.",
    consequence: "None for those who use it.",
  },
  {
    type: "Compatible change",
    forme: "1.2.3 → 1.3.0",
    quand: "Step or criterion added, new optional input, guardrail strengthened.",
    consequence: "Workflows remain valid; the change is announced to the pool.",
  },
  {
    type: "Breaking change",
    forme: "1.2.3 → 2.0.0",
    quand: "New mandatory input, restructured deliverable, changed scope.",
    consequence: "Workflows that use the skill are reviewed in the same pull request.",
  },
];

/* ------------------------------------------------------------------ */
/* 4. Agent access routes                                              */
/* ------------------------------------------------------------------ */

export const ACCES_AGENTS: typeof FR.ACCES_AGENTS = [
  {
    voie: "MCP server",
    pour: "An agent that chooses its skills at run time, according to the task received.",
    comment:
      "Declare the portal as an MCP server (HTTP transport). The agent searches for a skill by task, loads it, then loads the templates and frameworks the skill cites.",
    code: "POST /api/mcp\ntools: rechercher_skills, lire_skill, lister_workflows, lire_workflow, lire_ressource",
  },
  {
    voie: "Catalogue and raw files",
    pour: "An agent or a script without an MCP client.",
    comment: "Read the catalogue, choose from the descriptions, then load the SKILL.md of the selected skill.",
    code: "GET /skills/catalogue.json\nGET /skills/<nom>/SKILL.md",
  },
  {
    voie: "Flat export",
    pour: "An agent environment that loads a folder of skills in the Agent Skills format.",
    comment:
      "Produce the folder from the repository and copy it into the environment's skills directory. An option restricts the export to skills that can be transferred to a client.",
    code: "npm run skills:export\nnpm run skills:export -- --diffusion client",
  },
  {
    voie: "Portal copilot",
    pour: "An FDE working in the portal.",
    comment:
      "The copilot knows the catalogue: it recognises the task, loads the matching skill and follows its procedure and guardrails.",
    code: "“Apply with the copilot” button on every skill",
  },
];

export const OUTILS_MCP: typeof FR.OUTILS_MCP = [
  { nom: "rechercher_skills", role: "Find the skills that match a task, with filters by stage, role, domain, technology and use case." },
  { nom: "lire_skill", role: "Load the full SKILL.md of a published skill." },
  { nom: "lister_workflows", role: "List the published workflows and their steps." },
  { nom: "lire_workflow", role: "Load a workflow: steps, intents, human checkpoints, orchestration rules." },
  { nom: "lire_ressource", role: "Load a template, a framework, a guide or a field knowledge sheet that the skill cites." },
];
