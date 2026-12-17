import type { Langue } from "@/i18n/langues";
import * as en from "../en/standards";
import * as fr from "../standards";

/** Standards dans la langue voulue : const S = standards(langue); S.DOMAINES_STANDARDS. */
export function standards(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
