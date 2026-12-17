import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisTraduction } from "@/components/AvisTraduction";
import { BoutonCopilote } from "@/components/copilote/BoutonCopilote";
import { BlocRail, LiensPhases, ListeLiens, MiseEnPageDocument } from "@/components/Document";
import { Markdown } from "@/components/Markdown";
import { OngletsTemplate } from "@/components/OngletsTemplate";
import { EnTetePage, Pastille } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, resoudre, templates } from "@/lib/content";

export function generateStaticParams() {
  return templates.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/templates/[id]">): Promise<Metadata> {
  const t = contenuDe(await langue()).getTemplate((await params).id);
  return t ? { title: t.titre, description: t.resume } : {};
}

export default async function PageTemplate({ params }: PageProps<"/[lang]/templates/[id]">) {
  const l = await langue();
  const { getFramework, getTemplate, guides, templates } = contenuDe(l);
  const { FORMATS_TEMPLATE, TYPES_TEMPLATE } = referentiels(l);
  const t = getTemplate((await params).id);
  if (!t) notFound();

  const frameworksLies = resoudre(t.frameworks, getFramework);
  const guidesLies = guides.filter((g) => g.templates.includes(t.id));
  const memePhase = templates.filter((x) => x.phase === t.phase && x.id !== t.id);

  return (
    <MiseEnPageDocument
      rail={
        <>
          <BoutonCopilote
            brouillon={tr(
              l,
              `Rédige un premier jet du livrable « ${t.titre} » pour ma mission, à partir du template du portail. Voici les éléments dont je dispose : `,
              `Draft a first version of the “${t.titre}” deliverable for my mission, based on the portal template. Here is what I have: `,
            )}
            className="self-start"
          >
            {tr(l, "Rédiger avec le copilote", "Draft with the copilot")}
          </BoutonCopilote>
          <BlocRail titre={tr(l, "Phase", "Phase")}>
            <LiensPhases phases={[t.phase]} />
          </BlocRail>
          {frameworksLies.length > 0 && (
            <BlocRail titre={tr(l, "Frameworks mobilisés", "Frameworks used")}>
              <ListeLiens section="frameworks" elements={frameworksLies} />
            </BlocRail>
          )}
          {guidesLies.length > 0 && (
            <BlocRail titre={tr(l, "Guides pratiques", "Practical guides")}>
              <ListeLiens section="guides" elements={guidesLies} />
            </BlocRail>
          )}
          {memePhase.length > 0 && (
            <BlocRail titre={tr(l, "Dans la même phase", "In the same phase")}>
              <ListeLiens section="templates" elements={memePhase} />
            </BlocRail>
          )}
        </>
      }
    >
      {!t.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[{ href: "/templates", nom: tr(l, "Templates & livrables", "Templates & deliverables") }]}
        surtitre={TYPES_TEMPLATE[t.type]}
        titre={t.titre}
        chapo={t.resume}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Pastille>{FORMATS_TEMPLATE[t.format]}</Pastille>
          <Pastille retourLigne>
            {tr(l, "Effort : ", "Effort: ")}
            {t.effort}
          </Pastille>
        </div>
      </EnTetePage>
      <OngletsTemplate
        id={t.id}
        templateBrut={t.template}
        exempleBrut={t.exemple}
        rendus={{
          template: <Markdown>{t.template}</Markdown>,
          exemple: <Markdown>{t.exemple}</Markdown>,
          "mode-emploi": <Markdown>{t.modeEmploi}</Markdown>,
        }}
      />
    </MiseEnPageDocument>
  );
}
