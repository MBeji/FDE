import type { Langue } from "@/i18n/langues";
import * as en from "../en/skills";
import * as fr from "../skills";

/** Gouvernance des skills dans la langue voulue : const S = skills(langue); S.DROITS. */
export function skills(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
