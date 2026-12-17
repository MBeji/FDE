import type { Metadata } from "next";
import { CharteFde } from "@/components/metier/CharteFde";
import { ComparatifRoles } from "@/components/metier/ComparatifRoles";
import { ReglesPool } from "@/components/metier/ReglesPool";
import { SectionRole } from "@/components/metier/SectionRole";
import { SituationsDelicates } from "@/components/metier/SituationsDelicates";
import { SommaireMetier } from "@/components/metier/SommaireMetier";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Le métier FDE", "The FDE role"),
    description: tr(
      l,
      "Le rôle du Forward Deployed Engineer, sa place parmi les autres métiers, la charte du pool, les règles de fonctionnement et dix fiches réflexes pour les situations délicates.",
      "The role of the Forward Deployed Engineer, how it sits among other jobs, the pool charter, the working rules and ten playbook cards for tricky situations.",
    ),
  };
}

export default async function PageMetier() {
  const l = await langue();
  // En anglais, les titres des guides viennent du contenu ; en français, la page garde ses libellés courts.
  const { getGuide } = contenuDe(l);
  const guides = {
    redresser: tr(l, "Redresser une mission", getGuide("redresser-mission")?.titre ?? "Redresser une mission"),
    resistances: tr(l, "Gérer les résistances", getGuide("gerer-resistances")?.titre ?? "Gérer les résistances"),
  };
  return (
    <>
      <div data-metier-masquable="">
        <EnTetePage
          surtitre={tr(l, "Le métier", "The role")}
          titre={tr(l, "Être FDE : le rôle, la charte, les règles du pool", "Being an FDE: the role, the charter, the pool rules")}
          chapo={tr(
            l,
            "Ce dont un FDE répond, ce qui le distingue des métiers qu'il côtoie, les douze engagements que prend chaque membre du pool, et les réflexes à avoir quand une mission se tend. La posture au quotidien est détaillée dans le guide dédié ; cette page en fixe le contrat.",
            "What an FDE is accountable for, what sets the role apart from the jobs it works alongside, the twelve commitments every pool member makes, and the reflexes to have when a mission gets tense. The day-to-day stance is covered in its own guide; this page sets out the contract.",
          )}
        />
        <SommaireMetier />
      </div>
      <div className="space-y-12">
        <SectionRole />
        <ComparatifRoles />
        <CharteFde />
        <ReglesPool />
        <SituationsDelicates guides={guides} />
      </div>
    </>
  );
}
