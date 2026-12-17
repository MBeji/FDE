"use client";

import Link from "@/components/Lien";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Pastille, Vide } from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import type { CategorieGlossaire, TermeGlossaire } from "@/data/types";
import { useLangue, useT } from "@/i18n/client";
import type { Langue } from "@/i18n/langues";
import { cn } from "@/lib/cn";

function normaliser(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function libelleLien(href: string, langue: Langue, titres: Record<string, string>): string {
  const [, section, id] = href.split("/");
  if (langue === "en") {
    const nomsEn: Record<string, string> = {
      frameworks: "Framework",
      templates: "Template",
      guides: "Guide",
      savoir: "Field knowledge",
      methode: "Method",
      outils: "Tool",
    };
    return `${nomsEn[section] ?? "See"}${id ? `: ${titres[href] ?? id.replace(/-/g, " ")}` : ""}`;
  }
  const noms: Record<string, string> = {
    frameworks: "Framework",
    templates: "Template",
    guides: "Guide",
    savoir: "Savoir terrain",
    methode: "Méthode",
    outils: "Outil",
  };
  return `${noms[section] ?? "Voir"}${id ? ` : ${id.replace(/-/g, " ")}` : ""}`;
}

export function ListeGlossaire({
  termes,
  liensValides,
  titres = {},
}: {
  termes: TermeGlossaire[];
  liensValides: string[];
  /** Titres des pages liées, utilisés pour nommer les liens en anglais. */
  titres?: Record<string, string>;
}) {
  const l = useLangue();
  const t = useT();
  const { CATEGORIES_GLOSSAIRE } = referentiels(l);
  const [requete, setRequete] = useState("");
  const [categorie, setCategorie] = useState<CategorieGlossaire | "">("");
  const valides = useMemo(() => new Set(liensValides), [liensValides]);

  const visibles = useMemo(() => {
    const q = normaliser(requete.trim());
    return termes.filter((x) => {
      if (categorie && x.categorie !== categorie) return false;
      if (!q) return true;
      return normaliser(`${x.terme} ${x.alias ?? ""} ${x.definition}`).includes(q);
    });
  }, [termes, requete, categorie]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3.5">
        <div className="flex items-center gap-2.5 rounded-lg border border-line bg-bg px-3 focus-within:border-accent">
          <Search className="size-4 flex-none text-ink-3" aria-hidden />
          <input
            value={requete}
            onChange={(e) => setRequete(e.target.value)}
            placeholder={t("Filtrer les termes…", "Filter terms…")}
            aria-label={t("Filtrer les termes", "Filter terms")}
            className="h-9 flex-1 bg-transparent text-[0.875rem] outline-none placeholder:text-ink-3"
          />
          <span className="text-[0.75rem] text-ink-3 tabular-nums">
            {visibles.length} / {termes.length}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.entries(CATEGORIES_GLOSSAIRE) as [CategorieGlossaire, string][]).map(([id, nom]) => (
            <button
              key={id}
              type="button"
              aria-pressed={categorie === id}
              onClick={() => setCategorie(categorie === id ? "" : id)}
              className={cn(
                "rounded-md border px-2 py-0.5 text-[0.78rem] transition-colors",
                categorie === id
                  ? "border-ink bg-ink font-medium text-bg"
                  : "border-line text-ink-2 hover:border-line-strong hover:text-ink",
              )}
            >
              {nom}
            </button>
          ))}
        </div>
      </div>

      {!visibles.length && <Vide titre={t("Aucun terme", "No term")}>{t("Essayez un autre mot.", "Try another word.")}</Vide>}

      <dl className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
        {visibles.map((x) => (
          <div
            key={x.id}
            id={x.id}
            className="grid scroll-mt-20 gap-x-8 gap-y-1.5 border-b border-line px-5 py-4 last:border-b-0 target:bg-accent-soft md:grid-cols-[15rem_1fr]"
          >
            <dt>
              <span className="text-[0.95rem] font-semibold text-ink">{x.terme}</span>
              {x.alias && <span className="mt-0.5 block text-[0.78rem] text-ink-3">{x.alias}</span>}
              <Pastille className="mt-2">{CATEGORIES_GLOSSAIRE[x.categorie]}</Pastille>
            </dt>
            <dd className="text-[0.9rem] leading-relaxed text-ink-2">
              {x.definition}
              {x.voir && x.voir.some((h) => valides.has(h)) && (
                <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {x.voir
                    .filter((h) => valides.has(h))
                    .map((h) => (
                      <Link key={h} href={h} className="text-[0.8rem] font-medium text-accent hover:underline">
                        {libelleLien(h, l, titres)}
                      </Link>
                    ))}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
