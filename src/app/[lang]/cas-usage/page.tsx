import type { Metadata } from "next";
import { NavigateurCasUsage } from "@/components/NavigateurCasUsage";
import { EnTetePage } from "@/components/ui";
import { casUsage } from "@/data/i18n/cas-usage";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return { title: tr(l, "Cas d'usage", "Use cases") };
}

export default async function PageCasUsage() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Bibliothèque", "Library")}
        titre={tr(l, "Cas d'usage par secteur", "Use cases by sector")}
        chapo={tr(
          l,
          "Un point de départ pour les ateliers d'idéation, pas un catalogue à déployer. Les notes de valeur et de faisabilité sont des ordres de grandeur typiques : recalibrez-les chez le client, puis envoyez les cas retenus dans l'atelier de priorisation.",
          "A starting point for ideation workshops, not a catalogue to deploy. Value and feasibility scores are typical orders of magnitude: recalibrate them with the client, then send the selected use cases to the prioritisation tool.",
        )}
      />
      <NavigateurCasUsage cas={casUsage(l).casUsage} />
    </>
  );
}
