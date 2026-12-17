"use client";

import { useState } from "react";
import { FlaskConical } from "lucide-react";
import { Colonnes } from "@/components/charts/Colonnes";
import { ActionsResultat, euros, fmt } from "@/components/outils/commun";
import { Bouton, CLASSES_SAISIE, Carte, Champ } from "@/components/ui";
import { useLangue, useT } from "@/i18n/client";
import type { Langue } from "@/i18n/langues";
import { cn } from "@/lib/cn";
import { creerStock, useStock } from "@/lib/stockage";

interface Etat {
  titre: string;
  volume: number;
  coutActuel: number;
  coutCible: number;
  captation: number;
  autresBenefices: number;
  investissement: number;
  recurrent: number;
  montee: [number, number, number];
  runAn1: number;
}

const INITIAL: Etat = {
  titre: "",
  volume: 0,
  coutActuel: 0,
  coutCible: 0,
  captation: 60,
  autresBenefices: 0,
  investissement: 0,
  recurrent: 0,
  montee: [25, 80, 100],
  runAn1: 35,
};

/** Hypothèses du business case du cas fil rouge. */
const VOXALIS_TITRE: Record<Langue, string> = {
  fr: "SAV Augmenté — Assistance & SAV Entreprises",
  en: "Augmented Support — Business Support & After-Sales",
};
const VOXALIS: Etat = {
  titre: VOXALIS_TITRE.fr,
  volume: 420000,
  coutActuel: 41,
  coutCible: 26,
  captation: 60,
  autresBenefices: 1620000,
  investissement: 3100000,
  recurrent: 1200000,
  montee: [22, 80, 100],
  runAn1: 33,
};

const SCENARIOS = {
  prudent: { nom: "Prudent", benefices: 0.7, couts: 1.15, texte: "Bénéfices −30 %, coûts +15 %" },
  central: { nom: "Central", benefices: 1, couts: 1, texte: "Hypothèses saisies" },
  ambitieux: { nom: "Ambitieux", benefices: 1.2, couts: 1, texte: "Bénéfices +20 %" },
} as const;
type Scenario = keyof typeof SCENARIOS;

/** Libellés anglais des scénarios. */
const SCENARIOS_EN: Record<Scenario, { nom: string; texte: string }> = {
  prudent: { nom: "Prudent", texte: "Benefits −30%, costs +15%" },
  central: { nom: "Central", texte: "Assumptions entered" },
  ambitieux: { nom: "Ambitious", texte: "Benefits +20%" },
};

const stock = creerStock<Etat>("fde-atlas:outil:business-case:v1", INITIAL);

function calculer(e: Etat, s: Scenario) {
  const { benefices: mb, couts: mc } = SCENARIOS[s];
  const potentiel = Math.max(0, e.coutActuel - e.coutCible) * e.volume;
  const capte = potentiel * (e.captation / 100);
  const regime = (capte + e.autresBenefices) * mb;
  const benefices = e.montee.map((m) => (regime * m) / 100);
  const couts = [(e.investissement + (e.recurrent * e.runAn1) / 100) * mc, e.recurrent * mc, e.recurrent * mc];
  const totalB = benefices.reduce((a, b) => a + b, 0);
  const totalC = couts.reduce((a, b) => a + b, 0);
  const net = totalB - totalC;

  // Délai de retour : premier mois où le cumul devient positif, en répartissant chaque année linéairement.
  let cumul = 0;
  let retour: number | null = null;
  for (let an = 0; an < 3 && retour === null; an++) {
    const mensuel = (benefices[an] - couts[an]) / 12;
    for (let mois = 1; mois <= 12; mois++) {
      cumul += mensuel;
      if (cumul >= 0 && (an > 0 || mois > 1 || mensuel > 0)) {
        retour = an * 12 + mois;
        break;
      }
    }
  }
  return { potentiel, capte: capte * mb, regime, benefices, couts, totalB, totalC, net, roi: totalC ? net / totalC : 0, retour };
}

function Nombre({
  libelle,
  valeur,
  onChange,
  suffixe,
  aide,
}: {
  libelle: string;
  valeur: number;
  onChange: (n: number) => void;
  suffixe?: string;
  aide?: string;
}) {
  return (
    <Champ libelle={libelle} aide={aide}>
      <span className="relative">
        <input
          type="number"
          min={0}
          value={valeur || ""}
          placeholder="0"
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className={cn(CLASSES_SAISIE, "tabular-nums", suffixe && "pr-9")}
        />
        {suffixe && <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[0.8rem] text-ink-3">{suffixe}</span>}
      </span>
    </Champ>
  );
}

export function OutilBusinessCase() {
  const l = useLangue();
  const t = useT();
  const sc = (s: Scenario) => (l === "en" ? SCENARIOS_EN[s] : SCENARIOS[s]);
  const eu = (n: number) => euros(n, l);
  const f = (n: number, d = 0) => fmt(n, d, l);
  const pct = (n: number) => t(`${f(n)} %`, `${f(n)}%`);
  const mois = (m: number | null, debut: boolean) =>
    m ? t(`${m}e mois`, `Month ${m}`) : debut ? t("Au-delà de 3 ans", "Beyond 3 years") : t("au-delà de 3 ans", "beyond 3 years");
  const annees = [t("Année 1", "Year 1"), t("Année 2", "Year 2"), t("Année 3", "Year 3")];
  const [e, setE] = useStock(stock);
  const [scenario, setScenario] = useState<Scenario>("central");
  const champ = <K extends keyof Etat>(k: K, v: Etat[K]) => setE({ ...e, [k]: v });
  const r = calculer(e, scenario);
  const tous = (Object.keys(SCENARIOS) as Scenario[]).map((s) => ({ s, ...calculer(e, s) }));
  const pret = r.regime > 0 || r.totalC > 0;

  const markdown = t(
    [
      `# Business case — ${e.titre || "[intitulé]"}`,
      "",
      "## Hypothèses",
      "",
      `- Volume annuel : ${f(e.volume)} cas`,
      `- Coût unitaire : ${f(e.coutActuel, 2)} € aujourd'hui, ${f(e.coutCible, 2)} € en cible`,
      `- Gain d'efficacité potentiel : ${eu(calculer(e, "central").potentiel)} par an, dont ${e.captation} % captés`,
      `- Autres bénéfices en régime de croisière : ${eu(e.autresBenefices)} par an`,
      `- Investissement initial : ${eu(e.investissement)} ; coût récurrent : ${eu(e.recurrent)} par an (${e.runAn1} % la première année)`,
      `- Montée en charge des bénéfices : ${e.montee.join(" %, ")} % sur trois ans`,
      "",
      "## Scénarios sur trois ans",
      "",
      "| Scénario | Valeur annuelle en croisière | Bénéfices | Coûts | Gain net | ROI | Retour sur investissement |",
      "| --- | --- | --- | --- | --- | --- | --- |",
      ...tous.map(
        (x) =>
          `| ${sc(x.s).nom} (${sc(x.s).texte.toLowerCase()}) | ${eu(x.regime)} | ${eu(x.totalB)} | ${eu(x.totalC)} | ${eu(x.net)} | ${pct(x.roi * 100)} | ${mois(x.retour, false)} |`,
      ),
      "",
      "## Flux du scénario central",
      "",
      "| | Année 1 | Année 2 | Année 3 |",
      "| --- | --- | --- | --- |",
      `| Bénéfices | ${calculer(e, "central").benefices.map(eu).join(" | ")} |`,
      `| Coûts | ${calculer(e, "central").couts.map(eu).join(" | ")} |`,
      "",
      "_Les gains de temps ne sont des économies que s'ils sont captés : préciser le mécanisme (départs non remplacés, sous-traitance, volume absorbé) et faire valider les hypothèses par la finance._",
      "",
    ],
    [
      `# Business case — ${e.titre || "[title]"}`,
      "",
      "## Assumptions",
      "",
      `- Annual volume: ${f(e.volume)} cases`,
      `- Unit cost: €${f(e.coutActuel, 2)} today, €${f(e.coutCible, 2)} in the target`,
      `- Potential efficiency gain: ${eu(calculer(e, "central").potentiel)} a year, of which ${e.captation}% captured`,
      `- Other benefits at steady state: ${eu(e.autresBenefices)} a year`,
      `- Initial investment: ${eu(e.investissement)}; recurring cost: ${eu(e.recurrent)} a year (${e.runAn1}% in the first year)`,
      `- Benefit ramp-up: ${e.montee.join("%, ")}% over three years`,
      "",
      "## Three-year scenarios",
      "",
      "| Scenario | Annual value at steady state | Benefits | Costs | Net gain | ROI | Payback |",
      "| --- | --- | --- | --- | --- | --- | --- |",
      ...tous.map(
        (x) =>
          `| ${sc(x.s).nom} (${sc(x.s).texte.toLowerCase()}) | ${eu(x.regime)} | ${eu(x.totalB)} | ${eu(x.totalC)} | ${eu(x.net)} | ${pct(x.roi * 100)} | ${mois(x.retour, false)} |`,
      ),
      "",
      "## Central scenario cash flows",
      "",
      "| | Year 1 | Year 2 | Year 3 |",
      "| --- | --- | --- | --- |",
      `| Benefits | ${calculer(e, "central").benefices.map(eu).join(" | ")} |`,
      `| Costs | ${calculer(e, "central").couts.map(eu).join(" | ")} |`,
      "",
      "_Time savings are only savings if they are captured: specify the mechanism (departures not replaced, subcontracting, volume absorbed) and have the assumptions validated by finance._",
      "",
    ],
  ).join("\n");

  return (
    <div className="grid gap-6 xl:grid-cols-[23rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <Carte className="flex flex-col gap-3.5 p-4">
          <Champ libelle={t("Intitulé", "Title")}>
            <input className={CLASSES_SAISIE} value={e.titre} placeholder={t("Domaine ou cas d'usage chiffré", "Domain or use case being costed")} onChange={(ev) => champ("titre", ev.target.value)} />
          </Champ>
          <p className="surtitre mt-1">{t("Bénéfices", "Benefits")}</p>
          <Nombre
            libelle={t("Volume annuel", "Annual volume")}
            valeur={e.volume}
            onChange={(n) => champ("volume", n)}
            suffixe={t("cas", "cases")}
            aide={t("Tickets, dossiers, commandes : l'unité d'œuvre du processus.", "Tickets, files, orders: the process's unit of work.")}
          />
          <div className="grid grid-cols-2 gap-3">
            <Nombre libelle={t("Coût unitaire actuel", "Current unit cost")} valeur={e.coutActuel} onChange={(n) => champ("coutActuel", n)} suffixe="€" />
            <Nombre libelle={t("Coût unitaire cible", "Target unit cost")} valeur={e.coutCible} onChange={(n) => champ("coutCible", n)} suffixe="€" />
          </div>
          <Nombre
            libelle={t("Taux de captation", "Capture rate")}
            valeur={e.captation}
            onChange={(n) => champ("captation", Math.min(100, n))}
            suffixe="%"
            aide={t("Part du gain d'efficacité réellement transformée en économies.", "Share of the efficiency gain actually turned into savings.")}
          />
          <Nombre
            libelle={t("Autres bénéfices annuels", "Other annual benefits")}
            valeur={e.autresBenefices}
            onChange={(n) => champ("autresBenefices", n)}
            suffixe="€"
            aide={t("Marge préservée ou gagnée, risque évité, en régime de croisière.", "Margin protected or gained, risk avoided, at steady state.")}
          />
          <p className="surtitre mt-1">{t("Coûts", "Costs")}</p>
          <Nombre
            libelle={t("Investissement initial", "Initial investment")}
            valeur={e.investissement}
            onChange={(n) => champ("investissement", n)}
            suffixe="€"
            aide={t("Équipe, plateforme, intégration, changement et formation.", "Team, platform, integration, change and training.")}
          />
          <Nombre
            libelle={t("Coût récurrent annuel", "Annual recurring cost")}
            valeur={e.recurrent}
            onChange={(n) => champ("recurrent", n)}
            suffixe="€"
            aide={t("Inférence, plateforme, exploitation, maintenance.", "Inference, platform, operations, maintenance.")}
          />
          <p className="surtitre mt-1">{t("Montée en charge", "Ramp-up")}</p>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <Nombre
                key={i}
                libelle={annees[i]}
                valeur={e.montee[i]}
                suffixe="%"
                onChange={(n) => {
                  const montee = [...e.montee] as Etat["montee"];
                  montee[i] = Math.min(100, n);
                  champ("montee", montee);
                }}
              />
            ))}
          </div>
          <Nombre libelle={t("Part du coût récurrent en année 1", "Share of recurring cost in year 1")} valeur={e.runAn1} onChange={(n) => champ("runAn1", Math.min(100, n))} suffixe="%" />
        </Carte>
        <Bouton taille="sm" className="self-start" onClick={() => setE({ ...VOXALIS, titre: VOXALIS_TITRE[l] })}>
          <FlaskConical className="size-3.5" aria-hidden />
          {t("Exemple Voxalis", "Voxalis example")}
        </Bouton>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="radiogroup" aria-label={t("Scénario", "Scenario")} className="flex rounded-lg border border-line bg-surface-2 p-0.5">
            {(Object.keys(SCENARIOS) as Scenario[]).map((id) => ({ id, s: sc(id) })).map(({ id, s }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={scenario === id}
                title={s.texte}
                onClick={() => setScenario(id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[0.82rem] font-medium transition-colors",
                  scenario === id ? "bg-surface text-ink shadow-card" : "text-ink-2 hover:text-ink",
                )}
              >
                {s.nom}
              </button>
            ))}
          </div>
          <p className="text-[0.78rem] text-ink-3">{sc(scenario).texte}</p>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { nom: t("Valeur annuelle en croisière", "Annual value at steady state"), valeur: eu(r.regime) },
            { nom: t("Gain net sur 3 ans", "Net gain over 3 years"), valeur: eu(r.net) },
            { nom: t("ROI sur 3 ans", "ROI over 3 years"), valeur: pct(r.roi * 100) },
            { nom: t("Retour sur investissement", "Payback"), valeur: mois(r.retour, true) },
          ].map((k) => (
            <Carte key={k.nom} className="px-4 py-3.5">
              <dt className="text-[0.76rem] text-ink-3">{k.nom}</dt>
              <dd className="mt-1 text-[1.45rem] leading-tight font-semibold tracking-tight text-ink">{pret ? k.valeur : "—"}</dd>
            </Carte>
          ))}
        </dl>

        <Carte className="p-4 sm:p-5">
          <h2 className="mb-3 text-[0.95rem] font-semibold text-ink">{t("Bénéfices et coûts par année", "Benefits and costs by year")}</h2>
          <Colonnes
            titre={t("Bénéfices et coûts par année", "Benefits and costs by year")}
            categories={annees}
            format={eu}
            series={[
              { nom: t("Bénéfices", "Benefits"), couleur: "var(--series-1)", valeurs: r.benefices },
              { nom: t("Coûts", "Costs"), couleur: "var(--series-2)", valeurs: r.couts },
            ]}
          />
          <div className="table-wrap mt-4 overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-[0.84rem]">
              <thead>
                <tr className="border-b border-line bg-surface-2 text-left text-[0.76rem] text-ink-2">
                  <th className="px-3 py-2 font-medium"> </th>
                  {[...annees, "Total"].map((c) => (
                    <th key={c} className="px-3 py-2 text-right font-medium">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {[
                  { nom: t("Bénéfices", "Benefits"), v: r.benefices, total: r.totalB },
                  { nom: t("Coûts", "Costs"), v: r.couts, total: r.totalC },
                  { nom: t("Flux net", "Net cash flow"), v: r.benefices.map((b, i) => b - r.couts[i]), total: r.net },
                ].map((ligne) => (
                  <tr key={ligne.nom} className="border-b border-line last:border-b-0 last:font-semibold">
                    <td className="px-3 py-2 text-ink">{ligne.nom}</td>
                    {ligne.v.map((x, i) => (
                      <td key={i} className="px-3 py-2 text-right text-ink">
                        {eu(x)}
                      </td>
                    ))}
                    <td className="px-3 py-2 text-right text-ink">{eu(ligne.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Carte>

        <Carte className="p-4 sm:p-5">
          <h2 className="mb-1 text-[0.95rem] font-semibold text-ink">{t("Du gain potentiel à la valeur captée", "From potential gain to captured value")}</h2>
          {l === "en" ? (
            <p className="mb-3 text-[0.84rem] leading-relaxed text-ink-2">
              The potential efficiency gain is <strong className="font-semibold text-ink">{eu(calculer(e, "central").potentiel)}</strong> a year.
              Only <strong className="font-semibold text-ink">{e.captation}%</strong> is counted as savings: time saved is only a saving if a
              mechanism captures it (departures not replaced, less subcontracting, volume absorbed with the same headcount).
            </p>
          ) : (
            <p className="mb-3 text-[0.84rem] leading-relaxed text-ink-2">
              Le gain d&apos;efficacité potentiel est de <strong className="font-semibold text-ink">{eu(calculer(e, "central").potentiel)}</strong> par
              an. Seuls <strong className="font-semibold text-ink">{e.captation} %</strong> sont retenus comme économies : un gain de temps n&apos;est une
              économie que si un mécanisme le capte (départs non remplacés, baisse de la sous-traitance, volume absorbé à effectif constant).
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-[0.84rem]">
              <thead>
                <tr className="border-b border-line text-left text-[0.76rem] text-ink-2">
                  <th className="py-2 pr-3 font-medium">{t("Scénario", "Scenario")}</th>
                  <th className="px-3 py-2 text-right font-medium">{t("Gain net 3 ans", "3-year net gain")}</th>
                  <th className="px-3 py-2 text-right font-medium">ROI</th>
                  <th className="py-2 pl-3 text-right font-medium">{t("Retour", "Payback")}</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {tous.map((x) => (
                  <tr key={x.s} className={cn("border-b border-line last:border-b-0", x.s === scenario && "font-semibold")}>
                    <td className="py-2 pr-3 text-ink">{sc(x.s).nom}</td>
                    <td className="px-3 py-2 text-right text-ink">{eu(x.net)}</td>
                    <td className="px-3 py-2 text-right text-ink">{pct(x.roi * 100)}</td>
                    <td className="py-2 pl-3 text-right text-ink">{x.retour ? mois(x.retour, true) : t("> 3 ans", "> 3 years")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Carte>

        <ActionsResultat
          outil="business-case"
          titre={`Business case — ${e.titre || t("sans intitulé", "untitled")}`}
          resume={t(
            `Scénario central : gain net ${eu(calculer(e, "central").net)} sur 3 ans, ROI ${pct(calculer(e, "central").roi * 100)}`,
            `Central scenario: net gain of ${eu(calculer(e, "central").net)} over 3 years, ROI ${pct(calculer(e, "central").roi * 100)}`,
          )}
          markdown={markdown}
          donnees={e}
          onReinitialiser={() => setE(INITIAL)}
        />
      </div>
    </div>
  );
}
