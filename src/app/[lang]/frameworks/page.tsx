import type { Metadata } from "next";
import { Bibliotheque, type ElementBibliotheque } from "@/components/Bibliotheque";
import { EnTetePage } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Frameworks" };
}

export default async function PageFrameworks() {
  const l = await langue();
  const { frameworks } = contenuDe(l);
  const { CATEGORIES_FRAMEWORK, NIVEAUX, PHASE_IDS, PHASES_RESUME } = referentiels(l);
  const elements: ElementBibliotheque[] = frameworks.map((f) => ({
    href: `/frameworks/${f.id}`,
    titre: f.titre,
    resume: f.resume,
    groupe: f.categorie,
    pastilles: [
      { nom: f.origine.split(",")[0] },
      ...(f.niveau === "avance" ? [{ nom: NIVEAUX.avance }] : []),
      ...(f.traduit ? [] : [{ nom: "In French" }]),
    ],
    valeurs: { categorie: [f.categorie], phase: f.phases, niveau: [f.niveau] },
    motsCles: `${f.tags.join(" ")} ${f.origine}`,
  }));

  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Bibliothèque", "Library")}
        titre={tr(l, "Frameworks et méthodes", "Frameworks and methods")}
        chapo={tr(
          l,
          "Les cadres de pensée que nous mobilisons en mission, des classiques du conseil en stratégie à l'ingénierie des systèmes d'agents. Chaque fiche dit quand l'utiliser, comment l'appliquer pas à pas, et les pièges à éviter.",
          "The thinking frameworks we use on missions, from strategy-consulting classics to agent systems engineering. Each sheet says when to use it, how to apply it step by step, and the traps to avoid.",
        )}
      />
      <Bibliotheque
        elements={elements}
        placeholder={tr(l, "Filtrer les frameworks…", "Filter frameworks…")}
        groupes={Object.entries(CATEGORIES_FRAMEWORK).map(([valeur, c]) => ({
          valeur,
          nom: c.nom,
          description: c.description,
        }))}
        filtres={[
          {
            cle: "phase",
            nom: tr(l, "Phase", "Phase"),
            options: PHASE_IDS.map((p) => ({
              valeur: p,
              nom: `${PHASES_RESUME[p].numero}. ${PHASES_RESUME[p].nom}`,
            })),
          },
          {
            cle: "niveau",
            nom: tr(l, "Niveau", "Level"),
            options: Object.entries(NIVEAUX).map(([valeur, nom]) => ({ valeur, nom })),
          },
        ]}
      />
    </>
  );
}
