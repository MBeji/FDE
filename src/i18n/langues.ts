/**
 * Langues du portail. Le français est la langue de référence : ses URL n'ont pas de préfixe
 * (/methode), l'anglais est servi sous /en (/en/methode). En interne, toutes les pages vivent
 * sous app/[lang] ; le proxy réécrit les URL françaises vers /fr/… sans changer l'adresse affichée.
 */
export const LANGUES = ["fr", "en"] as const;
export type Langue = (typeof LANGUES)[number];
export const LANGUE_DEFAUT: Langue = "fr";

export function estLangue(x: string | undefined | null): x is Langue {
  return x === "fr" || x === "en";
}

/** Préfixe un chemin interne du portail pour la langue voulue : /methode → /en/methode. */
export function cheminLocal(langue: Langue, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const sans = retirerLangue(href);
  if (langue === LANGUE_DEFAUT) return sans;
  return sans === "/" ? `/${langue}` : `/${langue}${sans}`;
}

/** Retire un éventuel préfixe de langue d'un chemin : /en/methode → /methode. */
export function retirerLangue(href: string): string {
  const m = href.match(/^\/(fr|en)(?=\/|$|[?#])/);
  if (!m) return href;
  const reste = href.slice(m[0].length);
  return reste === "" || reste.startsWith("?") || reste.startsWith("#") ? `/${reste}` : reste;
}

/** Langue d'un chemin affiché dans le navigateur. */
export function langueDuChemin(chemin: string): Langue {
  return /^\/en(\/|$)/.test(chemin) ? "en" : "fr";
}

/** Choisit le texte de la langue : tr("en", "Copier", "Copy") → "Copy". */
export function tr<T>(langue: Langue, fr: T, en: T): T {
  return langue === "en" ? en : fr;
}

/** Locale des formats de date et de nombre. */
export const LOCALE: Record<Langue, string> = { fr: "fr-FR", en: "en-GB" };
