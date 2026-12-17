"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, Download, Printer } from "lucide-react";
import { Markdown } from "@/components/Markdown";
import { Bouton, OngletsSegmentes } from "@/components/ui";
import { useLangue, useT } from "@/i18n/client";
import { LOCALE } from "@/i18n/langues";
import { remplirVariables, useMissions, variablesMission } from "@/lib/missions";
import { telecharger, useEstClient } from "@/lib/stockage";

type Onglet = "mode-emploi" | "template" | "exemple";

export function BoutonCopier({ texte, libelle }: { texte: string; libelle?: string }) {
  const t = useT();
  const [copie, setCopie] = useState(false);
  return (
    <Bouton
      taille="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texte);
          setCopie(true);
          setTimeout(() => setCopie(false), 1800);
        } catch {
          // Presse-papiers indisponible (contexte non sécurisé) : rien à faire.
        }
      }}
    >
      {copie ? <Check className="size-3.5 text-good-ink" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      {copie ? t("Copié", "Copied") : (libelle ?? t("Copier", "Copy"))}
    </Bouton>
  );
}

/** Aperçu d'un template : document vierge, exemple rempli et mode d'emploi. */
export function OngletsTemplate({
  id,
  templateBrut,
  exempleBrut,
  rendus,
}: {
  id: string;
  templateBrut: string;
  exempleBrut: string;
  /** Rendus serveur des trois sections. */
  rendus: Record<Onglet, ReactNode>;
}) {
  const t = useT();
  const langue = useLangue();
  const ONGLETS: { id: Onglet; nom: string }[] = [
    { id: "template", nom: t("Template vierge", "Blank template") },
    { id: "exemple", nom: t("Exemple rempli", "Filled-in example") },
    { id: "mode-emploi", nom: t("Mode d'emploi", "Instructions") },
  ];
  const [onglet, setOnglet] = useState<Onglet>("template");
  const estClient = useEstClient();
  const { active } = useMissions();
  const mission = estClient ? active : null;
  // La date suit la langue de la page (« 17 décembre 2026 », « 17 December 2026 »).
  const variables = mission
    ? {
        ...variablesMission(mission, langue),
        date: new Date().toLocaleDateString(LOCALE[langue], { day: "numeric", month: "long", year: "numeric" }),
      }
    : {};
  const templateRempli = mission ? remplirVariables(templateBrut, variables) : templateBrut;
  const texteCourant = onglet === "exemple" ? exempleBrut : templateRempli;

  return (
    <div>
      <div className="hors-impression mb-4 flex flex-wrap items-center justify-between gap-3">
        <OngletsSegmentes
          onglets={ONGLETS}
          valeur={onglet}
          onChange={setOnglet}
          libelle={t("Sections du template", "Template sections")}
          prefixeId="template"
        />
        {onglet !== "mode-emploi" && (
          <div className="flex flex-wrap items-center gap-1.5">
            <BoutonCopier texte={texteCourant} libelle={t("Copier le Markdown", "Copy the Markdown")} />
            <Bouton
              taille="sm"
              onClick={() =>
                telecharger(`${id}${onglet === "exemple" ? "-exemple" : ""}.md`, texteCourant)
              }
            >
              <Download className="size-3.5" aria-hidden />
              {t("Télécharger", "Download")}
            </Bouton>
            <Bouton taille="sm" onClick={() => window.print()}>
              <Printer className="size-3.5" aria-hidden />
              {t("Imprimer", "Print")}
            </Bouton>
          </div>
        )}
      </div>

      {onglet === "template" && mission && (
        <p className="hors-impression mb-3 text-[0.82rem] text-ink-2">
          {t("Pré-rempli avec la mission active : ", "Pre-filled with the active mission: ")}
          <strong className="font-semibold text-ink">{mission.client || mission.nom}</strong>.
        </p>
      )}

      <div
        role="tabpanel"
        id="template-panneau"
        aria-labelledby={`template-onglet-${onglet}`}
        className={onglet === "mode-emploi" ? "" : "feuille"}
      >
        {onglet === "template" && mission ? <Markdown>{templateRempli}</Markdown> : rendus[onglet]}
      </div>
    </div>
  );
}
