import type { Metadata } from "next";
import { Bibliotheque, type ElementBibliotheque } from "@/components/Bibliotheque";
import { EnTetePage } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Guides pratiques", "Practical guides") };
}

export default async function PageGuides() {
  const l = await langue();
  const { guides } = contenuDe(l);
  const { PHASE_IDS, PHASES_RESUME } = referentiels(l);
  const elements: ElementBibliotheque[] = guides.map((g) => ({
    href: `/guides/${g.id}`,
    titre: g.titre,
    resume: g.resume,
    pastilles: [
      { nom: g.duree },
      ...(g.phases.length === PHASE_IDS.length
        ? [{ nom: tr(l, "Toutes les phases", "All phases") }]
        : g.phases.map((p) => ({ nom: PHASES_RESUME[p].nom }))),
      ...(g.traduit ? [] : [{ nom: "In French" }]),
    ],
    valeurs: { phase: g.phases },
    motsCles: g.tags.join(" "),
  }));

  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Bibliothèque", "Library")}
        titre={tr(l, "Guides pratiques", "Practical guides")}
        chapo={tr(
          l,
          "Les gestes du métier, pas à pas : mener un entretien, animer un atelier, concevoir un agent, construire ses évaluations, tenir un COPIL. Écrits pour un FDE qui a une réunion demain matin.",
          "The craft, step by step: running an interview, facilitating a workshop, designing an agent, building your evals, holding a steering committee. Written for an FDE who has a meeting tomorrow morning.",
        )}
      />
      <Bibliotheque
        elements={elements}
        placeholder={tr(l, "Filtrer les guides…", "Filter guides…")}
        filtres={[
          {
            cle: "phase",
            nom: tr(l, "Phase", "Phase"),
            options: PHASE_IDS.map((p) => ({
              valeur: p,
              nom: `${PHASES_RESUME[p].numero}. ${PHASES_RESUME[p].nom}`,
            })),
          },
        ]}
      />
    </>
  );
}
