"use client";

import Link from "@/components/Lien";
import { ArrowRight, Circle, Plus } from "lucide-react";
import { Carte, Jauge, classesBouton } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { useLangue, useT } from "@/i18n/client";
import {
  avancementMission,
  avancementPhase,
  useMissions,
  type DefinitionPhase,
  type FormatMissionId,
} from "@/lib/missions";
import { useEstClient } from "@/lib/stockage";

export interface DefinitionPhaseAffichable extends Omit<DefinitionPhase, "activites"> {
  activites: { id: string; titre: string }[];
}

/** Bloc d'accueil : la mission active et ses prochaines actions, ou l'invitation à en créer une. */
export function ResumeMission({
  definitions,
  nomsFormats,
}: {
  definitions: DefinitionPhaseAffichable[];
  /** Nom de chaque format de mission dans la langue de la page. */
  nomsFormats: Record<FormatMissionId, string>;
}) {
  const estClient = useEstClient();
  const { active } = useMissions();
  const t = useT();
  const { PHASES_RESUME } = referentiels(useLangue());
  const pourcent = (x: number) => t(`${Math.round(x * 100)} %`, `${Math.round(x * 100)}%`);

  if (!estClient || !active) {
    return (
      <Carte className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex-1">
          <p className="surtitre mb-1.5">{t("Espace mission", "Mission space")}</p>
          <h2 className="text-[1.1rem] font-semibold text-ink">{t("Aucune mission active", "No active mission")}</h2>
          <p className="mt-1 max-w-xl text-[0.9rem] leading-relaxed text-ink-2">
            {t(
              "Créez votre mission pour suivre son avancement phase par phase, tenir le registre de valeur et le journal des décisions, et obtenir des templates pré-remplis. Tout reste sur votre poste.",
              "Create your mission to track its progress phase by phase, keep the value register and the decision log, and get pre-filled templates. Everything stays on your computer.",
            )}
          </p>
        </div>
        <Link href="/missions" className={classesBouton("primaire")}>
          <Plus className="size-4" aria-hidden />
          {t("Créer une mission", "Create a mission")}
        </Link>
      </Carte>
    );
  }

  const definition = definitions.find((d) => d.id === active.phaseCourante);
  const phase = PHASES_RESUME[active.phaseCourante];
  const global = avancementMission(active, definitions);
  const local = definition ? avancementPhase(active, definition) : null;
  const prochaines = definition?.activites.filter((a) => !active.activites[a.id]).slice(0, 3) ?? [];

  return (
    <Carte className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="surtitre mb-1.5">
          {t("Mission active", "Active mission")} · {nomsFormats[active.format]}
        </p>
        <h2 className="titre-editorial text-[1.5rem] leading-tight text-ink">{active.nom}</h2>
        <p className="mt-1 text-[0.9rem] text-ink-2">
          {active.client}
          {active.domaine && ` · ${active.domaine}`}
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Jauge valeur={global} libelle={t("Avancement de la mission", "Mission progress")} />
          <span className="flex-none text-[0.85rem] font-semibold text-ink tabular-nums">{pourcent(global)}</span>
        </div>
        <Link href="/missions/active" className={`${classesBouton("primaire")} mt-5`}>
          {t("Ouvrir la mission", "Open the mission")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <div className="border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
        <p className="text-[0.8rem] text-ink-3">
          Phase {phase.numero} · {phase.nom}
          {local && ` · ${pourcent(local.taux)}`}
        </p>
        <p className="mt-0.5 mb-3 text-[0.95rem] font-semibold text-ink">{t("Prochaines actions", "Next actions")}</p>
        {prochaines.length ? (
          <ul className="flex flex-col gap-2">
            {prochaines.map((a) => (
              <li key={a.id} className="flex gap-2.5 text-[0.88rem] leading-snug text-ink">
                <Circle className="mt-[0.2rem] size-3.5 flex-none text-ink-3" aria-hidden />
                {a.titre}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[0.88rem] text-ink-2">
            {t(
              `Toutes les activités de la phase sont faites. Vérifiez les critères du jalon ${phase.jalon.split(" ")[0]}.`,
              `All the phase's activities are done. Check the criteria for gate ${phase.jalon.split(" ")[0]}.`,
            )}
          </p>
        )}
        <Link
          href={`/methode/${active.phaseCourante}`}
          className="mt-4 inline-flex items-center gap-1 text-[0.84rem] font-medium text-accent hover:underline"
        >
          {t("Voir la méthode de la phase", "See the method for this phase")}
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </Carte>
  );
}
