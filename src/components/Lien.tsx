"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLangue } from "@/i18n/client";
import { cheminLocal } from "@/i18n/langues";

/**
 * Lien interne du portail : ajoute le préfixe de la langue courante (/en) aux chemins absolus.
 * À utiliser à la place de next/link partout dans l'application.
 */
export default function Lien({ href, ...props }: ComponentProps<typeof Link>) {
  const langue = useLangue();
  const cible = typeof href === "string" ? cheminLocal(langue, href) : href;
  return <Link href={cible} {...props} />;
}
