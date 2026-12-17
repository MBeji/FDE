import type { Langue } from "@/i18n/langues";
import * as en from "../en/competences";
import * as fr from "../competences";

/** Référentiel de compétences dans la langue voulue : const C = competences(langue); C.COMPETENCES. */
export function competences(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
