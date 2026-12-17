"use client";

import { cn } from "@/lib/cn";
import type { CodeRaci } from "@/data/raci";
import { useLangue } from "@/i18n/client";
import type { Langue } from "@/i18n/langues";

/* Sans état : utilisé par la page serveur (légende) comme par la matrice (client). */

export const NOMS_CODES: Record<Langue, Record<CodeRaci, string>> = {
  fr: {
    A: "répond du résultat",
    AR: "répond du résultat et le réalise",
    R: "réalise",
    C: "consulté",
    I: "informé",
  },
  en: {
    A: "accountable for the result",
    AR: "accountable for the result and does the work",
    R: "does the work",
    C: "consulted",
    I: "informed",
  },
};

const STYLES_CODES: Record<CodeRaci, string> = {
  A: "border-accent bg-accent text-on-accent",
  AR: "border-accent bg-accent text-on-accent",
  R: "border-accent-line bg-accent-soft text-accent-strong",
  C: "border-line-strong bg-surface text-ink",
  I: "border-line bg-surface-2 text-ink-3",
};

export function CodeRaciPastille({ code, colonne }: { code: CodeRaci; colonne?: string }) {
  const langue = useLangue();
  const noms = NOMS_CODES[langue];
  return (
    <span
      title={noms[code]}
      className={cn(
        "inline-flex h-6 min-w-8 items-center [print-color-adjust:exact] justify-center rounded-md border px-1 text-[0.75rem] font-semibold tabular-nums",
        STYLES_CODES[code],
      )}
    >
      <span aria-hidden>{code === "AR" ? "A/R" : code}</span>
      <span className="sr-only">
        {colonne ? (langue === "en" ? `${colonne}: ` : `${colonne} : `) : ""}
        {noms[code]}
      </span>
    </span>
  );
}

