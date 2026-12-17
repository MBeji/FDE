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
import { contenuDe, frameworks, minutesDeLecture, resoudre } from "@/lib/content";

export function generateStaticParams() {
  return frameworks.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/frameworks/[id]">): Promise<Metadata> {
  const f = contenuDe(await langue()).getFramework((await params).id);
  return f ? { title: f.titre, description: f.resume } : {};
}

export default async function PageFramework({ params }: PageProps<"/[lang]/frameworks/[id]">) {
  const l = await langue();
  const { getFramework, getTemplate, guides } = contenuDe(l);
  const { CATEGORIES_FRAMEWORK, NIVEAUX } = referentiels(l);
  const f = getFramework((await params).id);
  if (!f) notFound();

  const templatesLies = resoudre(f.templates, getTemplate);
  const frameworksLies = resoudre(f.lies, getFramework);
  const guidesLies = guides.filter((g) => g.frameworks.includes(f.id));

  return (
    <MiseEnPageDocument
      rail={
        <>
          <BoutonCopilote
            brouillon={tr(
              l,
              `Aide-moi à appliquer le framework « ${f.titre} » à ma mission. `,
              `Help me apply the “${f.titre}” framework to my mission. `,
            )}
            className="self-start"
          >
            {tr(l, "L'appliquer à ma mission", "Apply it to my mission")}
          </BoutonCopilote>
          <Sommaire titres={f.titres} />
          <BlocRail titre={tr(l, "Phases", "Phases")}>
            <LiensPhases phases={f.phases} />
          </BlocRail>
          {templatesLies.length > 0 && (
            <BlocRail titre={tr(l, "Templates associés", "Related templates")}>
              <ListeLiens section="templates" elements={templatesLies} />
            </BlocRail>
          )}
          {guidesLies.length > 0 && (
            <BlocRail titre={tr(l, "Guides pratiques", "Practical guides")}>
              <ListeLiens section="guides" elements={guidesLies} />
            </BlocRail>
          )}
          {frameworksLies.length > 0 && (
            <BlocRail titre={tr(l, "Frameworks connexes", "Related frameworks")}>
              <ListeLiens section="frameworks" elements={frameworksLies} />
            </BlocRail>
          )}
        </>
      }
    >
      {!f.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[{ href: "/frameworks", nom: "Frameworks" }]}
        surtitre={CATEGORIES_FRAMEWORK[f.categorie]?.nom}
        titre={f.titre}
        chapo={f.resume}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Pastille retourLigne>
            {tr(l, "Origine : ", "Origin: ")}{f.origine}
          </Pastille>
          <Pastille>{NIVEAUX[f.niveau]}</Pastille>
          <Pastille>
            {minutesDeLecture(f.mots)} {tr(l, "min de lecture", "min read")}
          </Pastille>
        </div>
      </EnTetePage>
      <Markdown>{f.corps}</Markdown>
    </MiseEnPageDocument>
  );
}
