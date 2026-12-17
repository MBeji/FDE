import type { Langue } from "@/i18n/langues";
import * as en from "../en/aide";
import * as fr from "../aide";

/** Textes de la page Aide dans la langue voulue : const A = aide(langue); A.AIDE_PAGES. */
export function aide(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
