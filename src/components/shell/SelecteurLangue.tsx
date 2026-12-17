"use client";

import Link from "next/link";
import { useCheminCourant, useLangue } from "@/i18n/client";
import { cheminLocal } from "@/i18n/langues";

/** Bascule FR / EN : même page, dans l'autre langue. */
export function SelecteurLangue() {
  const langue = useLangue();
  const chemin = useCheminCourant();
  const autre = langue === "fr" ? "en" : "fr";
  return (
    <Link
      href={cheminLocal(autre, chemin)}
      hrefLang={autre}
      prefetch={false}
      lang={autre}
      className="rounded-lg px-2 py-1.5 text-[0.78rem] font-semibold tracking-wide text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
      title={autre === "en" ? "Read this page in English" : "Lire cette page en français"}
      aria-label={autre === "en" ? "English version" : "Version française"}
    >
      {autre.toUpperCase()}
    </Link>
  );
}
