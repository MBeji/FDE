import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisTraduction } from "@/components/AvisTraduction";
import { BoutonCopilote } from "@/components/copilote/BoutonCopilote";
import { BlocRail, LiensPhases, ListeLiens, MiseEnPageDocument, Sommaire } from "@/components/Document";
import { Markdown } from "@/components/Markdown";
import { EnTetePage, Pastille } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, guides, resoudre } from "@/lib/content";

export function generateStaticParams() {
  return guides.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[id]">): Promise<Metadata> {
  const g = contenuDe(await langue()).getGuide((await params).id);
  return g ? { title: g.titre, description: g.resume } : {};
}

export default async function PageGuide({ params }: PageProps<"/[lang]/guides/[id]">) {
  const l = await langue();
  const { getFramework, getGuide, getTemplate } = contenuDe(l);
  const { NIVEAUX, PHASE_IDS } = referentiels(l);
  const g = getGuide((await params).id);
  if (!g) notFound();

  const frameworksLies = resoudre(g.frameworks, getFramework);
  const templatesLies = resoudre(g.templates, getTemplate);

  return (
    <MiseEnPageDocument
      rail={
        <>
          <BoutonCopilote
            brouillon={tr(
              l,
              `À partir du guide « ${g.titre} », aide-moi à préparer `,
              `Using the “${g.titre}” guide, help me prepare `,
            )}
            className="self-start"
          />
          <Sommaire titres={g.titres} />
          {g.phases.length < PHASE_IDS.length && (
            <BlocRail titre={tr(l, "Phases", "Phases")}>
              <LiensPhases phases={g.phases} />
            </BlocRail>
          )}
          {templatesLies.length > 0 && (
            <BlocRail titre={tr(l, "Templates à utiliser", "Templates to use")}>
              <ListeLiens section="templates" elements={templatesLies} />
            </BlocRail>
          )}
          {frameworksLies.length > 0 && (
            <BlocRail titre={tr(l, "Frameworks mobilisés", "Frameworks used")}>
              <ListeLiens section="frameworks" elements={frameworksLies} />
            </BlocRail>
          )}
        </>
      }
    >
      {!g.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[{ href: "/guides", nom: tr(l, "Guides pratiques", "Practical guides") }]}
        surtitre={tr(l, "Guide pratique", "Practical guide")}
        titre={g.titre}
        chapo={g.resume}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Pastille>
            {g.duree} {tr(l, "de lecture", "read")}
          </Pastille>
          <Pastille>{NIVEAUX[g.niveau]}</Pastille>
        </div>
      </EnTetePage>
      <Markdown>{g.corps}</Markdown>
    </MiseEnPageDocument>
  );
}
