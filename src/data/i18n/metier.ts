import type { Langue } from "@/i18n/langues";
import * as en from "../en/metier";
import * as fr from "../metier";

/** Le métier FDE dans la langue voulue : const M = metier(langue); M.CHARTE. */
export function metier(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
