import type { Langue } from "@/i18n/langues";
import * as en from "../en/referentiels";
import * as fr from "../referentiels";

/** Référentiels dans la langue voulue : const R = referentiels(langue); R.PHASES_RESUME. */
export function referentiels(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
