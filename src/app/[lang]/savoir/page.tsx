import type { Metadata } from "next";
import Link from "@/components/Lien";
import { GitPullRequestArrow } from "lucide-react";
import { Bibliotheque, type ElementBibliotheque } from "@/components/Bibliotheque";
import { EnTetePage } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Savoir terrain", "Field knowledge") };
}

export default async function PageSavoir() {
  const l = await langue();
  const { savoir } = contenuDe(l);
  const { PHASE_IDS, PHASES_RESUME, TYPES_SAVOIR } = referentiels(l);
  const elements: ElementBibliotheque[] = savoir.map((s) => ({
    href: `/savoir/${s.id}`,
    titre: s.titre,
    resume: s.resume,
    groupe: s.type,
    pastilles: [
      ...(s.secteur ? [{ nom: s.secteur }] : []),
      ...s.phases.slice(0, 3).map((p) => ({ nom: PHASES_RESUME[p].nom })),
      ...(s.traduit ? [] : [{ nom: "In French" }]),
    ],
    valeurs: { phase: s.phases, type: [s.type] },
    motsCles: `${s.tags.join(" ")} ${s.secteur}`,
  }));

  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Capitalisation", "Capitalisation")}
        titre={tr(l, "Savoir terrain", "Field knowledge")}
        chapo={tr(
          l,
          "Ce que les missions nous ont appris : les pratiques qui marchent, les pièges dans lesquels on retombe, et les retours d'expérience. Cette bibliothèque grandit à chaque mission.",
          "What missions have taught us: the practices that work, the traps we keep falling into, and lessons learned. This library grows with every mission.",
        )}
      />
      <div className="mb-8 flex flex-col gap-3 rounded-xl border border-accent-line bg-accent-soft p-4 sm:flex-row sm:items-center">
        <GitPullRequestArrow className="size-5 flex-none text-accent" aria-hidden />
        {l === "en" ? (
          <p className="flex-1 text-[0.9rem] leading-relaxed text-ink">
            <strong className="font-semibold">Contribute.</strong> A field knowledge sheet is a Markdown
            file in <code className="rounded bg-surface px-1 py-px font-mono text-[0.8rem]">content/savoir</code>,
            proposed by pull request and reviewed by a peer. Your mission log prepares the draft for you.
          </p>
        ) : (
          <p className="flex-1 text-[0.9rem] leading-relaxed text-ink">
            <strong className="font-semibold">Contribuer.</strong> Une fiche de savoir est un fichier
            Markdown dans <code className="rounded bg-surface px-1 py-px font-mono text-[0.8rem]">content/savoir</code>,
            proposé par pull request et relu par un pair. Le journal de votre mission prépare le
            brouillon pour vous.
          </p>
        )}
        <Link
          href="/guides/capitaliser"
          className="flex-none text-[0.85rem] font-medium text-accent hover:underline"
        >
          {tr(l, "Lire le guide", "Read the guide")}
        </Link>
      </div>
      <Bibliotheque
        elements={elements}
        placeholder={tr(l, "Filtrer le savoir terrain…", "Filter field knowledge…")}
        groupes={Object.entries(TYPES_SAVOIR).map(([valeur, t]) => ({
          valeur,
          nom: t.pluriel,
          description: t.description,
        }))}
        filtres={[
          {
            cle: "phase",
            nom: tr(l, "Phase", "Phase"),
            options: PHASE_IDS.map((p) => ({
              valeur: p,
              nom: `${PHASES_RESUME[p].numero}. ${PHASES_RESUME[p].nom}`,
            })),
          },
        ]}
      />
    </>
  );
}
