"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cheminLocal, LANGUE_DEFAUT, retirerLangue, tr, type Langue } from "./langues";

const ContexteLangue = createContext<Langue>(LANGUE_DEFAUT);

export function FournisseurLangue({ langue, children }: { langue: Langue; children: ReactNode }) {
  return <ContexteLangue.Provider value={langue}>{children}</ContexteLangue.Provider>;
}

/** Langue de la page, côté client. */
export function useLangue(): Langue {
  return useContext(ContexteLangue);
}

/** Traduction en ligne : const t = useT(); t("Copier", "Copy"). */
export function useT() {
  const langue = useLangue();
  return function t<T>(fr: T, en: T): T {
    return tr(langue, fr, en);
  };
}

/** Préfixe d'URL de la langue courante, pour les chemins construits dans le code client. */
export function useChemin() {
  const langue = useLangue();
  return (href: string) => cheminLocal(langue, href);
}

/**
 * Chemin de la page sans préfixe de langue (/en/methode → /methode). À utiliser à la place de
 * usePathname pour comparer avec les chemins du portail, qui sont tous écrits sans langue.
 */
export function useCheminCourant(): string {
  return retirerLangue(usePathname() ?? "/");
}

/** Navigation programmée dans la langue courante. */
export function useNaviguer() {
  const router = useRouter();
  const langue = useLangue();
  return (href: string) => router.push(cheminLocal(langue, href));
}
