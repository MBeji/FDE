import { phasesDe } from "@/data/i18n/phases";
import { phases } from "@/data/phases";
import type { DefinitionPhaseAffichable } from "@/components/missions/ResumeMission";
import type { Langue } from "@/i18n/langues";
import { FORMATS_MISSION, type FormatMissionId } from "@/lib/missions-modele";

/**
 * Version allégée des phases, transmise aux composants client qui calculent l'avancement.
 * Seuls les titres d'activités, affichés, suivent la langue : les livrables gardent leur titre
 * français, qui sert de clé de stockage (cleLivrable) quand ils n'ont pas de template.
 */
export function definitionsPhasesDe(langue: Langue): DefinitionPhaseAffichable[] {
  const traduites = phasesDe(langue).phasesParId;
  return phases.map((p) => ({
    id: p.id,
    activites: p.activites.map((a) => ({
      id: a.id,
      titre: traduites[p.id].activites.find((t) => t.id === a.id)?.titre ?? a.titre,
    })),
    livrables: p.livrables.map((l) => ({ titre: l.titre, template: l.template, obligatoire: l.obligatoire })),
    jalon: { criteres: p.jalon.criteres },
  }));
}

/**
 * Textes anglais des formats de mission. Le modèle (src/lib/missions-modele.ts) n'est pas encore
 * bilingue : ces textes y migreront quand il le sera.
 */
const FORMATS_MISSION_EN: Record<FormatMissionId, { nom: string; duree: string; description: string }> = {
  "diagnostic-flash": {
    nom: "Flash diagnosis",
    duree: "3 to 5 weeks",
    description:
      "Pose the problem, measure the starting point and leave with a prioritised portfolio of opportunities.",
  },
  strategie: {
    nom: "Strategy & roadmap",
    duree: "8 to 12 weeks",
    description:
      "From framing to the target process: a validated business case and a redesigned target, ready to be built.",
  },
  "domaine-phare": {
    nom: "Lighthouse domain",
    duree: "5 to 7 months",
    description: "Transform one domain end to end, through to proof of value in real conditions.",
  },
  industrialisation: {
    nom: "From pilot to scale",
    duree: "4 to 6 months",
    description:
      "Take over an existing prototype or pilot, make it reliable, roll it out and make the client self-sufficient.",
  },
  transformation: {
    nom: "Full transformation",
    duree: "9 to 12 months",
    description: "The whole journey, from the mandate to a self-sufficient client and measured value.",
  },
};

/** Formats de mission dans la langue voulue (mêmes identifiants et mêmes phases). */
export function formatsMissionDe(langue: Langue): typeof FORMATS_MISSION {
  if (langue === "fr") return FORMATS_MISSION;
  return Object.fromEntries(
    (Object.keys(FORMATS_MISSION) as FormatMissionId[]).map((id) => [
      id,
      { ...FORMATS_MISSION[id], ...FORMATS_MISSION_EN[id] },
    ]),
  ) as typeof FORMATS_MISSION;
}
