import Link from "@/components/Lien";
import { ArrowRight } from "lucide-react";
import { SECTIONS_METIER } from "@/components/metier/commun";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

const LIENS_PARCOURS = [
  { href: "/guides/posture-fde", nom: "La posture du FDE", nomEn: "" },
  { href: "/raci", nom: "Le binôme Design · Build (RACI)", nomEn: "The FDE Design · Build pair (RACI)" },
  { href: "/onboarding", nom: "Parcours d'intégration", nomEn: "Onboarding path" },
  { href: "/competences", nom: "Référentiel de compétences", nomEn: "Skills matrix" },
  { href: "/guides/gerer-resistances", nom: "Gérer les résistances", nomEn: "" },
  { href: "/guides/redresser-mission", nom: "Redresser une mission", nomEn: "" },
];

/** Libellé d'un lien : en anglais, le titre d'un guide vient du contenu, jamais d'un texte en dur. */
function nomLien(l: Langue, lien: (typeof LIENS_PARCOURS)[number]): string {
  if (l === "fr") return lien.nom;
  if (lien.href.startsWith("/guides/")) {
    return contenuDe(l).getGuide(lien.href.split("/").pop()!)?.titre ?? lien.nom;
  }
  return lien.nomEn;
}

export async function SommaireMetier() {
  const l = await langue();
  return (
    <div data-metier-masquable="" className="hors-impression mb-10 grid gap-4 lg:grid-cols-[1fr_18rem]">
      <nav aria-label={tr(l, "Sommaire de la page", "Page contents")} className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <p className="surtitre mb-3">{tr(l, "Sommaire", "Contents")}</p>
        <ol className="grid gap-1 sm:grid-cols-2 xl:grid-cols-3">
          {SECTIONS_METIER.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex gap-3 rounded-lg px-2 py-2 hover:bg-surface-2"
              >
                <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-md bg-accent-soft text-[0.75rem] font-semibold text-accent">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[0.9rem] font-semibold text-ink group-hover:text-accent">{tr(l, s.titre, s.titreEn)}</span>
                  <span className="block text-[0.78rem] leading-snug text-ink-3">{tr(l, s.resume, s.resumeEn)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <aside aria-label={tr(l, "Pages liées", "Related pages")} className="rounded-xl border border-line bg-surface-2 p-4">
        <p className="surtitre mb-3">{tr(l, "À lire avec cette page", "Read alongside this page")}</p>
        <ul className="space-y-1.5">
          {LIENS_PARCOURS.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                className="flex items-center justify-between gap-2 text-[0.86rem] font-medium text-ink hover:text-accent"
              >
                {nomLien(l, lien)}
                <ArrowRight className="size-3.5 flex-none text-ink-3" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
