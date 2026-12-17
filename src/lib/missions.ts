import {
  FORMATS_MISSION,
  aujourdhui,
  type Artefact,
  type EntreeJournal,
  type Mission,
} from "@/lib/missions-modele";
import { tr, type Langue } from "@/i18n/langues";
import { creerStock, nouvelId, useStock } from "@/lib/stockage";

/**
 * Magasin des missions, persisté dans le navigateur.
 * Réexporte le modèle pour que les composants client n'aient qu'un import.
 */
export * from "@/lib/missions-modele";

interface EtatMissions {
  missions: Mission[];
  active: string | null;
}

const ETAT_INITIAL: EtatMissions = { missions: [], active: null };

const stockMissions = creerStock<EtatMissions>("fde-atlas:missions:v1", ETAT_INITIAL);

export function useMissions() {
  const [etat] = useStock(stockMissions);
  const active = etat.missions.find((m) => m.id === etat.active) ?? null;
  return { missions: etat.missions, active };
}

export function creerMission(
  champs: Pick<
    Mission,
    "nom" | "client" | "secteur" | "domaine" | "sponsor" | "auteur" | "format" | "debut" | "probleme" | "ambition"
  >,
): Mission {
  const phases = FORMATS_MISSION[champs.format].phases;
  const maintenant = new Date().toISOString();
  const mission: Mission = {
    id: nouvelId(),
    version: 1,
    ...champs,
    phases,
    phaseCourante: phases[0],
    activites: {},
    livrables: {},
    criteres: {},
    jalons: {},
    valeur: [],
    journal: [],
    artefacts: [],
    creeLe: maintenant,
    majLe: maintenant,
  };
  stockMissions.set((e) => ({ missions: [mission, ...e.missions], active: mission.id }));
  return mission;
}

export function majMission(id: string, modifier: (m: Mission) => Mission) {
  stockMissions.set((e) => ({
    ...e,
    missions: e.missions.map((m) =>
      m.id === id ? { ...modifier(m), majLe: new Date().toISOString() } : m,
    ),
  }));
}

export function supprimerMission(id: string) {
  stockMissions.set((e) => {
    const missions = e.missions.filter((m) => m.id !== id);
    return { missions, active: e.active === id ? (missions[0]?.id ?? null) : e.active };
  });
}

export function activerMission(id: string | null) {
  stockMissions.set((e) => ({ ...e, active: id }));
}

/** Artefact du même atelier, de même titre, enregistré aujourd'hui : il est mis à jour plutôt que dupliqué. */
export function artefactDuJour(m: Mission, outil: string, titre: string): Artefact | undefined {
  const jour = aujourdhui();
  return m.artefacts.find((a) => a.outil === outil && a.titre === titre && a.date === jour);
}

export function ajouterArtefact(missionId: string, artefact: Omit<Artefact, "id" | "date">) {
  majMission(missionId, (m) => {
    const existant = artefactDuJour(m, artefact.outil, artefact.titre);
    if (existant) {
      return { ...m, artefacts: m.artefacts.map((a) => (a.id === existant.id ? { ...a, ...artefact } : a)) };
    }
    return { ...m, artefacts: [{ ...artefact, id: nouvelId(), date: aujourdhui() }, ...m.artefacts] };
  });
}

export function ajouterEntree(missionId: string, entree: Omit<EntreeJournal, "id">) {
  majMission(missionId, (m) => ({ ...m, journal: [{ ...entree, id: nouvelId() }, ...m.journal] }));
}

/** Importe une mission exportée en JSON. Renvoie un message d'erreur, ou null si tout va bien. */
export function importerMission(json: string, langue: Langue = "fr"): string | null {
  try {
    const m = JSON.parse(json) as Partial<Mission>;
    if (!m || typeof m !== "object" || m.version !== 1 || !m.nom || !Array.isArray(m.phases)) {
      return tr(langue, "Ce fichier n'est pas une mission exportée depuis le portail.", "This file is not a mission exported from the portal.");
    }
    const mission: Mission = {
      ...(m as Mission),
      id: nouvelId(),
      activites: m.activites ?? {},
      livrables: m.livrables ?? {},
      criteres: m.criteres ?? {},
      jalons: m.jalons ?? {},
      valeur: m.valeur ?? [],
      journal: m.journal ?? [],
      artefacts: m.artefacts ?? [],
      majLe: new Date().toISOString(),
    };
    stockMissions.set((e) => ({ missions: [mission, ...e.missions], active: mission.id }));
    return null;
  } catch {
    return tr(langue, "Fichier illisible : le JSON est invalide.", "Unreadable file: the JSON is invalid.");
  }
}

