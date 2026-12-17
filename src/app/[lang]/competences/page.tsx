import type { Metadata } from "next";
import { AutoEvaluation } from "@/components/onboarding/AutoEvaluation";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Compétences", "Skills matrix"),
    description: tr(
      l,
      "Le référentiel de compétences des FDE, l'auto-évaluation, la grille de readiness client et le plan de progression.",
      "The FDE skills matrix, the self-assessment, the client readiness grid and the development plan.",
    ),
  };
}

export default async function PageCompetences() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Progression", "Development")}
        titre={tr(l, "Référentiel de compétences", "Skills matrix")}
        chapo={tr(
          l,
          "Dix-huit compétences en quatre familles, décrites sur quatre niveaux par des comportements observables. Situez-vous, voyez si vous êtes prêt à intervenir seul chez un client et obtenez un plan de progression relié aux ressources du portail.",
          "Eighteen skills in four families, described on four levels through observable behaviours. Find where you stand, see whether you are ready to work alone with a client and get a development plan linked to the portal's resources.",
        )}
      />
      <AutoEvaluation />
    </>
  );
}
