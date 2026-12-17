import { phasesDe } from "@/data/i18n/phases";
import { referentiels } from "@/data/i18n/referentiels";
import { phases } from "@/data/phases";
import { PHASES_RESUME } from "@/data/referentiels";
import { LOCALE, type Langue } from "@/i18n/langues";
import {
  FORMATS_MISSION,
  STATUTS_LIVRABLE,
  STATUTS_VALEUR,
  avancementMission,
  avancementPhase,
  cleLivrable,
  libellesMission,
  type Mission,
} from "@/lib/missions-modele";

const nombre = (n: number | null, langue: Langue = "fr") => (n === null ? "—" : n.toLocaleString(LOCALE[langue]));

const dateLongue = (iso: string, langue: Langue = "fr") =>
  new Date(iso).toLocaleDateString(LOCALE[langue], { day: "numeric", month: "long", year: "numeric" });

/** Point d'avancement prêt à envoyer, construit à partir de l'état de la mission. */
export function genererPointAvancement(m: Mission, langue: Langue = "fr"): string {
  if (langue === "en") return pointAvancementEn(m);
  const phase = phases.find((p) => p.id === m.phaseCourante)!;
  const local = avancementPhase(m, phase);
  const global = avancementMission(m, phases);
  const restantes = phase.activites.filter((a) => !m.activites[a.id]);
  const faites = phase.activites.filter((a) => m.activites[a.id]);
  const risques = m.journal.filter((e) => e.type === "risque" && !e.clos);
  const decisions = m.journal.filter((e) => e.type === "decision").slice(0, 5);

  const lignes = [
    `# Point d'avancement — ${m.nom}`,
    "",
    `**Client** : ${m.client} · **Date** : ${dateLongue(new Date().toISOString())} · **Rédacteur** : ${m.auteur || "_[à compléter]_"}`,
    "",
    "## En une phrase",
    "",
    `_[Le message de la semaine : où en est-on, et qu'attend-on du sponsor ?]_`,
    "",
    "## Avancement",
    "",
    `- Phase en cours : **${phase.numero}. ${phase.nom}** — ${Math.round(local.taux * 100)} % (mission : ${Math.round(global * 100)} %)`,
    `- Jalon visé : **${phase.jalon.code} — ${phase.jalon.nom}** (${local.criteres} critère(s) sur ${phase.jalon.criteres.length} réunis)`,
    "",
    "| Livrable | Statut |",
    "| --- | --- |",
    ...phase.livrables.map(
      (l) => `| ${l.titre} | ${STATUTS_LIVRABLE[m.livrables[cleLivrable(phase.id, l)] ?? "a-faire"]} |`,
    ),
    "",
    "## Fait",
    "",
    ...(faites.length ? faites.map((a) => `- ${a.titre}`) : ["- _[à compléter]_"]),
    "",
    "## À venir",
    "",
    ...(restantes.length ? restantes.map((a) => `- ${a.titre}`) : ["- Préparation du jalon"]),
    "",
    "## Valeur",
    "",
  ];

  if (m.valeur.length) {
    lignes.push(
      "| Indicateur | Référence | Cible | Réalisé | Statut |",
      "| --- | --- | --- | --- | --- |",
      ...m.valeur.map(
        (v) =>
          `| ${v.indicateur}${v.unite ? ` (${v.unite})` : ""} | ${nombre(v.reference)} | ${nombre(v.cible)} | ${nombre(v.realise)} | ${STATUTS_VALEUR[v.statut].nom} |`,
      ),
    );
  } else {
    lignes.push("_Registre de valeur à ouvrir._");
  }

  lignes.push(
    "",
    "## Risques et points de blocage",
    "",
    ...(risques.length
      ? risques.map((r) => `- **${r.titre}**${r.detail ? ` — ${r.detail}` : ""}`)
      : ["- Aucun risque ouvert."]),
    "",
    "## Décisions",
    "",
    ...(decisions.length
      ? decisions.map((d) => `- ${dateLongue(d.date)} : ${d.titre}`)
      : ["- Aucune décision enregistrée."]),
    "",
    "## Décisions attendues",
    "",
    "- _[Décision, par qui, pour quand]_",
    "",
  );
  return lignes.join("\n");
}

/** Brouillon de retour d'expérience, à anonymiser avant publication dans content/savoir. */
export function genererBrouillonRex(m: Mission, langue: Langue = "fr"): string {
  if (langue === "en") return brouillonRexEn(m);
  const apprentissages = m.journal.filter((e) => e.type === "apprentissage");
  const decisions = m.journal.filter((e) => e.type === "decision");
  const id = `rex-${m.secteur || "secteur"}-${m.domaine || "domaine"}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return [
    "---",
    `id: ${id}`,
    `titre: "REX — ${m.domaine || "[domaine]"} chez [un client du secteur]"`,
    `resume: "[Une ou deux phrases : ce que la mission a fait et la leçon principale.]"`,
    "type: rex",
    `phases: [${m.phases.join(", ")}]`,
    "tags: []",
    `secteur: "${m.secteur}"`,
    `date: "${new Date().toISOString().slice(0, 7)}"`,
    "---",
    "",
    "> [!WARNING]",
    "> Brouillon généré depuis le journal de mission. Anonymiser avant publication : ni nom de client, ni nom de personne, ni chiffre permettant de l'identifier.",
    "",
    "## Contexte",
    "",
    `Format de mission : ${FORMATS_MISSION[m.format].nom}. Phases couvertes : ${m.phases.map((p) => PHASES_RESUME[p].nom).join(", ")}.`,
    "",
    m.probleme ? `Problème de départ : ${m.probleme}` : "_[Le problème de départ]_",
    "",
    "## Ce que nous avons fait",
    "",
    ...(decisions.length
      ? decisions.map((d) => `- ${d.titre}${d.detail ? ` — ${d.detail}` : ""}`)
      : ["_[Les grandes étapes et les décisions structurantes]_"]),
    "",
    "## Résultats",
    "",
    ...(m.valeur.length
      ? [
          "| Indicateur | Référence | Cible | Réalisé |",
          "| --- | --- | --- | --- |",
          ...m.valeur.map(
            (v) =>
              `| ${v.indicateur}${v.unite ? ` (${v.unite})` : ""} | ${nombre(v.reference)} | ${nombre(v.cible)} | ${nombre(v.realise)} |`,
          ),
        ]
      : ["_[Les résultats mesurés, contre la référence]_"]),
    "",
    "## Ce qui a marché",
    "",
    ...(apprentissages.length
      ? apprentissages.map((a) => `- **${a.titre}**${a.detail ? ` — ${a.detail}` : ""}`)
      : ["_[À compléter]_"]),
    "",
    "## Ce que nous ferions autrement",
    "",
    "_[À compléter : c'est la partie la plus utile aux missions suivantes]_",
    "",
    "## À retenir",
    "",
    "_[Trois enseignements réutilisables]_",
    "",
  ].join("\n");
}

/** Identifiant du brouillon de REX, identique dans les deux langues. */
function idRex(m: Mission): string {
  return `rex-${m.secteur || "secteur"}-${m.domaine || "domaine"}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function pointAvancementEn(m: Mission): string {
  const { phases } = phasesDe("en");
  const { STATUTS_LIVRABLE, STATUTS_VALEUR } = libellesMission("en");
  const phase = phases.find((p) => p.id === m.phaseCourante)!;
  const local = avancementPhase(m, phase);
  const global = avancementMission(m, phases);
  const restantes = phase.activites.filter((a) => !m.activites[a.id]);
  const faites = phase.activites.filter((a) => m.activites[a.id]);
  const risques = m.journal.filter((e) => e.type === "risque" && !e.clos);
  const decisions = m.journal.filter((e) => e.type === "decision").slice(0, 5);
  const n = (x: number | null) => nombre(x, "en");

  const lignes = [
    `# Progress update — ${m.nom}`,
    "",
    `**Client**: ${m.client} · **Date**: ${dateLongue(new Date().toISOString(), "en")} · **Author**: ${m.auteur || "_[to be completed]_"}`,
    "",
    "## In one sentence",
    "",
    `_[The message of the week: where do we stand, and what do we need from the sponsor?]_`,
    "",
    "## Progress",
    "",
    `- Current phase: **${phase.numero}. ${phase.nom}** — ${Math.round(local.taux * 100)}% (mission: ${Math.round(global * 100)}%)`,
    `- Target gate: **${phase.jalon.code} — ${phase.jalon.nom}** (${local.criteres} of ${phase.jalon.criteres.length} criteria met)`,
    "",
    "| Deliverable | Status |",
    "| --- | --- |",
    ...phase.livrables.map((l) => `| ${l.titre} | ${STATUTS_LIVRABLE[m.livrables[cleLivrable(phase.id, l)] ?? "a-faire"]} |`),
    "",
    "## Done",
    "",
    ...(faites.length ? faites.map((a) => `- ${a.titre}`) : ["- _[to be completed]_"]),
    "",
    "## Coming up",
    "",
    ...(restantes.length ? restantes.map((a) => `- ${a.titre}`) : ["- Gate preparation"]),
    "",
    "## Value",
    "",
  ];

  if (m.valeur.length) {
    lignes.push(
      "| Indicator | Baseline | Target | Achieved | Status |",
      "| --- | --- | --- | --- | --- |",
      ...m.valeur.map(
        (v) =>
          `| ${v.indicateur}${v.unite ? ` (${v.unite})` : ""} | ${n(v.reference)} | ${n(v.cible)} | ${n(v.realise)} | ${STATUTS_VALEUR[v.statut].nom} |`,
      ),
    );
  } else {
    lignes.push("_Value register to be opened._");
  }

  lignes.push(
    "",
    "## Risks and blockers",
    "",
    ...(risques.length ? risques.map((r) => `- **${r.titre}**${r.detail ? ` — ${r.detail}` : ""}`) : ["- No open risks."]),
    "",
    "## Decisions",
    "",
    ...(decisions.length ? decisions.map((d) => `- ${dateLongue(d.date, "en")}: ${d.titre}`) : ["- No decisions recorded."]),
    "",
    "## Decisions needed",
    "",
    "- _[Decision, by whom, by when]_",
    "",
  );
  return lignes.join("\n");
}

function brouillonRexEn(m: Mission): string {
  const { PHASES_RESUME } = referentiels("en");
  const { FORMATS_MISSION } = libellesMission("en");
  const apprentissages = m.journal.filter((e) => e.type === "apprentissage");
  const decisions = m.journal.filter((e) => e.type === "decision");
  const n = (x: number | null) => nombre(x, "en");

  return [
    "---",
    `id: ${idRex(m)}`,
    `titre: "Lessons learned — ${m.domaine || "[domain]"} at [a client in the sector]"`,
    `resume: "[One or two sentences: what the mission did and the main lesson.]"`,
    "type: rex",
    `phases: [${m.phases.join(", ")}]`,
    "tags: []",
    `secteur: "${m.secteur}"`,
    `date: "${new Date().toISOString().slice(0, 7)}"`,
    "---",
    "",
    "> [!WARNING]",
    "> Draft generated from the mission log. Anonymise before publishing: no client name, no person's name, no figure that could identify them.",
    "",
    "## Context",
    "",
    `Mission format: ${FORMATS_MISSION[m.format].nom}. Phases covered: ${m.phases.map((p) => PHASES_RESUME[p].nom).join(", ")}.`,
    "",
    m.probleme ? `Starting problem: ${m.probleme}` : "_[The starting problem]_",
    "",
    "## What we did",
    "",
    ...(decisions.length
      ? decisions.map((d) => `- ${d.titre}${d.detail ? ` — ${d.detail}` : ""}`)
      : ["_[The main steps and the structural decisions]_"]),
    "",
    "## Results",
    "",
    ...(m.valeur.length
      ? [
          "| Indicator | Baseline | Target | Achieved |",
          "| --- | --- | --- | --- |",
          ...m.valeur.map(
            (v) => `| ${v.indicateur}${v.unite ? ` (${v.unite})` : ""} | ${n(v.reference)} | ${n(v.cible)} | ${n(v.realise)} |`,
          ),
        ]
      : ["_[The measured results, against the baseline]_"]),
    "",
    "## What worked",
    "",
    ...(apprentissages.length
      ? apprentissages.map((a) => `- **${a.titre}**${a.detail ? ` — ${a.detail}` : ""}`)
      : ["_[To be completed]_"]),
    "",
    "## What we would do differently",
    "",
    "_[To be completed: this is the most useful part for future missions]_",
    "",
    "## Key takeaways",
    "",
    "_[Three reusable lessons]_",
    "",
  ].join("\n");
}
