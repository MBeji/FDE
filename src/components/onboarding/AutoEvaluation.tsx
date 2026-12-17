"use client";

import { AlertTriangle, CheckCircle2, Info, OctagonAlert, RotateCcw } from "lucide-react";
import { ActionsExport, LienRessource, dateDuJour } from "@/components/onboarding/commun";
import { Bouton, Carte, Pastille, TitreSection } from "@/components/ui";
import { cn } from "@/lib/cn";
import { creerStock, useStock } from "@/lib/stockage";
import type { Competence, Niveau } from "@/data/competences";
import { competences } from "@/data/i18n/competences";
import { useLangue, useT } from "@/i18n/client";
import { LOCALE, tr, type Langue } from "@/i18n/langues";

interface Etat {
  niveaux: Record<string, Niveau>;
}

const INITIAL: Etat = { niveaux: {} };
const stock = creerStock<Etat>("fde-atlas:competences:v1", INITIAL);

const fmt1 = (n: number, l: Langue) => n.toLocaleString(LOCALE[l], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nomNiveau = (n: number, l: Langue) => competences(l).NIVEAUX[n - 1]?.nom ?? "";

interface Ecart {
  competence: Competence;
  actuel: Niveau;
  bloquant: boolean;
}

type Verdict =
  | { statut: "incomplet"; restantes: number }
  | { statut: "pret" | "binome" | "pas-pret"; titre: string; texte: string };

function calculer(niveaux: Record<string, Niveau>, l: Langue) {
  const { COMPETENCES, FAMILLES, SEUIL_ECARTS_NON_BLOQUANTS } = competences(l);
  const ecarts: Ecart[] = COMPETENCES.filter((c) => niveaux[c.id] && niveaux[c.id] < c.minimum)
    .map((c) => ({ competence: c, actuel: niveaux[c.id], bloquant: c.critique }))
    .sort((a, b) => Number(b.bloquant) - Number(a.bloquant) || (b.competence.minimum - b.actuel) - (a.competence.minimum - a.actuel));
  const bloquants = ecarts.filter((e) => e.bloquant);
  const nonBloquants = ecarts.filter((e) => !e.bloquant);
  const restantes = COMPETENCES.filter((c) => !niveaux[c.id]).length;

  let verdict: Verdict;
  if (restantes > 0) verdict = { statut: "incomplet", restantes };
  else if (bloquants.length > 0)
    verdict = {
      statut: "pas-pret",
      titre: tr(l, "Pas encore prêt à intervenir seul", "Not yet ready to work alone"),
      texte: tr(
        l,
        `${bloquants.length} compétence${bloquants.length > 1 ? "s" : ""} critique${bloquants.length > 1 ? "s" : ""} sous le niveau exigé. Intervention possible uniquement aux côtés d'un FDE confirmé, le temps de lever ces écarts.`,
        `${bloquants.length} critical skill${bloquants.length > 1 ? "s" : ""} below the required level. Client work only alongside an experienced FDE, until these gaps are closed.`,
      ),
    };
  else if (nonBloquants.length > SEUIL_ECARTS_NON_BLOQUANTS)
    verdict = {
      statut: "pas-pret",
      titre: tr(l, "Pas encore prêt à intervenir seul", "Not yet ready to work alone"),
      texte: tr(
        l,
        `Aucun écart critique, mais ${nonBloquants.length} écarts non bloquants : au-delà de ${SEUIL_ECARTS_NON_BLOQUANTS}, leur cumul expose trop la mission. Intervention en binôme jusqu'à les ramener sous ce seuil.`,
        `No critical gap, but ${nonBloquants.length} non-blocking gaps: beyond ${SEUIL_ECARTS_NON_BLOQUANTS}, together they expose the mission too much. Work as a pair until they are brought below this threshold.`,
      ),
    };
  else if (nonBloquants.length > 0)
    verdict = {
      statut: "binome",
      titre: tr(l, "Prêt, avec binôme sur les écarts", "Ready, with a pair on the gaps"),
      texte: tr(
        l,
        `Toutes les compétences critiques sont au niveau. Intervention seule possible, en s'appuyant sur un pair pour ${nonBloquants.length > 1 ? "les sujets suivants" : "le sujet suivant"}.`,
        `All critical skills are at the required level. You can work alone, relying on a peer for ${nonBloquants.length > 1 ? "the following topics" : "the following topic"}.`,
      ),
    };
  else
    verdict = {
      statut: "pret",
      titre: tr(l, "Prêt à intervenir seul chez un client", "Ready to work alone with a client"),
      texte: tr(
        l,
        "Toutes les compétences atteignent le niveau minimal. Visez maintenant le niveau Référent sur une ou deux compétences.",
        `All skills reach the minimum level. Now aim for the ${nomNiveau(4, l)} level on one or two skills.`,
      ),
    };

  const familles = FAMILLES.map((f) => {
    const cs = COMPETENCES.filter((c) => c.famille === f.id);
    const evaluees = cs.filter((c) => niveaux[c.id]);
    const moyenne = evaluees.length ? evaluees.reduce((s, c) => s + niveaux[c.id], 0) / evaluees.length : 0;
    const exigence = cs.reduce((s, c) => s + c.minimum, 0) / cs.length;
    const auNiveau = evaluees.filter((c) => niveaux[c.id] >= c.minimum).length;
    return { ...f, total: cs.length, evaluees: evaluees.length, moyenne, exigence, auNiveau };
  });

  return { ecarts, bloquants, nonBloquants, verdict, familles };
}

function construireMarkdown(niveaux: Record<string, Niveau>, l: Langue, date?: string): string {
  const { COMPETENCES } = competences(l);
  const { ecarts, verdict, familles } = calculer(niveaux, l);
  const f1 = (n: number) => fmt1(n, l);
  const nom = (n: number) => nomNiveau(n, l);
  const nonEvalue = tr(l, "non évalué", "not assessed");
  const lignes: string[] = [
    tr(l, "# Auto-évaluation FDE et plan de progression", "# FDE self-assessment and development plan"),
    "",
    date ? tr(l, `Exporté le ${date}.`, `Exported on ${date}.`) : "",
    "",
    tr(l, "## Verdict de readiness client", "## Client readiness verdict"),
    "",
    verdict.statut === "incomplet"
      ? tr(
          l,
          `Évaluation incomplète : ${verdict.restantes} compétence(s) restent à évaluer.`,
          `Incomplete assessment: ${verdict.restantes} skill(s) still to assess.`,
        )
      : `**${verdict.titre}.** ${verdict.texte}`,
    "",
    tr(l, "## Synthèse par famille", "## Summary by family"),
    "",
    tr(l, "| Famille | Niveau moyen | Exigence moyenne | Au niveau requis |", "| Family | Average level | Average requirement | At required level |"),
    "| --- | --- | --- | --- |",
    ...familles.map((f) => `| ${f.nom} | ${f.evaluees ? `${f1(f.moyenne)} / 4` : nonEvalue} | ${f1(f.exigence)} / 4 | ${f.auNiveau} / ${f.total} |`),
    "",
    tr(l, "## Détail par compétence", "## Detail by skill"),
    "",
    tr(l, "| Compétence | Niveau déclaré | Minimum requis | Critique |", "| Skill | Declared level | Required minimum | Critical |"),
    "| --- | --- | --- | --- |",
    ...COMPETENCES.map((c) => {
      const n = niveaux[c.id];
      return `| ${c.nom} | ${n ? `${n} — ${nom(n)}` : nonEvalue} | ${c.minimum} — ${nom(c.minimum)} | ${c.critique ? tr(l, "oui", "yes") : tr(l, "non", "no")} |`;
    }),
    "",
    tr(l, "## Plan de progression", "## Development plan"),
    "",
  ];
  if (ecarts.length === 0)
    lignes.push(tr(l, "Aucun écart au niveau minimal sur les compétences évaluées.", "No gap to the minimum level on the skills assessed."));
  for (const e of ecarts) {
    const c = e.competence;
    lignes.push(
      `### ${c.nom} — ${e.bloquant ? tr(l, "écart bloquant", "blocking gap") : tr(l, "écart non bloquant", "non-blocking gap")}`,
      "",
      tr(
        l,
        `Niveau actuel : ${e.actuel} (${nom(e.actuel)}). Niveau visé : ${c.minimum} (${nom(c.minimum)}).`,
        `Current level: ${e.actuel} (${nom(e.actuel)}). Target level: ${c.minimum} (${nom(c.minimum)}).`,
      ),
      "",
      tr(l, "Ce qu'il faut savoir faire :", "What you need to be able to do:"),
      "",
      ...c.niveaux.slice(e.actuel, c.minimum).map((t, i) => tr(l, `- Niveau ${e.actuel + i + 1} : ${t}`, `- Level ${e.actuel + i + 1}: ${t}`)),
      "",
      tr(l, "Ressources :", "Resources:"),
      "",
      ...c.ressources.map((r) => `- [${r.libelle}](${r.href})`),
      "",
    );
  }
  lignes.push(
    "---",
    "",
    tr(
      l,
      "Auto-évaluation déclarative, à valider avec le mentor sur preuves (livrables, retours client, situations observées). Niveaux minimaux et compétences critiques : cadre proposé, à ajuster par la direction du pool.",
      "Self-declared assessment, to be validated with the mentor on evidence (deliverables, client feedback, observed situations). Minimum levels and critical skills: a proposed framework, to be adjusted by the pool's leadership.",
    ),
  );
  return lignes.filter((x, i, t) => !(x === "" && t[i - 1] === "")).join("\n");
}

export function AutoEvaluation() {
  const [etat, setEtat] = useStock(stock);
  const l = useLangue();
  const t = useT();
  const { COMPETENCES, FAMILLES, NIVEAUX } = competences(l);
  const f1 = (n: number) => fmt1(n, l);
  const { ecarts, verdict, familles } = calculer(etat.niveaux, l);
  const evaluees = COMPETENCES.length - (verdict.statut === "incomplet" ? verdict.restantes : 0);

  const choisir = (id: string, n: Niveau) =>
    setEtat((e) => {
      const niveaux = { ...e.niveaux };
      if (niveaux[id] === n) delete niveaux[id];
      else niveaux[id] = n;
      return { ...e, niveaux };
    });

  return (
    <div className="flex flex-col gap-10">
      <Carte className="flex gap-3 border-accent-line bg-accent-soft p-4">
        <Info className="mt-0.5 size-4 flex-none text-accent" aria-hidden />
        <p className="text-[0.87rem] leading-relaxed text-ink">
          <strong className="font-semibold">
            {t("Une auto-évaluation se valide avec le mentor.", "A self-assessment is validated with the mentor.")}
          </strong>{" "}
          {t(
            "Choisissez pour chaque compétence le niveau dont vous pouvez montrer une preuve : un livrable, un retour client, une situation observée. Les niveaux minimaux et les compétences critiques forment un cadre proposé, à ajuster par la direction du pool. Vos réponses restent dans ce navigateur.",
            "For each skill, choose the level you can show evidence for: a deliverable, client feedback, an observed situation. Minimum levels and critical skills are a proposed framework, to be adjusted by the pool's leadership. Your answers stay in this browser.",
          )}
        </p>
      </Carte>

      {/* --------------------------- Échelle --------------------------- */}
      <section aria-labelledby="titre-echelle">
        <TitreSection id="titre-echelle" titre={t("Les quatre niveaux de maîtrise", "The four proficiency levels")} />
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {NIVEAUX.map((n) => (
            <li key={n.niveau} className="rounded-lg border border-line bg-surface p-3">
              <p className="flex items-baseline gap-2">
                <span className="titre-editorial text-[1.3rem] leading-none text-ink-3">{n.niveau}</span>
                <span className="text-[0.9rem] font-semibold text-ink">{n.nom}</span>
              </p>
              <p className="mt-1 text-[0.82rem] leading-snug text-ink-2">{n.definition}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* --------------------------- Auto-évaluation --------------------------- */}
        <section aria-labelledby="titre-autoeval" className="flex flex-col gap-6">
          <TitreSection
            id="titre-autoeval"
            titre={t("Auto-évaluation", "Self-assessment")}
            description={t(
              `${evaluees} / ${COMPETENCES.length} compétences évaluées. Cliquez à nouveau sur un niveau pour l'effacer.`,
              `${evaluees} / ${COMPETENCES.length} skills assessed. Click a level again to clear it.`,
            )}
          />
          {FAMILLES.map((f) => (
            <div key={f.id}>
              <h3 className="text-[0.95rem] font-semibold text-ink">{f.nom}</h3>
              <p className="mb-2 text-[0.82rem] text-ink-3">{f.description}</p>
              <div className="flex flex-col gap-2">
                {COMPETENCES.filter((c) => c.famille === f.id).map((c) => (
                  <LigneCompetence key={c.id} competence={c} niveau={etat.niveaux[c.id]} onChoisir={(n) => choisir(c.id, n)} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* --------------------------- Synthèse et verdict --------------------------- */}
        <aside aria-label={t("Synthèse et verdict", "Summary and verdict")} className="flex flex-col gap-4 xl:sticky xl:top-20 xl:self-start">
          <Carte className="p-5">
            <p className="surtitre mb-3">{t("Synthèse par famille", "Summary by family")}</p>
            <ul className="flex flex-col gap-3">
              {familles.map((f) => (
                <li key={f.id}>
                  <div className="flex items-baseline justify-between gap-3 text-[0.82rem]">
                    <span className="font-medium text-ink">{f.nom}</span>
                    <span className="flex-none text-ink tabular-nums">{f.evaluees ? `${f1(f.moyenne)} / 4` : "—"}</span>
                  </div>
                  <div
                    className="relative mt-1 h-2 w-full rounded-full bg-accent-soft"
                    role="img"
                    aria-label={t(
                      `${f.nom} : niveau moyen ${f.evaluees ? f1(f.moyenne) : "non évalué"} sur 4, exigence moyenne ${f1(f.exigence)}`,
                      `${f.nom}: average level ${f.evaluees ? f1(f.moyenne) : "not assessed"} out of 4, average requirement ${f1(f.exigence)}`,
                    )}
                  >
                    <div className="h-full rounded-full bg-series-1" style={{ width: `${(f.moyenne / 4) * 100}%` }} />
                    <span
                      className="absolute -top-0.5 h-3 w-0.5 rounded-full bg-ink"
                      style={{ left: `calc(${(f.exigence / 4) * 100}% - 1px)` }}
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 text-[0.72rem] text-ink-3 tabular-nums">
                    {t("Exigence moyenne", "Average requirement")} {f1(f.exigence)} · {t("au niveau requis", "at required level")} {f.auNiveau} /{" "}
                    {f.total}
                    {f.evaluees < f.total &&
                      t(
                        ` · ${f.total - f.evaluees} non évaluée${f.total - f.evaluees > 1 ? "s" : ""}`,
                        ` · ${f.total - f.evaluees} not assessed`,
                      )}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-1.5 text-[0.72rem] text-ink-3">
              <span className="inline-block h-3 w-0.5 rounded-full bg-ink" aria-hidden />
              {t("Repère : niveau moyen exigé pour intervenir seul", "Marker: average level required to work alone")}
            </p>
          </Carte>

          <CarteVerdict verdict={verdict} />

          <Carte className="p-5">
            <p className="surtitre mb-2">{t("Écarts au niveau requis", "Gaps to the required level")}</p>
            {verdict.statut === "incomplet" && ecarts.length === 0 ? (
              <p className="text-[0.85rem] text-ink-2">
                {t("Les écarts apparaissent au fil de l'évaluation.", "Gaps appear as you assess.")}
              </p>
            ) : ecarts.length === 0 ? (
              <p className="flex items-center gap-1.5 text-[0.85rem] text-good-ink">
                <CheckCircle2 className="size-3.5" aria-hidden />
                {t("Aucun écart sur les compétences évaluées.", "No gap on the skills assessed.")}
              </p>
            ) : (
              <ul className="flex flex-col gap-1.5">
                {ecarts.map((e) => (
                  <li key={e.competence.id} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.85rem]">
                    {e.bloquant ? (
                      <Pastille ton="critique">
                        <OctagonAlert className="size-3" aria-hidden />
                        {t("Bloquant", "Blocking")}
                      </Pastille>
                    ) : (
                      <Pastille ton="alerte">
                        <AlertTriangle className="size-3" aria-hidden />
                        {t("Non bloquant", "Non-blocking")}
                      </Pastille>
                    )}
                    <span className="text-ink">{e.competence.nom}</span>
                    <span className="text-ink-3 tabular-nums">
                      {e.actuel} → {e.competence.minimum}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
              <ActionsExport
                nomFichier={t("auto-evaluation-fde.md", "fde-self-assessment.md")}
                apercu={construireMarkdown(etat.niveaux, l)}
                construire={() => construireMarkdown(etat.niveaux, l, dateDuJour(l))}
              />
              <Bouton
                variante="discret"
                taille="sm"
                onClick={() => {
                  if (window.confirm(t("Effacer toute l'auto-évaluation ?", "Clear the whole self-assessment?"))) setEtat(INITIAL);
                }}
              >
                <RotateCcw className="size-3.5" aria-hidden />
                {t("Réinitialiser", "Reset")}
              </Bouton>
            </div>
          </Carte>
        </aside>
      </div>

      {/* --------------------------- Plan de progression --------------------------- */}
      <section aria-labelledby="titre-plan-progression">
        <TitreSection
          id="titre-plan-progression"
          titre={t("Plan de progression", "Development plan")}
          description={t(
            "Généré à partir des écarts : écarts bloquants d'abord, puis les plus grands. À discuter avec le mentor, qui fixe les preuves attendues.",
            "Generated from the gaps: blocking gaps first, then the largest. To be discussed with the mentor, who sets the evidence expected.",
          )}
        />
        {ecarts.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line-strong px-6 py-8 text-center text-[0.9rem] text-ink-2">
            {verdict.statut === "incomplet"
              ? t(
                  "Évaluez vos compétences : chaque niveau inférieur au minimum requis ajoutera ici une ligne de plan.",
                  "Assess your skills: each level below the required minimum will add a line to the plan here.",
                )
              : t(
                  "Aucun écart au niveau minimal. Choisissez avec le mentor une ou deux compétences à porter au niveau Référent.",
                  `No gap to the minimum level. Choose one or two skills with the mentor to bring to the ${nomNiveau(4, l)} level.`,
                )}
          </p>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {ecarts.map((e) => (
              <Carte key={e.competence.id} className="flex flex-col p-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {e.bloquant ? (
                    <Pastille ton="critique">
                      <OctagonAlert className="size-3" aria-hidden />
                      {t("Écart bloquant", "Blocking gap")}
                    </Pastille>
                  ) : (
                    <Pastille ton="alerte">
                      <AlertTriangle className="size-3" aria-hidden />
                      {t("Écart non bloquant", "Non-blocking gap")}
                    </Pastille>
                  )}
                  <Pastille>
                    {t("Niveau", "Level")} {e.actuel} → {t("visé", "target")} {e.competence.minimum} ({nomNiveau(e.competence.minimum, l)})
                  </Pastille>
                </div>
                <h3 className="mt-2 font-semibold text-ink">{e.competence.nom}</h3>
                <p className="surtitre mt-3 mb-1">{t("Ce qu'il faut savoir faire", "What you need to be able to do")}</p>
                <ul className="flex flex-col gap-1.5">
                  {e.competence.niveaux.slice(e.actuel, e.competence.minimum).map((texte, i) => (
                    <li key={texte} className="text-[0.87rem] leading-snug text-ink">
                      <span className="font-medium text-ink-3">
                        {t("Niveau", "Level")} {e.actuel + i + 1} ·{" "}
                      </span>
                      {texte}
                    </li>
                  ))}
                </ul>
                <p className="surtitre mt-3 mb-1">{t("Ressources", "Resources")}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {e.competence.ressources.map((r) => (
                    <li key={r.href}>
                      <LienRessource ressource={r} />
                    </li>
                  ))}
                </ul>
              </Carte>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function CarteVerdict({ verdict }: { verdict: Verdict }) {
  const t = useT();
  if (verdict.statut === "incomplet") {
    return (
      <div className="rounded-xl border border-dashed border-line-strong p-5">
        <p className="surtitre">{t("Verdict de readiness client", "Client readiness verdict")}</p>
        <p className="mt-1 text-[0.9rem] text-ink-2">
          {t(
            `Évaluez les ${verdict.restantes} compétence${verdict.restantes > 1 ? "s" : ""} restante${verdict.restantes > 1 ? "s" : ""} pour obtenir le verdict.`,
            `Assess the ${verdict.restantes} remaining skill${verdict.restantes > 1 ? "s" : ""} to get the verdict.`,
          )}
        </p>
      </div>
    );
  }
  const styles = {
    pret: { cadre: "border-good/30 bg-good-soft", encre: "text-good-ink", Icone: CheckCircle2 },
    binome: { cadre: "border-warning/40 bg-warning-soft", encre: "text-warning-ink", Icone: AlertTriangle },
    "pas-pret": { cadre: "border-critical/30 bg-critical-soft", encre: "text-critical-ink", Icone: OctagonAlert },
  }[verdict.statut];
  return (
    <div className={cn("rounded-xl border p-5", styles.cadre)} role="status">
      <p className="surtitre">{t("Verdict de readiness client", "Client readiness verdict")}</p>
      <p className={cn("mt-1 flex items-center gap-2 text-[1.05rem] font-semibold", styles.encre)}>
        <styles.Icone className="size-5 flex-none" aria-hidden />
        {verdict.titre}
      </p>
      <p className="mt-1.5 text-[0.87rem] leading-relaxed text-ink">{verdict.texte}</p>
      <p className="mt-2 text-[0.78rem] text-ink-2">
        {t("À confirmer en revue avec le mentor et le lead de mission.", "To be confirmed in review with the mentor and the mission lead.")}
      </p>
    </div>
  );
}

function LigneCompetence({
  competence: c,
  niveau,
  onChoisir,
}: {
  competence: Competence;
  niveau: Niveau | undefined;
  onChoisir: (n: Niveau) => void;
}) {
  const l = useLangue();
  const t = useT();
  const { NIVEAUX } = competences(l);
  const nom = (n: number) => nomNiveau(n, l);
  const sousMinimum = niveau !== undefined && niveau < c.minimum;
  return (
    <Carte id={`competence-${c.id}`} className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-[14rem] flex-1">
          <p className="flex flex-wrap items-center gap-1.5">
            <span className="text-[0.92rem] font-semibold text-ink">{c.nom}</span>
            {c.critique && <Pastille ton="accent">{t("Critique", "Critical")}</Pastille>}
            <Pastille>
              {t("Minimum :", "Minimum:")} {c.minimum} · {nom(c.minimum)}
            </Pastille>
          </p>
          <p className="mt-0.5 text-[0.82rem] leading-snug text-ink-3">{c.description}</p>
        </div>
        <div role="radiogroup" aria-label={t(`Niveau en ${c.nom}`, `Level in ${c.nom}`)} className="flex gap-1">
          {NIVEAUX.map((n) => (
            <button
              key={n.niveau}
              type="button"
              role="radio"
              aria-checked={niveau === n.niveau}
              title={n.nom}
              onClick={() => onChoisir(n.niveau)}
              className={cn(
                "size-8 rounded-md text-[0.82rem] font-semibold transition-colors",
                niveau === n.niveau ? "bg-ink text-bg" : "border border-line text-ink-2 hover:border-line-strong",
              )}
            >
              <span aria-hidden>{n.niveau}</span>
              <span className="sr-only">
                {n.niveau} — {n.nom}
              </span>
            </button>
          ))}
        </div>
      </div>
      <ol className="mt-3 grid gap-1.5 md:grid-cols-2">
        {c.niveaux.map((texte, i) => {
          const n = (i + 1) as Niveau;
          const actif = niveau === n;
          return (
            <li
              key={texte}
              className={cn(
                "rounded-md border px-2.5 py-1.5 text-[0.8rem] leading-snug",
                actif ? "border-ink bg-surface-2 text-ink" : "border-line text-ink-2",
                n === c.minimum && !actif && "border-dashed border-line-strong",
              )}
            >
              <span className="font-semibold text-ink">
                {n}. {nom(n)}
                {n === c.minimum && <span className="font-normal text-ink-3">{t(" · minimum requis", " · required minimum")}</span>}
              </span>
              <span className="mt-0.5 block">{texte}</span>
            </li>
          );
        })}
      </ol>
      {sousMinimum && (
        <p className={cn("mt-2 flex items-center gap-1.5 text-[0.8rem]", c.critique ? "text-critical-ink" : "text-warning-ink")}>
          {c.critique ? <OctagonAlert className="size-3.5" aria-hidden /> : <AlertTriangle className="size-3.5" aria-hidden />}
          {t(
            `${c.critique ? "Écart bloquant" : "Écart non bloquant"} : niveau ${niveau}, minimum requis ${c.minimum}.`,
            `${c.critique ? "Blocking gap" : "Non-blocking gap"}: level ${niveau}, required minimum ${c.minimum}.`,
          )}
        </p>
      )}
    </Carte>
  );
}
