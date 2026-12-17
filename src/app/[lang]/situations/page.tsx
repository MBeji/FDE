import type { Metadata } from "next";
import { NavigateurSituations } from "@/components/situations/NavigateurSituations";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Par situation", "By situation"),
    description: tr(
      l,
      "Ce qu'il faut ouvrir, et dans quel ordre, selon la situation du moment : préparer une mission, réaliser un diagnostic, concevoir, transférer, partager un retour d'expérience.",
      "What to open, and in what order, depending on where you are: preparing a mission, running a diagnosis, designing, handing over, sharing lessons learned.",
    ),
  };
}

export default async function PageSituations() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Démarrer", "Get started")}
        titre={tr(l, "Que faites-vous en ce moment ?", "What are you working on right now?")}
        chapo={tr(
          l,
          "Choisissez votre situation : le portail vous dit par où commencer, dans quel ordre avancer et quelles ressources garder sous la main. Chaque étape renvoie vers la page précise qui permet d'agir.",
          "Choose your situation: the portal tells you where to start, in what order to move forward and which resources to keep to hand. Each step links to the exact page that lets you act.",
        )}
      />
      <NavigateurSituations />
    </>
  );
}
