import type { Metadata } from "next";
import { ListeGlossaire } from "@/components/ListeGlossaire";
import { EnTetePage } from "@/components/ui";
import { glossaire } from "@/data/i18n/glossaire";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { contenuDe } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return { title: tr(l, "Glossaire", "Glossary") };
}

export default async function PageGlossaire() {
  const l = await langue();
  const { frameworks, guides, savoir, templates } = contenuDe(l);
  const { PHASE_IDS, PHASES_RESUME, OUTILS } = referentiels(l);
  // Seuls les liens vers des pages existantes sont affichés.
  const liensValides = [
    "/methode",
    "/cas-usage",
    "/glossaire",
    "/missions",
    "/copilote",
    "/metier",
    "/onboarding",
    "/competences",
    "/standards",
    "/situations",
    "/savoir/contribuer",
    ...PHASE_IDS.map((p) => `/methode/${p}`),
    ...OUTILS.map((o) => `/outils/${o.id}`),
    ...frameworks.map((f) => `/frameworks/${f.id}`),
    ...templates.map((t) => `/templates/${t.id}`),
    ...guides.map((g) => `/guides/${g.id}`),
    ...savoir.map((s) => `/savoir/${s.id}`),
  ];
  // Titres des pages liées, pour nommer les liens en anglais (le français garde l'identifiant).
  const titres: Record<string, string> = Object.fromEntries([
    ...PHASE_IDS.map((p) => [`/methode/${p}`, PHASES_RESUME[p].nom]),
    ...OUTILS.map((o) => [`/outils/${o.id}`, o.nom]),
    ...frameworks.map((f) => [`/frameworks/${f.id}`, f.titre]),
    ...templates.map((t) => [`/templates/${t.id}`, t.titre]),
    ...guides.map((g) => [`/guides/${g.id}`, g.titre]),
    ...savoir.map((s) => [`/savoir/${s.id}`, s.titre]),
  ]);

  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Savoir", "Knowledge")}
        titre={tr(l, "Glossaire", "Glossary")}
        chapo={tr(
          l,
          "Le vocabulaire commun du pool : IA générative, agents, méthode, conseil, delivery et gouvernance. Chaque définition dit ce que c'est et pourquoi cela compte en mission.",
          "The pool's shared vocabulary: generative AI, agents, method, consulting, delivery and governance. Each definition says what it is and why it matters on a mission.",
        )}
      />
      <ListeGlossaire termes={glossaire(l).glossaire} liensValides={liensValides} titres={titres} />
    </>
  );
}
