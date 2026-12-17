import "server-only";
import type { Langue } from "@/i18n/langues";
import {
  skills,
  taxonomieSkills,
  workflows,
  type EntreeTaxonomie,
  type Skill,
  type TaxonomieSkills,
  type Workflow,
} from "@/lib/content";

/**
 * Bibliothèque de skills : libellés, composition, catalogue servi aux agents et recherche.
 * Les pages du portail montrent tous les skills ; les agents ne reçoivent que les skills publiés.
 */

/** Sections d'un SKILL.md, dans l'ordre imposé. Doit rester identique à scripts/skills.mjs. */
export const SECTIONS_SKILL = [
  "Mission",
  "Quand l'utiliser",
  "Entrées",
  "Procédure",
  "Livrable",
  "Critères de qualité",
  "Garde-fous",
  "Enchaînements",
];

const nomDe = (liste: EntreeTaxonomie[]) => {
  const noms = new Map(liste.map((x) => [x.id, x.nom]));
  return (id: string) => noms.get(id) ?? id;
};

export const nomEtape = nomDe(taxonomieSkills.etapes);
export const nomRole = nomDe(taxonomieSkills.roles);
export const nomDomaine = nomDe(taxonomieSkills.domaines);
export const nomTechnologie = nomDe(taxonomieSkills.technologies);
export const nomCasUsage = nomDe(taxonomieSkills.casUsage);
export const nomStatut = nomDe(taxonomieSkills.statuts);
export const nomProprietaire = nomDe(taxonomieSkills.proprietaires);
export const nomDiffusion = nomDe(taxonomieSkills.diffusions);

export function nomSousProcessus(etape: string, sousProcessus: string): string {
  const e = taxonomieSkills.etapes.find((x) => x.id === etape);
  return e?.sousProcessus.find((s) => s.id === sousProcessus)?.nom ?? sousProcessus;
}

/* ------------------------------------------------------------------ */
/* Libellés anglais de la taxonomie                                    */
/* ------------------------------------------------------------------ */

/**
 * Noms anglais des entrées de skills/taxonomie.json, par identifiant. Le fichier reste en français
 * (il est servi tel quel aux agents) ; seules les pages anglaises du portail lisent ces libellés.
 * Une entrée absente d'ici garde son nom français.
 */
const TAXONOMIE_EN: {
  etapes: Record<string, { nom: string; resume: string; sousProcessus: Record<string, string> }>;
  roles: Record<string, { nom: string; resume?: string }>;
  domaines: Record<string, { nom: string; resume?: string }>;
  technologies: Record<string, { nom: string; resume?: string }>;
  casUsage: Record<string, { nom: string; resume?: string }>;
  statuts: Record<string, { nom: string; resume?: string }>;
  proprietaires: Record<string, { nom: string; resume?: string }>;
  diffusions: Record<string, { nom: string; resume?: string }>;
} = {
  etapes: {
    "avant-vente": {
      nom: "Pre-sales",
      resume: "Decide whether to go for it, understand the need, check it is feasible and say what it will cost.",
      sousProcessus: {
        qualification: "Opportunity qualification",
        "analyse-besoin": "Needs analysis",
        faisabilite: "Feasibility study",
        estimation: "Effort and cost estimation",
      },
    },
    "appel-offres": {
      nom: "Responding to tenders",
      resume: "Read the tender, trace every requirement, build the solution and write a bid that holds up.",
      sousProcessus: {
        "analyse-consultation": "Analysis of the specifications",
        exigences: "Requirements identification",
        solution: "Solution design",
        offre: "Writing the technical and commercial bid",
        soutenance: "Bid defence",
      },
    },
    cadrage: {
      nom: "Framing and diagnosis",
      resume: "Pose the right problem, measure the starting point and choose where to create value.",
      sousProcessus: {
        cadrage: "Mission framing",
        diagnostic: "Diagnosis of the business, data and information system",
        ciblage: "Targeting and business case",
      },
    },
    conception: {
      nom: "Design",
      resume: "Rebuild the process, settle the architecture, record the choices and specify what will be built.",
      sousProcessus: {
        "processus-cible": "Target process",
        architecture: "Functional and technical architecture",
        "choix-technologiques": "Technology choices",
        specifications: "Specifications and detailed design",
      },
    },
    developpement: {
      nom: "Development",
      resume: "Produce the code and prompts, apply the standards, review and integrate with the information system.",
      sousProcessus: {
        "generation-code": "Code generation",
        standards: "Applying the standards",
        revue: "Code reviews",
        integration: "Integration",
      },
    },
    tests: {
      nom: "Testing and validation",
      resume: "Say how we prove it works, automate it, and check it all the way to real conditions.",
      sousProcessus: {
        strategie: "Test strategy",
        automatisation: "Automation",
        fonctionnel: "Functional testing",
        technique: "Technical testing",
        "non-regression": "Regression testing",
        "evaluation-agents": "Agent evaluation",
        pilote: "Pilot in real conditions",
      },
    },
    deploiement: {
      nom: "Deployment",
      resume: "Prepare the environments, industrialise the delivery pipeline, go live and confirm it.",
      sousProcessus: {
        environnements: "Environment preparation",
        "ci-cd": "CI/CD",
        "mise-en-production": "Go-live",
        validation: "Post-deployment validation",
      },
    },
    livraison: {
      nom: "Delivery",
      resume: "Document, transfer skills, hand over and support the client until they are self-sufficient.",
      sousProcessus: {
        documentation: "Documentation",
        transfert: "Skills transfer",
        passation: "Handover",
        accompagnement: "Client support",
      },
    },
    exploitation: {
      nom: "Operations and maintenance",
      resume: "Run the service: support, monitoring, incidents, continuous improvement and changes.",
      sousProcessus: {
        support: "Support",
        monitoring: "Monitoring",
        incidents: "Incident management",
        amelioration: "Continuous improvement",
        maintenance: "Maintenance and changes",
      },
    },
    pilotage: {
      nom: "Steering and capitalisation",
      resume: "The cross-cutting activities: steer the mission, measure value, capitalise and keep the library alive.",
      sousProcessus: {
        pilotage: "Mission steering",
        valeur: "Value measurement",
        capitalisation: "Capitalisation",
        bibliotheque: "Library upkeep",
      },
    },
  },
  roles: {
    design: { nom: "FDE Design", resume: "The problem, the target, the value, adoption." },
    build: { nom: "FDE Build", resume: "The architecture, the agents, the proof, production." },
    binome: { nom: "Design + Build", resume: "An activity carried by both: each holds their half." },
  },
  domaines: {
    commerce: { nom: "Sales and offers" },
    conseil: { nom: "Consulting and business transformation" },
    architecture: { nom: "Architecture" },
    ingenierie: { nom: "Software engineering" },
    "ia-agents": { nom: "AI and agents" },
    qualite: { nom: "Quality and testing" },
    ops: { nom: "DevOps and operations" },
    securite: { nom: "Security and compliance" },
    changement: { nom: "Change and adoption" },
    pilotage: { nom: "Steering and value" },
  },
  technologies: {
    "llm-agents": { nom: "LLMs and agents" },
    "rag-connaissance": { nom: "RAG and memory" },
    "mcp-outils": { nom: "Tools and protocols (MCP, A2A)" },
    "api-integration": { nom: "APIs and IT integration" },
    donnees: { nom: "Data" },
    cloud: { nom: "Cloud and infrastructure" },
    "ci-cd": { nom: "CI/CD and DevSecOps" },
    observabilite: { nom: "Observability" },
    "tests-evals": { nom: "Testing and evaluations" },
    "process-mining": { nom: "Process mining and BPMN" },
  },
  casUsage: {
    "tout-projet": { nom: "Any project", resume: "Applies whatever the type of solution." },
    assistant: { nom: "Assistant", resume: "Model call, assistant or retrieval-augmented generation (RAG)." },
    workflow: { nom: "Workflow", resume: "Code-driven sequence, process automation." },
    agent: { nom: "Agent", resume: "An agent that chooses its actions and uses tools." },
    "multi-agents": { nom: "Multi-agent", resume: "Several coordinated agents." },
    application: { nom: "Conventional application", resume: "Software or integration with no generative AI component." },
  },
  statuts: {
    brouillon: { nom: "Draft", resume: "Being written. Visible in the portal, never served to agents." },
    "en-revue": { nom: "In review", resume: "Complete, awaiting the owner's review. Never served to agents." },
    publie: { nom: "Published", resume: "Validated and merged. Served to agents by the catalogue and the MCP server." },
    deprecie: { nom: "Deprecated", resume: "Replaced or abandoned. Still available to read, no longer served to agents." },
  },
  proprietaires: {
    "avant-vente": { nom: "Pre-sales leads", resume: "Answer for the pre-sales and tender-response skills." },
    design: {
      nom: "FDE Design leads",
      resume: "Answer for the framing, business design, adoption and steering skills.",
    },
    build: {
      nom: "FDE Build leads",
      resume: "Answer for the architecture, development, testing, deployment and operations skills.",
    },
    bibliotheque: {
      nom: "Library guardians",
      resume: "Look after the format, the taxonomy and the skills that keep the library alive.",
    },
  },
  diffusions: {
    interne: { nom: "Internal", resume: "Reserved for the pool and its agents. Does not leave the company." },
    client: { nom: "Transferable to the client", resume: "May be handed over to the client's team and agents at transfer." },
  },
};

const traduire = (liste: EntreeTaxonomie[], noms: Record<string, { nom: string; resume?: string }>) =>
  liste.map((x) => ({ ...x, nom: noms[x.id]?.nom ?? x.nom, ...(x.resume ? { resume: noms[x.id]?.resume ?? x.resume } : {}) }));

const TAXONOMIE_ANGLAISE: TaxonomieSkills = {
  ...taxonomieSkills,
  etapes: taxonomieSkills.etapes.map((e) => {
    const en = TAXONOMIE_EN.etapes[e.id];
    return {
      ...e,
      nom: en?.nom ?? e.nom,
      resume: en?.resume ?? e.resume,
      sousProcessus: e.sousProcessus.map((sp) => ({ ...sp, nom: en?.sousProcessus[sp.id] ?? sp.nom })),
    };
  }),
  roles: traduire(taxonomieSkills.roles, TAXONOMIE_EN.roles),
  domaines: traduire(taxonomieSkills.domaines, TAXONOMIE_EN.domaines),
  technologies: traduire(taxonomieSkills.technologies, TAXONOMIE_EN.technologies),
  casUsage: traduire(taxonomieSkills.casUsage, TAXONOMIE_EN.casUsage),
  statuts: traduire(taxonomieSkills.statuts, TAXONOMIE_EN.statuts),
  proprietaires: traduire(taxonomieSkills.proprietaires, TAXONOMIE_EN.proprietaires),
  diffusions: traduire(taxonomieSkills.diffusions, TAXONOMIE_EN.diffusions),
};

/** Noms anglais des sections d'un SKILL.md, dans le même ordre que SECTIONS_SKILL. */
const SECTIONS_SKILL_EN = [
  "Mission",
  "When to use it",
  "Inputs",
  "Procedure",
  "Deliverable",
  "Quality criteria",
  "Guardrails",
  "Next steps",
];

/** La taxonomie des skills dans la langue d'affichage. Les identifiants ne changent pas. */
export function taxonomieDe(langue: Langue): TaxonomieSkills {
  return langue === "en" ? TAXONOMIE_ANGLAISE : taxonomieSkills;
}

/**
 * Libellés de la bibliothèque de skills pour les pages du portail, dans la langue d'affichage :
 * const L = libellesSkills(l); L.nomEtape(s.etape).
 */
export function libellesSkills(langue: Langue) {
  const t = taxonomieDe(langue);
  return {
    taxonomie: t,
    nomEtape: nomDe(t.etapes),
    nomRole: nomDe(t.roles),
    nomDomaine: nomDe(t.domaines),
    nomTechnologie: nomDe(t.technologies),
    nomCasUsage: nomDe(t.casUsage),
    nomStatut: nomDe(t.statuts),
    nomProprietaire: nomDe(t.proprietaires),
    nomDiffusion: nomDe(t.diffusions),
    nomSousProcessus(etape: string, sousProcessus: string): string {
      const e = t.etapes.find((x) => x.id === etape);
      return e?.sousProcessus.find((sp) => sp.id === sousProcessus)?.nom ?? sousProcessus;
    },
    sectionsSkill: langue === "en" ? SECTIONS_SKILL_EN : SECTIONS_SKILL,
  };
}

/** Rang de l'étape dans le cycle de vie (1 à n). */
export function rangEtape(etape: string): number {
  return taxonomieSkills.etapes.findIndex((e) => e.id === etape) + 1;
}

export const skillsPublies = skills.filter((s) => s.statut === "publie");
export const workflowsPublies = workflows.filter((w) => w.statut === "publie");

/** Skills qui déclarent celui-ci comme prérequis. */
export function skillsAval(id: string): Skill[] {
  return skills.filter((s) => s.prerequis.includes(id));
}

export function workflowsDuSkill(id: string): Workflow[] {
  return workflows.filter((w) => w.etapes.some((e) => e.skill === id));
}

/** Le fichier SKILL.md tel qu'un agent le charge : front matter puis corps. */
export function skillBrut(s: Skill): string {
  return `---\n${s.enTete}\n---\n\n${s.corps}\n`;
}

/* ------------------------------------------------------------------ */
/* Catalogue servi aux agents                                          */
/* ------------------------------------------------------------------ */

export interface EntreeCatalogue {
  name: string;
  titre: string;
  description: string;
  version: string;
  etape: string;
  sousProcessus: string;
  role: string;
  domaine: string;
  phases: string[];
  technologies: string[];
  casUsage: string[];
  tags: string[];
  diffusion: string;
  entrees: string[];
  sorties: string[];
  prerequis: string[];
  /** Skills habituellement exécutés ensuite. */
  suivants: string[];
  workflows: string[];
  reviseLe: string;
  /** Chemin du SKILL.md brut, relatif à l'origine du portail. */
  url: string;
  /** Page du skill dans le portail. */
  page: string;
}

export function entreeCatalogue(s: Skill): EntreeCatalogue {
  return {
    name: s.id,
    titre: s.titre,
    description: s.description,
    version: s.version,
    etape: s.etape,
    sousProcessus: s.sousProcessus,
    role: s.role,
    domaine: s.domaine,
    phases: s.phases,
    technologies: s.technologies,
    casUsage: s.casUsage,
    tags: s.tags,
    diffusion: s.diffusion,
    entrees: s.entrees,
    sorties: s.sorties,
    prerequis: s.prerequis,
    suivants: skillsAval(s.id)
      .filter((x) => x.statut === "publie")
      .map((x) => x.id),
    workflows: workflowsDuSkill(s.id)
      .filter((w) => w.statut === "publie")
      .map((w) => w.id),
    reviseLe: s.reviseLe,
    url: `/skills/${s.id}/SKILL.md`,
    page: `/skills/${s.id}`,
  };
}

export function entreeWorkflow(w: Workflow) {
  return {
    id: w.id,
    titre: w.titre,
    resume: w.resume,
    declencheur: w.declencheur,
    resultat: w.resultat,
    version: w.version,
    etapes: w.etapes.map((e, i) => ({
      rang: i + 1,
      skill: e.skill,
      intention: e.intention,
      ...(e.controle ? { controleHumain: e.controle } : {}),
    })),
    page: `/skills/workflows/${w.id}`,
  };
}

/** Le catalogue complet des assets publiés, lisible par une machine. */
export function catalogue() {
  return {
    bibliotheque: "FDE Atlas — bibliothèque de skills IA",
    format: "Agent Skills (SKILL.md) ; classification et gouvernance sous « metadata »",
    usage:
      "Choisir un skill d'après sa description, charger son SKILL.md par « url », suivre sa procédure et respecter ses garde-fous. Les chemins sont relatifs à l'origine du portail.",
    taxonomie: {
      etapes: taxonomieSkills.etapes.map((e) => ({
        id: e.id,
        nom: e.nom,
        resume: e.resume,
        sousProcessus: e.sousProcessus,
      })),
      roles: taxonomieSkills.roles,
      domaines: taxonomieSkills.domaines,
      technologies: taxonomieSkills.technologies,
      casUsage: taxonomieSkills.casUsage,
      diffusions: taxonomieSkills.diffusions,
    },
    skills: skillsPublies.map(entreeCatalogue),
    workflows: workflowsPublies.map(entreeWorkflow),
  };
}

/* ------------------------------------------------------------------ */
/* Recherche                                                           */
/* ------------------------------------------------------------------ */

const MOTS_VIDES = new Set(
  "a au aux avec ce ces cette comment dans de des du elle en est et il je la le les leur ma mes mon ne nos notre nous on ou par pas pour que quel quelle quels quelles qui quoi sa se ses si son sur un une vos votre vous y faire fais fait dois doit peux peut faut moi aide".split(
    " ",
  ),
);

function normaliser(t: string): string {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function mots(texte: string): string[] {
  return normaliser(texte)
    .split(/[^a-z0-9]+/)
    .filter((m) => m.length > 2 && !MOTS_VIDES.has(m));
}

/** Racine grossière d'un mot : assez pour rapprocher « exigences » d'« exigence », « tester » de « tests ». */
function racine(mot: string): string {
  return mot.slice(0, Math.max(4, Math.floor(mot.length * 0.75)));
}

interface IndexSkill {
  skill: Skill;
  titre: string[];
  cles: string[];
  corps: string[];
}

/** Mots de chaque skill publié, par champ : calculés une fois. */
const INDEX: IndexSkill[] = skillsPublies.map((s) => ({
  skill: s,
  titre: mots(`${s.titre} ${s.id}`),
  cles: mots(`${s.description} ${s.tags.join(" ")} ${s.entrees.join(" ")} ${s.sorties.join(" ")}`),
  corps: mots(s.corps),
}));

const compter = (liste: string[], r: string) => liste.reduce((n, m) => (m.startsWith(r) ? n + 1 : n), 0);

export interface FiltresSkills {
  etape?: string;
  role?: string;
  domaine?: string;
  technologie?: string;
  casUsage?: string;
}

function correspond(s: Skill, f: FiltresSkills): boolean {
  if (f.etape && s.etape !== f.etape) return false;
  // Un skill du binôme concerne les deux rôles.
  if (f.role && s.role !== f.role && s.role !== "binome") return false;
  if (f.domaine && s.domaine !== f.domaine) return false;
  if (f.technologie && !s.technologies.includes(f.technologie)) return false;
  if (f.casUsage && !s.casUsage.includes(f.casUsage) && !s.casUsage.includes("tout-projet")) return false;
  return true;
}

/**
 * Skills publiés qui répondent à une tâche décrite en langage naturel, du plus pertinent au moins pertinent.
 * Sans tâche, renvoie les skills qui passent les filtres, dans l'ordre du cycle de vie.
 *
 * Recherche lexicale : chaque mot de la tâche compte davantage s'il est rare dans la bibliothèque
 * (« soutenance » pèse plus qu'« agent »), et davantage dans le titre que dans la description ou le corps.
 */
export function rechercherSkills(tache: string, filtres: FiltresSkills = {}, maximum = 8): Skill[] {
  const candidats = INDEX.filter((x) => correspond(x.skill, filtres));
  const racines = [...new Set(mots(tache).map(racine))];
  if (!racines.length) return candidats.slice(0, maximum).map((x) => x.skill);

  // Poids d'un mot : d'autant plus fort qu'il apparaît dans peu de skills.
  const poids = new Map(
    racines.map((r) => {
      const presents = INDEX.filter((x) => compter(x.titre, r) + compter(x.cles, r) + compter(x.corps, r) > 0).length;
      return [r, presents ? Math.log(1 + INDEX.length / presents) : 0];
    }),
  );

  const notes = candidats
    .map((x) => {
      let score = 0;
      for (const r of racines) {
        const p = poids.get(r) ?? 0;
        if (!p) continue;
        score += p * ((compter(x.titre, r) ? 6 : 0) + (compter(x.cles, r) ? 3 : 0) + Math.min(compter(x.corps, r), 4));
      }
      return { skill: x.skill, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  // On écarte la traîne : ce qui pèse moins du quart du meilleur résultat.
  const seuil = (notes[0]?.score ?? 0) / 4;
  return notes
    .filter((x) => x.score >= seuil)
    .slice(0, maximum)
    .map((x) => x.skill);
}
