import type { Langue } from "@/i18n/langues";
import * as en from "../en/maturite";
import * as fr from "../maturite";

/** Modèle de maturité dans la langue voulue : const M = maturite(langue); M.DIMENSIONS_MATURITE. */
export function maturite(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
