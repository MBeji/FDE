import type { Langue } from "@/i18n/langues";
import * as en from "../en/raci";
import * as fr from "../raci";

/** Module raci dans la langue voulue : const R = raciDe(langue); R.LIGNES_RACI. */
export function raciDe(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
