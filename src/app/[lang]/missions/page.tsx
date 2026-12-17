import type { Metadata } from "next";
import { PortefeuilleMissions } from "@/components/missions/PortefeuilleMissions";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Mes missions", "My missions") };
}

export default async function PageMissions() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Piloter", "Steer")}
        titre={tr(l, "Mes missions", "My missions")}
        chapo={tr(
          l,
          "Chaque mission suit le Parcours AI-Native : activités, livrables, jalons, registre de valeur et journal. Les données restent dans ce navigateur ; rien n'est envoyé à un serveur, sauf ce que vous choisissez de transmettre au copilote.",
          "Each mission follows the AI-Native Journey: activities, deliverables, gates, value register and log. The data stays in this browser; nothing is sent to a server, except what you choose to pass to the copilot.",
        )}
      />
      <PortefeuilleMissions />
    </>
  );
}
