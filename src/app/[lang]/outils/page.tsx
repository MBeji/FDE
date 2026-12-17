import type { Metadata } from "next";
import Link from "@/components/Lien";
import { ArrowRight } from "lucide-react";
import { EnTetePage, Pastille } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { ICONES_OUTILS } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Ateliers", "Tools") };
}

export default async function PageOutils() {
  const l = await langue();
  const { OUTILS, PHASES_RESUME } = referentiels(l);
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Ateliers", "Tools")}
        titre={tr(l, "Des outils qui produisent un livrable", "Tools that produce a deliverable")}
        chapo={tr(
          l,
          "Chaque atelier outille un moment précis de la mission et se termine par un résultat exportable en Markdown, enregistrable dans votre mission. Votre travail en cours est conservé sur ce poste.",
          "Each tool supports a specific moment of the mission and ends with a result you can export as Markdown and save to your mission. Your work in progress is kept on this device.",
        )}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {OUTILS.map((o) => {
          const Icone = ICONES_OUTILS[o.id];
          return (
            <Link
              key={o.id}
              href={`/outils/${o.id}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-pop"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-surface-2 text-ink-2 group-hover:bg-accent-soft group-hover:text-accent">
                  <Icone className="size-5" aria-hidden />
                </span>
                <span className="text-[1.1rem] font-semibold text-ink">{o.nom}</span>
                <ArrowRight className="ml-auto size-4 text-ink-3 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">{o.resume}</span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {o.phases.map((p) => (
                  <Pastille key={p}>
                    {PHASES_RESUME[p].numero}. {PHASES_RESUME[p].nom}
                  </Pastille>
                ))}
                <Pastille>{o.duree}</Pastille>
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
