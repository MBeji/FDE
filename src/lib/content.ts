import "server-only";
import brut from "@/generated/content.json";
import type { PhaseId } from "@/data/types";
import type { Langue } from "@/i18n/langues";

/**
 * Accès au contenu compilé depuis content/ par scripts/build-content.mjs.
 * Réservé au serveur : les corps Markdown ne doivent pas partir dans le bundle client.
 */

export interface Titre {
  niveau: number;
  texte: string;
  id: string;
}

export interface Framework {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  id: string;
  titre: string;
  resume: string;
  categorie: string;
  phases: PhaseId[];
  origine: string;
  niveau: string;
  tags: string[];
  templates: string[];
  lies: string[];
  corps: string;
  titres: Titre[];
  mots: number;
}

export interface Template {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  id: string;
  titre: string;
  resume: string;
  phase: PhaseId | "transverse";
  type: string;
  format: string;
  effort: string;
  tags: string[];
  frameworks: string[];
  modeEmploi: string;
  template: string;
  exemple: string;
  mots: number;
}

export interface Guide {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  id: string;
  titre: string;
  resume: string;
  phases: PhaseId[];
  duree: string;
  niveau: string;
  tags: string[];
  frameworks: string[];
  templates: string[];
  corps: string;
  titres: Titre[];
  mots: number;
}

export interface FicheSavoir {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  id: string;
  titre: string;
  resume: string;
  type: "pattern" | "anti-pattern" | "rex";
  phases: PhaseId[];
  tags: string[];
  secteur: string;
  date: string;
  corps: string;
  titres: Titre[];
  mots: number;
}

/* ------------------------------------------------------------------ */
/* Bibliothèque de skills (skills/, voir skills/README.md)             */
/* ------------------------------------------------------------------ */

export type RoleSkill = "design" | "build" | "binome";
export type StatutSkill = "brouillon" | "en-revue" | "publie" | "deprecie";

export interface VersionSkill {
  version: string;
  date: string;
  notes: string[];
}

export interface Skill {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  /** Le `name` du skill : identifiant, nom de dossier et segment d'URL. */
  id: string;
  titre: string;
  description: string;
  version: string;
  statut: StatutSkill;
  etape: string;
  sousProcessus: string;
  role: RoleSkill;
  domaine: string;
  phases: PhaseId[];
  technologies: string[];
  casUsage: string[];
  tags: string[];
  proprietaire: string;
  diffusion: string;
  entrees: string[];
  sorties: string[];
  prerequis: string[];
  remplacePar: string;
  /** Front matter YAML tel qu'il est écrit dans le fichier, sans les délimiteurs. */
  enTete: string;
  corps: string;
  titres: Titre[];
  mots: number;
  historique: VersionSkill[];
  /** Date de la dernière version (AAAA-MM-JJ). */
  reviseLe: string;
  /** Vrai si la dernière révision dépasse l'échéance de la taxonomie, à la date du build. */
  aReviser: boolean;
  /** Chemin du fichier dans le dépôt. */
  fichier: string;
  /** Ressources du portail citées dans le corps, par section. */
  ressources: {
    templates: string[];
    frameworks: string[];
    guides: string[];
    savoir: string[];
    outils: string[];
    standards: string[];
    skills: string[];
  };
}

export interface EtapeWorkflow {
  skill: string;
  intention: string;
  /** Décision humaine qui conditionne la suite, s'il y en a une. */
  controle: string;
}

export interface Workflow {
  /** Faux quand la page est servie en français faute de traduction. */
  traduit: boolean;
  id: string;
  titre: string;
  resume: string;
  declencheur: string;
  resultat: string;
  version: string;
  statut: StatutSkill;
  proprietaire: string;
  etapes: EtapeWorkflow[];
  corps: string;
  titres: Titre[];
  fichier: string;
}

export interface EntreeTaxonomie {
  id: string;
  nom: string;
  resume?: string;
}

export interface EtapeCycle extends EntreeTaxonomie {
  dossier: string;
  resume: string;
  sousProcessus: EntreeTaxonomie[];
}

export interface TaxonomieSkills {
  revisionMois: number;
  etapes: EtapeCycle[];
  roles: EntreeTaxonomie[];
  domaines: EntreeTaxonomie[];
  technologies: EntreeTaxonomie[];
  casUsage: EntreeTaxonomie[];
  statuts: EntreeTaxonomie[];
  proprietaires: EntreeTaxonomie[];
  diffusions: EntreeTaxonomie[];
}

interface Corpus {
  frameworks: Framework[];
  templates: Template[];
  guides: Guide[];
  savoir: FicheSavoir[];
  skills: Skill[];
  workflows: Workflow[];
  taxonomieSkills: TaxonomieSkills;
}

const corpus = brut as unknown as Record<Langue, Corpus>;

const index = <T extends { id: string }>(liste: T[]) => new Map(liste.map((x) => [x.id, x]));

/** Le contenu du portail dans une langue. Une page non traduite y figure en français, avec traduit: false. */
function construire(c: Corpus) {
  const frameworksParId = index(c.frameworks);
  const templatesParId = index(c.templates);
  const guidesParId = index(c.guides);
  const savoirParId = index(c.savoir);
  const skillsParId = index(c.skills);
  const workflowsParId = index(c.workflows);
  return {
    frameworks: c.frameworks,
    templates: c.templates,
    guides: c.guides,
    savoir: c.savoir,
    skills: c.skills,
    workflows: c.workflows,
    taxonomieSkills: c.taxonomieSkills,
    getFramework: (id: string) => frameworksParId.get(id),
    getTemplate: (id: string) => templatesParId.get(id),
    getGuide: (id: string) => guidesParId.get(id),
    getFicheSavoir: (id: string) => savoirParId.get(id),
    getSkill: (id: string) => skillsParId.get(id),
    getWorkflow: (id: string) => workflowsParId.get(id),
    statistiques: {
      frameworks: c.frameworks.length,
      templates: c.templates.length,
      guides: c.guides.length,
      savoir: c.savoir.length,
      skills: c.skills.length,
      workflows: c.workflows.length,
    },
  };
}

export type Contenu = ReturnType<typeof construire>;

const parLangue: Record<Langue, Contenu> = { fr: construire(corpus.fr), en: construire(corpus.en) };

export function contenuDe(langue: Langue): Contenu {
  return parLangue[langue];
}

/* Accès directs en français, langue de référence (serveur MCP, fichiers SKILL.md bruts). */
const fr = parLangue.fr;
export const frameworks = fr.frameworks;
export const templates = fr.templates;
export const guides = fr.guides;
export const savoir = fr.savoir;
export const skills = fr.skills;
export const workflows = fr.workflows;
export const taxonomieSkills = fr.taxonomieSkills;
export const getFramework = fr.getFramework;
export const getTemplate = fr.getTemplate;
export const getGuide = fr.getGuide;
export const getFicheSavoir = fr.getFicheSavoir;
export const getSkill = fr.getSkill;
export const getWorkflow = fr.getWorkflow;
export const statistiques = fr.statistiques;

/** Résout une liste d'identifiants en ignorant ceux qui n'existent pas. */
export function resoudre<T>(ids: string[] | undefined, getter: (id: string) => T | undefined): T[] {
  return (ids ?? []).map(getter).filter((x): x is T => Boolean(x));
}

export function minutesDeLecture(mots: number): number {
  return Math.max(1, Math.round(mots / 220));
}
