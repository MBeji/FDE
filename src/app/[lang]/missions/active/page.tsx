import type { Metadata } from "next";
import { EspaceMission } from "@/components/missions/EspaceMission";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Mission active", "Active mission") };
}

export default function PageMissionActive() {
  return <EspaceMission />;
}
