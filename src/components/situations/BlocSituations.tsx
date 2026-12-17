import Link from "@/components/Lien";
import { ArrowRight } from "lucide-react";
import { IconeSituation } from "@/components/situations/icones";
import { Carte } from "@/components/ui";
import { situations } from "@/data/i18n/situations";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

/**
 * Bloc compact des onze situations, chacune en lien vers /situations#<identifiant>.
 * Composant serveur (page d'accueil).
 */
export async function BlocSituations({ titre }: { titre?: string }) {
  const l = await langue();
  const { SITUATIONS } = situations(l);
  return (
    <Carte className="p-5">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 className="text-[1.05rem] font-semibold tracking-tight text-ink">
          {titre ?? tr(l, "Que faites-vous en ce moment ?", "What are you working on right now?")}
        </h2>
        <Link
          href="/situations"
          className="flex items-center gap-1 text-[0.85rem] font-medium text-accent hover:underline"
        >
          {tr(l, "Entrer par situation", "Start from your situation")}
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
      <ul className="grid gap-x-4 gap-y-0.5 sm:grid-cols-2 lg:grid-cols-3">
        {SITUATIONS.map((s) => (
          <li key={s.id}>
            <Link
              href={`/situations#${s.id}`}
              className="group flex items-center gap-2 rounded-md px-2 py-1.5 text-[0.9rem] text-ink-2 hover:bg-surface-2 hover:text-ink"
            >
              <IconeSituation
                id={s.id}
                className="size-4 flex-none text-ink-3 group-hover:text-accent"
              />
              <span>{s.intitule}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Carte>
  );
}
