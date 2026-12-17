import type { Metadata } from "next";
import { Bibliotheque, type ElementBibliotheque } from "@/components/Bibliotheque";
import { EnTetePage } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Templates & livrables", "Templates & deliverables") };
}

export default async function PageTemplates() {
  const l = await langue();
  const { templates } = contenuDe(l);
  const { FORMATS_TEMPLATE, PHASE_IDS, PHASES_RESUME, TYPES_TEMPLATE } = referentiels(l);
  const elements: ElementBibliotheque[] = templates.map((t) => ({
    href: `/templates/${t.id}`,
    titre: t.titre,
    resume: t.resume,
    groupe: t.phase,
    pastilles: [
      { nom: TYPES_TEMPLATE[t.type] ?? t.type },
      { nom: t.effort },
      ...(t.traduit ? [] : [{ nom: "In French" }]),
    ],
    valeurs: { phase: [t.phase], type: [t.type], format: [t.format] },
    motsCles: t.tags.join(" "),
  }));

  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Bibliothèque", "Library")}
        titre={tr(l, "Templates et livrables", "Templates and deliverables")}
        chapo={tr(
          l,
          "Chaque template réunit le document vierge, prêt à copier, un exemple entièrement rempli sur le cas fil rouge, et son mode d'emploi. Avec une mission active, les templates sont pré-remplis à son nom.",
          "Each template brings together the blank document, ready to copy, an example fully filled in on the running case, and its instructions. With an active mission, templates are pre-filled with its details.",
        )}
      />
      <Bibliotheque
        elements={elements}
        placeholder={tr(l, "Filtrer les templates…", "Filter templates…")}
        groupes={[
          ...PHASE_IDS.map((p) => ({
            valeur: p as string,
            nom: `${PHASES_RESUME[p].numero}. ${PHASES_RESUME[p].nom}`,
            description: PHASES_RESUME[p].promesse,
          })),
          {
            valeur: "transverse",
            nom: tr(l, "Transverses", "Cross-cutting"),
            description: tr(l, "Utiles tout au long de la mission.", "Useful throughout the mission."),
          },
        ]}
        filtres={[
          {
            cle: "type",
            nom: tr(l, "Type", "Type"),
            options: Object.entries(TYPES_TEMPLATE).map(([valeur, nom]) => ({ valeur, nom })),
          },
          {
            cle: "format",
            nom: tr(l, "Format", "Format"),
            options: Object.entries(FORMATS_TEMPLATE).map(([valeur, nom]) => ({ valeur, nom })),
          },
        ]}
      />
    </>
  );
}
