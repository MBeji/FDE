import type { Langue } from "@/i18n/langues";
import * as en from "../en/onboarding";
import * as fr from "../onboarding";

/** Parcours d'intégration dans la langue voulue : const O = onboarding(langue); O.ETAPES_ONBOARDING. */
export function onboarding(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
