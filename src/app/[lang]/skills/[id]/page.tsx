import type { Metadata } from "next";
import Link from "@/components/Lien";
import { notFound } from "next/navigation";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { BoutonCopilote } from "@/components/copilote/BoutonCopilote";
import { BlocRail, LiensPhases, ListeLiens, MiseEnPageDocument, Sommaire } from "@/components/Document";
import { Markdown } from "@/components/Markdown";
import { ActionsSkill } from "@/components/skills/ActionsSkill";
import { LigneFiche, PastilleRole, PastilleStatut } from "@/components/skills/commun";
import { EnTetePage, Pastille } from "@/components/ui";
import { AvisTraduction } from "@/components/AvisTraduction";
import { referentiels } from "@/data/i18n/referentiels";
import { LOCALE, tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, getSkill as getSkillFr, resoudre, skills } from "@/lib/content";
import { libellesSkills, rangEtape, skillBrut, skillsAval, workflowsDuSkill } from "@/lib/skills";

export function generateStaticParams() {
  return skills.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/skills/[id]">): Promise<Metadata> {
  const s = contenuDe(await langue()).getSkill((await params).id);
  return s ? { title: `${s.titre} · Skill`, description: s.description } : {};
}

const dateLongue = (l: Langue, iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString(LOCALE[l], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : "—";

function ListeTextes({ elements }: { elements: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {elements.map((e) => (
        <li key={e} className="flex gap-2 text-[0.84rem] leading-snug text-ink-2">
          <span className="mt-[0.5rem] size-1 flex-none rounded-full bg-line-strong" aria-hidden />
          {e}
        </li>
      ))}
    </ul>
  );
}

export default async function PageSkill({ params }: PageProps<"/[lang]/skills/[id]">) {
  const l = await langue();
  const { getFicheSavoir, getFramework, getGuide, getSkill, getTemplate, getWorkflow } = contenuDe(l);
  const { OUTILS } = referentiels(l);
  const {
    taxonomie,
    nomCasUsage,
    nomDiffusion,
    nomDomaine,
    nomEtape,
    nomProprietaire,
    nomRole,
    nomSousProcessus,
    nomStatut,
    nomTechnologie,
  } = libellesSkills(l);
  const s = getSkill((await params).id);
  if (!s) notFound();
  // Le fichier brut reste celui du dépôt, en français : c'est ce qu'un agent charge.
  const brut = skillBrut(getSkillFr(s.id) ?? s);

  const amont = resoudre(s.prerequis, getSkill);
  const aval = resoudre(
    skillsAval(s.id).map((x) => x.id),
    getSkill,
  );
  const dansWorkflows = resoudre(
    workflowsDuSkill(s.id).map((w) => w.id),
    getWorkflow,
  );
  const remplacant = s.remplacePar ? getSkill(s.remplacePar) : undefined;
  const templatesLies = resoudre(s.ressources.templates, getTemplate);
  const frameworksLies = resoudre(s.ressources.frameworks, getFramework);
  const guidesLies = resoudre(s.ressources.guides, getGuide);
  const savoirLie = resoudre(s.ressources.savoir, getFicheSavoir);
  const outilsLies = OUTILS.filter((o) => s.ressources.outils.includes(o.id));

  return (
    <MiseEnPageDocument
      rail={
        <>
          <BoutonCopilote
            brouillon={tr(
              l,
              `Applique le skill « ${s.titre} » à ma mission, en suivant sa procédure et ses garde-fous. Voici les entrées dont je dispose : `,
              `Apply the “${s.titre}” skill to my mission, following its procedure and guardrails. Here are the inputs I have: `,
            )}
            className="self-start"
          >
            {tr(l, "Appliquer avec le copilote", "Apply with the copilot")}
          </BoutonCopilote>
          <Sommaire titres={s.titres} />
          <BlocRail titre={tr(l, "Classification", "Classification")}>
            <dl>
              <LigneFiche libelle={tr(l, "Étape", "Stage")}>
                <Link href={`/skills#groupe-${s.etape}`} className="hover:text-accent">
                  {rangEtape(s.etape)}. {nomEtape(s.etape)}
                </Link>
              </LigneFiche>
              <LigneFiche libelle={tr(l, "Sous-processus", "Sub-process")}>{nomSousProcessus(s.etape, s.sousProcessus)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Rôle", "Role")}>
                <Link href={`/skills?role=${s.role}`} className="hover:text-accent">
                  {nomRole(s.role)}
                </Link>
              </LigneFiche>
              <LigneFiche libelle={tr(l, "Domaine", "Domain")}>{nomDomaine(s.domaine)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Technologies", "Technologies")}>
                {s.technologies.length
                  ? s.technologies.map(nomTechnologie).join(", ")
                  : tr(l, "Indépendant de la technologie", "Technology-independent")}
              </LigneFiche>
              <LigneFiche libelle={tr(l, "Cas d'usage", "Use cases")}>{s.casUsage.map(nomCasUsage).join(", ")}</LigneFiche>
            </dl>
          </BlocRail>
          {s.phases.length > 0 && (
            <BlocRail titre={tr(l, "Parcours AI-Native", "AI-Native Journey")}>
              <LiensPhases phases={s.phases} />
            </BlocRail>
          )}
          <BlocRail titre={tr(l, "Ce qu'il consomme", "What it consumes")}>
            <ListeTextes elements={s.entrees} />
          </BlocRail>
          <BlocRail titre={tr(l, "Ce qu'il produit", "What it produces")}>
            <ListeTextes elements={s.sorties} />
          </BlocRail>
          {amont.length > 0 && (
            <BlocRail titre={tr(l, "Skills en amont", "Upstream skills")}>
              <ListeLiens section="skills" elements={amont} />
            </BlocRail>
          )}
          {aval.length > 0 && (
            <BlocRail titre={tr(l, "Skills en aval", "Downstream skills")}>
              <ListeLiens section="skills" elements={aval} />
            </BlocRail>
          )}
          {dansWorkflows.length > 0 && (
            <BlocRail titre={tr(l, "Workflows qui le mobilisent", "Workflows that use it")}>
              <ul className="flex flex-col gap-1">
                {dansWorkflows.map((w) => (
                  <li key={w.id}>
                    <Link
                      href={`/skills/workflows/${w.id}`}
                      className="-mx-2 flex items-start gap-1.5 rounded-md px-2 py-1 text-[0.84rem] text-ink-2 hover:bg-surface-2 hover:text-ink"
                    >
                      <ArrowRight className="mt-[0.2rem] size-3.5 flex-none text-ink-3" aria-hidden />
                      {w.titre}
                    </Link>
                  </li>
                ))}
              </ul>
            </BlocRail>
          )}
          {templatesLies.length > 0 && (
            <BlocRail titre={tr(l, "Templates", "Templates")}>
              <ListeLiens section="templates" elements={templatesLies} />
            </BlocRail>
          )}
          {frameworksLies.length > 0 && (
            <BlocRail titre={tr(l, "Frameworks", "Frameworks")}>
              <ListeLiens section="frameworks" elements={frameworksLies} />
            </BlocRail>
          )}
          {(guidesLies.length > 0 || savoirLie.length > 0) && (
            <BlocRail titre={tr(l, "Guides et savoir terrain", "Guides and field knowledge")}>
              <ListeLiens section="guides" elements={guidesLies} />
              <ListeLiens section="savoir" elements={savoirLie} />
            </BlocRail>
          )}
          {(outilsLies.length > 0 || s.ressources.standards.length > 0) && (
            <BlocRail titre={tr(l, "Ateliers et standards", "Tools and standards")}>
              <ul className="flex flex-wrap gap-1.5">
                {outilsLies.map((o) => (
                  <li key={o.id}>
                    <Link href={`/outils/${o.id}`} className="rounded-md border border-line px-2 py-0.5 text-[0.78rem] text-ink-2 hover:border-line-strong hover:text-ink">
                      {o.nom}
                    </Link>
                  </li>
                ))}
                {s.ressources.standards.map((id) => (
                  <li key={id}>
                    <Link href={`/standards#${id}`} className="rounded-md border border-line px-2 py-0.5 font-mono text-[0.74rem] text-ink-2 hover:border-line-strong hover:text-ink">
                      {id}
                    </Link>
                  </li>
                ))}
              </ul>
            </BlocRail>
          )}
          <BlocRail titre={tr(l, "Gouvernance", "Governance")}>
            <dl>
              <LigneFiche libelle={tr(l, "Propriétaire", "Owner")}>{nomProprietaire(s.proprietaire)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Diffusion", "Distribution")}>{nomDiffusion(s.diffusion)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Révisé le", "Revised on")}>{dateLongue(l, s.reviseLe)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Fichier", "File")}>
                <span className="font-mono text-[0.72rem] break-all text-ink-2">{s.fichier}</span>
              </LigneFiche>
            </dl>
            <Link href="/skills/gouvernance" className="mt-2 inline-flex items-center gap-1 text-[0.8rem] font-medium text-accent hover:underline">
              {tr(l, "Proposer une évolution", "Propose a change")}
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          </BlocRail>
          <BlocRail titre={tr(l, "Historique des versions", "Version history")}>
            <ol className="flex flex-col gap-2.5">
              {s.historique.map((h) => (
                <li key={h.version} className="text-[0.82rem] leading-snug">
                  <p className="text-ink">
                    <span className="font-mono font-semibold">{h.version}</span>
                    <span className="text-ink-3"> · {dateLongue(l, h.date)}</span>
                  </p>
                  <ul className="mt-0.5 text-ink-2">
                    {h.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </BlocRail>
        </>
      }
    >
      {!s.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[{ href: "/skills", nom: tr(l, "Skills IA", "AI skills") }]}
        surtitre={`${nomEtape(s.etape)} · ${nomSousProcessus(s.etape, s.sousProcessus)}`}
        titre={s.titre}
        chapo={s.description}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <PastilleRole role={s.role} nom={nomRole(s.role)} />
            <PastilleStatut statut={s.statut} nom={nomStatut(s.statut)} />
            <Pastille className="font-mono">v{s.version}</Pastille>
            <Pastille className="font-mono">{s.id}</Pastille>
            {s.aReviser && <Pastille ton="alerte">{tr(l, "À réviser", "Due for review")}</Pastille>}
          </div>
          <ActionsSkill id={s.id} brut={brut} />
        </div>
      </EnTetePage>

      {s.statut !== "publie" && (
        <aside className="mb-6 flex gap-3 rounded-[10px] border border-warning/50 bg-warning-soft px-4 py-3.5 text-[0.9rem] leading-relaxed text-ink">
          <TriangleAlert className="mt-0.5 size-4 flex-none text-warning-ink" aria-hidden />
          <p>
            {taxonomie.statuts.find((x) => x.id === s.statut)?.resume}
            {remplacant && (
              <>
                {" "}
                {tr(l, "Remplacé par", "Replaced by")}{" "}
                <Link href={`/skills/${remplacant.id}`} className="font-medium text-accent hover:underline">
                  {remplacant.titre}
                </Link>
                .
              </>
            )}
          </p>
        </aside>
      )}

      <Markdown>{s.corps}</Markdown>
    </MiseEnPageDocument>
  );
}
