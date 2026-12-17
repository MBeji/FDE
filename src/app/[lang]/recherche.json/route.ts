import { casUsage as casUsageDe } from "@/data/i18n/cas-usage";
import { competences } from "@/data/i18n/competences";
import { glossaire as glossaireDe } from "@/data/i18n/glossaire";
import { metier } from "@/data/i18n/metier";
import { phasesDe } from "@/data/i18n/phases";
import { referentiels } from "@/data/i18n/referentiels";
import { situations } from "@/data/i18n/situations";
import { standards } from "@/data/i18n/standards";
import { estLangue, LANGUES, tr } from "@/i18n/langues";
import { contenuDe, type EntreeTaxonomie } from "@/lib/content";
import type { EntreeRecherche } from "@/lib/recherche";

const nomDe = (liste: EntreeTaxonomie[]) => {
  const noms = new Map(liste.map((x) => [x.id, x.nom]));
  return (id: string) => noms.get(id) ?? id;
};

export function generateStaticParams() {
  return LANGUES.map((lang) => ({ lang }));
}

/** Index de recherche du portail, dans la langue de la route. Sans donnée dynamique : généré une fois au build. */
export async function GET(_request: Request, ctx: RouteContext<"/[lang]/recherche.json">) {
  const { lang } = await ctx.params;
  if (!estLangue(lang)) return new Response("Not found\n", { status: 404 });
  const l = lang;
  const { frameworks, guides, savoir, skills, templates, workflows, taxonomieSkills } = contenuDe(l);
  const { casUsage } = casUsageDe(l);
  const { COMPETENCES } = competences(l);
  const { glossaire } = glossaireDe(l);
  const { CHARTE } = metier(l);
  const { phases } = phasesDe(l);
  const { CATEGORIES_FRAMEWORK, OUTILS, SECTEURS, TYPES_SAVOIR } = referentiels(l);
  const { SITUATIONS } = situations(l);
  const { NIVEAUX, TOUS_LES_STANDARDS } = standards(l);
  const nomEtape = nomDe(taxonomieSkills.etapes);
  const nomRole = nomDe(taxonomieSkills.roles);
  const nomDomaine = nomDe(taxonomieSkills.domaines);
  const section = tr(l, "Section", "Section");

  const sections: EntreeRecherche[] = [
    {
      t: section,
      h: "/metier",
      n: tr(l, "Le métier FDE : rôle, charte, règles du pool", "The FDE role: role, charter, pool rules"),
      r: tr(
        l,
        "Le rôle face aux autres métiers, la charte, les règles de fonctionnement et les situations délicates.",
        "The role compared with other roles, the charter, the operating rules and tricky situations.",
      ),
      k: tr(
        l,
        "posture responsabilités consultant développeur architecte chef de projet",
        "stance responsibilities consultant developer architect project manager",
      ),
    },
    {
      t: section,
      h: "/raci",
      n: tr(l, "RACI du binôme FDE Design · FDE Build", "RACI of the FDE Design · FDE Build pair"),
      r: tr(
        l,
        "Qui fait quoi entre le FDE Design sur site et le FDE Build à distance : matrice RACI par phase, passages de relais, rituels, travail à distance et RGPD, arbitrages.",
        "Who does what between the on-site FDE Design and the remote FDE Build: RACI matrix by phase, handoffs, rituals, remote working and GDPR, decisions.",
      ),
      k: tr(
        l,
        "raci binôme design build back-office à distance sur site relais rituels responsabilités qui fait quoi",
        "raci pair design build back-office remote on-site handoffs rituals responsibilities who does what",
      ),
    },
    {
      t: section,
      h: "/onboarding",
      n: tr(l, "Parcours d'onboarding", "Onboarding path"),
      r: tr(
        l,
        "Cinq étapes, exercices, plan 30/60/90 et mentorat pour les nouveaux FDE.",
        "Five steps, exercises, a 30/60/90-day plan and mentoring for new FDEs.",
      ),
      k: tr(l, "intégration arrivée nouveau mentor exercices", "onboarding arrival newcomer mentor exercises"),
    },
    {
      t: section,
      h: "/competences",
      n: tr(l, "Référentiel de compétences", "Skills matrix"),
      r: tr(
        l,
        "Compétences, niveaux de maîtrise, auto-évaluation et préparation à l'intervention.",
        "Skills, proficiency levels, self-assessment and readiness for client work.",
      ),
      k: tr(l, "readiness progression niveaux évaluation", "readiness development levels assessment competencies"),
    },
    {
      t: section,
      h: "/standards",
      n: tr(l, "Standards d'ingénierie", "Engineering standards"),
      r: tr(
        l,
        "Standards obligatoires, recommandés et contextuels sur dix domaines, et revue de conformité.",
        "Mandatory, recommended and contextual standards across ten domains, and compliance review.",
      ),
      k: tr(l, "devsecops llmops sécurité cloud qualité revue", "devsecops llmops security cloud quality review"),
    },
    {
      t: section,
      h: "/situations",
      n: tr(l, "Entrée par situation", "Start from your situation"),
      r: tr(
        l,
        "Trouver quoi faire et quoi ouvrir selon sa situation du moment.",
        "Find what to do and what to open for the situation you are in.",
      ),
      k: tr(l, "par où commencer", "where to start"),
    },
    {
      t: section,
      h: "/savoir/contribuer",
      n: tr(l, "Contribuer au savoir terrain", "Contribute to field knowledge"),
      r: tr(
        l,
        "Assistant de rédaction d'un REX, d'un pattern ou d'un anti-pattern prêt pour une pull request.",
        "Writing assistant for lessons learned, a pattern or an anti-pattern, ready for a pull request.",
      ),
      k: tr(l, "capitaliser retour d'expérience partager", "capitalise lessons learned share"),
    },
    {
      t: section,
      h: "/skills",
      n: tr(l, "Bibliothèque de skills IA", "AI skills library"),
      r: tr(
        l,
        "Un skill par activité du cycle de vie d'un projet, de l'avant-vente à l'exploitation : classé, versionné et mobilisable par les agents.",
        "One skill per activity in a project's life cycle, from pre-sales to operations: classified, versioned and usable by agents.",
      ),
      k: tr(
        l,
        "skills skill agent agents assets bibliothèque référentiel avant-vente appel d'offres conception développement tests déploiement livraison exploitation mcp catalogue",
        "skills skill agent agents assets library reference pre-sales tender design development tests deployment delivery operations mcp catalogue",
      ),
    },
    {
      t: section,
      h: "/skills/workflows",
      n: tr(l, "Workflows agentiques", "Agentic workflows"),
      r: tr(
        l,
        "Les enchaînements de skills qui traitent une situation de bout en bout, avec leurs points de contrôle humains.",
        "The chains of skills that handle a situation end to end, with their human checkpoints.",
      ),
      k: tr(
        l,
        "workflow orchestration composition enchaînement skills agents",
        "workflow orchestration composition chaining skills agents",
      ),
    },
    {
      t: section,
      h: "/skills/gouvernance",
      n: tr(l, "Gouvernance de la bibliothèque de skills", "Skills library governance"),
      r: tr(
        l,
        "Format, classification, statuts, versions, rôles et droits, circuit de publication et accès des agents.",
        "Format, classification, statuses, versions, roles and permissions, publication workflow and agent access.",
      ),
      k: tr(
        l,
        "gouvernance skills versions droits propriétaire publication validation taxonomie mcp jeton",
        "governance skills versions permissions owner publication validation taxonomy mcp token",
      ),
    },
    {
      t: section,
      h: "/aide",
      n: tr(l, "Aide : toutes les fonctionnalités du portail", "Help: every feature of the portal"),
      r: tr(
        l,
        "Par où commencer, à quoi sert chaque page, fonctions transverses, raccourcis clavier et questions fréquentes.",
        "Where to start, what each page is for, cross-cutting features, keyboard shortcuts and frequently asked questions.",
      ),
      k: tr(
        l,
        "aide mode d'emploi raccourcis clavier faq données copilote hors ligne export import",
        "help user guide keyboard shortcuts faq data copilot offline export import",
      ),
    },
  ];

  const index: EntreeRecherche[] = [
    ...sections,
    ...SITUATIONS.map((s) => ({ t: tr(l, "Situation", "Situation"), h: `/situations#${s.id}`, n: s.intitule, r: s.commencer, k: "" })),
    ...CHARTE.map((e) => ({
      t: tr(l, "Charte FDE", "FDE charter"),
      h: `/metier#engagement-${e.numero}`,
      n: `${e.numero}. ${e.titre}`,
      r: e.principe,
      k: tr(l, "engagement charte", "commitment charter"),
    })),
    ...COMPETENCES.map((c) => ({
      t: tr(l, "Compétence", "Skill"),
      h: `/competences#competence-${c.id}`,
      n: c.nom,
      r: c.description,
      k: c.famille,
    })),
    ...TOUS_LES_STANDARDS.map((s) => ({
      t: "Standard",
      h: `/standards#${s.id}`,
      n: s.enonce,
      r: s.pourquoi,
      k: `${s.id} ${s.domaine} ${NIVEAUX[s.niveau].nom}`,
    })),
    ...phases.map((p) => ({
      t: "Phase",
      h: `/methode/${p.id}`,
      n: `${p.numero}. ${p.nom} — ${p.promesse}`,
      r: p.resume,
      k: `${p.jalon.code} ${p.jalon.nom} ${p.activites.map((a) => a.titre).join(" ")}`,
    })),
    ...OUTILS.map((o) => ({ t: tr(l, "Outil", "Tool"), h: `/outils/${o.id}`, n: o.nom, r: o.resume, k: tr(l, "atelier", "tool") })),
    ...frameworks.map((f) => ({
      t: "Framework",
      h: `/frameworks/${f.id}`,
      n: f.titre,
      r: f.resume,
      k: `${f.tags.join(" ")} ${f.origine} framework ${CATEGORIES_FRAMEWORK[f.categorie]?.nom ?? ""}`,
    })),
    ...templates.map((t) => ({
      t: "Template",
      h: `/templates/${t.id}`,
      n: t.titre,
      r: t.resume,
      k: `${t.tags.join(" ")} ${t.type} ${tr(l, "livrable template trame modèle", "deliverable template outline model")}`,
    })),
    ...guides.map((g) => ({
      t: "Guide",
      h: `/guides/${g.id}`,
      n: g.titre,
      r: g.resume,
      k: `${g.tags.join(" ")} guide`,
    })),
    ...skills.map((s) => ({
      t: "Skill",
      h: `/skills/${s.id}`,
      n: s.titre,
      r: s.description,
      k: `${s.id} ${s.tags.join(" ")} skill ${nomEtape(s.etape)} ${nomRole(s.role)} ${nomDomaine(s.domaine)}`,
    })),
    ...workflows.map((w) => ({
      t: "Workflow",
      h: `/skills/workflows/${w.id}`,
      n: w.titre,
      r: w.resume,
      k: `${tr(l, "workflow enchaînement", "workflow chaining")} ${w.etapes.map((e) => e.skill).join(" ")}`,
    })),
    ...savoir.map((s) => ({
      t: TYPES_SAVOIR[s.type]?.nom ?? tr(l, "Savoir", "Knowledge"),
      h: `/savoir/${s.id}`,
      n: s.titre,
      r: s.resume,
      k: `${s.tags.join(" ")} ${s.secteur}`,
    })),
    ...casUsage.map((c) => ({
      t: tr(l, "Cas d'usage", "Use case"),
      h: `/cas-usage#${c.id}`,
      n: c.titre,
      r: c.probleme,
      k: `${SECTEURS[c.secteur]} ${c.fonction} ${c.solution}`,
    })),
    ...glossaire.map((g) => ({
      t: tr(l, "Glossaire", "Glossary"),
      h: `/glossaire#${g.id}`,
      n: g.terme,
      r: g.definition,
      k: g.alias ?? "",
    })),
  ];

  return Response.json(index);
}
