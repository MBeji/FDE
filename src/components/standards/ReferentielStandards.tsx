"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  BookOpen,
  MinusCircle,
  Search,
} from "lucide-react";
import { ActionsResultat } from "@/components/outils/commun";
import { Bouton, CLASSES_SAISIE, Champ, Jauge, OngletsSegmentes, Pastille, Vide } from "@/components/ui";
import { cn } from "@/lib/cn";
import { creerStock, useStock } from "@/lib/stockage";
import type { DomaineStandards, NiveauStandard, Standard } from "@/data/standards";
import { standards as standardsDe } from "@/data/i18n/standards";
import { useLangue, useT } from "@/i18n/client";
import { tr, type Langue } from "@/i18n/langues";

/* ------------------------------------------------------------------ */
/* État de la revue, conservé localement                               */
/* ------------------------------------------------------------------ */

type Statut = "conforme" | "ecart" | "na";

const JALONS_IDS = ["", "fin-conception", "avant-pilote", "avant-production"] as const;
type Jalon = (typeof JALONS_IDS)[number];

function jalons(l: Langue): Record<Jalon, string> {
  return {
    "": tr(l, "Non précisé", "Not specified"),
    "fin-conception": tr(l, "Fin de conception (G4)", "End of design (G4)"),
    "avant-pilote": tr(l, "Avant le pilote", "Before the pilot"),
    "avant-production": tr(l, "Avant la mise en production", "Before go-live"),
  };
}

interface EtatRevue {
  objet: string;
  jalon: Jalon;
  statuts: Record<string, Statut>;
  notes: Record<string, string>;
}

const INITIAL: EtatRevue = { objet: "", jalon: "", statuts: {}, notes: {} };
const stockRevue = creerStock<EtatRevue>("fde-atlas:standards:v1", INITIAL);
/** Mode conservé : on retrouve la revue en cours après un rechargement ou un aller-retour. */
const stockMode = creerStock<"consulter" | "revue">("fde-atlas:standards:mode:v1", "consulter");

const STATUTS: Record<Statut, { nom: string; nomEn: string; icone: typeof CheckCircle2; actif: string }> = {
  conforme: { nom: "Conforme", nomEn: "Compliant", icone: CheckCircle2, actif: "border-good/30 bg-good-soft text-good-ink" },
  ecart: { nom: "Écart", nomEn: "Gap", icone: AlertTriangle, actif: "border-critical/30 bg-critical-soft text-critical-ink" },
  na: { nom: "Non applicable", nomEn: "Not applicable", icone: MinusCircle, actif: "border-line-strong bg-surface-2 text-ink" },
};

const TONS_NIVEAU: Record<NiveauStandard, "plein" | "accent" | "neutre"> = {
  obligatoire: "plein",
  recommande: "accent",
  contextuel: "neutre",
};

const ORDRE_NIVEAUX: NiveauStandard[] = ["obligatoire", "recommande", "contextuel"];

const TOTAL = standardsDe("fr").DOMAINES_STANDARDS.reduce((n, d) => n + d.standards.length, 0);

function normaliser(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function texteRecherche(s: Standard, l: Langue) {
  const { REFERENTIELS_EXTERNES } = standardsDe(l);
  return normaliser(
    [
      s.id,
      s.enonce,
      s.pourquoi,
      s.verification,
      s.condition ?? "",
      s.exemple ?? "",
      ...s.references.map((r) => REFERENTIELS_EXTERNES[r].nom),
    ].join(" "),
  );
}

/* ------------------------------------------------------------------ */
/* Synthèse et export                                                  */
/* ------------------------------------------------------------------ */

interface Synthese {
  evalues: number;
  obligatoires: number;
  obligatoiresConformes: number;
  obligatoiresApplicables: number;
  obligatoiresNonEvalues: number;
  ecarts: Record<NiveauStandard, number>;
  totalEcarts: number;
  taux: number | null;
}

function calculerSynthese(etat: EtatRevue, l: Langue): Synthese {
  const { DOMAINES_STANDARDS } = standardsDe(l);
  const ecarts: Record<NiveauStandard, number> = { obligatoire: 0, recommande: 0, contextuel: 0 };
  let evalues = 0;
  let obligatoires = 0;
  let obligatoiresConformes = 0;
  let obligatoiresNa = 0;
  let obligatoiresNonEvalues = 0;
  for (const d of DOMAINES_STANDARDS) {
    for (const s of d.standards) {
      const st = etat.statuts[s.id];
      if (st) evalues++;
      if (st === "ecart") ecarts[s.niveau]++;
      if (s.niveau === "obligatoire") {
        obligatoires++;
        if (st === "conforme") obligatoiresConformes++;
        else if (st === "na") obligatoiresNa++;
        else if (!st) obligatoiresNonEvalues++;
      }
    }
  }
  const obligatoiresApplicables = obligatoires - obligatoiresNa;
  const evaluesApplicables = obligatoiresApplicables - obligatoiresNonEvalues;
  return {
    evalues,
    obligatoires,
    obligatoiresConformes,
    obligatoiresApplicables,
    obligatoiresNonEvalues,
    ecarts,
    totalEcarts: ecarts.obligatoire + ecarts.recommande + ecarts.contextuel,
    taux: evaluesApplicables > 0 ? obligatoiresConformes / evaluesApplicables : null,
  };
}

function pct(x: number, l: Langue) {
  return tr(l, `${Math.round(x * 100)} %`, `${Math.round(x * 100)}%`);
}

function genererMarkdown(etat: EtatRevue, syn: Synthese, l: Langue): string {
  const { DOMAINES_STANDARDS, NIVEAUX } = standardsDe(l);
  const lignesMd: string[] = [];
  const t = <T,>(fr: T, en: T) => tr(l, fr, en);
  lignesMd.push(t("# Revue des standards d'ingénierie", "# Engineering standards review"), "");
  if (etat.objet.trim()) lignesMd.push(t(`**Objet de la revue** : ${etat.objet.trim()}`, `**Scope of the review**: ${etat.objet.trim()}`), "");
  if (etat.jalon) lignesMd.push(t(`**Jalon** : ${jalons(l)[etat.jalon]}`, `**Gate**: ${jalons(l)[etat.jalon]}`), "");
  lignesMd.push(t("## Synthèse", "## Summary"), "");
  lignesMd.push(t(`- Standards évalués : ${syn.evalues} sur ${TOTAL}`, `- Standards assessed: ${syn.evalues} of ${TOTAL}`));
  const evaluesApplicables = syn.obligatoiresApplicables - syn.obligatoiresNonEvalues;
  lignesMd.push(
    t(
      `- Conformité des obligatoires : ${syn.taux === null ? "non calculable (aucun obligatoire applicable évalué)" : pct(syn.taux, l)} (${syn.obligatoiresConformes} conformes sur ${evaluesApplicables} applicables évalués)`,
      `- Mandatory compliance: ${syn.taux === null ? "cannot be calculated (no applicable mandatory standard assessed)" : pct(syn.taux, l)} (${syn.obligatoiresConformes} compliant of ${evaluesApplicables} applicable assessed)`,
    ),
  );
  if (syn.obligatoiresNonEvalues > 0)
    lignesMd.push(t(`- Obligatoires non évalués : ${syn.obligatoiresNonEvalues}`, `- Mandatory standards not assessed: ${syn.obligatoiresNonEvalues}`));
  lignesMd.push(
    t(
      `- Écarts : ${syn.ecarts.obligatoire} obligatoires, ${syn.ecarts.recommande} recommandés, ${syn.ecarts.contextuel} contextuels`,
      `- Gaps: ${syn.ecarts.obligatoire} mandatory, ${syn.ecarts.recommande} recommended, ${syn.ecarts.contextuel} contextual`,
    ),
    "",
  );
  lignesMd.push(
    t(
      "> Rappel : tout écart à un standard obligatoire est inscrit au registre RAID et arbitré ; un écart à un standard recommandé est justifié par écrit.",
      "> Reminder: any gap against a mandatory standard is entered in the RAID log and decided; a gap against a recommended standard is justified in writing.",
    ),
    "",
  );

  lignesMd.push(t("## Écarts", "## Gaps"), "");
  if (syn.totalEcarts === 0) lignesMd.push(t("Aucun écart relevé.", "No gap found."), "");
  for (const d of DOMAINES_STANDARDS) {
    const ecarts = d.standards
      .filter((s) => etat.statuts[s.id] === "ecart")
      .sort((a, b) => ORDRE_NIVEAUX.indexOf(a.niveau) - ORDRE_NIVEAUX.indexOf(b.niveau));
    if (!ecarts.length) continue;
    lignesMd.push(`### ${d.nom}`, "");
    for (const s of ecarts) {
      lignesMd.push(t(`- **${s.id} — ${NIVEAUX[s.niveau].nom}** : ${s.enonce}`, `- **${s.id} — ${NIVEAUX[s.niveau].nom}**: ${s.enonce}`));
      lignesMd.push(t(`  - Pourquoi : ${s.pourquoi}`, `  - Why: ${s.pourquoi}`));
      const note = etat.notes[s.id]?.trim();
      const texteNote = note
        ? note.replace(/\s*\n\s*/g, " ")
        : t("à compléter (constat, propriétaire, date de résorption)", "to be completed (finding, owner, resolution date)");
      lignesMd.push(t(`  - Note : ${texteNote}`, `  - Note: ${texteNote}`));
    }
    lignesMd.push("");
  }

  const autres = (statut: Statut, titre: string) => {
    const lignes: string[] = [];
    for (const d of DOMAINES_STANDARDS) {
      const liste = d.standards.filter((s) => etat.statuts[s.id] === statut);
      if (!liste.length) continue;
      lignes.push(`### ${d.nom}`, "");
      for (const s of liste) {
        const note = etat.notes[s.id]?.trim();
        const texteNote = note ? note.replace(/\s*\n\s*/g, " ") : "";
        lignes.push(`- ${s.id} — ${s.enonce}${note ? t(` *Note : ${texteNote}*`, ` *Note: ${texteNote}*`) : ""}`);
      }
      lignes.push("");
    }
    if (lignes.length) lignesMd.push(`## ${titre}`, "", ...lignes);
  };
  autres("na", t("Non applicables", "Not applicable"));
  autres("conforme", t("Conformes", "Compliant"));

  const nonEvalues = DOMAINES_STANDARDS.flatMap((d) => d.standards).filter((s) => !etat.statuts[s.id]);
  if (nonEvalues.length) {
    lignesMd.push(t("## Non évalués", "## Not assessed"), "");
    lignesMd.push(nonEvalues.map((s) => s.id).join(", "), "");
  }
  return lignesMd.join("\n");
}

/* ------------------------------------------------------------------ */
/* Composants                                                          */
/* ------------------------------------------------------------------ */

function SelecteurStatut({
  standard,
  valeur,
  onChange,
}: {
  standard: Standard;
  valeur: Statut | undefined;
  onChange: (s: Statut | undefined) => void;
}) {
  const t = useT();
  return (
    <div role="radiogroup" aria-label={t(`Statut de ${standard.id}`, `Status of ${standard.id}`)} className="flex flex-wrap gap-1">
      {(Object.keys(STATUTS) as Statut[]).map((s) => {
        const { icone: Icone, actif } = STATUTS[s];
        const nom = t(STATUTS[s].nom, STATUTS[s].nomEn);
        const choisi = valeur === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={choisi}
            onClick={() => onChange(choisi ? undefined : s)}
            className={cn(
              "inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[0.75rem] font-medium transition-colors",
              choisi ? actif : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
            )}
          >
            <Icone className="size-3.5" aria-hidden />
            {nom}
          </button>
        );
      })}
    </div>
  );
}

function LigneStandard({
  standard,
  deplie,
  onBasculer,
  revue,
  statut,
  note,
  onStatut,
  onNote,
}: {
  standard: Standard;
  deplie: boolean;
  onBasculer: () => void;
  revue: boolean;
  statut: Statut | undefined;
  note: string;
  onStatut: (s: Statut | undefined) => void;
  onNote: (n: string) => void;
}) {
  const t = useT();
  const { NIVEAUX, REFERENTIELS_EXTERNES } = standardsDe(useLangue());
  const s = standard;
  const idDetail = `detail-${s.id}`;
  const afficherNote = revue && (deplie || statut === "ecart" || note.length > 0);
  return (
    <li id={s.id} className="scroll-mt-20 rounded-xl border border-line bg-surface shadow-card">
      <div className="flex flex-col gap-2 p-3.5 sm:p-4">
        <button
          type="button"
          onClick={onBasculer}
          aria-expanded={deplie}
          aria-controls={idDetail}
          className="flex w-full items-start gap-3 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[0.72rem] text-ink-3">{s.id}</span>
              <Pastille ton={TONS_NIVEAU[s.niveau]}>{NIVEAUX[s.niveau].nom}</Pastille>
              {revue && statut && (
                <span className="sr-only">
                  {t("Statut :", "Status:")} {t(STATUTS[statut].nom, STATUTS[statut].nomEn)}
                </span>
              )}
            </span>
            <span className="mt-1.5 block text-[0.9rem] leading-relaxed font-medium text-ink">{s.enonce}</span>
            {s.condition && (
              <span className="mt-1 block text-[0.8rem] leading-snug text-ink-2">
                <span className="font-medium text-ink">{t("S'applique si : ", "Applies if: ")}</span>
                {s.condition}
              </span>
            )}
          </span>
          <ChevronDown
            className={cn("mt-1 size-4 flex-none text-ink-3 transition-transform", deplie && "rotate-180")}
            aria-hidden
          />
        </button>
        {revue && <SelecteurStatut standard={s} valeur={statut} onChange={onStatut} />}
      </div>

      {deplie && (
        <div id={idDetail} className="border-t border-line px-3.5 py-3.5 sm:px-4">
          <dl className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            <div>
              <dt className="surtitre mb-1">{t("Pourquoi", "Why")}</dt>
              <dd className="text-[0.87rem] leading-relaxed text-ink-2">{s.pourquoi}</dd>
            </div>
            <div>
              <dt className="surtitre mb-1">{t("Vérification en revue", "Check during review")}</dt>
              <dd className="text-[0.87rem] leading-relaxed text-ink-2">{s.verification}</dd>
            </div>
            {s.exemple && (
              <div className="md:col-span-2">
                <dt className="surtitre mb-1">{t("Exemple Voxalis", "Voxalis example")}</dt>
                <dd className="text-[0.87rem] leading-relaxed text-ink-2">{s.exemple}</dd>
              </div>
            )}
            {s.references.length > 0 && (
              <div className="md:col-span-2">
                <dt className="surtitre mb-1.5">{t("Référentiels externes", "External frameworks")}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {s.references.map((r) => (
                    <Pastille key={r}>{REFERENTIELS_EXTERNES[r].nom}</Pastille>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}

      {afficherNote && (
        <div className="border-t border-line px-3.5 py-3 sm:px-4">
          <Champ
            libelle={t(`Note de revue — ${s.id}`, `Review note — ${s.id}`)}
            aide={
              statut === "ecart"
                ? s.niveau === "obligatoire"
                  ? t(
                      "Écart à un obligatoire : décrivez le constat, le propriétaire, la date de résorption et la référence RAID.",
                      "Gap against a mandatory standard: describe the finding, the owner, the resolution date and the RAID reference.",
                    )
                  : t(
                      "Décrivez le constat et la justification de l'écart, ou l'action prévue.",
                      "Describe the finding and the justification for the gap, or the planned action.",
                    )
                : undefined
            }
          >
            <textarea
              value={note}
              onChange={(e) => onNote(e.target.value)}
              rows={2}
              className={cn(CLASSES_SAISIE, "resize-y")}
              placeholder={t("Constat, preuve consultée, action prévue…", "Finding, evidence reviewed, planned action…")}
            />
          </Champ>
        </div>
      )}
    </li>
  );
}

function BandeauSynthese({ syn }: { syn: Synthese }) {
  const l = useLangue();
  const t = useT();
  const { NIVEAUX } = standardsDe(l);
  return (
    <div className="grid gap-4 rounded-xl border border-line bg-surface p-4 shadow-card md:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <p className="surtitre mb-1">{t("Conformité des obligatoires", "Mandatory compliance")}</p>
        <p className="text-[1.6rem] leading-none font-semibold text-ink tabular-nums">
          {syn.taux === null ? "—" : pct(syn.taux, l)}
        </p>
        <Jauge valeur={syn.taux ?? 0} libelle={t("Conformité des standards obligatoires", "Compliance with mandatory standards")} className="mt-2.5" />
        <p className="mt-1.5 text-[0.78rem] text-ink-3">
          {t(
            `${syn.obligatoiresConformes} conformes sur ${syn.obligatoiresApplicables - syn.obligatoiresNonEvalues} applicables évalués`,
            `${syn.obligatoiresConformes} compliant of ${syn.obligatoiresApplicables - syn.obligatoiresNonEvalues} applicable assessed`,
          )}
          {syn.obligatoiresNonEvalues > 0 &&
            t(
              ` · ${syn.obligatoiresNonEvalues} obligatoires restent à évaluer`,
              ` · ${syn.obligatoiresNonEvalues} mandatory standards still to assess`,
            )}
        </p>
      </div>
      <div>
        <p className="surtitre mb-1.5">{t("Écarts par niveau", "Gaps by level")}</p>
        <ul className="flex flex-col gap-1">
          {ORDRE_NIVEAUX.map((n) => (
            <li key={n} className="flex items-center justify-between gap-2 text-[0.85rem] text-ink-2">
              <span>{NIVEAUX[n].nom}</span>
              {syn.ecarts[n] > 0 ? (
                <Pastille ton={n === "obligatoire" ? "critique" : "alerte"}>
                  <AlertTriangle className="size-3" aria-hidden />
                  {syn.ecarts[n]} {t(`écart${syn.ecarts[n] > 1 ? "s" : ""}`, `gap${syn.ecarts[n] > 1 ? "s" : ""}`)}
                </Pastille>
              ) : (
                <span className="text-[0.8rem] text-ink-3 tabular-nums">0</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="surtitre mb-1.5">{t("Avancement", "Progress")}</p>
        <p className="text-[0.85rem] text-ink-2">
          <span className="font-semibold text-ink tabular-nums">{syn.evalues}</span>{" "}
          {t(`standards évalués sur ${TOTAL}`, `standards assessed of ${TOTAL}`)}
        </p>
        <Jauge valeur={syn.evalues / TOTAL} libelle={t("Avancement de la revue", "Review progress")} className="mt-2" />
        {syn.ecarts.obligatoire > 0 ? (
          <p className="mt-2 flex items-start gap-1.5 text-[0.78rem] leading-snug text-critical-ink">
            <AlertTriangle className="mt-px size-3.5 flex-none" aria-hidden />
            {t(
              "Écart sur un obligatoire : inscription au RAID et arbitrage avant de franchir le jalon.",
              "Gap on a mandatory standard: enter it in the RAID log and get a decision before passing the gate.",
            )}
          </p>
        ) : syn.evalues > 0 && syn.obligatoiresNonEvalues === 0 ? (
          <p className="mt-2 flex items-start gap-1.5 text-[0.78rem] leading-snug text-good-ink">
            <CheckCircle2 className="mt-px size-3.5 flex-none" aria-hidden />
            {t("Tous les obligatoires sont évalués, sans écart.", "All mandatory standards are assessed, with no gap.")}
          </p>
        ) : null}
      </div>
    </div>
  );
}

const CLASSES_SELECT =
  "h-9 rounded-lg border border-line bg-bg px-2.5 text-[0.84rem] text-ink outline-none hover:border-line-strong focus:border-accent";

type FiltreStatut = "" | "a-evaluer" | Statut;

export function ReferentielStandards() {
  const [mode, setMode] = useStock(stockMode);
  const [requete, setRequete] = useState("");
  const [domaine, setDomaine] = useState("");
  const [niveau, setNiveau] = useState<NiveauStandard | "">("");
  const [filtreStatut, setFiltreStatut] = useState<FiltreStatut>("");
  const [ouverts, setOuverts] = useState<Set<string>>(() => new Set());
  const [etat, setEtat] = useStock(stockRevue);
  const revue = mode === "revue";
  const l = useLangue();
  const t = useT();
  const { DOMAINES_STANDARDS, NIVEAUX } = standardsDe(l);
  const JALONS = jalons(l);

  const visibles: { domaine: DomaineStandards; standards: Standard[] }[] = useMemo(() => {
    const termes = normaliser(requete).split(/\s+/).filter(Boolean);
    return DOMAINES_STANDARDS.filter((d) => !domaine || d.id === domaine)
      .map((d) => ({
        domaine: d,
        standards: d.standards.filter((s) => {
          if (niveau && s.niveau !== niveau) return false;
          if (revue && filtreStatut) {
            const st = etat.statuts[s.id];
            if (filtreStatut === "a-evaluer" ? st : st !== filtreStatut) return false;
          }
          if (!termes.length) return true;
          const texte = texteRecherche(s, l);
          return termes.every((x) => texte.includes(x));
        }),
      }))
      .filter((g) => g.standards.length > 0);
  }, [requete, domaine, niveau, revue, filtreStatut, etat.statuts, DOMAINES_STANDARDS, l]);

  const nbVisibles = visibles.reduce((n, g) => n + g.standards.length, 0);
  const syn = useMemo(() => calculerSynthese(etat, l), [etat, l]);
  const markdown = useMemo(() => genererMarkdown(etat, syn, l), [etat, syn, l]);

  const basculer = (id: string) =>
    setOuverts((o) => {
      const n = new Set(o);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const toutDeplier = () => setOuverts(new Set(visibles.flatMap((g) => g.standards.map((s) => s.id))));

  const definirStatut = (id: string, st: Statut | undefined) =>
    setEtat((e) => {
      const statuts = { ...e.statuts };
      if (st) statuts[id] = st;
      else delete statuts[id];
      return { ...e, statuts };
    });
  const definirNote = (id: string, note: string) =>
    setEtat((e) => {
      const notes = { ...e.notes };
      if (note) notes[id] = note;
      else delete notes[id];
      return { ...e, notes };
    });

  const filtresActifs = Boolean(requete || domaine || niveau || (revue && filtreStatut));

  return (
    <div>
      {/* Mode */}
      <OngletsSegmentes
        className="mb-4"
        libelle={t("Mode d'utilisation", "Mode")}
        prefixeId="standards"
        valeur={mode}
        onChange={setMode}
        onglets={[
          { id: "consulter", nom: t("Consulter", "Browse"), icone: BookOpen },
          { id: "revue", nom: t("Mener une revue", "Run a review"), icone: ClipboardCheck },
        ]}
      />

      <div id="standards-panneau" role="tabpanel" aria-labelledby={`standards-onglet-${mode}`}>
        {revue && (
          <section aria-label={t("Revue en cours", "Review in progress")} className="mb-6 flex flex-col gap-4">
            <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
              <Champ
                libelle={t("Objet de la revue", "Scope of the review")}
                aide={t("Système, périmètre et version revus.", "System, scope and version reviewed.")}
              >
                <input
                  value={etat.objet}
                  onChange={(e) => setEtat((x) => ({ ...x, objet: e.target.value }))}
                  className={CLASSES_SAISIE}
                  placeholder={t(
                    "Ex. : SAV Augmenté, agents Qualification et Diagnostic, avant le pilote de Nantes",
                    "E.g. Augmented Support, Qualification and Diagnostic Agents, before the Nantes pilot",
                  )}
                />
              </Champ>
              <Champ libelle={t("Jalon", "Gate")}>
                <select
                  value={etat.jalon}
                  onChange={(e) => setEtat((x) => ({ ...x, jalon: e.target.value as Jalon }))}
                  className={CLASSES_SAISIE}
                >
                  {JALONS_IDS.map((j) => (
                    <option key={j} value={j}>
                      {JALONS[j]}
                    </option>
                  ))}
                </select>
              </Champ>
            </div>
            <BandeauSynthese syn={syn} />
            <ActionsResultat
              outil="revue-standards"
              titre={`${t("Revue des standards d'ingénierie", "Engineering standards review")}${etat.objet.trim() ? ` — ${etat.objet.trim()}` : ""}`}
              resume={t(
                `${syn.evalues}/${TOTAL} évalués · obligatoires conformes : ${syn.taux === null ? "—" : pct(syn.taux, l)} · écarts : ${syn.ecarts.obligatoire} obligatoires, ${syn.ecarts.recommande} recommandés, ${syn.ecarts.contextuel} contextuels`,
                `${syn.evalues}/${TOTAL} assessed · mandatory compliant: ${syn.taux === null ? "—" : pct(syn.taux, l)} · gaps: ${syn.ecarts.obligatoire} mandatory, ${syn.ecarts.recommande} recommended, ${syn.ecarts.contextuel} contextual`,
              )}
              markdown={markdown}
              donnees={etat}
              onReinitialiser={() => setEtat(INITIAL)}
            />
          </section>
        )}

        {/* Filtres */}
        <div
          className={cn(
            "mb-4 grid gap-3 rounded-xl border border-line bg-surface p-3.5 sm:grid-cols-2",
            revue ? "lg:grid-cols-[1.4fr_1fr_auto_1fr]" : "lg:grid-cols-[1.4fr_1fr_auto]",
          )}
        >
          <label className="flex flex-col gap-1">
            <span className="text-[0.72rem] font-medium text-ink-3">{t("Recherche", "Search")}</span>
            <span className="flex h-9 items-center gap-2 rounded-lg border border-line bg-bg px-2.5 focus-within:border-accent">
              <Search className="size-3.5 flex-none text-ink-3" aria-hidden />
              <input
                type="search"
                value={requete}
                onChange={(e) => setRequete(e.target.value)}
                placeholder={t("Secret, golden set, OWASP, AGT-03…", "Secret, golden set, OWASP, AGT-03…")}
                className="w-full bg-transparent text-[0.84rem] outline-none placeholder:text-ink-3"
              />
            </span>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[0.72rem] font-medium text-ink-3">{t("Domaine", "Domain")}</span>
            <select value={domaine} onChange={(e) => setDomaine(e.target.value)} className={CLASSES_SELECT}>
              <option value="">{t("Tous les domaines", "All domains")}</option>
              {DOMAINES_STANDARDS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nom}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-col gap-1">
            <span id="filtre-niveau" className="text-[0.72rem] font-medium text-ink-3">
              {t("Niveau", "Level")}
            </span>
            <div role="group" aria-labelledby="filtre-niveau" className="flex min-h-9 flex-wrap items-center gap-1.5">
              {ORDRE_NIVEAUX.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={niveau === n}
                  onClick={() => setNiveau(niveau === n ? "" : n)}
                  className={cn(
                    "rounded-md border px-2 py-0.5 text-[0.78rem] transition-colors",
                    niveau === n
                      ? "border-ink bg-ink font-medium text-bg"
                      : "border-line text-ink-2 hover:border-line-strong hover:text-ink",
                  )}
                >
                  {NIVEAUX[n].nom}
                </button>
              ))}
            </div>
          </div>
          {revue && (
            <label className="flex flex-col gap-1">
              <span className="text-[0.72rem] font-medium text-ink-3">{t("Statut de revue", "Review status")}</span>
              <select
                value={filtreStatut}
                onChange={(e) => setFiltreStatut(e.target.value as FiltreStatut)}
                className={CLASSES_SELECT}
              >
                <option value="">{t("Tous", "All")}</option>
                <option value="a-evaluer">{t("À évaluer", "To assess")}</option>
                <option value="ecart">{t("Écarts", "Gaps")}</option>
                <option value="conforme">{t("Conformes", "Compliant")}</option>
                <option value="na">{t("Non applicables", "Not applicable")}</option>
              </select>
            </label>
          )}
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.8rem] text-ink-3" aria-live="polite">
            {t(`${nbVisibles} standard${nbVisibles > 1 ? "s" : ""} sur ${TOTAL}`, `${nbVisibles} standard${nbVisibles > 1 ? "s" : ""} of ${TOTAL}`)}
            {filtresActifs && (
              <>
                {" · "}
                <button
                  type="button"
                  onClick={() => {
                    setRequete("");
                    setDomaine("");
                    setNiveau("");
                    setFiltreStatut("");
                  }}
                  className="font-medium text-accent hover:underline"
                >
                  {t("Effacer les filtres", "Clear filters")}
                </button>
              </>
            )}
          </p>
          <div className="flex gap-1">
            <Bouton variante="discret" taille="sm" onClick={toutDeplier} disabled={!nbVisibles}>
              {t("Tout déplier", "Expand all")}
            </Bouton>
            <Bouton variante="discret" taille="sm" onClick={() => setOuverts(new Set())} disabled={!ouverts.size}>
              {t("Tout replier", "Collapse all")}
            </Bouton>
          </div>
        </div>

        {!nbVisibles && (
          <Vide titre={t("Aucun standard ne correspond", "No standard matches")}>
            {t("Élargissez la recherche ou les filtres.", "Broaden the search or the filters.")}
          </Vide>
        )}

        <div className="flex flex-col gap-8">
          {visibles.map(({ domaine: d, standards }) => {
            const evaluesDomaine = d.standards.filter((s) => etat.statuts[s.id]).length;
            const ecartsDomaine = d.standards.filter((s) => etat.statuts[s.id] === "ecart").length;
            return (
              <section key={d.id} aria-labelledby={`domaine-${d.id}`}>
                <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
                  <div className="max-w-3xl">
                    <h2 id={`domaine-${d.id}`} className="text-[1.1rem] font-semibold tracking-tight text-ink">
                      {d.nom}
                    </h2>
                    <p className="mt-0.5 text-[0.88rem] text-ink-2">{d.intention}</p>
                  </div>
                  <p className="flex items-center gap-1.5 text-[0.78rem] text-ink-3">
                    {t(`${standards.length} sur ${d.standards.length}`, `${standards.length} of ${d.standards.length}`)}
                    {revue && (
                      <>
                        {" · "}
                        {t(`${evaluesDomaine} évalué${evaluesDomaine > 1 ? "s" : ""}`, `${evaluesDomaine} assessed`)}
                        {ecartsDomaine > 0 && (
                          <Pastille ton="critique">
                            <AlertTriangle className="size-3" aria-hidden />
                            {t(`${ecartsDomaine} écart${ecartsDomaine > 1 ? "s" : ""}`, `${ecartsDomaine} gap${ecartsDomaine > 1 ? "s" : ""}`)}
                          </Pastille>
                        )}
                      </>
                    )}
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {standards.map((s) => (
                    <LigneStandard
                      key={s.id}
                      standard={s}
                      deplie={ouverts.has(s.id)}
                      onBasculer={() => basculer(s.id)}
                      revue={revue}
                      statut={etat.statuts[s.id]}
                      note={etat.notes[s.id] ?? ""}
                      onStatut={(st) => definirStatut(s.id, st)}
                      onNote={(n) => definirNote(s.id, n)}
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
