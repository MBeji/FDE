import type { Langue } from "@/i18n/langues";
import * as en from "../en/phases";
import * as fr from "../phases";

/** Module phases dans la langue voulue : const P = phasesDe(langue); P.phases. */
export function phasesDe(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
