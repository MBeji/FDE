"use client";

import { useLangue } from "./client";

/**
 * Texte bilingue utilisable partout, y compris dans un composant partagé entre serveur et client
 * qui ne connaît pas la langue : <T fr="Sur cette page" en="On this page" />.
 */
export function T({ fr, en }: { fr: string; en: string }) {
  return <>{useLangue() === "en" ? en : fr}</>;
}
