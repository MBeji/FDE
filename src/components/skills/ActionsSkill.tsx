"use client";

import { Download, FileCode } from "lucide-react";
import { BoutonCopier } from "@/components/OngletsTemplate";
import { Bouton, classesBouton } from "@/components/ui";
import { useT } from "@/i18n/client";
import { telecharger } from "@/lib/stockage";

/** Copier, télécharger ou ouvrir le SKILL.md tel qu'un agent le charge. Le texte vient du serveur. */
export function ActionsSkill({ id, brut }: { id: string; brut: string }) {
  const t = useT();
  return (
    <div className="hors-impression flex flex-wrap items-center gap-1.5">
      <BoutonCopier texte={brut} libelle={t("Copier le SKILL.md", "Copy the SKILL.md")} />
      <Bouton taille="sm" onClick={() => telecharger("SKILL.md", brut)}>
        <Download className="size-3.5" aria-hidden />
        {t("Télécharger", "Download")}
      </Bouton>
      <a href={`/skills/${id}/SKILL.md`} className={classesBouton("discret", "sm")}>
        <FileCode className="size-3.5" aria-hidden />
        {t("Fichier brut", "Raw file")}
      </a>
    </div>
  );
}
