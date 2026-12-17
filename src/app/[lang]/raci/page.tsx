import type { Metadata } from "next";
import Link from "@/components/Lien";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Cpu,
  BriefcaseBusiness,
  Info,
  MapPin,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";
import { ExportRaci } from "@/components/raci/ExportRaci";
import { CodeRaciPastille } from "@/components/raci/CodeRaci";
import { MatriceRaci, type PhaseResumee } from "@/components/raci/MatriceRaci";
import { EnTetePage } from "@/components/ui";
import { phasesDe } from "@/data/i18n/phases";
import { raciDe } from "@/data/i18n/raci";
import type { Artefact, DefinitionRole } from "@/data/raci";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "RACI Design · Build",
    description: tr(
      await langue(),
      "Qui fait quoi dans le binôme FDE Design (sur site) et FDE Build (à distance), du cadrage à la pérennisation : rôles, matrice RACI, passages de relais, rituels, conformité du travail à distance et arbitrages.",
      "Who does what in the FDE Design (on site) and FDE Build (remote) pair, from framing to sustaining: roles, RACI matrix, handoffs, rituals, remote-work compliance and arbitration.",
    ),
  };
}

const SECTIONS = [
  {
    id: "roles",
    titre: "Les deux rôles",
    resume: "Mission, présence, compétences",
    titreEn: "The two roles",
    resumeEn: "Mission, presence, skills",
  },
  {
    id: "matrice",
    titre: "Matrice RACI",
    resume: "Activités, livrables et jalons",
    titreEn: "RACI matrix",
    resumeEn: "Activities, deliverables and gates",
  },
  {
    id: "relais",
    titre: "Passages de relais",
    resume: "Artefacts, prêt et terminé",
    titreEn: "Handoffs",
    resumeEn: "Artefacts, ready and done",
  },
  {
    id: "rituels",
    titre: "Rituels du binôme",
    resume: "Synchro, écrit, démo, journal",
    titreEn: "Pair rituals",
    resumeEn: "Sync, writing, demo, log",
  },
  {
    id: "terrain",
    titre: "Éviter le téléphone arabe",
    resume: "Le Build au contact du terrain",
    titreEn: "Avoiding Chinese whispers",
    resumeEn: "Build in touch with the ground",
  },
  {
    id: "distance",
    titre: "Travail à distance",
    resume: "Accès aux données et RGPD",
    titreEn: "Remote work",
    resumeEn: "Data access and GDPR",
  },
  {
    id: "arbitrages",
    titre: "Escalade et arbitrages",
    resume: "Qui tranche, et comment",
    titreEn: "Escalation and arbitration",
    resumeEn: "Who decides, and how",
  },
] as const;

function Section({
  id,
  numero,
  titre,
  description,
  l,
  children,
}: {
  id: (typeof SECTIONS)[number]["id"];
  numero: number;
  titre: string;
  description?: ReactNode;
  l: Langue;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`titre-${id}`} className="scroll-mt-24 border-t border-line pt-10">
      <p className="surtitre mb-2">
        {numero} · {tr(l, SECTIONS[numero - 1].titre, SECTIONS[numero - 1].titreEn)}
      </p>
      <h2 id={`titre-${id}`} className="text-[1.25rem] leading-snug font-semibold tracking-tight text-ink">
        {titre}
      </h2>
      {description && <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function CarteRole({ role, l }: { role: DefinitionRole; l: Langue }) {
  const Icone = role.id === "design" ? BriefcaseBusiness : Cpu;
  const Presence = role.id === "design" ? MapPin : MonitorSmartphone;
  return (
    <article className="flex flex-col rounded-xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center gap-2">
        <Icone className="size-4 text-accent" aria-hidden />
        <h3 className="text-[1.05rem] font-semibold text-ink">{role.nom}</h3>
      </div>
      <p className="mt-0.5 text-[0.85rem] text-ink-3">{role.accroche}</p>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-ink">{role.mission}</p>
      <div className="mt-4 flex gap-2 rounded-lg bg-surface-2 p-3">
        <Presence className="mt-0.5 size-4 flex-none text-ink-2" aria-hidden />
        <p className="text-[0.86rem] leading-snug text-ink-2">
          <span className="font-semibold text-ink">{role.presence.mode}. </span>
          {role.presence.detail}
        </p>
      </div>
      <p className="mt-4 text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">{tr(l, "Responsabilités", "Responsibilities")}</p>
      <ul className="mt-1.5 space-y-1.5">
        {role.responsabilites.map((r) => (
          <li key={r} className="flex gap-2 text-[0.87rem] leading-snug text-ink">
            <CheckCircle2 className="mt-0.5 size-3.5 flex-none text-good-ink" aria-hidden />
            {r}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">
        {tr(l, "Compétences dominantes", "Core skills")} · {role.dominante.toLowerCase()}
      </p>
      <ul className="mt-1.5 flex flex-wrap gap-1.5">
        {role.competences.map((c) => (
          <li key={c} className="rounded-md border border-line bg-bg px-2 py-0.5 text-[0.78rem] text-ink-2">
            {c}
          </li>
        ))}
      </ul>
      <Link
        href={`/skills?role=${role.id}`}
        className="hors-impression mt-4 inline-flex items-center gap-1 self-start text-[0.84rem] font-medium text-accent hover:underline"
      >
        {tr(l, `Les skills IA du ${role.nom}`, `AI skills for the ${role.nom}`)}
        <ArrowRight className="size-3" aria-hidden />
      </Link>
    </article>
  );
}

function ListeArtefacts({ artefacts, l }: { artefacts: Artefact[]; l: Langue }) {
  const { getTemplate } = contenuDe(l);
  return (
    <ul className="space-y-1.5">
      {artefacts.map((a) => {
        const t = a.template ? getTemplate(a.template) : undefined;
        if (a.template && !t) throw new Error(`RACI : template inconnu « ${a.template} »`);
        return (
          <li key={a.libelle} className="text-[0.86rem] leading-snug text-ink">
            {a.libelle}
            {t && (
              <>
                {" "}
                <Link href={`/templates/${t.id}`} className="text-[0.8rem] font-medium whitespace-nowrap text-accent hover:underline">
                  Template
                  <ArrowRight className="ml-0.5 inline size-3" aria-hidden />
                </Link>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ListeCoches({ titre, elements }: { titre: string; elements: string[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5 shadow-card break-inside-avoid">
      <h3 className="text-[0.98rem] font-semibold text-ink">{titre}</h3>
      <ul className="mt-3 space-y-2">
        {elements.map((e) => (
          <li key={e} className="flex gap-2 text-[0.87rem] leading-snug text-ink">
            <span className="mt-0.5 size-3.5 flex-none rounded-sm border border-line-strong" aria-hidden />
            {e}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function PageRaci() {
  const l = await langue();
  const { phases } = phasesDe(l);
  const {
    ARBITRAGES,
    CONTRAINTES_DISTANCE,
    CONTRE_TELEPHONE_ARABE,
    DEFINITION_PRET,
    DEFINITION_TERMINE,
    ENGAGEMENTS_COMMUNS,
    ESCALADE,
    LEGENDE_RACI,
    LIGNES_RACI,
    PRINCIPE_BINOME,
    RELAIS,
    RITUELS_BINOME,
    ROLES_BINOME,
    ancrePhaseRaci,
    raciEnMarkdown,
  } = raciDe(l);
  const checklistSecurite = tr(
    l,
    "checklist sécurité et conformité",
    contenuDe(l).getTemplate("checklist-securite-conformite")?.titre ?? "checklist sécurité et conformité",
  );
  const phasesResumees: PhaseResumee[] = phases.map((p) => ({
    id: p.id,
    numero: p.numero,
    nom: p.nom,
    ancre: ancrePhaseRaci(p.id),
  }));
  const nomPhase = (id: string) => phases.find((p) => p.id === id);

  return (
    <>
      <EnTetePage
        fil={[{ href: "/metier", nom: tr(l, "Le métier FDE", "The FDE role") }]}
        surtitre={tr(l, "Le métier", "The role")}
        titre={tr(l, "Le binôme FDE Design · FDE Build : qui fait quoi", "The FDE Design · FDE Build pair: who does what")}
        chapo={tr(
          l,
          "Le FDE Design travaille chez le client ; le FDE Build construit à distance, depuis le back-office. Cette page fixe leur répartition, du cadrage à la pérennisation, rattachée aux activités, livrables et jalons du Parcours AI-Native.",
          "The FDE Design works at the client; the FDE Build builds remotely, from the back office. This page sets out how they split the work, from framing to sustaining, tied to the activities, deliverables and gates of the AI-Native Journey.",
        )}
      >
        <ExportRaci markdown={raciEnMarkdown()} />
      </EnTetePage>

      <figure className="mb-8 rounded-xl border border-accent-line bg-accent-soft p-5 sm:p-6">
        <p className="text-[0.75rem] font-medium tracking-wide text-accent uppercase">{tr(l, "Le principe", "The principle")}</p>
        <blockquote className="titre-editorial mt-2 text-[1.1rem] leading-snug text-ink sm:text-[1.25rem]">
          {PRINCIPE_BINOME}
        </blockquote>
        <figcaption className="mt-3 text-[0.86rem] text-ink-2">
          {tr(l, "C'est la ", "It is the ")}
          <Link href="/metier#role" className="font-medium text-accent hover:underline">
            {tr(l, "double compétence du FDE", "FDE's dual skill set")}
          </Link>
          {tr(
            l,
            " répartie sur deux personnes : chacun porte une moitié en dominante et tient les deux conversations.",
            " split across two people: each leads on one half and holds both conversations.",
          )}
        </figcaption>
      </figure>

      <nav
        aria-label={tr(l, "Sommaire de la page", "Page contents")}
        className="hors-impression mb-10 rounded-xl border border-line bg-surface p-4 shadow-card"
      >
        <p className="surtitre mb-3">{tr(l, "Sommaire", "Contents")}</p>
        <ol className="grid gap-1 sm:grid-cols-2 xl:grid-cols-4">
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex gap-3 rounded-lg px-2 py-2 hover:bg-surface-2">
                <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-md bg-accent-soft text-[0.75rem] font-semibold text-accent">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-ink group-hover:text-accent">{tr(l, s.titre, s.titreEn)}</span>
                  <span className="block text-[0.78rem] leading-snug text-ink-3">{tr(l, s.resume, s.resumeEn)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-12">
        <Section
          id="roles"
          numero={1}
          l={l}
          titre={tr(l, "Deux rôles, un seul résultat", "Two roles, one result")}
          description={tr(
            l,
            "Chacun a sa dominante et son lieu de travail ; aucun ne peut réussir la mission sans l'autre.",
            "Each has their core strength and their place of work; neither can make the mission succeed without the other.",
          )}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <CarteRole role={ROLES_BINOME.design} l={l} />
            <CarteRole role={ROLES_BINOME.build} l={l} />
          </div>
          <div className="mt-4 rounded-xl border border-line bg-surface-2 p-5">
            <h3 className="text-[0.98rem] font-semibold text-ink">
              {tr(l, "Ce que le binôme s'engage à tenir ensemble", "What the pair commits to upholding together")}
            </h3>
            <ul className="mt-2 space-y-1.5">
              {ENGAGEMENTS_COMMUNS.map((e) => (
                <li key={e} className="border-l-2 border-accent-line pl-2.5 text-[0.88rem] leading-snug text-ink">
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="matrice"
          numero={2}
          l={l}
          titre={tr(l, "La matrice RACI, phase par phase", "The RACI matrix, phase by phase")}
          description={
            <>
              {tr(l, "Chaque ligne est une activité, un livrable ou un jalon du ", "Each row is an activity, a deliverable or a gate of the ")}
              <Link href="/methode" className="text-accent hover:underline">
                {tr(l, "Parcours AI-Native", "AI-Native Journey")}
              </Link>
              {tr(
                l,
                ". Un seul A par ligne. Aux jalons, la décision appartient au client : la matrice dit ce que chaque membre du binôme prépare et présente.",
                ". Only one A per row. At gates, the decision belongs to the client: the matrix says what each member of the pair prepares and presents.",
              )}
            </>
          }
        >
          <dl className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(LEGENDE_RACI) as (keyof typeof LEGENDE_RACI)[]).map((k) => (
              <div key={k} className="flex gap-2.5 rounded-lg border border-line bg-surface p-3">
                <dt className="flex-none">
                  <CodeRaciPastille code={k} />
                </dt>
                <dd className="text-[0.82rem] leading-snug text-ink-2">
                  <span className="font-semibold text-ink">{LEGENDE_RACI[k].nom}. </span>
                  {LEGENDE_RACI[k].definition}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mb-5 flex gap-2 rounded-lg border border-line bg-surface-2 p-3 text-[0.84rem] leading-snug text-ink-2">
            <Info className="mt-0.5 size-4 flex-none text-accent" aria-hidden />
            <span>
              <span className="font-semibold text-ink">A/R</span>
              {tr(l, " : répond du résultat et le réalise. ", ": accountable for the result and does the work. ")}
              <span className="font-semibold text-ink">Client</span>
              {tr(
                l,
                " : le sponsor, le propriétaire du processus, les experts, la DSI ou l'exploitation selon la ligne. Cadre proposé : une mission peut déplacer une ligne, à condition de l'écrire dans la charte de mission.",
                ": the sponsor, the process owner, the experts, the IT department or operations, depending on the row. Proposed framework: a mission can move a row, provided it is written into the mission charter.",
              )}
            </span>
          </p>
          <MatriceRaci lignes={LIGNES_RACI} phases={phasesResumees} />
        </Section>

        <Section
          id="relais"
          numero={3}
          l={l}
          titre={tr(l, "Interfaces et passages de relais", "Interfaces and handoffs")}
          description={tr(
            l,
            "Ce qui passe d'une moitié du binôme à l'autre à chaque phase, et à quelles conditions un sujet change de mains.",
            "What passes from one half of the pair to the other at each phase, and on what conditions a topic changes hands.",
          )}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <ListeCoches
              titre={tr(l, "Définition de « prêt » : du Design vers le Build", "Definition of “ready”: from Design to Build")}
              elements={DEFINITION_PRET}
            />
            <ListeCoches
              titre={tr(l, "Définition de « terminé » : du Build vers le Design", "Definition of “done”: from Build to Design")}
              elements={DEFINITION_TERMINE}
            />
          </div>
          <ol className="mt-6 space-y-3">
            {RELAIS.map((r) => {
              const p = nomPhase(r.phase);
              return (
                <li key={r.phase} id={`relais-${r.phase}`} className="scroll-mt-24 rounded-xl border border-line bg-surface p-4 shadow-card break-inside-avoid sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[0.98rem] font-semibold text-ink">
                      <Link href={`/methode/${r.phase}`} className="hover:text-accent">
                        Phase {p?.numero} · {p?.nom}
                      </Link>
                    </h3>
                    <p className="text-[0.8rem] text-ink-3">{tr(l, "Au plus tard : ", "At the latest: ")}{r.quand.charAt(0).toLowerCase() + r.quand.slice(1).replace(/\.$/, "")}</p>
                  </div>
                  <div className="mt-3 grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">
                        <ArrowDown className="size-3.5" aria-hidden />
                        {tr(l, "Du Design vers le Build", "From Design to Build")}
                      </p>
                      <ListeArtefacts artefacts={r.versBuild} l={l} />
                    </div>
                    <div className="border-t border-line pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                      <p className="mb-2 flex items-center gap-1.5 text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">
                        <ArrowUp className="size-3.5" aria-hidden />
                        {tr(l, "Du Build vers le Design", "From Build to Design")}
                      </p>
                      <ListeArtefacts artefacts={r.versDesign} l={l} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>

        <Section
          id="rituels"
          numero={4}
          l={l}
          titre={tr(l, "Les rituels du binôme", "The pair's rituals")}
          description={
            <>
              {tr(l, "Ils s'ajoutent aux ", "They come on top of the ")}
              <Link href="/metier#pool" className="text-accent hover:underline">
                {tr(l, "rituels du pool", "pool rituals")}
              </Link>
              {tr(
                l,
                " (point hebdomadaire avec le client, COPIL, revue de pairs) sans les remplacer.",
                " (weekly update with the client, steering committee, peer review) without replacing them.",
              )}
            </>
          }
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {RITUELS_BINOME.map((r) => (
              <div key={r.nom} className="rounded-xl border border-line bg-surface p-4 shadow-card break-inside-avoid">
                <h3 className="text-[0.95rem] font-semibold text-ink">{r.nom}</h3>
                <p className="mt-0.5 text-[0.8rem] text-ink-3">
                  {r.frequence} · {r.qui}
                </p>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-ink">{r.contenu}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="terrain"
          numero={5}
          l={l}
          titre={tr(l, "Éviter le téléphone arabe", "Avoiding Chinese whispers")}
          description={tr(
            l,
            "Le premier risque du binôme est que le Build construise d'après le récit du Design, et non d'après le terrain. Six pratiques le préviennent.",
            "The pair's first risk is that Build builds from Design's account rather than from the ground. Six practices prevent it.",
          )}
        >
          <ol className="grid gap-3 md:grid-cols-2">
            {CONTRE_TELEPHONE_ARABE.map((x, i) => (
              <li key={x.titre} className="flex gap-3 rounded-xl border border-line bg-surface p-4 break-inside-avoid">
                <span className="titre-editorial w-6 flex-none text-[1.4rem] leading-none text-accent">{i + 1}</span>
                <div>
                  <h3 className="text-[0.93rem] font-semibold text-ink">{x.titre}</h3>
                  <p className="mt-1 text-[0.87rem] leading-relaxed text-ink-2">{x.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="distance"
          numero={6}
          l={l}
          titre={tr(l, "Travail à distance : accès aux données et conformité", "Remote work: data access and compliance")}
          description={
            <>
              {tr(
                l,
                "Travailler à distance sur les données d'un client se prépare au cadrage. Voir aussi les ",
                "Working remotely on a client's data is prepared during framing. See also the ",
              )}
              <Link href="/templates/checklist-securite-conformite" className="text-accent hover:underline">
                {checklistSecurite}
              </Link>
              {tr(l, " et les ", " and the ")}
              <Link href="/standards" className="text-accent hover:underline">
                {tr(l, "standards d'ingénierie", "engineering standards")}
              </Link>
              .
            </>
          }
        >
          <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {CONTRAINTES_DISTANCE.map((c) => (
              <div key={c.titre} className="grid gap-x-6 gap-y-1.5 border-b border-line px-4 py-4 break-inside-avoid last:border-b-0 md:grid-cols-[1fr_2fr]">
                <h3 className="flex gap-2 text-[0.92rem] font-semibold text-ink">
                  <ShieldCheck className="mt-0.5 size-4 flex-none text-accent" aria-hidden />
                  {c.titre}
                </h3>
                <div>
                  <p className="text-[0.87rem] leading-relaxed text-ink">{c.regle}</p>
                  <p className="mt-1.5 text-[0.82rem] leading-snug text-ink-2">
                    <span className="font-medium text-ink">{tr(l, "Contrôle : ", "Check: ")}</span>
                    {c.controle}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[0.8rem] leading-snug text-ink-3">
            {tr(
              l,
              "Ces règles ne remplacent pas l'avis du DPO du client et du juriste du pool, qui restent seuls juges de la base juridique d'un transfert.",
              "These rules do not replace the opinion of the client's DPO and the pool's legal counsel, who remain the sole judges of the legal basis for a transfer.",
            )}
          </p>
        </Section>

        <Section
          id="arbitrages"
          numero={7}
          l={l}
          titre={tr(l, "Escalade et arbitrages", "Escalation and arbitration")}
          description={tr(
            l,
            "Chacun tranche dans sa colonne ; un désaccord qui touche les deux monte, vite et par écrit.",
            "Each decides in their own column; a disagreement that affects both goes up, quickly and in writing.",
          )}
        >
          <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {ARBITRAGES.map((a) => (
              <div key={a.sujet} className="grid gap-x-6 gap-y-1 border-b border-line px-4 py-3.5 break-inside-avoid last:border-b-0 md:grid-cols-[2fr_1fr_3fr]">
                <p className="text-[0.88rem] font-medium text-ink">{a.sujet}</p>
                <p className="text-[0.86rem] font-semibold text-accent">{a.tranche}</p>
                <p className="text-[0.86rem] leading-relaxed text-ink-2">{a.comment}</p>
              </div>
            ))}
          </div>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {ESCALADE.map((e) => (
              <li key={e.niveau} className="rounded-xl border border-line bg-surface-2 p-4 break-inside-avoid">
                <h3 className="text-[0.93rem] font-semibold text-ink">{e.niveau}</h3>
                <p className="mt-0.5 text-[0.8rem] text-ink-3">
                  {e.delai} · {e.qui}
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink">{e.comment}</p>
              </li>
            ))}
          </ol>
          <p className="hors-impression mt-5 text-[0.86rem] text-ink-2">
            {tr(l, "Pour les tensions avec le client lui-même, voir les ", "For tension with the client itself, see the ")}
            <Link href="/metier#situations" className="font-medium text-accent hover:underline">
              {tr(l, "fiches réflexes des situations délicates", "playbook cards for tricky situations")}
            </Link>
            .
          </p>
        </Section>
      </div>
    </>
  );
}
