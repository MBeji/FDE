import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisTraduction } from "@/components/AvisTraduction";
import { BlocRail, LiensPhases, ListeLiens, MiseEnPageDocument, Sommaire } from "@/components/Document";
import { Markdown } from "@/components/Markdown";
import { EnTetePage, Pastille } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, savoir } from "@/lib/content";

export function generateStaticParams() {
  return savoir.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/savoir/[id]">): Promise<Metadata> {
  const s = contenuDe(await langue()).getFicheSavoir((await params).id);
  return s ? { title: s.titre, description: s.resume } : {};
}

export default async function PageFicheSavoir({ params }: PageProps<"/[lang]/savoir/[id]">) {
  const l = await langue();
  const { getFicheSavoir, savoir } = contenuDe(l);
  const { TYPES_SAVOIR } = referentiels(l);
  const s = getFicheSavoir((await params).id);
  if (!s) notFound();

  const voisins = savoir.filter((x) => x.type === s.type && x.id !== s.id).slice(0, 6);
  const pluriel = TYPES_SAVOIR[s.type].pluriel;

  return (
    <MiseEnPageDocument
      rail={
        <>
          <Sommaire titres={s.titres} />
          {s.phases.length > 0 && (
            <BlocRail titre={tr(l, "Phases concernées", "Phases concerned")}>
              <LiensPhases phases={s.phases} />
            </BlocRail>
          )}
          {voisins.length > 0 && (
            <BlocRail
              titre={tr(l, `Autres ${pluriel.toLowerCase()}`, s.type === "rex" ? "More lessons learned" : `Other ${pluriel.toLowerCase()}`)}
            >
              <ListeLiens section="savoir" elements={voisins} />
            </BlocRail>
          )}
        </>
      }
    >
      {!s.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[{ href: "/savoir", nom: tr(l, "Savoir terrain", "Field knowledge") }]}
        surtitre={TYPES_SAVOIR[s.type].nom}
        titre={s.titre}
        chapo={s.resume}
      >
        {(s.secteur || s.date) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {s.secteur && <Pastille>{s.secteur}</Pastille>}
            {s.date && <Pastille>{s.date}</Pastille>}
          </div>
        )}
      </EnTetePage>
      <Markdown>{s.corps}</Markdown>
    </MiseEnPageDocument>
  );
}
