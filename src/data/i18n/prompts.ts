import type { Langue } from "@/i18n/langues";
import * as en from "../en/prompts";
import * as fr from "../prompts";

/** Bibliothèque de prompts dans la langue voulue : const P = promptsDe(langue); P.prompts. */
export function promptsDe(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
