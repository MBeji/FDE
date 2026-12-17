import type { Langue } from "@/i18n/langues";
import * as en from "../en/situations";
import * as fr from "../situations";

/** Entrée par situation dans la langue voulue : const S = situations(langue); S.SITUATIONS. */
export function situations(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
