import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { estLangue, type Langue } from "./langues";

/** Langue de la page en cours, côté serveur (composants serveur et utilitaires). */
export async function langue(): Promise<Langue> {
  const l = await lang();
  if (!estLangue(l)) notFound();
  return l;
}
