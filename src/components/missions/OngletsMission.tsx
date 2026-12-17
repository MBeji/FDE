"use client";

import Link from "@/components/Lien";
import { useState } from "react";
import { ArrowRight, Download, Plus, Trash2 } from "lucide-react";
import { Markdown } from "@/components/Markdown";
import { BoutonCopier } from "@/components/OngletsTemplate";
import { Bouton, CLASSES_SAISIE, Carte, Champ, Pastille, Vide, classesBouton } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { useLangue, useT } from "@/i18n/client";
import { LOCALE } from "@/i18n/langues";
import { cn } from "@/lib/cn";
import {
  ajouterEntree,
  aujourdhui,
  libellesMission,
  majMission,
  progressionValeur,
  supprimerMission,
  type LigneValeur,
  type Mission,
  type StatutValeur,
  type TypeEntree,
} from "@/lib/missions";
import { genererBrouillonRex, genererPointAvancement } from "@/lib/missions-exports";
import { nouvelId, telecharger } from "@/lib/stockage";

/** Travaux enregistrés depuis des sections qui ne sont pas des ateliers. */
const NOMS_SECTIONS: Record<string, { nom: string; nomEn: string }> = {
  "revue-standards": { nom: "Revue des standards", nomEn: "Standards review" },
  competences: { nom: "Compétences", nomEn: "Skills" },
};

function versNombre(v: string): number | null {
  if (!v.trim()) return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

/* ------------------------------------------------------------------ */
/* Valeur                                                              */
/* ------------------------------------------------------------------ */

export function OngletValeur({ mission }: { mission: Mission }) {
  const t = useT();
  const { STATUTS_VALEUR } = libellesMission(useLangue());
  function maj(id: string, champs: Partial<LigneValeur>) {
    majMission(mission.id, (m) => ({
      ...m,
      valeur: m.valeur.map((l) => (l.id === id ? { ...l, ...champs } : l)),
    }));
  }
  function ajouter() {
    majMission(mission.id, (m) => ({
      ...m,
      valeur: [
        ...m.valeur,
        {
          id: nouvelId(),
          indicateur: "",
          unite: "",
          reference: null,
          cible: null,
          realise: null,
          baisseFavorable: false,
          methode: "",
          proprietaire: "",
          statut: "hypothese",
        },
      ],
    }));
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-2xl">
          <h2 className="text-[1.15rem] font-semibold text-ink">{t("Registre de valeur", "Value register")}</h2>
          <p className="mt-1 text-[0.88rem] leading-relaxed text-ink-2">
            {t(
              "Une ligne par hypothèse de valeur. Elle naît au cadrage comme un ordre de grandeur, reçoit une référence mesurée au diagnostic, une cible au business case, puis un réalisé.",
              "One line per value hypothesis. It is born at framing as an order of magnitude, gets a measured baseline at diagnosis, a target in the business case, then an achieved value.",
            )}{" "}
            <Link href="/frameworks/registre-de-valeur" className="font-medium text-accent hover:underline">
              {t("Le framework", "The framework")}
            </Link>
          </p>
        </div>
        <Bouton variante="primaire" taille="sm" onClick={ajouter}>
          <Plus className="size-3.5" aria-hidden />
          {t("Ajouter un indicateur", "Add an indicator")}
        </Bouton>
      </div>

      {!mission.valeur.length ? (
        <Vide titre={t("Le registre est vide", "The register is empty")}>
          {t(
            "Ouvrez-le dès le cadrage avec une première hypothèse chiffrée, même imprécise.",
            "Open it at framing with a first quantified hypothesis, even an imprecise one.",
          )}
        </Vide>
      ) : (
        <div className="flex flex-col gap-3">
          {mission.valeur.map((l) => {
            const progression = progressionValeur(l);
            return (
              <Carte key={l.id} className="p-4">
                <div className="grid gap-x-4 gap-y-3 lg:grid-cols-[minmax(0,2.2fr)_5rem_repeat(3,6rem)_9rem_auto] lg:items-end">
                  <Champ libelle={t("Indicateur", "Indicator")}>
                    <input className={CLASSES_SAISIE} value={l.indicateur} placeholder={t("Délai moyen de résolution", "Mean time to resolution")} onChange={(e) => maj(l.id, { indicateur: e.target.value })} />
                  </Champ>
                  <Champ libelle={t("Unité", "Unit")}>
                    <input className={CLASSES_SAISIE} value={l.unite} placeholder="h, %, €" onChange={(e) => maj(l.id, { unite: e.target.value })} />
                  </Champ>
                  {(["reference", "cible", "realise"] as const).map((champ) => (
                    <Champ key={champ} libelle={champ === "reference" ? t("Référence", "Baseline") : champ === "cible" ? t("Cible", "Target") : t("Réalisé", "Achieved")}>
                      <input
                        className={cn(CLASSES_SAISIE, "tabular-nums")}
                        inputMode="decimal"
                        defaultValue={l[champ] ?? ""}
                        placeholder="—"
                        onBlur={(e) => maj(l.id, { [champ]: versNombre(e.target.value) })}
                      />
                    </Champ>
                  ))}
                  <Champ libelle={t("Statut", "Status")}>
                    <select className={CLASSES_SAISIE} value={l.statut} title={STATUTS_VALEUR[l.statut].aide} onChange={(e) => maj(l.id, { statut: e.target.value as StatutValeur })}>
                      {Object.entries(STATUTS_VALEUR).map(([id, s]) => (
                        <option key={id} value={id}>
                          {s.nom}
                        </option>
                      ))}
                    </select>
                  </Champ>
                  <Bouton
                    variante="discret"
                    taille="sm"
                    aria-label={t(`Supprimer l'indicateur ${l.indicateur}`, `Delete indicator ${l.indicateur}`)}
                    onClick={() => majMission(mission.id, (m) => ({ ...m, valeur: m.valeur.filter((x) => x.id !== l.id) }))}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </Bouton>
                </div>

                <div className="mt-3 grid gap-x-4 gap-y-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] md:items-end">
                  <Champ libelle={t("Méthode de mesure et source", "Measurement method and source")}>
                    <input
                      className={CLASSES_SAISIE}
                      value={l.methode}
                      placeholder={t("Comment, sur quelle période, depuis quel système", "How, over what period, from which system")} onChange={(e) => maj(l.id, { methode: e.target.value })} />
                  </Champ>
                  <Champ libelle={t("Propriétaire", "Owner")}>
                    <input
                      className={CLASSES_SAISIE}
                      value={l.proprietaire}
                      placeholder={t("Qui répond du résultat", "Who is accountable for the result")} onChange={(e) => maj(l.id, { proprietaire: e.target.value })} />
                  </Champ>
                  <label className="flex h-9 items-center gap-2 text-[0.8rem] text-ink-2">
                    <input type="checkbox" checked={l.baisseFavorable} onChange={(e) => maj(l.id, { baisseFavorable: e.target.checked })} className="size-3.5 accent-[var(--ink)]" />
                    {t("Une baisse est une amélioration", "A decrease is an improvement")}
                  </label>
                </div>

                {progression !== null && (
                  <div className="mt-4 flex items-center gap-3 border-t border-line pt-3">
                    <span className="flex-none text-[0.76rem] text-ink-3">{t("Chemin parcouru vers la cible", "Progress towards the target")}</span>
                    <div
                      role="progressbar"
                      aria-valuenow={Math.round(progression * 100)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={t(`Chemin parcouru vers la cible pour ${l.indicateur}`, `Progress towards the target for ${l.indicateur}`)}
                      className="h-2 flex-1 overflow-hidden rounded-full bg-accent-soft"
                    >
                      <div className="h-full rounded-full bg-series-1" style={{ width: `${progression * 100}%` }} />
                    </div>
                    <span className="w-12 flex-none text-right text-[0.86rem] font-semibold text-ink tabular-nums">
                      {t(`${Math.round(progression * 100)} %`, `${Math.round(progression * 100)}%`)}
                    </span>
                  </div>
                )}
              </Carte>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Journal                                                             */
/* ------------------------------------------------------------------ */

const TONS_ENTREE: Record<TypeEntree, "accent" | "alerte" | "bon" | "neutre"> = {
  decision: "accent",
  risque: "alerte",
  apprentissage: "bon",
  note: "neutre",
};

export function OngletJournal({ mission }: { mission: Mission }) {
  const l = useLangue();
  const t = useT();
  const { PHASES_RESUME } = referentiels(l);
  const { TYPES_ENTREE } = libellesMission(l);
  const [type, setType] = useState<TypeEntree>("decision");
  const [titre, setTitre] = useState("");
  const [detail, setDetail] = useState("");
  const [filtre, setFiltre] = useState<TypeEntree | "">("");

  const entrees = mission.journal.filter((e) => !filtre || e.type === filtre);

  function ajouter() {
    if (!titre.trim()) return;
    ajouterEntree(mission.id, {
      type,
      date: aujourdhui(),
      phase: mission.phaseCourante,
      titre: titre.trim(),
      detail: detail.trim(),
    });
    setTitre("");
    setDetail("");
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
      <Carte className="self-start p-4 sm:p-5">
        <h2 className="text-[1rem] font-semibold text-ink">{t("Consigner", "Record")}</h2>
        <p className="mt-1 mb-4 text-[0.82rem] leading-relaxed text-ink-2">
          {t(
            "Trente secondes maintenant valent mieux qu'une heure de reconstitution en fin de mission. Les apprentissages alimentent le brouillon de REX.",
            "Thirty seconds now beat an hour of reconstruction at the end of the mission. Lessons feed the lessons-learned draft.",
          )}
        </p>
        <div className="mb-3 grid grid-cols-2 gap-1.5">
          {(Object.entries(TYPES_ENTREE) as [TypeEntree, { nom: string }][]).map(([id, te]) => (
            <button
              key={id}
              type="button"
              aria-pressed={type === id}
              onClick={() => setType(id)}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 text-[0.82rem] font-medium transition-colors",
                type === id ? "border-ink bg-ink text-bg" : "border-line text-ink-2 hover:border-line-strong",
              )}
            >
              {te.nom}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <Champ libelle={t("Titre", "Title")}>
            <input
              className={CLASSES_SAISIE}
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && ajouter()}
              placeholder={
                type === "risque"
                  ? t("Ce qui pourrait mal tourner", "What could go wrong")
                  : type === "decision"
                    ? t("Ce qui a été décidé, par qui", "What was decided, by whom")
                    : t("En une phrase", "In one sentence")
              }
            />
          </Champ>
          <Champ libelle={t("Détail (facultatif)", "Detail (optional)")}>
            <textarea className={cn(CLASSES_SAISIE, "min-h-20")} value={detail} onChange={(e) => setDetail(e.target.value)} />
          </Champ>
          <Bouton variante="primaire" disabled={!titre.trim()} onClick={ajouter}>
            <Plus className="size-4" aria-hidden />
            {t("Ajouter au journal", "Add to the log")}
          </Bouton>
        </div>
      </Carte>

      <div>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {(Object.entries(TYPES_ENTREE) as [TypeEntree, { pluriel: string }][]).map(([id, te]) => {
            const n = mission.journal.filter((e) => e.type === id).length;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={filtre === id}
                onClick={() => setFiltre(filtre === id ? "" : id)}
                className={cn(
                  "rounded-md border px-2 py-0.5 text-[0.78rem] transition-colors",
                  filtre === id ? "border-ink bg-ink font-medium text-bg" : "border-line text-ink-2 hover:border-line-strong",
                )}
              >
                {te.pluriel} · {n}
              </button>
            );
          })}
        </div>

        {!entrees.length ? (
          <Vide titre={t("Rien à afficher", "Nothing to show")}>
            {t(
              "Consignez votre première décision, votre premier risque ou votre premier apprentissage.",
              "Record your first decision, your first risk or your first lesson.",
            )}
          </Vide>
        ) : (
          <ul className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {entrees.map((e) => (
              <li key={e.id} className="flex gap-3 border-b border-line px-4 py-3.5 last:border-b-0">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Pastille ton={e.type === "risque" && e.clos ? "neutre" : TONS_ENTREE[e.type]}>
                      {TYPES_ENTREE[e.type].nom}
                      {e.type === "risque" && e.clos && t(" traité", " handled")}
                    </Pastille>
                    <span className="text-[0.74rem] text-ink-3">
                      {new Date(e.date).toLocaleDateString(LOCALE[l])} · {PHASES_RESUME[e.phase].nom}
                    </span>
                  </div>
                  <p className={cn("mt-1.5 text-[0.92rem] font-medium text-ink", e.clos && "text-ink-3 line-through")}>{e.titre}</p>
                  {e.detail && <p className="mt-0.5 text-[0.85rem] leading-relaxed text-ink-2">{e.detail}</p>}
                </div>
                <div className="flex flex-none flex-col items-end gap-1">
                  {e.type === "risque" && (
                    <Bouton
                      variante="discret"
                      taille="sm"
                      onClick={() =>
                        majMission(mission.id, (m) => ({
                          ...m,
                          journal: m.journal.map((x) => (x.id === e.id ? { ...x, clos: !x.clos } : x)),
                        }))
                      }
                    >
                      {e.clos ? t("Rouvrir", "Reopen") : t("Marquer traité", "Mark as handled")}
                    </Bouton>
                  )}
                  <Bouton
                    variante="discret"
                    taille="sm"
                    aria-label={t(`Supprimer l'entrée ${e.titre}`, `Delete entry ${e.titre}`)}
                    onClick={() => majMission(mission.id, (m) => ({ ...m, journal: m.journal.filter((x) => x.id !== e.id) }))}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </Bouton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Travaux enregistrés depuis les ateliers                             */
/* ------------------------------------------------------------------ */

export function OngletTravaux({ mission }: { mission: Mission }) {
  const l = useLangue();
  const t = useT();
  const { OUTILS } = referentiels(l);
  const [ouvert, setOuvert] = useState<string | null>(null);

  if (!mission.artefacts.length) {
    return (
      <Vide titre={t("Aucun travail enregistré", "No saved work")}>
        <p>
          {t(
            "Les résultats des ateliers (diagnostic de maturité, portefeuille priorisé, business case, fiches agents…) s'enregistrent ici d'un clic depuis chaque outil.",
            "The results of the tools (maturity diagnostic, prioritised portfolio, business case, agent sheets…) are saved here in one click from each tool.",
          )}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {OUTILS.map((o) => (
            <Link key={o.id} href={`/outils/${o.id}`} className="rounded-md border border-line px-2 py-1 text-[0.8rem] text-ink-2 hover:border-line-strong hover:text-ink">
              {o.nom}
            </Link>
          ))}
        </div>
      </Vide>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {mission.artefacts.map((a) => {
        const section = NOMS_SECTIONS[a.outil];
        const outil = OUTILS.find((o) => o.id === a.outil) ?? (section && { nom: t(section.nom, section.nomEn) });
        const deplie = ouvert === a.id;
        return (
          <li key={a.id}>
            <Carte className="overflow-hidden">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Pastille ton="accent">{outil?.nom ?? a.outil}</Pastille>
                    <span className="text-[0.74rem] text-ink-3">{new Date(a.date).toLocaleDateString(LOCALE[l])}</span>
                  </div>
                  <p className="mt-1.5 text-[0.95rem] font-semibold text-ink">{a.titre}</p>
                  <p className="text-[0.84rem] text-ink-2">{a.resume}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Bouton taille="sm" onClick={() => setOuvert(deplie ? null : a.id)}>
                    {deplie ? t("Replier", "Collapse") : t("Afficher", "Show")}
                  </Bouton>
                  <BoutonCopier texte={a.markdown} libelle={t("Copier", "Copy")} />
                  <Bouton taille="sm" onClick={() => telecharger(`${a.outil}-${a.date}.md`, a.markdown)}>
                    <Download className="size-3.5" aria-hidden />
                  </Bouton>
                  <Bouton
                    variante="discret"
                    taille="sm"
                    aria-label={t(`Supprimer ${a.titre}`, `Delete ${a.titre}`)}
                    onClick={() => majMission(mission.id, (m) => ({ ...m, artefacts: m.artefacts.filter((x) => x.id !== a.id) }))}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </Bouton>
                </div>
              </div>
              {deplie && (
                <div className="border-t border-line bg-bg p-5">
                  <Markdown>{a.markdown}</Markdown>
                </div>
              )}
            </Carte>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Exports                                                             */
/* ------------------------------------------------------------------ */

export function OngletExports({ mission }: { mission: Mission }) {
  const l = useLangue();
  const t = useT();
  const [apercu, setApercu] = useState<"point" | "rex">("point");
  const point = genererPointAvancement(mission, l);
  const rex = genererBrouillonRex(mission, l);
  const texte = apercu === "point" ? point : rex;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-3 self-start">
        {[
          {
            id: "point" as const,
            titre: t("Point d'avancement", "Progress update"),
            texte: t(
              "Avancement, livrables, valeur, risques et décisions, mis en forme à partir de l'état de la mission.",
              "Progress, deliverables, value, risks and decisions, laid out from the state of the mission.",
            ),
          },
          {
            id: "rex" as const,
            titre: t("Brouillon de REX", "Lessons-learned draft"),
            texte: t(
              "Aperçu pré-rempli avec vos décisions, vos résultats et vos apprentissages. Pour l'anonymiser et le proposer, finalisez-le dans l'assistant de contribution.",
              "Preview pre-filled with your decisions, your results and your lessons. To anonymise and submit it, finalise it in the contribution assistant.",
            ),
          },
        ].map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={apercu === e.id}
            onClick={() => setApercu(e.id)}
            className={cn(
              "rounded-xl border bg-surface p-4 text-left transition-colors",
              apercu === e.id ? "border-ink shadow-card" : "border-line hover:border-line-strong",
            )}
          >
            <span className="block text-[0.95rem] font-semibold text-ink">{e.titre}</span>
            <span className="mt-1 block text-[0.82rem] leading-relaxed text-ink-2">{e.texte}</span>
          </button>
        ))}

        <Carte className="p-4">
          <p className="text-[0.95rem] font-semibold text-ink">{t("Sauvegarde", "Backup")}</p>
          <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-2">
            {t(
              "La mission vit dans ce navigateur. Exportez-la pour la sauvegarder, la reprendre sur un autre poste ou la transmettre à un collègue.",
              "The mission lives in this browser. Export it to back it up, pick it up on another device or hand it to a colleague.",
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Bouton
              taille="sm"
              onClick={() =>
                telecharger(`mission-${mission.client.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`, JSON.stringify(mission, null, 2), "application/json")
              }
            >
              <Download className="size-3.5" aria-hidden />
              {t("Exporter en JSON", "Export as JSON")}
            </Bouton>
            <Bouton
              variante="danger"
              taille="sm"
              onClick={() => {
                if (
                  window.confirm(
                    t(`Supprimer définitivement la mission « ${mission.nom} » de ce poste ?`, `Permanently delete the mission “${mission.nom}” from this device?`),
                  )
                ) {
                  supprimerMission(mission.id);
                }
              }}
            >
              <Trash2 className="size-3.5" aria-hidden />
              {t("Supprimer la mission", "Delete the mission")}
            </Bouton>
          </div>
        </Carte>
      </div>

      <div>
        {apercu === "rex" && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent-line bg-accent-soft p-4">
            <p className="max-w-xl text-[0.85rem] leading-relaxed text-ink">
              {t(
                "L'assistant de contribution reprend ce journal, contrôle l'anonymisation et produit une fiche au bon format, prête pour une pull request.",
                "The contribution assistant takes this log, checks the anonymisation and produces a sheet in the right format, ready for a pull request.",
              )}
            </p>
            <Link href="/savoir/contribuer" className={classesBouton("primaire", "sm")}>
              {t("Finaliser dans l'assistant de contribution", "Finalise in the contribution assistant")}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        )}
        <div className="mb-3 flex flex-wrap items-center justify-end gap-1.5">
          <BoutonCopier texte={texte} libelle={t("Copier le Markdown", "Copy the Markdown")} />
          <Bouton taille="sm" onClick={() => telecharger(apercu === "point" ? "point-avancement.md" : "rex-brouillon.md", texte)}>
            <Download className="size-3.5" aria-hidden />
            {t("Télécharger", "Download")}
          </Bouton>
        </div>
        <div className="feuille">
          {apercu === "rex" ? (
            <pre className="defilement-fin overflow-x-auto font-mono text-[0.8rem] leading-relaxed whitespace-pre-wrap text-ink">{rex}</pre>
          ) : (
            <Markdown>{point}</Markdown>
          )}
        </div>
      </div>
    </div>
  );
}
