import type { Langue } from "@/i18n/langues";
import * as en from "../en/glossaire";
import * as fr from "../glossaire";

/** Glossaire dans la langue voulue : const G = glossaire(langue); G.glossaire. */
export function glossaire(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
