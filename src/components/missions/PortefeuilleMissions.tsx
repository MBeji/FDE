"use client";

import { useRef, useState } from "react";
import { ArrowRight, FlaskConical, Plus, Trash2, Upload } from "lucide-react";
import { Bouton, CLASSES_SAISIE, Carte, Champ, Jauge, Pastille, Vide } from "@/components/ui";
import { phasesDe } from "@/data/i18n/phases";
import { referentiels } from "@/data/i18n/referentiels";
import { PHASE_IDS } from "@/data/referentiels";
import type { SecteurId } from "@/data/types";
import { useLangue, useNaviguer, useT } from "@/i18n/client";
import { LOCALE } from "@/i18n/langues";
import { cn } from "@/lib/cn";
import {
  activerMission,
  aujourdhui,
  avancementMission,
  creerMission,
  importerMission,
  libellesMission,
  supprimerMission,
  useMissions,
  type FormatMissionId,
} from "@/lib/missions";
import { missionExemple } from "@/lib/missions-exemple";
import { useEstClient } from "@/lib/stockage";

const VIDE = {
  nom: "",
  client: "",
  secteur: "" as SecteurId | "",
  domaine: "",
  sponsor: "",
  auteur: "",
  format: "domaine-phare" as FormatMissionId,
  debut: "",
  probleme: "",
  ambition: "",
};

function Formulaire({ fermer }: { fermer: () => void }) {
  const naviguer = useNaviguer();
  const l = useLangue();
  const t = useT();
  const { SECTEURS } = referentiels(l);
  const { FORMATS_MISSION } = libellesMission(l);
  const [f, setF] = useState({ ...VIDE, debut: aujourdhui() });
  const champ = <K extends keyof typeof VIDE>(k: K, v: (typeof VIDE)[K]) => setF({ ...f, [k]: v });
  const valide = f.nom.trim() && f.client.trim();

  return (
    <Carte className="mb-8 p-5 sm:p-6">
      <h2 className="text-[1.1rem] font-semibold text-ink">{t("Nouvelle mission", "New mission")}</h2>
      <p className="mt-1 mb-5 text-[0.86rem] text-ink-2">
        {t(
          "Ces informations pré-remplissent les templates et donnent son contexte au copilote. Elles restent sur ce poste.",
          "This information pre-fills the templates and gives the copilot its context. It stays on this device.",
        )}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Champ libelle={t("Nom de la mission *", "Mission name *")}>
          <input className={CLASSES_SAISIE} value={f.nom} onChange={(e) => champ("nom", e.target.value)} placeholder={t("Réinvention du SAV Entreprises", "Reinvention of Business After-Sales")} />
        </Champ>
        <Champ libelle={t("Client *", "Client *")}>
          <input className={CLASSES_SAISIE} value={f.client} onChange={(e) => champ("client", e.target.value)} placeholder={t("Nom du client", "Client name")} />
        </Champ>
        <Champ libelle={t("Secteur", "Sector")}>
          <select className={CLASSES_SAISIE} value={f.secteur} onChange={(e) => champ("secteur", e.target.value as SecteurId | "")}>
            <option value="">{t("Non précisé", "Not specified")}</option>
            {Object.entries(SECTEURS)
              .filter(([id]) => id !== "transverse")
              .map(([id, nom]) => (
                <option key={id} value={id}>
                  {nom}
                </option>
              ))}
          </select>
        </Champ>
        <Champ libelle={t("Domaine transformé", "Domain transformed")}>
          <input className={CLASSES_SAISIE} value={f.domaine} onChange={(e) => champ("domaine", e.target.value)} placeholder={t("Assistance & SAV Entreprises", "Business Support & After-Sales")} />
        </Champ>
        <Champ libelle={t("Sponsor", "Sponsor")}>
          <input className={CLASSES_SAISIE} value={f.sponsor} onChange={(e) => champ("sponsor", e.target.value)} placeholder={t("Nom, fonction", "Name, role")} />
        </Champ>
        <Champ libelle={t("Lead FDE", "FDE lead")}>
          <input className={CLASSES_SAISIE} value={f.auteur} onChange={(e) => champ("auteur", e.target.value)} placeholder={t("Votre nom", "Your name")} />
        </Champ>
        <Champ libelle={t("Date de démarrage", "Start date")}>
          <input type="date" className={CLASSES_SAISIE} value={f.debut} onChange={(e) => champ("debut", e.target.value)} />
        </Champ>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-[0.8rem] font-medium text-ink">{t("Format de mission", "Mission format")}</legend>
        <div className="grid gap-2 lg:grid-cols-5">
          {(Object.entries(FORMATS_MISSION) as [FormatMissionId, (typeof FORMATS_MISSION)[FormatMissionId]][]).map(
            ([id, format]) => (
              <label
                key={id}
                className={cn(
                  "flex cursor-pointer flex-col rounded-lg border p-3 transition-colors",
                  f.format === id ? "border-ink bg-surface-2" : "border-line hover:border-line-strong",
                )}
              >
                <input
                  type="radio"
                  name="format"
                  className="sr-only"
                  checked={f.format === id}
                  onChange={() => champ("format", id)}
                />
                <span className="text-[0.88rem] font-semibold text-ink">{format.nom}</span>
                <span className="text-[0.74rem] text-ink-3">{format.duree}</span>
                <span className="mt-2 flex gap-0.5" aria-hidden>
                  {PHASE_IDS.map((p) => (
                    <span
                      key={p}
                      className={cn("h-1.5 flex-1 rounded-sm", format.phases.includes(p) ? "bg-ink" : "bg-line")}
                    />
                  ))}
                </span>
              </label>
            ),
          )}
        </div>
        <p className="mt-2 text-[0.8rem] text-ink-2">{FORMATS_MISSION[f.format].description}</p>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Champ
          libelle={t("Problème à résoudre", "Problem to solve")}
          aide={t("Un indicateur, une ampleur, une échéance. Peut être complété après le cadrage.", "An indicator, a scale, a deadline. Can be completed after framing.")}
        >
          <textarea className={cn(CLASSES_SAISIE, "min-h-20")} value={f.probleme} onChange={(e) => champ("probleme", e.target.value)} />
        </Champ>
        <Champ libelle={t("Ambition chiffrée", "Quantified ambition")} aide={t("L'ordre de grandeur de la valeur visée.", "The order of magnitude of the value targeted.")}>
          <textarea className={cn(CLASSES_SAISIE, "min-h-20")} value={f.ambition} onChange={(e) => champ("ambition", e.target.value)} />
        </Champ>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Bouton
          variante="primaire"
          disabled={!valide}
          onClick={() => {
            creerMission({ ...f, nom: f.nom.trim(), client: f.client.trim() });
            naviguer("/missions/active");
          }}
        >
          {t("Créer et ouvrir la mission", "Create and open the mission")}
          <ArrowRight className="size-4" aria-hidden />
        </Bouton>
        <Bouton variante="discret" onClick={fermer}>
          {t("Annuler", "Cancel")}
        </Bouton>
      </div>
    </Carte>
  );
}

export function PortefeuilleMissions() {
  const naviguer = useNaviguer();
  const l = useLangue();
  const t = useT();
  const { phases } = phasesDe(l);
  const { PHASES_RESUME, SECTEURS } = referentiels(l);
  const { FORMATS_MISSION } = libellesMission(l);
  const estClient = useEstClient();
  const { missions, active } = useMissions();
  const [creation, setCreation] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const fichier = useRef<HTMLInputElement>(null);

  function ouvrir(id: string) {
    activerMission(id);
    naviguer("/missions/active");
  }

  async function importer(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setErreur(importerMission(await f.text(), l));
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Bouton variante="primaire" onClick={() => setCreation(true)} disabled={creation}>
          <Plus className="size-4" aria-hidden />
          {t("Nouvelle mission", "New mission")}
        </Bouton>
        <Bouton
          onClick={() => {
            importerMission(JSON.stringify(missionExemple(l)), l);
            naviguer("/missions/active");
          }}
        >
          <FlaskConical className="size-4" aria-hidden />
          {t("Charger la mission d'exemple", "Load the example mission")}
        </Bouton>
        <Bouton onClick={() => fichier.current?.click()}>
          <Upload className="size-4" aria-hidden />
          {t("Importer", "Import")}
        </Bouton>
        <input ref={fichier} type="file" accept="application/json,.json" className="hidden" onChange={importer} />
      </div>

      {erreur && (
        <p role="alert" className="mb-6 rounded-lg border border-critical/30 bg-critical-soft px-4 py-3 text-[0.88rem] text-critical-ink">
          {erreur}
        </p>
      )}

      {creation && <Formulaire fermer={() => setCreation(false)} />}

      {estClient && !missions.length && !creation && (
        <Vide titre={t("Aucune mission pour l'instant", "No missions yet")}>
          {t(
            "Créez votre mission, ou chargez la mission d'exemple pour découvrir l'espace de travail avec le cas fil rouge.",
            "Create your mission, or load the example mission to discover the workspace with the running case.",
          )}
        </Vide>
      )}

      <ul className="grid gap-3 lg:grid-cols-2">
        {estClient &&
          missions.map((m) => {
            const taux = avancementMission(m, phases);
            const phase = PHASES_RESUME[m.phaseCourante];
            return (
              <li key={m.id}>
                <Carte className="flex h-full flex-col p-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {active?.id === m.id && <Pastille ton="bon">{t("Mission active", "Active mission")}</Pastille>}
                    <Pastille>{FORMATS_MISSION[m.format].nom}</Pastille>
                    {m.secteur && <Pastille>{SECTEURS[m.secteur]}</Pastille>}
                  </div>
                  <h2 className="mt-3 text-[1.05rem] leading-snug font-semibold text-ink">{m.nom}</h2>
                  <p className="text-[0.86rem] text-ink-2">{m.client}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Jauge valeur={taux} />
                    <span className="flex-none text-[0.8rem] font-semibold tabular-nums">{t(`${Math.round(taux * 100)} %`, `${Math.round(taux * 100)}%`)}</span>
                  </div>
                  <p className="mt-1.5 text-[0.78rem] text-ink-3">
                    Phase {phase.numero} · {phase.nom} · {t("mise à jour le", "updated on")}{" "}
                    {new Date(m.majLe).toLocaleDateString(LOCALE[l])}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <Bouton variante="primaire" taille="sm" onClick={() => ouvrir(m.id)}>
                      {t("Ouvrir", "Open")}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Bouton>
                    <Bouton
                      variante="danger"
                      taille="sm"
                      className="ml-auto"
                      onClick={() => {
                        if (
                          window.confirm(
                            t(`Supprimer définitivement la mission « ${m.nom} » de ce poste ?`, `Permanently delete the mission “${m.nom}” from this device?`),
                          )
                        ) {
                          supprimerMission(m.id);
                        }
                      }}
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                      {t("Supprimer", "Delete")}
                    </Bouton>
                  </div>
                </Carte>
              </li>
            );
          })}
      </ul>
    </div>
  );
}
