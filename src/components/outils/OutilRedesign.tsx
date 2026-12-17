"use client";

import { ArrowDown, ArrowUp, FlaskConical, Plus, Trash2 } from "lucide-react";
import { ActionsResultat, fmt } from "@/components/outils/commun";
import { Bouton, CLASSES_SAISIE, Carte, Champ, Vide } from "@/components/ui";
import { useLangue, useT } from "@/i18n/client";
import { tr, type Langue } from "@/i18n/langues";
import { cn } from "@/lib/cn";
import { creerStock, nouvelId, useStock } from "@/lib/stockage";

type Sort = "conserver" | "augmenter" | "agent" | "automatiser" | "eliminer";

/** Libellés anglais des décisions sur chaque étape. */
const NOMS_SORTS_EN: Record<Sort, string> = {
  conserver: "Keep human",
  augmenter: "Augment the human",
  agent: "Delegate to an agent",
  automatiser: "Automate by rule",
  eliminer: "Eliminate",
};

/** Hypothèses de gain par défaut, à défendre devant le terrain : ordre de grandeur, pas promesse. */
const SORTS: Record<Sort, { nom: string; gainTraitement: number; gainAttente: number; realise: string }> = {
  conserver: { nom: "Garder humain", gainTraitement: 0, gainAttente: 0, realise: "humain" },
  augmenter: { nom: "Augmenter l'humain", gainTraitement: 0.4, gainAttente: 0.2, realise: "humain" },
  agent: { nom: "Déléguer à un agent", gainTraitement: 0.85, gainAttente: 0.85, realise: "agent" },
  automatiser: { nom: "Automatiser par règle", gainTraitement: 0.95, gainAttente: 0.9, realise: "agent" },
  eliminer: { nom: "Éliminer", gainTraitement: 1, gainAttente: 1, realise: "" },
};

interface Etape {
  id: string;
  nom: string;
  acteur: string;
  traitement: number;
  attente: number;
  sort: Sort;
  autonomie: number;
}

interface Etat {
  nom: string;
  volume: number;
  eligibles: number;
  etapes: Etape[];
}

const INITIAL: Etat = { nom: "", volume: 0, eligibles: 100, etapes: [] };
const stock = creerStock<Etat>("fde-atlas:outil:redesign:v1", INITIAL);

const etape = (nom: string, acteur: string, traitement: number, attente: number, sort: Sort, autonomie = 3): Etape => ({
  id: nouvelId(),
  nom,
  acteur,
  traitement,
  attente,
  sort,
  autonomie,
});

/** Le traitement d'un incident PME chez Voxalis : 9 étapes, 4 passages de relais, 31 h de bout en bout. */
const exempleVoxalis = (l: Langue): Etat => {
  const n1 = tr(l, "Conseiller N1", "Tier-1 advisor");
  const n2 = tr(l, "Expert N2", "Tier-2 expert");
  return {
    nom: tr(l, "Traitement d'un incident technique PME", "Handling an SME technical incident"),
    volume: 260400,
    eligibles: 65,
    etapes: [
      etape(tr(l, "Enregistrement et qualification du ticket", "Ticket logging and qualification"), n1, 25, 0, "agent", 4),
      etape(tr(l, "Collecte d'informations dans six outils", "Information gathering across six tools"), n1, 150, 0, "agent", 3),
      etape(tr(l, "Premier diagnostic", "Initial diagnosis"), n1, 98, 0, "agent", 3),
      etape(tr(l, "Transfert au niveau 2 et file d'attente", "Escalation to tier 2 and queue"), n1, 10, 763, "eliminer"),
      etape(tr(l, "Reprise du dossier et diagnostic approfondi", "File pick-up and in-depth diagnosis"), n2, 180, 0, "augmenter", 1),
      etape(tr(l, "Demande d'informations au client", "Request for information from the customer"), n2, 15, 335, "agent", 3),
      etape(tr(l, "Remédiation", "Remediation"), tr(l, "Exploitation réseau", "Network operations"), 160, 0, "agent", 3),
      etape(tr(l, "Vérification du rétablissement", "Restoration check"), tr(l, "Back-office", "Back office"), 75, 0, "automatiser"),
      etape(tr(l, "Information du client et clôture", "Customer notification and closure"), n1, 50, 0, "agent", 3),
    ],
  };
};

function duree(minutes: number, l: Langue = "fr"): string {
  if (minutes < 90) return `${fmt(minutes, 0, l)} min`;
  return `${fmt(minutes / 60, 1, l)} h`;
}

function relais(acteurs: string[]): number {
  let n = 0;
  for (let i = 1; i < acteurs.length; i++) if (acteurs[i] && acteurs[i - 1] && acteurs[i] !== acteurs[i - 1]) n++;
  return n;
}

export function OutilRedesign() {
  const l = useLangue();
  const t = useT();
  const d = (minutes: number) => duree(minutes, l);
  const f = (n: number, dec = 0) => fmt(n, dec, l);
  const nomSort = (x: Sort) => (l === "en" ? NOMS_SORTS_EN[x] : SORTS[x].nom);
  const [e, setE] = useStock(stock);
  const maj = (id: string, champs: Partial<Etape>) =>
    setE((s) => ({ ...s, etapes: s.etapes.map((x) => (x.id === id ? { ...x, ...champs } : x)) }));
  const deplacer = (i: number, sens: -1 | 1) =>
    setE((s) => {
      const etapes = [...s.etapes];
      const j = i + sens;
      if (j < 0 || j >= etapes.length) return s;
      [etapes[i], etapes[j]] = [etapes[j], etapes[i]];
      return { ...s, etapes };
    });

  const cible = e.etapes.map((x) => ({
    ...x,
    tCible: x.traitement * (1 - SORTS[x.sort].gainTraitement),
    aCible: x.attente * (1 - SORTS[x.sort].gainAttente),
  }));
  const somme = (f: (x: (typeof cible)[number]) => number) => cible.reduce((s, x) => s + f(x), 0);
  const avant = { traitement: somme((x) => x.traitement), attente: somme((x) => x.attente) };
  const apres = { traitement: somme((x) => x.tCible), attente: somme((x) => x.aCible) };
  const delaiAvant = avant.traitement + avant.attente;
  const delaiCible = apres.traitement + apres.attente;
  const part = Math.min(100, Math.max(0, e.eligibles)) / 100;
  const delaiMoyen = part * delaiCible + (1 - part) * delaiAvant;
  const relaisAvant = relais(e.etapes.map((x) => x.acteur));
  const relaisApres = relais(
    cible.filter((x) => x.sort !== "eliminer").map((x) => (SORTS[x.sort].realise === "agent" ? "Agents" : x.acteur)),
  );
  const heuresLiberees = ((avant.traitement - apres.traitement) * part * e.volume) / 60;

  const markdown = t(
    [
      `# Redesign de processus — ${e.nom || "[processus]"}`,
      "",
      `Volume annuel : ${f(e.volume)} cas. Part des cas éligibles au flux cible : ${e.eligibles} %.`,
      "",
      "## Synthèse",
      "",
      "| | Existant | Cible (cas éligibles) | Moyenne pondérée |",
      "| --- | --- | --- | --- |",
      `| Délai de bout en bout | ${d(delaiAvant)} | ${d(delaiCible)} | ${d(delaiMoyen)} |`,
      `| Temps de traitement | ${d(avant.traitement)} | ${d(apres.traitement)} | |`,
      `| Temps d'attente | ${d(avant.attente)} | ${d(apres.attente)} | |`,
      `| Passages de relais | ${relaisAvant} | ${relaisApres} | |`,
      "",
      `Capacité libérée : environ ${f(heuresLiberees)} heures par an, soit ${f(heuresLiberees / 1600, 1)} équivalents temps plein. Une capacité libérée n'est une économie que si un mécanisme la capte.`,
      "",
      "## Étapes",
      "",
      "| N° | Étape | Acteur actuel | Traitement | Attente | Décision | Autonomie | Traitement cible | Attente cible |",
      "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
      ...cible.map(
        (x, i) =>
          `| ${i + 1} | ${x.nom} | ${x.acteur} | ${d(x.traitement)} | ${d(x.attente)} | ${nomSort(x.sort)} | ${x.sort === "agent" ? `L${x.autonomie}` : "—"} | ${d(x.tCible)} | ${d(x.aCible)} |`,
      ),
      "",
      "_Gains par défaut : augmenter −40 % de traitement et −20 % d'attente ; agent −85 % ; règle −95 % et −90 % ; éliminer −100 %. À valider sur des cas réels avec le terrain._",
      "",
    ],
    [
      `# Process redesign — ${e.nom || "[process]"}`,
      "",
      `Annual volume: ${f(e.volume)} cases. Share of cases eligible for the target flow: ${e.eligibles}%.`,
      "",
      "## Summary",
      "",
      "| | As-is | Target (eligible cases) | Weighted average |",
      "| --- | --- | --- | --- |",
      `| End-to-end lead time | ${d(delaiAvant)} | ${d(delaiCible)} | ${d(delaiMoyen)} |`,
      `| Processing time | ${d(avant.traitement)} | ${d(apres.traitement)} | |`,
      `| Waiting time | ${d(avant.attente)} | ${d(apres.attente)} | |`,
      `| Handoffs | ${relaisAvant} | ${relaisApres} | |`,
      "",
      `Capacity freed: about ${f(heuresLiberees)} hours a year, or ${f(heuresLiberees / 1600, 1)} full-time equivalents. Freed capacity is only a saving if a mechanism captures it.`,
      "",
      "## Steps",
      "",
      "| No. | Step | Current actor | Processing | Waiting | Decision | Autonomy | Target processing | Target waiting |",
      "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
      ...cible.map(
        (x, i) =>
          `| ${i + 1} | ${x.nom} | ${x.acteur} | ${d(x.traitement)} | ${d(x.attente)} | ${nomSort(x.sort)} | ${x.sort === "agent" ? `L${x.autonomie}` : "—"} | ${d(x.tCible)} | ${d(x.aCible)} |`,
      ),
      "",
      "_Default gains: augment −40% processing and −20% waiting; agent −85%; rule −95% and −90%; eliminate −100%. To be validated on real cases with frontline staff._",
      "",
    ],
  ).join("\n");

  return (
    <div className="flex flex-col gap-5">
      <Carte className="grid gap-4 p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
        <Champ libelle={t("Processus", "Process")}>
          <input className={CLASSES_SAISIE} value={e.nom} placeholder={t("Traitement d'un incident, d'un dossier, d'une commande…", "Handling an incident, a file, an order…")} onChange={(ev) => setE({ ...e, nom: ev.target.value })} />
        </Champ>
        <Champ libelle={t("Volume annuel (cas)", "Annual volume (cases)")}>
          <input type="number" min={0} className={cn(CLASSES_SAISIE, "tabular-nums")} value={e.volume || ""} placeholder="0" onChange={(ev) => setE({ ...e, volume: Math.max(0, Number(ev.target.value) || 0) })} />
        </Champ>
        <Champ libelle={t("Cas éligibles au flux cible (%)", "Cases eligible for the target flow (%)")}>
          <input type="number" min={0} max={100} className={cn(CLASSES_SAISIE, "tabular-nums")} value={e.eligibles} onChange={(ev) => setE({ ...e, eligibles: Math.min(100, Math.max(0, Number(ev.target.value) || 0)) })} />
        </Champ>
        <Bouton taille="sm" className="h-9" onClick={() => setE(exempleVoxalis(l))}>
          <FlaskConical className="size-3.5" aria-hidden />
          {t("Exemple Voxalis", "Voxalis example")}
        </Bouton>
      </Carte>

      {e.etapes.length > 0 && (
        <>
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { nom: t("Délai moyen de bout en bout", "Average end-to-end lead time"), avant: d(delaiAvant), apres: d(delaiMoyen) },
              { nom: t("Temps de traitement (cas éligibles)", "Processing time (eligible cases)"), avant: d(avant.traitement), apres: d(apres.traitement) },
              { nom: t("Passages de relais", "Handoffs"), avant: String(relaisAvant), apres: String(relaisApres) },
              { nom: t("Capacité libérée par an", "Capacity freed per year"), avant: "", apres: e.volume ? `${f(heuresLiberees / 1600, 1)} ${t("ETP", "FTE")}` : "—" },
            ].map((k) => (
              <Carte key={k.nom} className="px-4 py-3.5">
                <dt className="text-[0.76rem] text-ink-3">{k.nom}</dt>
                <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[1.45rem] leading-tight font-semibold tracking-tight text-ink">{k.apres}</span>
                  {k.avant && <span className="text-[0.82rem] text-ink-3">{t("contre", "vs")} {k.avant}</span>}
                </dd>
              </Carte>
            ))}
          </dl>

          <Carte className="p-4 sm:p-5">
            <h2 className="mb-3 text-[0.95rem] font-semibold text-ink">{t("Où passe le temps, avant et après", "Where the time goes, before and after")}</h2>
            <div className="flex flex-col gap-3">
              {[
                { nom: t("Existant", "As-is"), tr: avant.traitement, a: avant.attente },
                { nom: t("Cible", "Target"), tr: apres.traitement, a: apres.attente },
              ].map((ligne) => (
                <div key={ligne.nom} className="grid grid-cols-[4.5rem_minmax(0,1fr)_5rem] items-center gap-3">
                  <span className="text-[0.82rem] font-medium text-ink">{ligne.nom}</span>
                  <span
                    className="flex h-6 gap-0.5"
                    role="img"
                    aria-label={t(
                      `${ligne.nom} : ${d(ligne.tr)} de traitement, ${d(ligne.a)} d'attente`,
                      `${ligne.nom}: ${d(ligne.tr)} processing, ${d(ligne.a)} waiting`,
                    )}
                  >
                    <span className="rounded-[4px] bg-series-1" style={{ width: `${(ligne.tr / (delaiAvant || 1)) * 100}%` }} title={t(`Traitement : ${d(ligne.tr)}`, `Processing: ${d(ligne.tr)}`)} />
                    <span className="rounded-[4px] bg-series-2" style={{ width: `${(ligne.a / (delaiAvant || 1)) * 100}%` }} title={t(`Attente : ${d(ligne.a)}`, `Waiting: ${d(ligne.a)}`)} />
                  </span>
                  <span className="text-right text-[0.84rem] font-semibold text-ink tabular-nums">{d(ligne.tr + ligne.a)}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.76rem] text-ink-2">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-[3px] bg-series-1" aria-hidden />
                {t("Traitement", "Processing")}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-[3px] bg-series-2" aria-hidden />
                {t("Attente", "Waiting")}
              </span>
              <span className="text-ink-3">{t("La valeur est presque toujours dans l'attente, pas dans le traitement.", "The value almost always lies in the waiting, not in the processing.")}</span>
            </p>
          </Carte>
        </>
      )}

      {!e.etapes.length ? (
        <Vide titre={t("Décrivez le processus existant", "Describe the as-is process")}>
          {t(
            "Ajoutez ses étapes dans l'ordre, avec le temps de traitement et le temps d'attente mesurés. Décidez ensuite du sort de chacune.",
            "Add its steps in order, with the measured processing and waiting times. Then decide what happens to each one.",
          )}
        </Vide>
      ) : (
        <ol className="flex flex-col gap-2">
          {cible.map((x, i) => (
            <li key={x.id}>
              <Carte className="grid gap-x-3 gap-y-2.5 p-3.5 lg:grid-cols-[1.5rem_minmax(0,2fr)_minmax(0,1.1fr)_5.5rem_5.5rem_11.5rem_4.5rem_auto] lg:items-center">
                <span className="titre-editorial text-[1.2rem] leading-none text-ink-3">{i + 1}</span>
                <input aria-label={t("Nom de l'étape", "Step name")} className={CLASSES_SAISIE} value={x.nom} placeholder={t("Étape", "Step")} onChange={(ev) => maj(x.id, { nom: ev.target.value })} />
                <input aria-label={t("Acteur", "Actor")} className={CLASSES_SAISIE} value={x.acteur} placeholder={t("Acteur", "Actor")} onChange={(ev) => maj(x.id, { acteur: ev.target.value })} />
                <label className="flex flex-col gap-0.5">
                  <span className="text-[0.66rem] text-ink-3">{t("Traitement (min)", "Processing (min)")}</span>
                  <input type="number" min={0} className={cn(CLASSES_SAISIE, "tabular-nums")} value={x.traitement || ""} placeholder="0" onChange={(ev) => maj(x.id, { traitement: Math.max(0, Number(ev.target.value) || 0) })} />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[0.66rem] text-ink-3">{t("Attente (min)", "Waiting (min)")}</span>
                  <input type="number" min={0} className={cn(CLASSES_SAISIE, "tabular-nums")} value={x.attente || ""} placeholder="0" onChange={(ev) => maj(x.id, { attente: Math.max(0, Number(ev.target.value) || 0) })} />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[0.66rem] text-ink-3">{t("Décision", "Decision")}</span>
                  <select className={CLASSES_SAISIE} value={x.sort} onChange={(ev) => maj(x.id, { sort: ev.target.value as Sort })}>
                    {(Object.keys(SORTS) as Sort[]).map((id) => (
                      <option key={id} value={id}>
                        {nomSort(id)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={cn("flex flex-col gap-0.5", x.sort !== "agent" && "invisible")}>
                  <span className="text-[0.66rem] text-ink-3">{t("Autonomie", "Autonomy")}</span>
                  <select className={CLASSES_SAISIE} value={x.autonomie} onChange={(ev) => maj(x.id, { autonomie: Number(ev.target.value) })}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        L{n}
                      </option>
                    ))}
                  </select>
                </label>
                <span className="flex items-center justify-end gap-0.5">
                  <Bouton variante="discret" taille="sm" aria-label={t("Monter l'étape", "Move step up")} disabled={i === 0} onClick={() => deplacer(i, -1)}>
                    <ArrowUp className="size-3.5" aria-hidden />
                  </Bouton>
                  <Bouton variante="discret" taille="sm" aria-label={t("Descendre l'étape", "Move step down")} disabled={i === cible.length - 1} onClick={() => deplacer(i, 1)}>
                    <ArrowDown className="size-3.5" aria-hidden />
                  </Bouton>
                  <Bouton variante="discret" taille="sm" aria-label={t(`Supprimer l'étape ${x.nom}`, `Delete step ${x.nom}`)} onClick={() => setE((s) => ({ ...s, etapes: s.etapes.filter((y) => y.id !== x.id) }))}>
                    <Trash2 className="size-3.5" aria-hidden />
                  </Bouton>
                </span>
                <p className="text-[0.76rem] text-ink-3 lg:col-span-7 lg:col-start-2">
                  {t(
                    `Cible : ${d(x.tCible)} de traitement, ${d(x.aCible)} d'attente`,
                    `Target: ${d(x.tCible)} processing, ${d(x.aCible)} waiting`,
                  )}
                  {x.sort === "eliminer" && t(" — étape supprimée du flux", " — step removed from the flow")}
                </p>
              </Carte>
            </li>
          ))}
        </ol>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Bouton variante="primaire" onClick={() => setE((s) => ({ ...s, etapes: [...s.etapes, etape("", s.etapes.at(-1)?.acteur ?? "", 0, 0, "conserver")] }))}>
          <Plus className="size-4" aria-hidden />
          {t("Ajouter une étape", "Add a step")}
        </Bouton>
        {e.etapes.length > 0 && (
          <ActionsResultat
            outil="redesign-processus"
            titre={`Redesign — ${e.nom || t("processus", "process")}`}
            resume={t(
              `Délai moyen ${d(delaiAvant)} → ${d(delaiMoyen)}, relais ${relaisAvant} → ${relaisApres}`,
              `Average lead time ${d(delaiAvant)} → ${d(delaiMoyen)}, handoffs ${relaisAvant} → ${relaisApres}`,
            )}
            markdown={markdown}
            donnees={e}
            onReinitialiser={() => setE(INITIAL)}
          />
        )}
      </div>

      <p className="max-w-3xl text-[0.82rem] leading-relaxed text-ink-3">
        {t(
          "Cet atelier chiffre un ordre de grandeur à partir de l'existant. Il ne remplace pas la reconstruction à base zéro : avant de décider du sort de chaque étape, demandez-vous quelles étapes n'existent que parce qu'un humain devait transmettre, vérifier ou attendre.",
          "This tool estimates an order of magnitude from the as-is. It does not replace zero-based reinvention: before deciding what happens to each step, ask which steps exist only because a human had to pass on, check or wait.",
        )}
      </p>
    </div>
  );
}
