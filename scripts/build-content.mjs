#!/usr/bin/env node
/**
 * Compile le dossier content/ en un module JSON consommé par l'application,
 * en validant au passage le front matter, les sections et les liens internes.
 *
 *   node scripts/build-content.mjs            validation stricte (échec si erreur)
 *   node scripts/build-content.mjs --lenient  les erreurs deviennent des avertissements
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { lireBibliothequeSkills } from "./skills.mjs";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dossierContenu = path.join(racine, "content");
/** Traductions anglaises : même arborescence que content/, mêmes identifiants. */
const dossierContenuEn = path.join(racine, "content-en");
const sortie = path.join(racine, "src", "generated", "content.json");
const tolerant = process.argv.includes("--lenient");

const PHASES = [
  "cadrer",
  "diagnostiquer",
  "cibler",
  "reinventer",
  "concevoir",
  "construire",
  "industrialiser",
  "perenniser",
];
const OUTILS = [
  "maturite",
  "agent-ou-pas",
  "priorisation",
  "business-case",
  "redesign-processus",
  "agent-designer",
];
const CATEGORIES = [
  "strategie",
  "opportunites",
  "processus",
  "agents",
  "industrialisation",
  "confiance",
  "adoption",
  "valeur",
];
const NIVEAUX = ["fondamental", "avance"];
const TYPES_TEMPLATE = ["livrable", "canevas", "grille", "checklist", "trame"];
const FORMATS_TEMPLATE = ["document", "tableau", "atelier", "presentation"];
const TYPES_SAVOIR = ["pattern", "anti-pattern", "rex"];
const SECTIONS_TEMPLATE = ["mode-emploi", "template", "exemple"];
const PAGES_FIXES = [
  "/",
  "/methode",
  "/frameworks",
  "/templates",
  "/guides",
  "/savoir",
  "/outils",
  "/cas-usage",
  "/glossaire",
  "/missions",
  "/copilote",
  "/metier",
  "/raci",
  "/onboarding",
  "/competences",
  "/standards",
  "/situations",
  "/savoir/contribuer",
  "/aide",
  "/skills",
  "/skills/workflows",
  "/skills/gouvernance",
];

const erreurs = [];
const signaler = (fichier, message) => erreurs.push(`${fichier} — ${message}`);

/** Doit rester identique à src/lib/slug.ts. */
export function slugifier(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function texteBrut(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compterMots(markdown) {
  const texte = texteBrut(markdown);
  return texte ? texte.split(" ").length : 0;
}

function extraireTitres(markdown) {
  const titres = [];
  let dansCode = false;
  for (const ligne of markdown.split("\n")) {
    if (ligne.trimStart().startsWith("```")) dansCode = !dansCode;
    if (dansCode) continue;
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(ligne);
    if (m) {
      const texte = m[2].replace(/[*_`]/g, "");
      titres.push({ niveau: m[1].length, texte, id: slugifier(texte) });
    }
  }
  return titres;
}

function lireDossier(nom, base = dossierContenu) {
  const dossier = path.join(base, nom);
  if (!fs.existsSync(dossier)) return [];
  return fs
    .readdirSync(dossier)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((fichier) => {
      const chemin = path.join(dossier, fichier);
      const relatif = path.relative(racine, chemin);
      let analyse;
      try {
        analyse = matter(fs.readFileSync(chemin, "utf8"));
      } catch (e) {
        signaler(relatif, `front matter illisible : ${e.message.split("\n")[0]}`);
        return null;
      }
      const id = fichier.replace(/\.md$/, "");
      if (analyse.data.id !== id) {
        signaler(relatif, `l'id « ${analyse.data.id} » doit être égal au nom de fichier « ${id} »`);
      }
      if (!/^[a-z0-9-]+$/.test(id)) {
        signaler(relatif, "le nom de fichier ne doit contenir que minuscules, chiffres et tirets");
      }
      return { relatif, id, meta: analyse.data, corps: analyse.content.trim() };
    })
    .filter(Boolean);
}

function exigerTexte(doc, champ) {
  const v = doc.meta[champ];
  if (typeof v !== "string" || !v.trim()) {
    signaler(doc.relatif, `champ « ${champ} » manquant ou vide`);
    return "";
  }
  return v.trim();
}

function texteOptionnel(doc, champ) {
  const v = doc.meta[champ];
  if (v === undefined || v === null) return "";
  if (v instanceof Date) return v.toISOString().slice(0, 7);
  return String(v).trim();
}

function exigerParmi(doc, champ, valeurs) {
  const v = doc.meta[champ];
  if (!valeurs.includes(v)) {
    signaler(doc.relatif, `champ « ${champ} » = « ${v} », attendu : ${valeurs.join(" | ")}`);
  }
  return v;
}

function exigerListe(doc, champ, { valeurs, nonVide = false } = {}) {
  const v = doc.meta[champ];
  if (!Array.isArray(v)) {
    signaler(doc.relatif, `champ « ${champ} » doit être une liste (ex. [a, b] ou [])`);
    return [];
  }
  const liste = v.map((x) => String(x));
  if (nonVide && liste.length === 0) signaler(doc.relatif, `champ « ${champ} » ne doit pas être vide`);
  if (valeurs) {
    for (const x of liste) {
      if (!valeurs.includes(x)) signaler(doc.relatif, `champ « ${champ} » : valeur inconnue « ${x} »`);
    }
  }
  return liste;
}

/* ------------------------------------------------------------------ */
/* Lecture                                                             */
/* ------------------------------------------------------------------ */

const frameworks = lireDossier("frameworks").map((doc) => ({
  id: doc.id,
  titre: exigerTexte(doc, "titre"),
  resume: exigerTexte(doc, "resume"),
  categorie: exigerParmi(doc, "categorie", CATEGORIES),
  phases: exigerListe(doc, "phases", { valeurs: PHASES, nonVide: true }),
  origine: exigerTexte(doc, "origine"),
  niveau: exigerParmi(doc, "niveau", NIVEAUX),
  tags: exigerListe(doc, "tags"),
  templates: exigerListe(doc, "templates"),
  lies: exigerListe(doc, "lies"),
  corps: doc.corps,
  titres: extraireTitres(doc.corps),
  mots: compterMots(doc.corps),
  _fichier: doc.relatif,
}));

const templates = lireDossier("templates").map((doc) => {
  const sections = {};
  const morceaux = doc.corps.split(/^<!--\s*section:\s*([a-z-]+)\s*-->\s*$/m);
  for (let i = 1; i < morceaux.length; i += 2) {
    sections[morceaux[i]] = (morceaux[i + 1] ?? "").trim();
  }
  for (const s of SECTIONS_TEMPLATE) {
    if (!sections[s]) signaler(doc.relatif, `section « ${s} » manquante ou vide`);
  }
  for (const s of Object.keys(sections)) {
    if (!SECTIONS_TEMPLATE.includes(s)) signaler(doc.relatif, `section inconnue « ${s} »`);
  }
  return {
    id: doc.id,
    titre: exigerTexte(doc, "titre"),
    resume: exigerTexte(doc, "resume"),
    phase: exigerParmi(doc, "phase", [...PHASES, "transverse"]),
    type: exigerParmi(doc, "type", TYPES_TEMPLATE),
    format: exigerParmi(doc, "format", FORMATS_TEMPLATE),
    effort: exigerTexte(doc, "effort"),
    tags: exigerListe(doc, "tags"),
    frameworks: exigerListe(doc, "frameworks"),
    modeEmploi: sections["mode-emploi"] ?? "",
    template: sections["template"] ?? "",
    exemple: sections["exemple"] ?? "",
    mots: compterMots(doc.corps),
    _fichier: doc.relatif,
  };
});

const guides = lireDossier("guides").map((doc) => ({
  id: doc.id,
  titre: exigerTexte(doc, "titre"),
  resume: exigerTexte(doc, "resume"),
  phases: exigerListe(doc, "phases", { valeurs: PHASES, nonVide: true }),
  duree: exigerTexte(doc, "duree"),
  niveau: exigerParmi(doc, "niveau", NIVEAUX),
  tags: exigerListe(doc, "tags"),
  frameworks: exigerListe(doc, "frameworks"),
  templates: exigerListe(doc, "templates"),
  corps: doc.corps,
  titres: extraireTitres(doc.corps),
  mots: compterMots(doc.corps),
  _fichier: doc.relatif,
}));

const savoir = lireDossier("savoir").map((doc) => ({
  id: doc.id,
  titre: exigerTexte(doc, "titre"),
  resume: exigerTexte(doc, "resume"),
  type: exigerParmi(doc, "type", TYPES_SAVOIR),
  phases: exigerListe(doc, "phases", { valeurs: PHASES }),
  tags: exigerListe(doc, "tags"),
  secteur: texteOptionnel(doc, "secteur"),
  date: texteOptionnel(doc, "date"),
  corps: doc.corps,
  titres: extraireTitres(doc.corps),
  mots: compterMots(doc.corps),
  _fichier: doc.relatif,
}));

/* Bibliothèque de skills : skills/<étape>/<skill>/SKILL.md, skills/workflows/<id>.md */
const { taxonomie: taxonomieSkills, skills, workflows } = lireBibliothequeSkills({
  racine,
  signaler,
  phases: PHASES,
  extraireTitres,
  compterMots,
});

/* ------------------------------------------------------------------ */
/* Références croisées et liens internes                               */
/* ------------------------------------------------------------------ */

const ids = {
  frameworks: new Set(frameworks.map((d) => d.id)),
  templates: new Set(templates.map((d) => d.id)),
  guides: new Set(guides.map((d) => d.id)),
  savoir: new Set(savoir.map((d) => d.id)),
  skills: new Set(skills.map((d) => d.id)),
};
const idsWorkflows = new Set(workflows.map((d) => d.id));

/** Identifiants des standards d'ingénierie, lus dans leur source TypeScript (ancres de /standards). */
const idsStandards = new Set(
  [...fs.readFileSync(path.join(racine, "src", "data", "standards.ts"), "utf8").matchAll(/\bid: "([A-Z]{3}-\d{2})"/g)].map(
    (m) => m[1],
  ),
);

function verifierRefs(doc, champ, ensemble, nom) {
  for (const ref of doc[champ] ?? []) {
    if (!ensemble.has(ref)) signaler(doc._fichier, `champ « ${champ} » : ${nom} inconnu « ${ref} »`);
  }
}

for (const d of frameworks) {
  verifierRefs(d, "templates", ids.templates, "template");
  verifierRefs(d, "lies", ids.frameworks, "framework");
}
for (const d of templates) verifierRefs(d, "frameworks", ids.frameworks, "framework");
for (const d of guides) {
  verifierRefs(d, "frameworks", ids.frameworks, "framework");
  verifierRefs(d, "templates", ids.templates, "template");
}

function lienValide(chemin) {
  if (PAGES_FIXES.includes(chemin)) return true;
  const segments = chemin.split("/").filter(Boolean);
  if (segments.length === 3 && segments[0] === "skills" && segments[1] === "workflows") {
    return idsWorkflows.has(segments[2]);
  }
  if (segments.length !== 2) return false;
  const [section, id] = segments;
  if (section === "methode") return PHASES.includes(id);
  if (section === "outils") return OUTILS.includes(id);
  if (section in ids) return ids[section].has(id);
  return false;
}

function verifierLiens(fichier, markdown) {
  const sansCode = markdown.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const m of sansCode.matchAll(/\]\((\/[^)\s#?]*)([#?][^)\s]*)?\)/g)) {
    const chemin = m[1].length > 1 ? m[1].replace(/\/$/, "") : m[1];
    if (!lienValide(chemin)) signaler(fichier, `lien interne introuvable : ${m[1]}`);
    // Une ancre de standard (/standards#SEC-01) doit désigner un standard existant.
    const standard = chemin === "/standards" && /^#([A-Z]{3}-\d{2})$/.exec(m[2] ?? "");
    if (standard && !idsStandards.has(standard[1])) signaler(fichier, `standard introuvable : ${m[1]}${m[2]}`);
  }
}

for (const d of frameworks) verifierLiens(d._fichier, d.corps);
for (const d of guides) verifierLiens(d._fichier, d.corps);
for (const d of savoir) verifierLiens(d._fichier, d.corps);
for (const d of templates) {
  verifierLiens(d._fichier, d.modeEmploi);
  verifierLiens(d._fichier, d.template);
  verifierLiens(d._fichier, d.exemple);
}
for (const d of skills) verifierLiens(d._fichier, d.corps);
for (const d of workflows) verifierLiens(d._fichier, d.corps);

/* ------------------------------------------------------------------ */
/* Traductions anglaises                                               */
/* ------------------------------------------------------------------ */

/**
 * Une page traduite ne contient que ce qui se traduit : titre, résumé, champs de texte libres et corps.
 * Les champs de structure (phases, catégorie, références croisées, tags…) viennent toujours de la page
 * française, ce qui garantit que les deux versions restent alignées. Une page non traduite est servie
 * en français, marquée « traduit: false ».
 */
const TEXTES_TRADUITS = {
  frameworks: ["origine"],
  templates: ["effort"],
  guides: ["duree"],
  savoir: ["secteur"],
};

function traduire(section, docsFr) {
  const parId = new Map(docsFr.map((d) => [d.id, d]));
  const traductions = new Map();
  for (const doc of lireDossier(section, dossierContenuEn)) {
    if (!parId.has(doc.id)) {
      signaler(doc.relatif, `aucune page française « ${doc.id} » dans content/${section}`);
      continue;
    }
    traductions.set(doc.id, doc);
  }
  return docsFr.map((fr) => {
    const doc = traductions.get(fr.id);
    if (!doc) return { ...fr, traduit: false };
    const en = { ...fr, traduit: true, _fichier: doc.relatif, titre: exigerTexte(doc, "titre"), resume: exigerTexte(doc, "resume") };
    for (const champ of TEXTES_TRADUITS[section]) {
      en[champ] = section === "savoir" ? texteOptionnel(doc, champ) : exigerTexte(doc, champ);
    }
    if (section === "templates") {
      const sections = {};
      const morceaux = doc.corps.split(/^<!--\s*section:\s*([a-z-]+)\s*-->\s*$/m);
      for (let i = 1; i < morceaux.length; i += 2) sections[morceaux[i]] = (morceaux[i + 1] ?? "").trim();
      for (const s of SECTIONS_TEMPLATE) {
        if (!sections[s]) signaler(doc.relatif, `section « ${s} » manquante ou vide`);
      }
      en.modeEmploi = sections["mode-emploi"] ?? fr.modeEmploi;
      en.template = sections["template"] ?? fr.template;
      en.exemple = sections["exemple"] ?? fr.exemple;
      en.mots = compterMots(doc.corps);
      verifierLiens(doc.relatif, en.modeEmploi);
      verifierLiens(doc.relatif, en.template);
      verifierLiens(doc.relatif, en.exemple);
    } else {
      en.corps = doc.corps;
      en.titres = extraireTitres(doc.corps);
      en.mots = compterMots(doc.corps);
      verifierLiens(doc.relatif, en.corps);
    }
    return en;
  });
}

/**
 * Skills et workflows : content-en/skills/<id>.md et content-en/workflows/<id>.md.
 * Front matter d'un skill : id, titre, description, entrees, sorties (listes dans le même ordre que le
 * français). D'un workflow : id, titre, resume, declencheur, resultat, etapes (même nombre et même ordre,
 * chacune avec intention et, si le français en a un, controle). Le corps suit le français section par section.
 */
function listeTraduite(doc, champ, attendu) {
  const v = doc.meta[champ];
  if (!Array.isArray(v) || v.length !== attendu.length || v.some((x) => typeof x !== "string" || !x.trim())) {
    signaler(doc.relatif, `champ « ${champ} » : ${attendu.length} textes attendus, dans l'ordre du français`);
    return attendu;
  }
  return v.map((x) => x.trim());
}

function traduireSkills() {
  const traductions = new Map(lireDossier("skills", dossierContenuEn).map((d) => [d.id, d]));
  for (const id of traductions.keys()) {
    if (!ids.skills.has(id)) signaler(traductions.get(id).relatif, `aucun skill « ${id} »`);
  }
  return skills.map((fr) => {
    const doc = traductions.get(fr.id);
    if (!doc) return { ...fr, traduit: false };
    verifierLiens(doc.relatif, doc.corps);
    return {
      ...fr,
      traduit: true,
      titre: exigerTexte(doc, "titre"),
      description: exigerTexte(doc, "description"),
      entrees: listeTraduite(doc, "entrees", fr.entrees),
      sorties: listeTraduite(doc, "sorties", fr.sorties),
      corps: doc.corps,
      titres: extraireTitres(doc.corps),
      mots: compterMots(doc.corps),
    };
  });
}

function traduireWorkflows() {
  const traductions = new Map(lireDossier("workflows", dossierContenuEn).map((d) => [d.id, d]));
  for (const id of traductions.keys()) {
    if (!idsWorkflows.has(id)) signaler(traductions.get(id).relatif, `aucun workflow « ${id} »`);
  }
  return workflows.map((fr) => {
    const doc = traductions.get(fr.id);
    if (!doc) return { ...fr, traduit: false };
    verifierLiens(doc.relatif, doc.corps);
    const etapes = Array.isArray(doc.meta.etapes) ? doc.meta.etapes : [];
    if (etapes.length !== fr.etapes.length) signaler(doc.relatif, `${fr.etapes.length} étapes attendues, dans l'ordre du français`);
    return {
      ...fr,
      traduit: true,
      titre: exigerTexte(doc, "titre"),
      resume: exigerTexte(doc, "resume"),
      declencheur: exigerTexte(doc, "declencheur"),
      resultat: exigerTexte(doc, "resultat"),
      etapes: fr.etapes.map((e, i) => ({
        ...e,
        intention: typeof etapes[i]?.intention === "string" ? etapes[i].intention.trim() : e.intention,
        controle: e.controle ? (typeof etapes[i]?.controle === "string" ? etapes[i].controle.trim() : e.controle) : e.controle,
      })),
      corps: doc.corps,
      titres: extraireTitres(doc.corps),
    };
  });
}

const skillsEn = traduireSkills();
const workflowsEn = traduireWorkflows();

const frameworksEn = traduire("frameworks", frameworks);
const templatesEn = traduire("templates", templates);
const guidesEn = traduire("guides", guides);
const savoirEn = traduire("savoir", savoir);

/* ------------------------------------------------------------------ */
/* Sortie                                                              */
/* ------------------------------------------------------------------ */

const nettoyer = (liste) =>
  liste.map((doc) => {
    const copie = { ...doc };
    delete copie._fichier;
    return copie;
  });

const marquer = (liste, traduit) => liste.map((d) => ({ ...d, traduit }));

fs.mkdirSync(path.dirname(sortie), { recursive: true });
fs.writeFileSync(
  sortie,
  JSON.stringify(
    {
      fr: {
        frameworks: nettoyer(marquer(frameworks, true)),
        templates: nettoyer(marquer(templates, true)),
        guides: nettoyer(marquer(guides, true)),
        savoir: nettoyer(marquer(savoir, true)),
        skills: nettoyer(marquer(skills, true)),
        workflows: nettoyer(marquer(workflows, true)),
        taxonomieSkills,
      },
      en: {
        frameworks: nettoyer(frameworksEn),
        templates: nettoyer(templatesEn),
        guides: nettoyer(guidesEn),
        savoir: nettoyer(savoirEn),
        skills: nettoyer(skillsEn),
        workflows: nettoyer(workflowsEn),
        taxonomieSkills,
      },
    },
    null,
    1,
  ) + "\n",
);

const total = frameworks.length + templates.length + guides.length + savoir.length;
console.log(
  `Contenu : ${frameworks.length} frameworks, ${templates.length} templates, ${guides.length} guides, ${savoir.length} fiches de savoir (${total} pages).`,
);
console.log(`Skills : ${skills.length} skills, ${workflows.length} workflows.`);
const traduits = [frameworksEn, templatesEn, guidesEn, savoirEn].flat().filter((d) => d.traduit).length;
console.log(`Traduction anglaise : ${traduits} pages sur ${total} ; ${skillsEn.filter((d) => d.traduit).length} skills sur ${skills.length} ; ${workflowsEn.filter((d) => d.traduit).length} workflows sur ${workflows.length}.`);

if (erreurs.length) {
  const titre = tolerant ? "avertissement(s)" : "erreur(s)";
  console.error(`\n${erreurs.length} ${titre} de contenu :`);
  for (const e of erreurs) console.error(`  - ${e}`);
  if (!tolerant) process.exit(1);
}
