import type { Metadata } from "next";
import Link from "@/components/Lien";
import { ArrowRight, BookMarked } from "lucide-react";
import { CarteParcours } from "@/components/Parcours";
import { Carte, EnTetePage, TitreSection } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { cn } from "@/lib/cn";
import { formatsMissionDe } from "@/lib/definitions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Parcours AI-Native", "AI-Native Journey") };
}

export default async function PageMethode() {
  const l = await langue();
  const { CONVICTIONS, PHASE_IDS, PHASES_RESUME } = referentiels(l);
  const FORMATS_MISSION = formatsMissionDe(l);
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "La méthode", "The method")}
        titre={tr(l, "Le Parcours AI-Native", "The AI-Native Journey")}
        chapo={tr(
          l,
          "Huit phases pour conduire un client du problème métier à une organisation qui opère ses propres agents. Chaque phase a ses activités, ses livrables, et un jalon qui dit à quelles conditions on continue, et à quels signaux on s'arrête.",
          "Eight phases to take a client from a business problem to an organisation that runs its own agents. Each phase has its activities, its deliverables, and a gate that says on what conditions we continue, and on what signals we stop.",
        )}
      />

      <CarteParcours />

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Huit convictions", "Eight convictions")}
          description={tr(
            l,
            "Ce qui distingue notre façon de faire. Elles tranchent quand la méthode ne dit rien.",
            "What sets our way of working apart. They decide when the method is silent.",
          )}
        />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CONVICTIONS.map((c, i) => (
            <li key={c.titre}>
              <Carte className="h-full p-4">
                <p className="titre-editorial text-[1.4rem] leading-none text-ink-3">{i + 1}</p>
                <h3 className="mt-2.5 text-[0.95rem] leading-snug font-semibold text-ink">{c.titre}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-2">{c.texte}</p>
              </Carte>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Cinq formats de mission", "Five mission formats")}
          description={tr(
            l,
            "Toutes les missions ne parcourent pas les huit phases. Le format fixe celles qui sont dans le mandat.",
            "Not every mission goes through all eight phases. The format sets which ones are in the mandate.",
          )}
          action={{ href: "/missions", nom: tr(l, "Créer une mission", "Create a mission") }}
        />
        <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
          {Object.entries(FORMATS_MISSION).map(([id, f]) => (
            <div
              key={id}
              className="grid gap-x-6 gap-y-2 border-b border-line p-4 last:border-b-0 md:grid-cols-[14rem_1fr_auto] md:items-center"
            >
              <div>
                <h3 className="text-[0.95rem] font-semibold text-ink">{f.nom}</h3>
                <p className="text-[0.78rem] text-ink-3">{f.duree}</p>
              </div>
              <p className="text-[0.86rem] leading-relaxed text-ink-2">{f.description}</p>
              <ol className="flex gap-1" aria-label={`${tr(l, "Phases couvertes : ", "Phases covered: ")}${f.phases.map((p) => PHASES_RESUME[p].nom).join(", ")}`}>
                {PHASE_IDS.map((p) => {
                  const couverte = f.phases.includes(p);
                  return (
                    <li
                      key={p}
                      title={`${PHASES_RESUME[p].numero}. ${PHASES_RESUME[p].nom}`}
                      className={cn(
                        "flex size-6 items-center justify-center rounded-md text-[0.7rem] font-semibold tabular-nums",
                        couverte ? "bg-ink text-bg" : "border border-line text-ink-3",
                      )}
                    >
                      {PHASES_RESUME[p].numero}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <Link
        href="/guides/cas-fil-rouge"
        className="group mt-14 flex flex-col gap-4 rounded-2xl border border-line bg-ink p-6 text-bg sm:flex-row sm:items-center"
      >
        <BookMarked className="size-8 flex-none opacity-70" aria-hidden />
        <div className="flex-1">
          <p className="titre-editorial text-[1.35rem]">
            {tr(l, "Voir la méthode à l'œuvre : la mission Voxalis", "See the method at work: the Voxalis mission")}
          </p>
          <p className="mt-1 text-[0.9rem] leading-relaxed opacity-75">
            {tr(
              l,
              "Une mission complète racontée de bout en bout, de la reformulation du problème à la mesure de la valeur. Tous les exemples de livrables du portail en sont tirés.",
              "A complete mission told end to end, from reframing the problem to measuring the value. Every deliverable example on the portal is taken from it.",
            )}
          </p>
        </div>
        <ArrowRight className="size-5 flex-none transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </>
  );
}
