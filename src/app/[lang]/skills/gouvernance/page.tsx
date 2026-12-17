import type { Metadata } from "next";
import Link from "@/components/Lien";
import type { ReactNode } from "react";
import { ArrowRight, Check, GitPullRequest, Minus } from "lucide-react";
import { PastilleStatut } from "@/components/skills/commun";
import { EnTetePage } from "@/components/ui";
import { skills as donneesSkills } from "@/data/i18n/skills";
import type { NiveauDroit } from "@/data/skills";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, type StatutSkill, type TaxonomieSkills } from "@/lib/content";
import { libellesSkills } from "@/lib/skills";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Gouvernance des skills", "Skills governance"),
    description: tr(
      l,
      "Comment la bibliothèque de skills IA est tenue : classification, cycle de vie d'un skill, rôles et droits, règles de version, circuit de publication et accès des agents.",
      "How the AI skills library is run: classification, a skill's lifecycle, roles and rights, versioning rules, publication circuit and agent access.",
    ),
  };
}

type IdSection = "etat" | "format" | "cycle" | "versions" | "droits" | "acces";

const sectionsDe = (l: Langue): { id: IdSection; titre: string; resume: string }[] => [
  {
    id: "etat",
    titre: tr(l, "État du patrimoine", "State of the library"),
    resume: tr(l, "Ce que contient la bibliothèque aujourd'hui", "What the library holds today"),
  },
  {
    id: "format",
    titre: tr(l, "Un skill, un fichier", "One skill, one file"),
    resume: tr(l, "Format et classification", "Format and classification"),
  },
  {
    id: "cycle",
    titre: tr(l, "Cycle de vie d'un skill", "A skill's lifecycle"),
    resume: tr(l, "Statuts et circuit de publication", "Statuses and publication circuit"),
  },
  {
    id: "versions",
    titre: tr(l, "Versions et historique", "Versions and history"),
    resume: tr(l, "Ce qui change, ce que cela engage", "What changes, what it commits to"),
  },
  { id: "droits", titre: tr(l, "Rôles et droits", "Roles and rights"), resume: tr(l, "Qui peut quoi", "Who can do what") },
  {
    id: "acces",
    titre: tr(l, "Accès des agents", "Agent access"),
    resume: tr(l, "Découvrir, charger, mobiliser", "Discover, load, use"),
  },
];

function Section({
  id,
  numero,
  surtitre,
  titre,
  description,
  children,
}: {
  id: IdSection;
  numero: number;
  surtitre: string;
  titre: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`titre-${id}`} className="min-w-0 scroll-mt-24 border-t border-line pt-10">
      <p className="surtitre mb-2">
        {numero} · {surtitre}
      </p>
      <h2 id={`titre-${id}`} className="text-[1.25rem] leading-snug font-semibold tracking-tight text-ink">
        {titre}
      </h2>
      {description && <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Chiffre({ valeur, libelle, detail }: { valeur: number | string; libelle: string; detail?: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4 shadow-card">
      <p className="text-[1.9rem] leading-none font-semibold tracking-tight text-ink tabular-nums">{valeur}</p>
      <p className="mt-2 text-[0.85rem] font-medium text-ink">{libelle}</p>
      {detail && <p className="mt-0.5 text-[0.75rem] leading-snug text-ink-3">{detail}</p>}
    </div>
  );
}

function CelluleDroit({ niveau, LIBELLES_DROIT }: { niveau: NiveauDroit; LIBELLES_DROIT: Record<NiveauDroit, string> }) {
  if (niveau === "non") {
    return (
      <span className="inline-flex items-center text-ink-3">
        <Minus className="size-3.5" aria-hidden />
        <span className="sr-only">{LIBELLES_DROIT.non}</span>
      </span>
    );
  }
  if (niveau === "pr") {
    return (
      <span className="inline-flex items-center gap-1 text-[0.78rem] font-medium whitespace-nowrap text-accent-strong">
        <GitPullRequest className="size-3.5" aria-hidden />
        {LIBELLES_DROIT.pr}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center text-good-ink">
      <Check className="size-4" aria-hidden />
      <span className="sr-only">{LIBELLES_DROIT.oui}</span>
    </span>
  );
}

const classificationDe = (l: Langue): { axe: string; champ: string; liste: keyof TaxonomieSkills; note: string }[] => [
  {
    axe: tr(l, "Phase du projet", "Project phase"),
    champ: "etape, sous-processus",
    liste: "etapes",
    note: tr(l, "L'étape du cycle de vie fixe le dossier du skill.", "The lifecycle stage sets the skill's folder."),
  },
  { axe: tr(l, "Rôle", "Role"), champ: "role", liste: "roles", note: tr(l, "Qui porte l'activité dans le binôme.", "Who carries the activity in the pair.") },
  {
    axe: tr(l, "Domaine métier", "Business domain"),
    champ: "domaine",
    liste: "domaines",
    note: tr(l, "La discipline dont relève le savoir-faire.", "The discipline the know-how belongs to."),
  },
  {
    axe: tr(l, "Technologie", "Technology"),
    champ: "technologies",
    liste: "technologies",
    note: tr(l, "Vide quand le skill ne dépend d'aucune.", "Empty when the skill depends on none."),
  },
  {
    axe: tr(l, "Cas d'usage", "Use case"),
    champ: "cas-usage",
    liste: "casUsage",
    note: tr(l, "Les types de solution auxquels le skill s'applique.", "The types of solution the skill applies to."),
  },
];

export default async function PageGouvernanceSkills() {
  const l = await langue();
  const { skills, workflows } = contenuDe(l);
  const { ACCES_AGENTS, CIRCUIT, DROITS, LIBELLES_DROIT, ORDRE_ROLES, OUTILS_MCP, ROLES_GOUVERNANCE, VERSIONS } =
    donneesSkills(l);
  const { taxonomie, sectionsSkill } = libellesSkills(l);
  const SECTIONS = sectionsDe(l);
  const CLASSIFICATION = classificationDe(l);
  const surtitre = (numero: number) => SECTIONS[numero - 1].titre;
  const { statuts, proprietaires, diffusions, etapes, revisionMois } = taxonomie;
  const compter = (statut: string) => skills.filter((s) => s.statut === statut).length;
  const aReviser = skills.filter((s) => s.aReviser && s.statut === "publie");
  const sousProcessus = etapes.reduce((n, e) => n + e.sousProcessus.length, 0);

  return (
    <>
      <EnTetePage
        fil={[{ href: "/skills", nom: tr(l, "Skills IA", "AI skills") }]}
        surtitre={tr(l, "Assets IA", "AI assets")}
        titre={tr(l, "Gouvernance de la bibliothèque de skills", "Governance of the skills library")}
        chapo={tr(
          l,
          "Un skill engage le pool : des agents l'exécuteront chez des clients. La bibliothèque se gère donc comme du code, dans le dépôt : chaque skill est classé, versionné, relu par un propriétaire avant publication, et révisé à échéance. C'est un cadre proposé, à ajuster par la direction du pool.",
          "A skill commits the pool: agents will execute it at clients' sites. So the library is managed like code, in the repository: each skill is classified, versioned, reviewed by an owner before publication, and revised when due. This is a proposed framework, to be adjusted by the pool's management.",
        )}
      />

      <nav aria-label={tr(l, "Sommaire de la page", "On this page")} className="hors-impression mb-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="flex gap-3 rounded-lg border border-line bg-surface px-3.5 py-2.5 hover:border-line-strong"
          >
            <span className="text-[0.8rem] font-semibold text-ink-3 tabular-nums">{i + 1}</span>
            <span>
              <span className="block text-[0.88rem] font-medium text-ink">{s.titre}</span>
              <span className="block text-[0.76rem] text-ink-3">{s.resume}</span>
            </span>
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-12">
        <Section
          id="etat"
          numero={1}
          surtitre={surtitre(1)}
          titre={tr(l, "Ce que contient la bibliothèque aujourd'hui", "What the library holds today")}
          description={tr(
            l,
            "Ces chiffres sont calculés à chaque déploiement, à partir des fichiers du dépôt.",
            "These figures are computed at every deployment, from the repository files.",
          )}
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Chiffre
              valeur={compter("publie")}
              libelle={tr(l, "Skills publiés", "Published skills")}
              detail={tr(l, "Servis aux agents", "Served to agents")}
            />
            <Chiffre
              valeur={compter("brouillon") + compter("en-revue")}
              libelle={tr(l, "En préparation", "In preparation")}
              detail={tr(l, "Brouillons et skills en revue", "Drafts and skills in review")}
            />
            <Chiffre
              valeur={aReviser.length}
              libelle={tr(l, "À réviser", "Due for review")}
              detail={tr(
                l,
                `Publiés depuis plus de ${revisionMois} mois sans révision`,
                `Published more than ${revisionMois} months ago without revision`,
              )}
            />
            <Chiffre
              valeur={workflows.length}
              libelle={tr(l, "Workflows", "Workflows")}
              detail={tr(l, `${sousProcessus} sous-processus couverts`, `${sousProcessus} sub-processes covered`)}
            />
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="defilement-fin relative overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-[0.86rem]">
                <thead>
                  <tr className="border-b border-line bg-surface-2 text-[0.72rem] tracking-wide text-ink-3 uppercase">
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Propriétaire", "Owner")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Répond de", "Answers for")}</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-semibold">Skills</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-semibold">{tr(l, "À réviser", "Due for review")}</th>
                  </tr>
                </thead>
                <tbody>
                  {proprietaires.map((p) => {
                    const siens = skills.filter((s) => s.proprietaire === p.id);
                    return (
                      <tr key={p.id} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-4 py-2.5 font-medium whitespace-nowrap text-ink">{p.nom}</th>
                        <td className="px-4 py-2.5 text-ink-2">{p.resume}</td>
                        <td className="px-4 py-2.5 text-right text-ink tabular-nums">{siens.length}</td>
                        <td className="px-4 py-2.5 text-right text-ink tabular-nums">{siens.filter((s) => s.aReviser).length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          {aReviser.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {aReviser.map((s) => (
                <li key={s.id}>
                  <Link href={`/skills/${s.id}`} className="rounded-md border border-warning/40 bg-warning-soft px-2 py-0.5 text-[0.78rem] text-ink hover:border-warning">
                    {s.titre}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section
          id="format"
          numero={2}
          surtitre={surtitre(2)}
          titre={tr(l, "Un skill, un dossier, un fichier SKILL.md", "One skill, one folder, one SKILL.md file")}
          description={tr(
            l,
            "Les skills suivent le standard ouvert Agent Skills : un nom, une description qui dit quand l'utiliser, un corps que l'agent charge quand il en a besoin. Tout ce qui sert à classer et à gouverner vit sous « metadata », pour que le fichier reste chargeable par tout environnement compatible.",
            "Skills follow the open Agent Skills standard: a name, a description that says when to use it, a body the agent loads when it needs it. Everything used for classification and governance lives under “metadata”, so the file stays loadable by any compatible environment.",
          )}
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-line bg-surface p-5 shadow-card">
              <h3 className="text-[0.98rem] font-semibold text-ink">
                {tr(l, "Huit sections, toujours les mêmes", "Eight sections, always the same")}
              </h3>
              <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-2">
                {tr(
                  l,
                  "Un agent qui a lu un skill sait lire tous les autres. La validation refuse un skill dont une section manque ou change de place.",
                  "An agent that has read one skill can read all the others. Validation rejects a skill with a section missing or out of place.",
                )}
              </p>
              <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                {sectionsSkill.map((s, i) => (
                  <li key={s} className="flex gap-2 text-[0.86rem] text-ink">
                    <span className="w-4 flex-none font-semibold text-ink-3 tabular-nums">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0 rounded-xl border border-line bg-surface p-5 shadow-card">
              <h3 className="text-[0.98rem] font-semibold text-ink">{tr(l, "Une arborescence par étape", "One tree per stage")}</h3>
              <pre className="defilement-fin mt-3 overflow-x-auto font-mono text-[0.76rem] leading-relaxed text-ink-2">
                {`skills/
├── taxonomie.json
├── ${etapes[0].dossier}/
│   └── qualifier-opportunite/
│       ├── SKILL.md
│       └── CHANGELOG.md
├── …
├── ${etapes[etapes.length - 1].dossier}/
└── workflows/`}
              </pre>
            </div>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="defilement-fin relative overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left text-[0.86rem]">
                <caption className="sr-only">{tr(l, "Axes de classification d'un skill", "A skill's classification axes")}</caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2 text-[0.72rem] tracking-wide text-ink-3 uppercase">
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Axe", "Axis")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Champ", "Field")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Valeurs", "Values")}</th>
                  </tr>
                </thead>
                <tbody>
                  {CLASSIFICATION.map((c) => (
                    <tr key={c.axe} className="border-b border-line align-top last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-medium whitespace-nowrap text-ink">
                        {c.axe}
                        <span className="mt-0.5 block max-w-[14rem] text-[0.76rem] font-normal whitespace-normal text-ink-3">{c.note}</span>
                      </th>
                      <td className="px-4 py-3 font-mono text-[0.76rem] text-ink-2">{c.champ}</td>
                      <td className="px-4 py-3">
                        <ul className="flex flex-wrap gap-1.5">
                          {(taxonomie[c.liste] as { id: string; nom: string }[]).map((v) => (
                            <li key={v.id} className="rounded-md border border-line bg-bg px-2 py-0.5 text-[0.78rem] text-ink-2">
                              {v.nom}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-2">
            {tr(l, "La taxonomie est un fichier du dépôt (", "The taxonomy is a repository file (")}
            <code className="font-mono text-[0.8rem]">skills/taxonomie.json</code>
            {tr(
              l,
              ") : ajouter un domaine, une technologie ou un sous-processus passe par une pull request. Chaque sous-processus doit être couvert par au moins un skill actif.",
              "): adding a domain, a technology or a sub-process goes through a pull request. Every sub-process must be covered by at least one active skill.",
            )}
          </p>
        </Section>

        <Section
          id="cycle"
          numero={3}
          surtitre={surtitre(3)}
          titre={tr(l, "Du brouillon au skill publié, puis révisé", "From draft to published skill, then revised")}
          description={tr(
            l,
            "Le circuit est celui d'une pull request. La fusion sur la branche principale vaut publication : rien n'est servi aux agents sans être passé par là.",
            "The circuit is that of a pull request. Merging into the main branch counts as publication: nothing is served to agents without going through it.",
          )}
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {statuts.map((st) => (
              <div key={st.id} className="rounded-xl border border-line bg-surface p-4 shadow-card">
                <PastilleStatut statut={st.id as StatutSkill} nom={st.nom} />
                <p className="mt-2.5 text-[0.86rem] leading-relaxed text-ink-2">{st.resume}</p>
              </div>
            ))}
          </div>
          <ol className="mt-5 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {CIRCUIT.map((c, i) => (
              <li key={c.etape} className="grid gap-x-6 gap-y-1 border-b border-line px-4 py-3.5 last:border-b-0 md:grid-cols-[13rem_1fr_16rem]">
                <p className="text-[0.9rem] font-semibold text-ink">
                  <span className="mr-2 text-ink-3 tabular-nums">{i + 1}</span>
                  {c.etape}
                  <span className="mt-0.5 block text-[0.78rem] font-normal text-ink-3">{c.qui}</span>
                </p>
                <p className="text-[0.87rem] leading-relaxed text-ink-2">{c.quoi}</p>
                <p className="text-[0.82rem] leading-snug text-ink-2">
                  <span className="font-medium text-ink">{tr(l, "Preuve : ", "Evidence: ")}</span>
                  {c.preuve}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-2">
            {tr(
              l,
              `Un skill non révisé depuis plus de ${revisionMois} mois est signalé « à réviser » sur sa page et dans le tableau ci-dessus. Le skill `,
              `A skill not revised for more than ${revisionMois} months is flagged “due for review” on its page and in the table above. The `,
            )}
            <Link href="/skills/creer-skill" className="font-medium text-accent hover:underline">
              {contenuDe(l).getSkill("creer-skill")?.titre ?? tr(l, "Créer ou faire évoluer un skill", "Create or evolve a skill")}
            </Link>
            {tr(
              l,
              " guide un FDE, ou l'agent qui l'assiste, tout au long du circuit.",
              " skill guides an FDE, or the agent assisting them, through the whole circuit.",
            )}
          </p>
        </Section>

        <Section
          id="versions"
          numero={4}
          surtitre={surtitre(4)}
          titre={tr(l, "Chaque modification monte la version et laisse une trace", "Every change bumps the version and leaves a trace")}
          description={tr(
            l,
            "Un skill porte une version SemVer. Son historique vit à côté de lui, dans CHANGELOG.md : une entrée par version, avec sa date et ce qui change. Le contrôle des versions échoue si un SKILL.md est modifié sans que sa version monte.",
            "A skill carries a SemVer version. Its history lives next to it, in CHANGELOG.md: one entry per version, with its date and what changes. The version check fails if a SKILL.md is modified without its version going up.",
          )}
        >
          <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="defilement-fin relative overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left text-[0.86rem]">
                <thead>
                  <tr className="border-b border-line bg-surface-2 text-[0.72rem] tracking-wide text-ink-3 uppercase">
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Changement", "Change")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Version", "Version")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Quand", "When")}</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Ce que cela engage", "What it commits to")}</th>
                  </tr>
                </thead>
                <tbody>
                  {VERSIONS.map((v) => (
                    <tr key={v.type} className="border-b border-line align-top last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-medium whitespace-nowrap text-ink">{v.type}</th>
                      <td className="px-4 py-3 font-mono text-[0.78rem] whitespace-nowrap text-ink-2">{v.forme}</td>
                      <td className="px-4 py-3 text-ink-2">{v.quand}</td>
                      <td className="px-4 py-3 text-ink-2">{v.consequence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-2">
            {tr(
              l,
              "L'historique de chaque skill est affiché sur sa page. L'historique fin, ligne à ligne, est celui du dépôt.",
              "Each skill's history is shown on its page. The detailed, line-by-line history is the repository's.",
            )}
          </p>
        </Section>

        <Section
          id="droits"
          numero={5}
          surtitre={surtitre(5)}
          titre={tr(l, "Lire est ouvert, écrire passe par une relecture", "Reading is open, writing goes through review")}
          description={tr(
            l,
            "Les droits d'écriture sont ceux du dépôt : personne ne modifie un skill publié sans pull request, et le propriétaire de l'étape est demandé en relecture. Les droits de lecture sont ceux du portail.",
            "Write rights are those of the repository: nobody changes a published skill without a pull request, and the stage owner is requested as reviewer. Read rights are those of the portal.",
          )}
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {ORDRE_ROLES.map((r) => (
              <div key={r} className="rounded-xl border border-line bg-surface p-4 shadow-card">
                <h3 className="text-[0.95rem] font-semibold text-ink">{ROLES_GOUVERNANCE[r].nom}</h3>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-ink-3">{ROLES_GOUVERNANCE[r].qui}</p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-2">{ROLES_GOUVERNANCE[r].responsabilite}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <div className="defilement-fin relative overflow-x-auto">
              <table className="w-full min-w-[46rem] text-left text-[0.86rem]">
                <caption className="sr-only">{tr(l, "Matrice des droits par rôle", "Rights matrix by role")}</caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2 text-[0.72rem] tracking-wide text-ink-3 uppercase">
                    <th scope="col" className="px-4 py-2.5 font-semibold">{tr(l, "Action", "Action")}</th>
                    {ORDRE_ROLES.map((r) => (
                      <th key={r} scope="col" className="px-3 py-2.5 text-center font-semibold">
                        {ROLES_GOUVERNANCE[r].nom}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DROITS.map((d) => (
                    <tr key={d.action} className="border-b border-line align-top last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-medium text-ink">
                        {d.action}
                        <span className="mt-0.5 block text-[0.78rem] font-normal text-ink-3">{d.precision}</span>
                      </th>
                      {ORDRE_ROLES.map((r) => (
                        <td key={r} className="px-3 py-3 text-center">
                          <CelluleDroit niveau={d.droits[r]} LIBELLES_DROIT={LIBELLES_DROIT} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {diffusions.map((d) => (
              <div key={d.id} className="rounded-xl border border-line bg-surface p-4 shadow-card">
                <h3 className="text-[0.92rem] font-semibold text-ink">
                  {tr(l, `Diffusion « ${d.nom.toLowerCase()} »`, `“${d.nom}” distribution`)}
                </h3>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-2">{d.resume}</p>
                <p className="mt-2 text-[0.8rem] text-ink-3">
                  {skills.filter((s) => s.diffusion === d.id).length} skills
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-2">
            {tr(
              l,
              "Le portail n'a pas de comptes individuels : il ne distingue pas les lecteurs entre eux. La diffusion est une règle de manipulation, appliquée par l'export à plat, qui peut ne retenir que les skills transférables.",
              "The portal has no individual accounts: it does not tell readers apart. Distribution is a handling rule, applied by the flat export, which can keep only the transferable skills.",
            )}
          </p>
        </Section>

        <Section
          id="acces"
          numero={6}
          surtitre={surtitre(6)}
          titre={tr(
            l,
            "Un agent découvre, charge et mobilise les skills à l'exécution",
            "An agent discovers, loads and uses skills at run time",
          )}
          description={tr(
            l,
            "Un agent ne reçoit pas toute la bibliothèque : il lit les descriptions, choisit le skill qui répond à sa tâche, charge son contenu, puis les ressources que le skill cite. C'est ce qui lui évite de réinventer la méthode à chaque projet.",
            "An agent does not receive the whole library: it reads the descriptions, picks the skill that fits its task, loads its content, then the resources the skill cites. That is what saves it from reinventing the method on every project.",
          )}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {ACCES_AGENTS.map((a) => (
              <article key={a.voie} className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-4 shadow-card">
                <h3 className="text-[0.95rem] font-semibold text-ink">{a.voie}</h3>
                <p className="mt-0.5 text-[0.82rem] text-ink-3">{a.pour}</p>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-ink-2">{a.comment}</p>
                <pre className="mt-auto pt-3 font-mono text-[0.76rem] leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-ink">
                  {a.code}
                </pre>
              </article>
            ))}
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            <p className="border-b border-line bg-surface-2 px-4 py-2.5 text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">
              {tr(l, "Outils du serveur MCP", "MCP server tools")}
            </p>
            <dl>
              {OUTILS_MCP.map((o) => (
                <div key={o.nom} className="grid gap-x-6 gap-y-0.5 border-b border-line px-4 py-2.5 last:border-b-0 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-mono text-[0.8rem] text-ink">{o.nom}</dt>
                  <dd className="text-[0.86rem] leading-snug text-ink-2">{o.role}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="mt-4 flex flex-col gap-2 rounded-xl border border-accent-line bg-accent-soft p-4">
            {tr(
              l,
              [
                "Seuls les skills et les workflows publiés sortent par ces voies.",
                "Sur un portail protégé par mot de passe, un agent présente le jeton SKILLS_JETON_AGENTS (en-tête Authorization: Bearer). Ce jeton n'ouvre que le catalogue, les SKILL.md et le serveur MCP : ni les pages, ni le copilote.",
                "Les agents lisent. Ils ne publient rien : une évolution de skill proposée par un agent passe par la pull request d'un contributeur.",
              ],
              [
                "Only published skills and workflows go out through these routes.",
                "On a password-protected portal, an agent presents the SKILLS_JETON_AGENTS token (Authorization: Bearer header). This token opens only the catalogue, the SKILL.md files and the MCP server: neither the pages nor the copilot.",
                "Agents read. They publish nothing: a skill change proposed by an agent goes through a contributor's pull request.",
              ],
            ).map((t) => (
              <li key={t} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-ink">
                <span className="mt-[0.5rem] size-1.5 flex-none rounded-full bg-series-1" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.86rem] text-ink-2">
            <Link href="/skills" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
              {tr(l, "Parcourir la bibliothèque", "Browse the library")}
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          </p>
        </Section>
      </div>
    </>
  );
}
