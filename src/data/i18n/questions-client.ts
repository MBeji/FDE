import type { Langue } from "@/i18n/langues";
import * as en from "../en/questions-client";
import * as fr from "../questions-client";

/** Module questions-client dans la langue voulue : const Q = questionsClientDe(langue); Q.QUESTIONS_CLIENT. */
export function questionsClientDe(langue: Langue): typeof fr {
  return langue === "en" ? en : fr;
}
