/**
 * Modèle de mission : types, référentiels et calculs purs.
 * Sans état ni hook, donc importable côté serveur comme côté client.
 */
import { referentiels } from "@/data/i18n/referentiels";
import { PHASE_IDS } from "@/data/referentiels";
import type { PhaseId, SecteurId } from "@/data/types";
import { LOCALE, tr, type Langue } from "@/i18n/langues";

/* ------------------------------------------------------------------ */
/* Modèle                                                              */
/* ------------------------------------------------------------------ */

export type FormatMissionId =
  | "diagnostic-flash"
  | "strategie"
  | "domaine-phare"
  | "industrialisation"
  | "transformation";

export const FORMATS_MISSION: Record<
  FormatMissionId,
  { nom: string; duree: string; description: string; phases: PhaseId[] }
> = {
  "diagnostic-flash": {
    nom: "Diagnostic flash",
    duree: "3 à 5 semaines",
    description:
      "Poser le problème, mesurer le point de départ et repartir avec un portefeuille d'opportunités arbitré.",
    phases: ["cadrer", "diagnostiquer", "cibler"],
  },
  strategie: {
    nom: "Stratégie & feuille de route",
    duree: "8 à 12 semaines",
    description:
      "Du cadrage au processus cible : un business case validé et une cible reconçue, prête à être construite.",
    phases: ["cadrer", "diagnostiquer", "cibler", "reinventer"],
  },
  "domaine-phare": {
    nom: "Domaine phare",
    duree: "5 à 7 mois",
    description:
      "Transformer un domaine de bout en bout jusqu'à la preuve de valeur en conditions réelles.",
    phases: ["cadrer", "diagnostiquer", "cibler", "reinventer", "concevoir", "construire"],
  },
  industrialisation: {
    nom: "Du pilote à l'échelle",
    duree: "4 à 6 mois",
    description:
      "Reprendre un prototype ou un pilote existant, le fiabiliser, le déployer et rendre le client autonome.",
    phases: ["concevoir", "construire", "industrialiser", "perenniser"],
  },
  transformation: {
    nom: "Transformation complète",
    duree: "9 à 12 mois",
    description: "Le parcours entier, du mandat à l'autonomie du client et à la mesure de la valeur.",
    phases: [...PHASE_IDS],
  },
};

/** Formats de mission en anglais : mêmes identifiants, mêmes phases. */
const FORMATS_MISSION_EN: typeof FORMATS_MISSION = {
  "diagnostic-flash": {
    nom: "Flash diagnostic",
    duree: "3 to 5 weeks",
    description: "Frame the problem, measure the starting point and leave with a decided portfolio of opportunities.",
    phases: FORMATS_MISSION["diagnostic-flash"].phases,
  },
  strategie: {
    nom: "Strategy & roadmap",
    duree: "8 to 12 weeks",
    description: "From framing to the target process: an approved business case and a redesigned target, ready to be built.",
    phases: FORMATS_MISSION.strategie.phases,
  },
  "domaine-phare": {
    nom: "Lighthouse domain",
    duree: "5 to 7 months",
    description: "Transform a domain end to end, up to proof of value in real conditions.",
    phases: FORMATS_MISSION["domaine-phare"].phases,
  },
  industrialisation: {
    nom: "From pilot to scale",
    duree: "4 to 6 months",
    description: "Take over an existing prototype or pilot, make it reliable, roll it out and make the client self-sufficient.",
    phases: FORMATS_MISSION.industrialisation.phases,
  },
  transformation: {
    nom: "Full transformation",
    duree: "9 to 12 months",
    description: "The whole journey, from the mandate to the client's self-sufficiency and the measurement of value.",
    phases: FORMATS_MISSION.transformation.phases,
  },
};

export type StatutLivrable = "a-faire" | "en-cours" | "valide";

export const STATUTS_LIVRABLE: Record<StatutLivrable, string> = {
  "a-faire": "À faire",
  "en-cours": "En cours",
  valide: "Validé",
};

const STATUTS_LIVRABLE_EN: typeof STATUTS_LIVRABLE = {
  "a-faire": "To do",
  "en-cours": "In progress",
  valide: "Approved",
};

export type StatutValeur = "hypothese" | "validee" | "engagee" | "realisee" | "auditee";

export const STATUTS_VALEUR: Record<StatutValeur, { nom: string; aide: string }> = {
  hypothese: { nom: "Hypothèse", aide: "Ordre de grandeur posé, non vérifié." },
  validee: { nom: "Validée", aide: "Référence mesurée et validée par la finance." },
  engagee: { nom: "Engagée", aide: "Cible inscrite au business case, propriétaire nommé." },
  realisee: { nom: "Réalisée", aide: "Résultat mesuré en conditions réelles." },
  auditee: { nom: "Auditée", aide: "Résultat confirmé par la finance." },
};

export interface LigneValeur {
  id: string;
  indicateur: string;
  unite: string;
  reference: number | null;
  cible: number | null;
  realise: number | null;
  /** Vrai si une baisse de l'indicateur est une amélioration (délai, coût, taux d'erreur). */
  baisseFavorable: boolean;
  methode: string;
  proprietaire: string;
  statut: StatutValeur;
}

const STATUTS_VALEUR_EN: typeof STATUTS_VALEUR = {
  hypothese: { nom: "Hypothesis", aide: "Order of magnitude set, not verified." },
  validee: { nom: "Validated", aide: "Baseline measured and validated by finance." },
  engagee: { nom: "Committed", aide: "Target entered in the business case, owner named." },
  realisee: { nom: "Achieved", aide: "Result measured in real conditions." },
  auditee: { nom: "Audited", aide: "Result confirmed by finance." },
};

export type TypeEntree = "decision" | "risque" | "apprentissage" | "note";

export const TYPES_ENTREE: Record<TypeEntree, { nom: string; pluriel: string }> = {
  decision: { nom: "Décision", pluriel: "Décisions" },
  risque: { nom: "Risque", pluriel: "Risques" },
  apprentissage: { nom: "Apprentissage", pluriel: "Apprentissages" },
  note: { nom: "Note", pluriel: "Notes" },
};

const TYPES_ENTREE_EN: typeof TYPES_ENTREE = {
  decision: { nom: "Decision", pluriel: "Decisions" },
  risque: { nom: "Risk", pluriel: "Risks" },
  apprentissage: { nom: "Lesson", pluriel: "Lessons" },
  note: { nom: "Note", pluriel: "Notes" },
};

/** Libellés du modèle de mission dans la langue voulue. Les identifiants enregistrés ne changent pas. */
export function libellesMission(langue: Langue) {
  return langue === "en"
    ? { FORMATS_MISSION: FORMATS_MISSION_EN, STATUTS_LIVRABLE: STATUTS_LIVRABLE_EN, STATUTS_VALEUR: STATUTS_VALEUR_EN, TYPES_ENTREE: TYPES_ENTREE_EN }
    : { FORMATS_MISSION, STATUTS_LIVRABLE, STATUTS_VALEUR, TYPES_ENTREE };
}

export interface EntreeJournal {
  id: string;
  type: TypeEntree;
  date: string;
  phase: PhaseId;
  titre: string;
  detail: string;
  /** Pour un risque : traité ou non. */
  clos?: boolean;
}

export type OutilId =
  | "maturite"
  | "agent-ou-pas"
  | "priorisation"
  | "business-case"
  | "redesign-processus"
  | "agent-designer"
  | "revue-standards"
  | "competences";

export interface Artefact {
  id: string;
  outil: OutilId;
  titre: string;
  date: string;
  /** Résumé lisible, affiché dans la mission. */
  resume: string;
  /** Rendu Markdown complet, exportable. */
  markdown: string;
  /** État de l'outil, pour pouvoir le rouvrir. */
  donnees: unknown;
}

export interface Mission {
  id: string;
  version: 1;
  nom: string;
  client: string;
  secteur: SecteurId | "";
  domaine: string;
  sponsor: string;
  auteur: string;
  format: FormatMissionId;
  phases: PhaseId[];
  debut: string;
  probleme: string;
  ambition: string;
  phaseCourante: PhaseId;
  activites: Record<string, boolean>;
  livrables: Record<string, StatutLivrable>;
  criteres: Record<string, boolean>;
  jalons: Partial<Record<PhaseId, { franchi: boolean; date?: string; note?: string }>>;
  valeur: LigneValeur[];
  journal: EntreeJournal[];
  artefacts: Artefact[];
  creeLe: string;
  majLe: string;
}

export function aujourdhui(): string {
  return new Date().toISOString().slice(0, 10);
}

/* ------------------------------------------------------------------ */
/* Calculs                                                             */
/* ------------------------------------------------------------------ */

export interface DefinitionPhase {
  id: PhaseId;
  activites: { id: string }[];
  livrables: { titre: string; template?: string; obligatoire: boolean }[];
  jalon: { criteres: string[] };
}

export const cleLivrable = (phase: PhaseId, l: { titre: string; template?: string }) =>
  `${phase}:${l.template ?? l.titre}`;

export const cleCritere = (phase: PhaseId, index: number) => `${phase}:${index}`;

export function avancementPhase(mission: Mission, phase: DefinitionPhase) {
  const activites = phase.activites.filter((a) => mission.activites[a.id]).length;
  const livrables = phase.livrables.filter(
    (l) => mission.livrables[cleLivrable(phase.id, l)] === "valide",
  ).length;
  const criteres = phase.jalon.criteres.filter((_, i) => mission.criteres[cleCritere(phase.id, i)]).length;
  const total = phase.activites.length + phase.livrables.length + phase.jalon.criteres.length;
  const fait = activites + livrables + criteres;
  return {
    activites,
    livrables,
    criteres,
    taux: total ? fait / total : 0,
    franchi: Boolean(mission.jalons[phase.id]?.franchi),
    pretPourJalon:
      criteres === phase.jalon.criteres.length &&
      phase.livrables
        .filter((l) => l.obligatoire)
        .every((l) => mission.livrables[cleLivrable(phase.id, l)] === "valide"),
  };
}

export function avancementMission(mission: Mission, definitions: DefinitionPhase[]) {
  const concernees = definitions.filter((d) => mission.phases.includes(d.id));
  if (!concernees.length) return 0;
  const somme = concernees.reduce((s, d) => s + avancementPhase(mission, d).taux, 0);
  return somme / concernees.length;
}

/** Progression d'un indicateur entre sa référence et sa cible, bornée entre 0 et 1. */
export function progressionValeur(l: LigneValeur): number | null {
  if (l.reference === null || l.cible === null || l.realise === null) return null;
  const ecart = l.cible - l.reference;
  if (ecart === 0) return null;
  return Math.max(0, Math.min(1, (l.realise - l.reference) / ecart));
}

/** Variables pré-remplies dans les templates à partir de la mission active. */
export function variablesMission(m: Mission | null, langue: Langue = "fr"): Record<string, string> {
  if (!m) return {};
  return {
    client: m.client,
    mission: m.nom,
    sponsor: m.sponsor,
    domaine: m.domaine,
    auteur: m.auteur,
    date: new Date().toLocaleDateString(LOCALE[langue], { day: "numeric", month: "long", year: "numeric" }),
  };
}

export function remplirVariables(markdown: string, variables: Record<string, string>): string {
  return markdown.replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (tout, nom: string) => variables[nom] || tout);
}

/** Résumé compact de la mission, transmis au copilote si l'utilisateur l'autorise. */
export function contexteMission(m: Mission, langue: Langue = "fr"): string {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const { PHASES_RESUME } = referentiels(langue);
  const { FORMATS_MISSION: FORMATS, STATUTS_VALEUR: STATUTS } = libellesMission(langue);
  const lignes = [
    t(`Mission : ${m.nom}`, `Mission: ${m.nom}`),
    t(`Client : ${m.client}${m.secteur ? ` (secteur : ${m.secteur})` : ""}`, `Client: ${m.client}${m.secteur ? ` (sector: ${m.secteur})` : ""}`),
    m.domaine && t(`Domaine : ${m.domaine}`, `Domain: ${m.domaine}`),
    m.sponsor && t(`Sponsor : ${m.sponsor}`, `Sponsor: ${m.sponsor}`),
    t(`Format : ${FORMATS[m.format].nom}`, `Format: ${FORMATS[m.format].nom}`),
    t(
      `Phase en cours : ${PHASES_RESUME[m.phaseCourante].numero}. ${PHASES_RESUME[m.phaseCourante].nom}`,
      `Current phase: ${PHASES_RESUME[m.phaseCourante].numero}. ${PHASES_RESUME[m.phaseCourante].nom}`,
    ),
    m.probleme && t(`Problème : ${m.probleme}`, `Problem: ${m.probleme}`),
    m.ambition && t(`Ambition : ${m.ambition}`, `Ambition: ${m.ambition}`),
  ].filter(Boolean) as string[];

  if (m.valeur.length) {
    lignes.push(t("Registre de valeur :", "Value register:"));
    for (const v of m.valeur) {
      lignes.push(
        t(
          `- ${v.indicateur} : référence ${v.reference ?? "?"} ${v.unite}, cible ${v.cible ?? "?"}, réalisé ${v.realise ?? "non mesuré"} (${STATUTS[v.statut].nom})`,
          `- ${v.indicateur}: baseline ${v.reference ?? "?"} ${v.unite}, target ${v.cible ?? "?"}, achieved ${v.realise ?? "not measured"} (${STATUTS[v.statut].nom})`,
        ),
      );
    }
  }
  const risques = m.journal.filter((e) => e.type === "risque" && !e.clos).slice(0, 8);
  if (risques.length) {
    lignes.push(t("Risques ouverts :", "Open risks:"));
    for (const r of risques) lignes.push(`- ${r.titre}`);
  }
  const decisions = m.journal.filter((e) => e.type === "decision").slice(0, 8);
  if (decisions.length) {
    lignes.push(t("Décisions récentes :", "Recent decisions:"));
    for (const d of decisions) lignes.push(t(`- ${d.date} : ${d.titre}`, `- ${d.date}: ${d.titre}`));
  }
  if (m.artefacts.length) {
    lignes.push(t("Travaux enregistrés :", "Saved work:"));
    for (const a of m.artefacts.slice(0, 8)) lignes.push(`- ${a.titre} — ${a.resume}`);
  }
  return lignes.join("\n");
}
