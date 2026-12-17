import type { Metadata } from "next";
import Link from "@/components/Lien";
import { notFound } from "next/navigation";
import { Flag, Zap } from "lucide-react";
import { BoutonCopilote } from "@/components/copilote/BoutonCopilote";
import { BlocRail, ListeLiens, MiseEnPageDocument, Sommaire } from "@/components/Document";
import { Markdown } from "@/components/Markdown";
import { DerouleWorkflow, LigneFiche, PastilleStatut, type EtapeAffichee } from "@/components/skills/commun";
import { EnTetePage, Pastille } from "@/components/ui";
import { AvisTraduction } from "@/components/AvisTraduction";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe, workflows } from "@/lib/content";
import { libellesSkills } from "@/lib/skills";

export function generateStaticParams() {
  return workflows.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/skills/workflows/[id]">): Promise<Metadata> {
  const w = contenuDe(await langue()).getWorkflow((await params).id);
  return w ? { title: `${w.titre} · Workflow`, description: w.resume } : {};
}

export default async function PageWorkflow({ params }: PageProps<"/[lang]/skills/workflows/[id]">) {
  const l = await langue();
  const { getSkill, getWorkflow, workflows } = contenuDe(l);
  const { nomProprietaire, nomRole, nomStatut } = libellesSkills(l);
  const w = getWorkflow((await params).id);
  if (!w) notFound();

  const etapes: EtapeAffichee[] = w.etapes.map((e, i) => {
    const s = getSkill(e.skill);
    if (!s) throw new Error(`Workflow ${w.id} : skill inconnu « ${e.skill} »`);
    return {
      rang: i + 1,
      skill: { id: s.id, titre: s.titre, description: s.description, role: s.role, nomRole: nomRole(s.role) },
      intention: e.intention,
      controle: e.controle,
    };
  });
  const skillsDistincts = [...new Map(etapes.map((e) => [e.skill.id, e.skill])).values()];
  const controles = etapes.filter((e) => e.controle);
  const autres = workflows.filter((x) => x.id !== w.id);

  return (
    <MiseEnPageDocument
      rail={
        <>
          <BoutonCopilote
            brouillon={tr(
              l,
              `Déroule avec moi le workflow « ${w.titre} », étape par étape, en appliquant le skill de chaque étape et en t'arrêtant aux points de contrôle humains. Voici ma situation : `,
              `Run the “${w.titre}” workflow with me, step by step, applying each step's skill and stopping at the human checkpoints. Here is my situation: `,
            )}
            className="self-start"
          >
            {tr(l, "Dérouler avec le copilote", "Run with the copilot")}
          </BoutonCopilote>
          <Sommaire titres={[{ niveau: 2, texte: tr(l, "Déroulé", "Run-through"), id: "deroule" }, ...w.titres]} />
          <BlocRail titre={tr(l, "Fiche", "Details")}>
            <dl>
              <LigneFiche libelle={tr(l, "Version", "Version")}>
                <span className="font-mono">{w.version}</span>
              </LigneFiche>
              <LigneFiche libelle={tr(l, "Statut", "Status")}>{nomStatut(w.statut)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Propriétaire", "Owner")}>{nomProprietaire(w.proprietaire)}</LigneFiche>
              <LigneFiche libelle={tr(l, "Fichier", "File")}>
                <span className="font-mono text-[0.72rem] break-all text-ink-2">{w.fichier}</span>
              </LigneFiche>
            </dl>
          </BlocRail>
          <BlocRail titre={tr(l, "Décisions qui restent humaines", "Decisions that remain human")}>
            <ul className="flex flex-col gap-2">
              {controles.map((e) => (
                <li key={e.rang} className="text-[0.82rem] leading-snug text-ink-2">
                  <span className="font-semibold text-ink tabular-nums">
                    {tr(l, "Étape", "Step")} {e.rang}.{" "}
                  </span>
                  {e.controle}
                </li>
              ))}
            </ul>
          </BlocRail>
          <BlocRail titre={tr(l, "Skills mobilisés", "Skills used")}>
            <ListeLiens section="skills" elements={skillsDistincts} />
          </BlocRail>
          <BlocRail titre={tr(l, "Autres workflows", "Other workflows")}>
            <ul className="flex flex-col gap-0.5">
              {autres.map((x) => (
                <li key={x.id}>
                  <Link
                    href={`/skills/workflows/${x.id}`}
                    className="-mx-2 block rounded-md px-2 py-1 text-[0.84rem] text-ink-2 hover:bg-surface-2 hover:text-ink"
                  >
                    {x.titre}
                  </Link>
                </li>
              ))}
            </ul>
          </BlocRail>
        </>
      }
    >
      {!w.traduit && <AvisTraduction />}
      <EnTetePage
        fil={[
          { href: "/skills", nom: tr(l, "Skills IA", "AI skills") },
          { href: "/skills/workflows", nom: tr(l, "Workflows agentiques", "Agentic workflows") },
        ]}
        surtitre={tr(l, "Workflow agentique", "Agentic workflow")}
        titre={w.titre}
        chapo={w.resume}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <PastilleStatut statut={w.statut} nom={nomStatut(w.statut)} />
          <Pastille className="font-mono">v{w.version}</Pastille>
          <Pastille>
            {etapes.length} {tr(l, "étapes", "steps")}
          </Pastille>
          <Pastille ton="alerte">
            {tr(
              l,
              `${controles.length} contrôle${controles.length > 1 ? "s" : ""} humain${controles.length > 1 ? "s" : ""}`,
              `${controles.length} human checkpoint${controles.length > 1 ? "s" : ""}`,
            )}
          </Pastille>
        </div>
      </EnTetePage>

      <dl className="mb-8 grid gap-3 md:grid-cols-2">
        <div className="flex gap-2.5 rounded-xl border border-line bg-surface p-4 shadow-card">
          <Zap className="mt-0.5 size-4 flex-none text-accent" aria-hidden />
          <div>
            <dt className="text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">{tr(l, "Déclencheur", "Trigger")}</dt>
            <dd className="mt-1 text-[0.9rem] leading-snug text-ink">{w.declencheur}</dd>
          </div>
        </div>
        <div className="flex gap-2.5 rounded-xl border border-line bg-surface p-4 shadow-card">
          <Flag className="mt-0.5 size-4 flex-none text-accent" aria-hidden />
          <div>
            <dt className="text-[0.72rem] font-semibold tracking-wide text-ink-3 uppercase">{tr(l, "Résultat", "Outcome")}</dt>
            <dd className="mt-1 text-[0.9rem] leading-snug text-ink">{w.resultat}</dd>
          </div>
        </div>
      </dl>

      <section aria-labelledby="deroule" className="mb-10">
        <h2 id="deroule" className="mb-4 scroll-mt-24 text-[1.25rem] font-semibold tracking-tight text-ink">
          {tr(l, "Déroulé", "Run-through")}
        </h2>
        <DerouleWorkflow etapes={etapes} />
      </section>

      <Markdown>{w.corps}</Markdown>
    </MiseEnPageDocument>
  );
}
