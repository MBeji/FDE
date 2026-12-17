import Link from "@/components/Lien";
import { AlertTriangle, BriefcaseBusiness, CheckCircle2, Cpu, Target } from "lucide-react";
import { SectionMetier } from "@/components/metier/commun";
import { metier } from "@/data/i18n/metier";
import type { MoitieCompetence } from "@/data/metier";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

function CarteMoitie({ moitie, icone, l }: { moitie: MoitieCompetence; icone: "business" | "ingenierie"; l: Langue }) {
  const Icone = icone === "business" ? BriefcaseBusiness : Cpu;
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center gap-2">
        <Icone className="size-4 text-accent" aria-hidden />
        <h4 className="text-[0.95rem] font-semibold text-ink">{moitie.nom}</h4>
      </div>
      <p className="mt-1.5 text-[0.88rem] text-ink-2 italic">{moitie.question}</p>
      <p className="mt-4 text-[0.75rem] font-medium tracking-wide text-ink-3 uppercase">
        {tr(l, "Ce qu'elle apporte", "What it brings")}
      </p>
      <ul className="mt-1.5 space-y-1.5">
        {moitie.apporte.map((a) => (
          <li key={a} className="flex gap-2 text-[0.88rem] leading-snug text-ink">
            <CheckCircle2 className="mt-0.5 size-3.5 flex-none text-good-ink" aria-hidden />
            {a}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <div className="rounded-lg bg-warning-soft p-3">
          <p className="flex items-center gap-1.5 text-[0.78rem] font-semibold text-warning-ink">
            <AlertTriangle className="size-3.5" aria-hidden />
            {tr(l, "Quand elle manque", "When it is missing")}
          </p>
          <p className="mt-1 text-[0.86rem] leading-snug text-ink">{moitie.quandElleManque}</p>
          <p className="mt-2 text-[0.8rem] leading-snug text-ink-2">
            <span className="font-medium">{tr(l, "Signal d'alerte : ", "Warning sign: ")}</span>
            {moitie.signal}
          </p>
        </div>
      </div>
    </div>
  );
}

export async function SectionRole() {
  const l = await langue();
  const { DOUBLE_COMPETENCE, MISSION_FDE, RESPONSABILITES } = metier(l);
  return (
    <SectionMetier
      id="role"
      surtitre={tr(l, "1 · Le rôle", "1 · The role")}
      titre={tr(l, "Ce dont un FDE répond", "What an FDE is accountable for")}
      description={
        <>
          {tr(
            l,
            "Un FDE ne se définit pas par ses tâches mais par les résultats dont il répond. Le ",
            "An FDE is defined not by their tasks but by the results they are accountable for. The ",
          )}
          <Link href="/guides/posture-fde" className="text-accent hover:underline">
            {tr(l, "guide de posture", "stance guide")}
          </Link>
          {tr(
            l,
            " décrit sa conduite chez le client ; cette section fixe son contrat.",
            " describes how they conduct themselves at the client; this section sets out their contract.",
          )}
        </>
      }
    >
      <figure className="rounded-xl border border-accent-line bg-accent-soft p-5 sm:p-6">
        <p className="flex items-center gap-2 text-[0.75rem] font-medium tracking-wide text-accent uppercase">
          <Target className="size-3.5" aria-hidden />
          {tr(l, "La mission en une phrase", "The mission in one sentence")}
        </p>
        <blockquote className="titre-editorial mt-2 text-[1.25rem] leading-snug text-ink sm:text-[1.4rem]">
          {MISSION_FDE}
        </blockquote>
      </figure>

      <h3 className="mt-8 text-[1.05rem] font-semibold text-ink">
        {tr(l, "Huit responsabilités, formulées comme des résultats", "Eight responsibilities, worded as results")}
      </h3>
      <p className="mt-1 text-[0.9rem] text-ink-2">
        {tr(
          l,
          "Chacune se constate : si la preuve n'existe pas, la responsabilité n'est pas tenue.",
          "Each one can be checked: if the evidence does not exist, the responsibility has not been met.",
        )}
      </p>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {RESPONSABILITES.map((r, i) => (
          <li key={r.titre} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
            <span className="flex size-7 flex-none items-center justify-center rounded-full border border-line-strong text-[0.8rem] font-semibold text-ink">
              {i + 1}
            </span>
            <div>
              <h4 className="text-[0.92rem] font-semibold text-ink">{r.titre}</h4>
              <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">{r.resultat}</p>
              <p className="mt-2 text-[0.8rem] leading-snug text-ink-3">
                <span className="font-medium text-ink-2">{tr(l, "Preuve : ", "Evidence: ")}</span>
                {r.preuve}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-10 text-[1.05rem] font-semibold text-ink">{tr(l, "La double compétence", "The dual skill set")}</h3>
      <p className="mt-1 max-w-3xl text-[0.9rem] text-ink-2">{DOUBLE_COMPETENCE.synthese}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <CarteMoitie moitie={DOUBLE_COMPETENCE.business} icone="business" l={l} />
        <CarteMoitie moitie={DOUBLE_COMPETENCE.ingenierie} icone="ingenierie" l={l} />
      </div>
      <p className="mt-4 text-[0.86rem] text-ink-2">
        {tr(l, "Pour situer votre niveau sur chaque moitié, utilisez le ", "To place your level on each half, use the ")}
        <Link href="/competences" className="font-medium text-accent hover:underline">
          {tr(l, "référentiel de compétences et son auto-évaluation", "skills matrix and its self-assessment")}
        </Link>
        .
      </p>
      <p className="mt-2 text-[0.86rem] text-ink-2">
        {tr(
          l,
          "Quand une mission répartit les deux moitiés entre un FDE Design sur site et un FDE Build à distance, le binôme porte ensemble le résultat : voir ",
          "When a mission splits the two halves between an on-site FDE Design and a remote FDE Build, the pair owns the result together: see ",
        )}
        <Link href="/raci" className="font-medium text-accent hover:underline">
          {tr(l, "qui fait quoi dans le binôme Design · Build", "who does what in the FDE Design · Build pair")}
        </Link>
        .
      </p>
    </SectionMetier>
  );
}
