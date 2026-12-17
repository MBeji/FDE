import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { OutilAgentDesigner } from "@/components/outils/OutilAgentDesigner";
import { OutilAgentOuPas } from "@/components/outils/OutilAgentOuPas";
import { OutilBusinessCase } from "@/components/outils/OutilBusinessCase";
import { OutilMaturite } from "@/components/outils/OutilMaturite";
import { OutilPriorisation } from "@/components/outils/OutilPriorisation";
import { OutilRedesign } from "@/components/outils/OutilRedesign";
import { EnTetePage, Pastille } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { OUTILS } from "@/data/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

const COMPOSANTS: Record<string, ComponentType> = {
  maturite: OutilMaturite,
  "agent-ou-pas": OutilAgentOuPas,
  priorisation: OutilPriorisation,
  "business-case": OutilBusinessCase,
  "redesign-processus": OutilRedesign,
  "agent-designer": OutilAgentDesigner,
};

export function generateStaticParams() {
  return OUTILS.filter((o) => COMPOSANTS[o.id]).map((o) => ({ outil: o.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/[outil]">): Promise<Metadata> {
  const { outil } = await params;
  const o = referentiels(await langue()).OUTILS.find((x) => x.id === outil);
  return o ? { title: o.nom, description: o.resume } : {};
}

export default async function PageOutil({ params }: PageProps<"/[lang]/outils/[outil]">) {
  const { outil } = await params;
  const l = await langue();
  const { OUTILS: OUTILS_L, PHASES_RESUME } = referentiels(l);
  const definition = OUTILS_L.find((o) => o.id === outil);
  const Composant = COMPOSANTS[outil];
  if (!definition || !Composant) notFound();

  return (
    <>
      <EnTetePage fil={[{ href: "/outils", nom: tr(l, "Ateliers", "Tools") }]} surtitre={tr(l, "Atelier", "Tool")} titre={definition.nom} chapo={definition.resume}>
        <div className="flex flex-wrap gap-1.5">
          {definition.phases.map((p) => (
            <Pastille key={p}>
              {PHASES_RESUME[p].numero}. {PHASES_RESUME[p].nom}
            </Pastille>
          ))}
          <Pastille>{definition.duree}</Pastille>
        </div>
      </EnTetePage>
      <Composant />
    </>
  );
}
