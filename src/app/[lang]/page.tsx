import Link from "@/components/Lien";
import { ArrowRight } from "lucide-react";
import { ResumeMission } from "@/components/missions/ResumeMission";
import { CarteParcours } from "@/components/Parcours";
import { BlocSituations } from "@/components/situations/BlocSituations";
import { CarteLien, Pastille, TitreSection, classesBouton } from "@/components/ui";
import { casUsage } from "@/data/i18n/cas-usage";
import { referentiels } from "@/data/i18n/referentiels";
import { standards } from "@/data/i18n/standards";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";
import { definitionsPhasesDe, formatsMissionDe } from "@/lib/definitions";
import type { FormatMissionId } from "@/lib/missions-modele";
import { ICONES_OUTILS } from "@/lib/navigation";

function metier(l: Langue) {
  return [
    {
      href: "/metier",
      titre: tr(l, "Rôle et charte FDE", "FDE role and charter"),
      resume: tr(
        l,
        "Le rôle face aux autres métiers, les douze engagements de la charte, les règles du pool et dix fiches réflexes pour les situations délicates.",
        "The role compared with other jobs, the twelve commitments of the charter, the pool rules and ten playbook cards for tricky situations.",
      ),
      etiquette: tr(l, "Posture", "Stance"),
    },
    {
      href: "/onboarding",
      titre: tr(l, "Parcours d'onboarding", "Onboarding path"),
      resume: tr(
        l,
        "Cinq étapes, de la découverte du métier à la première mission en autonomie, avec exercices, plan 30/60/90 et mentorat.",
        "Five steps, from discovering the role to a first mission on your own, with exercises, a 30/60/90 plan and mentoring.",
      ),
      etiquette: tr(l, "Intégration", "Induction"),
    },
    {
      href: "/competences",
      titre: tr(l, "Référentiel de compétences", "Skills matrix"),
      resume: tr(
        l,
        "Dix-huit compétences sur quatre niveaux, une auto-évaluation et une grille de préparation à l'intervention chez un client.",
        "Eighteen skills on four levels, a self-assessment and a readiness grid for working on site with a client.",
      ),
      etiquette: tr(l, "Progression", "Progression"),
    },
    {
      href: "/standards",
      titre: tr(l, "Standards d'ingénierie", "Engineering standards"),
      resume: tr(
        l,
        "Ce qui est obligatoire, recommandé ou contextuel sur dix domaines, utilisable comme grille de revue avant chaque jalon technique.",
        "What is mandatory, recommended or contextual across ten domains, usable as a review grid before each technical gate.",
      ),
      etiquette: tr(l, "Exigence", "Requirements"),
    },
  ];
}

function demarrer(l: Langue) {
  return [
    {
      href: "/guides/cas-fil-rouge",
      repli: "Cas fil rouge : la mission Voxalis",
      etiquette: tr(l, "À lire en premier", "Read first"),
    },
    { href: "/guides/posture-fde", repli: "La posture du FDE", etiquette: tr(l, "Le métier", "The role") },
    {
      href: "/guides/premiers-jours",
      repli: "Réussir les dix premiers jours",
      etiquette: tr(l, "En mission", "On a mission"),
    },
    {
      href: "/frameworks/faut-il-un-agent",
      repli: "Faut-il un agent ?",
      etiquette: tr(l, "Le réflexe", "The reflex"),
    },
  ];
}

export default async function Accueil() {
  const l = await langue();
  const { getFramework, getGuide, statistiques } = contenuDe(l);
  const { OUTILS, PHASES_RESUME } = referentiels(l);
  const { TOUS_LES_STANDARDS } = standards(l);
  const formats = formatsMissionDe(l);
  const nomsFormats = Object.fromEntries(
    (Object.keys(formats) as FormatMissionId[]).map((id) => [id, formats[id].nom]),
  ) as Record<FormatMissionId, string>;
  const bibliotheque = [
    {
      href: "/frameworks",
      nom: "Frameworks",
      nombre: statistiques.frameworks,
      texte: tr(l, "Du problème à l'agent en production", "From the problem to the agent in production"),
    },
    {
      href: "/templates",
      nom: "Templates",
      nombre: statistiques.templates,
      texte: tr(l, "Vierges et remplis sur le cas fil rouge", "Blank and filled in on the running case"),
    },
    {
      href: "/guides",
      nom: tr(l, "Guides pratiques", "Practical guides"),
      nombre: statistiques.guides,
      texte: tr(l, "Les gestes du métier, pas à pas", "The moves of the job, step by step"),
    },
    {
      href: "/cas-usage",
      nom: tr(l, "Cas d'usage", "Use cases"),
      nombre: casUsage(l).casUsage.length,
      texte: tr(l, "Par secteur et par fonction", "By sector and by function"),
    },
    {
      href: "/savoir",
      nom: tr(l, "Fiches de savoir", "Field knowledge"),
      nombre: statistiques.savoir,
      texte: tr(l, "Patterns, anti-patterns, REX", "Patterns, anti-patterns, lessons learned"),
    },
    {
      href: "/standards",
      nom: tr(l, "Standards d'ingénierie", "Engineering standards"),
      nombre: TOUS_LES_STANDARDS.length,
      texte: tr(l, "Obligatoires, recommandés, contextuels", "Mandatory, recommended, contextual"),
    },
    {
      href: "/skills",
      nom: tr(l, "Skills IA", "AI skills"),
      nombre: statistiques.skills,
      texte: tr(l, "De l'avant-vente à l'exploitation, pour les agents", "From pre-sales to operations, for agents"),
    },
    {
      href: "/skills/workflows",
      nom: tr(l, "Workflows agentiques", "Agentic workflows"),
      nombre: statistiques.workflows,
      texte: tr(l, "Des skills enchaînés, contrôles humains compris", "Chained skills, human checks included"),
    },
  ];

  return (
    <>
      <section className="mb-10">
        <p className="surtitre mb-3">
          {tr(l, "L'environnement de travail des Forward Deployed Engineers", "The workspace of Forward Deployed Engineers")}
        </p>
        <h1 className="titre-editorial max-w-4xl text-[2.3rem] leading-[1.08] text-balance text-ink sm:text-[3.2rem]">
          {tr(
            l,
            "Du problème métier à l'organisation qui opère ses propres agents.",
            "From the business problem to an organisation that runs its own agents.",
          )}
        </h1>
        <p className="mt-5 max-w-3xl text-[1.08rem] leading-relaxed text-pretty text-ink-2">
          {tr(
            l,
            "Une méthode en huit phases, les frameworks et les livrables de chaque étape, des ateliers pour produire, un espace pour piloter votre mission et un copilote qui connaît tout cela.",
            "An eight-phase method, the frameworks and deliverables for each step, tools to produce them, a space to steer your mission and a copilot that knows all of it.",
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link href="/methode" className={classesBouton("primaire")}>
            {tr(l, "Découvrir la méthode", "Discover the method")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/guides/cas-fil-rouge" className={classesBouton("secondaire")}>
            {tr(l, "Lire le cas fil rouge", "Read the running case")}
          </Link>
        </div>
      </section>

      <ResumeMission definitions={definitionsPhasesDe(l)} nomsFormats={nomsFormats} />

      <div className="mt-4">
        <BlocSituations />
      </div>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Le métier FDE", "The FDE role")}
          description={tr(
            l,
            "Ce qu'est le rôle, ce à quoi chacun s'engage, comment on y entre et comment on y progresse.",
            "What the role is, what everyone commits to, how you get into it and how you progress.",
          )}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metier(l).map((m) => (
            <CarteLien key={m.href} href={m.href} titre={m.titre} resume={m.resume} entete={<Pastille>{m.etiquette}</Pastille>} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Le Parcours AI-Native", "The AI-Native Journey")}
          description={tr(
            l,
            "Chaque phase a ses activités, ses livrables et un jalon avec critères de passage et signaux d'arrêt.",
            "Each phase has its activities, its deliverables and a gate with gate criteria and stop signals.",
          )}
          action={{ href: "/methode", nom: tr(l, "Toute la méthode", "The whole method") }}
        />
        <CarteParcours compact />
      </section>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Par où commencer", "Where to start")}
          description={tr(
            l,
            "Quatre lectures pour être opérationnel dès la première semaine.",
            "Four reads to be up and running from the first week.",
          )}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {demarrer(l).map((d) => {
            const id = d.href.split("/").pop()!;
            const doc = d.href.startsWith("/guides") ? getGuide(id) : getFramework(id);
            return (
              <CarteLien
                key={d.href}
                href={d.href}
                titre={doc?.titre ?? d.repli}
                resume={doc?.resume}
                entete={<Pastille ton="accent">{d.etiquette}</Pastille>}
              />
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "Ateliers", "Tools")}
          description={tr(
            l,
            "Des outils qui produisent un résultat exploitable, enregistrable dans votre mission.",
            "Tools that produce a usable result you can save to your mission.",
          )}
          action={{ href: "/outils", nom: tr(l, "Tous les ateliers", "All tools") }}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OUTILS.map((o) => {
            const Icone = ICONES_OUTILS[o.id];
            return (
              <Link
                key={o.id}
                href={`/outils/${o.id}`}
                className="group flex gap-3.5 rounded-xl border border-line bg-surface p-4 shadow-card transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-pop"
              >
                <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-surface-2 text-ink-2 group-hover:bg-accent-soft group-hover:text-accent">
                  <Icone className="size-[1.1rem]" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-semibold text-ink">{o.nom}</span>
                  <span className="mt-1 block text-[0.84rem] leading-relaxed text-ink-2">{o.resume}</span>
                  <span className="mt-2 block text-[0.72rem] text-ink-3">
                    {o.phases.map((p) => PHASES_RESUME[p].nom).join(" · ")} · {o.duree}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <TitreSection
          titre={tr(l, "La bibliothèque", "The library")}
          description={tr(
            l,
            "Tout le contenu est versionné et s'enrichit par pull request à chaque mission.",
            "All content is versioned and grows through pull requests on every mission.",
          )}
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {bibliotheque.map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong"
            >
              <span className="block text-[1.9rem] leading-none font-semibold tracking-tight text-ink">
                {b.nombre}
              </span>
              <span className="mt-2 block text-[0.85rem] font-medium text-ink">{b.nom}</span>
              <span className="mt-0.5 block text-[0.75rem] leading-snug text-ink-3">{b.texte}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
