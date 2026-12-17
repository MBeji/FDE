import type { Langue } from "@/i18n/langues";
import * as en from "../en/cas-usage";
import * as fr from "../cas-usage";

/** Cas d'usage dans la langue voulue : const C = casUsage(langue); C.casUsage. */
export function casUsage(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
