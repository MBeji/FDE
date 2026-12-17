import type { Metadata } from "next";
import { AssistantContribution } from "@/components/savoir/AssistantContribution";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Contribuer au savoir terrain", "Contribute to field knowledge"),
    description: tr(
      l,
      "Rédiger une fiche de retour d'expérience, de pattern ou d'anti-pattern conforme, anonymisée et prête à être proposée par pull request.",
      "Write a lessons-learned, pattern or anti-pattern sheet that is compliant, anonymised and ready to propose by pull request.",
    ),
  };
}

export default async function PageContribuer() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        fil={[{ href: "/savoir", nom: tr(l, "Savoir terrain", "Field knowledge") }]}
        surtitre={tr(l, "Capitalisation", "Capitalisation")}
        titre={tr(l, "Contribuer au savoir terrain", "Contribute to field knowledge")}
        chapo={tr(
          l,
          "Ce qu'une mission a appris ne sert au pool que s'il est écrit, anonymisé et relu. L'assistant impose la structure attendue, vérifie l'anonymisation d'un retour d'expérience et produit le fichier prêt pour la pull request.",
          "What a mission has learned only serves the pool once it is written down, anonymised and reviewed. The assistant enforces the expected structure, checks that a lessons-learned sheet is anonymised and produces the file ready for the pull request.",
        )}
      />
      <AssistantContribution />
    </>
  );
}
