import type { Metadata } from "next";
import { EncadreUsage, LegendeNiveaux, TableReferentiels } from "@/components/standards/EncadresStandards";
import { ReferentielStandards } from "@/components/standards/ReferentielStandards";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return { title: tr(l, "Standards d'ingénierie", "Engineering standards") };
}

export default async function PageStandards() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Référentiel", "Reference")}
        titre={tr(l, "Standards d'ingénierie", "Engineering standards")}
        chapo={tr(
          l,
          "Les règles techniques qu'un pair doit pouvoir constater dans tout système livré par un FDE, en dix domaines. Obligatoire : non négociable chez un grand compte, tout écart est tracé et arbitré. Recommandé : attendu par défaut, l'écart se justifie par écrit. Contextuel : s'applique quand la condition écrite est remplie. Consultez-les en conception ; passez en mode revue pour évaluer un système à un jalon et exporter les écarts.",
          "The technical rules a peer must be able to verify in any system delivered by an FDE, across ten domains. Mandatory: non-negotiable at a large account; any gap is logged and decided. Recommended: expected by default; a gap is justified in writing. Contextual: applies when the written condition is met. Consult them during design; switch to review mode to assess a system at a gate and export the gaps.",
        )}
      />
      <div className="flex flex-col gap-10">
        <LegendeNiveaux />
        <EncadreUsage />
        <ReferentielStandards />
        <TableReferentiels />
      </div>
    </>
  );
}
