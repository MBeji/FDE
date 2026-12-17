import Link from "@/components/Lien";
import { ArrowRight, CalendarCheck, Scale } from "lucide-react";
import { Carte, Pastille } from "@/components/ui";
import type { NiveauStandard } from "@/data/standards";
import { standards } from "@/data/i18n/standards";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

/* Encadrés statiques de la section Standards (composants serveur). */

const TONS: Record<NiveauStandard, "plein" | "accent" | "neutre"> = {
  obligatoire: "plein",
  recommande: "accent",
  contextuel: "neutre",
};

export async function LegendeNiveaux() {
  const { NIVEAUX } = standards(await langue());
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {(Object.keys(NIVEAUX) as NiveauStandard[]).map((n) => (
        <Carte key={n} className="p-4">
          <div className="flex items-center gap-2">
            <Pastille ton={TONS[n]}>{NIVEAUX[n].nom}</Pastille>
            <span className="text-[0.8rem] font-medium text-ink-3">{NIVEAUX[n].court}</span>
          </div>
          <p className="mt-2 text-[0.87rem] leading-relaxed text-ink-2">{NIVEAUX[n].definition}</p>
        </Carte>
      ))}
    </div>
  );
}

function moments(l: Langue) {
  return [
    {
      nom: tr(l, "Fin de conception", "End of design"),
      quand: tr(l, "Avant le jalon G4 — Conception approuvée", "Before gate G4 — Design approved"),
      portee: tr(
        l,
        "Revue sur dossier : architecture, ADR, fiches agents, analyse de risques, plan d'évaluation. Les standards de construction sont jugés sur ce qui est prévu.",
        "Desk review: architecture, ADRs, agent sheets, risk analysis, evaluation plan. Build standards are judged on what is planned.",
      ),
    },
    {
      nom: tr(l, "Avant le pilote", "Before the pilot"),
      quand: tr(l, "Avant toute action réelle, mode fantôme compris", "Before any real action, shadow mode included"),
      portee: tr(
        l,
        "Revue sur pièces : golden set rejoué, tests adverses, droits des agents, coupe-circuit testé, secrets, traces. Aucun écart obligatoire ouvert sur les domaines agents et cybersécurité.",
        "Evidence review: golden set replayed, adversarial tests, agent permissions, kill switch tested, secrets, traces. No open mandatory gap in the agents and cybersecurity domains.",
      ),
    },
    {
      nom: tr(l, "Avant la mise en production", "Before go-live"),
      quand: tr(
        l,
        "Avant la première vague de généralisation (revue de préparation de la phase Industrialiser), puis avant chaque vague ; constatée au jalon G6",
        "Before the first roll-out wave (readiness review of the Industrialise phase), then before each wave; confirmed at gate G6",
      ),
      portee: tr(
        l,
        "Revue complète des dix domaines, homologation du RSSI, runbooks exercés par l'équipe du client. Chaque écart obligatoire restant est arbitré et daté.",
        "Full review of the ten domains, CISO security accreditation, runbooks rehearsed by the client's team. Every remaining mandatory gap is decided and dated.",
      ),
    },
  ];
}

export async function EncadreUsage() {
  const l = await langue();
  return (
    <Carte className="p-5">
      <div className="flex items-center gap-2">
        <CalendarCheck className="size-4 text-accent" aria-hidden />
        <h2 className="text-[1.05rem] font-semibold text-ink">{tr(l, "Quand et comment mener la revue", "When and how to run the review")}</h2>
      </div>
      <p className="mt-2 max-w-3xl text-[0.9rem] leading-relaxed text-ink-2">
        {tr(
          l,
          "La revue est menée par un pair qui n'a pas construit le système, en présence du référent technique du client. Elle se fonde sur des preuves (configuration, historique, rapports d'évaluation), jamais sur une déclaration. Comptez une demi-journée pour une revue complète ; l'export Markdown alimente le registre RAID et le support de COPIL.",
          "The review is run by a peer who did not build the system, with the client's technical lead present. It rests on evidence (configuration, history, evaluation reports), never on a statement. Allow half a day for a full review; the Markdown export feeds the RAID log and the steering committee deck.",
        )}
      </p>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {moments(l).map((m, i) => (
          <li key={m.nom} className="rounded-lg border border-line bg-surface-2 p-3.5">
            <p className="surtitre">
              {tr(l, "Revue", "Review")} {i + 1}
            </p>
            <p className="mt-1 text-[0.92rem] font-semibold text-ink">{m.nom}</p>
            <p className="text-[0.78rem] text-ink-3">{m.quand}</p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-2">{m.portee}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-3.5">
        {[
          {
            href: "/templates/checklist-securite-conformite",
            nom: tr(l, "Checklist sécurité et conformité (revue 1)", "Security and compliance checklist (review 1)"),
          },
          { href: "/templates/checklist-llmops", nom: tr(l, "Checklist LLMOps (revues 2 et 3)", "LLMOps checklist (reviews 2 and 3)") },
          { href: "/templates/checklist-mise-en-production", nom: tr(l, "Checklist de mise en production", "Go-live checklist") },
          { href: "/frameworks/securite-agents", nom: tr(l, "Sécurité des agents", "Agent security") },
          { href: "/templates/registre-raid", nom: tr(l, "Registre RAID", "RAID log") },
        ].map((x) => (
          <Link
            key={x.href}
            href={x.href}
            className="flex items-center gap-1 text-[0.85rem] font-medium text-accent hover:underline"
          >
            {x.nom}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        ))}
      </div>
    </Carte>
  );
}

export async function TableReferentiels() {
  const l = await langue();
  const { REFERENTIELS_EXTERNES } = standards(l);
  return (
    <section aria-labelledby="titre-referentiels">
      <div className="mb-3 flex items-center gap-2">
        <Scale className="size-4 text-accent" aria-hidden />
        <h2 id="titre-referentiels" className="text-[1.1rem] font-semibold tracking-tight text-ink">
          {tr(l, "Référentiels externes cités", "External frameworks cited")}
        </h2>
      </div>
      <p className="mb-4 max-w-3xl text-[0.9rem] text-ink-2">
        {tr(
          l,
          "Les standards ne remplacent pas ces référentiels : ils en traduisent l'esprit en règles vérifiables sur une mission. Citer le référentiel concerné aide à parler le langage du RSSI, du DPO ou de l'auditeur du client.",
          "The standards do not replace these frameworks: they turn their spirit into rules you can check on a mission. Citing the relevant framework helps you speak the language of the client's CISO, DPO or auditor.",
        )}
      </p>
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[40rem] border-collapse text-left text-[0.86rem]">
          <thead>
            <tr className="border-b border-line bg-surface-2">
              <th scope="col" className="w-[22%] px-3.5 py-2.5 font-semibold text-ink">
                {tr(l, "Référentiel", "Framework")}
              </th>
              <th scope="col" className="px-3.5 py-2.5 font-semibold text-ink">
                {tr(l, "Ce que c'est", "What it is")}
              </th>
              <th scope="col" className="px-3.5 py-2.5 font-semibold text-ink">
                {tr(l, "À quoi il nous sert", "What we use it for")}
              </th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(REFERENTIELS_EXTERNES).map(([id, r]) => (
              <tr key={id} className="border-b border-line last:border-b-0 align-top">
                <th scope="row" className="px-3.5 py-2.5 font-medium text-ink">
                  {r.nom}
                </th>
                <td className="px-3.5 py-2.5 leading-relaxed text-ink-2">{r.nature}</td>
                <td className="px-3.5 py-2.5 leading-relaxed text-ink-2">{r.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
