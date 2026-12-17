"use client";

import Link from "@/components/Lien";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  History,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  Bouton,
  CLASSES_SAISIE,
  Carte,
  Champ,
  Pastille,
} from "@/components/ui";
import { referentiels } from "@/data/i18n/referentiels";
import { PHASE_IDS, PHASES_RESUME, SECTEURS } from "@/data/referentiels";
import { useLangue, useT } from "@/i18n/client";
import type { PhaseId } from "@/data/types";
import { cn } from "@/lib/cn";
import {
  FORMATS_MISSION,
  STATUTS_VALEUR,
  useMissions,
  type Mission,
} from "@/lib/missions";
import {
  creerStock,
  telecharger,
  useEstClient,
  useStock,
} from "@/lib/stockage";

/* ------------------------------------------------------------------ */
/* Définition des types de fiche                                       */
/* ------------------------------------------------------------------ */

type TypeFiche = "rex" | "pattern" | "anti-pattern";

/**
 * Les titres français entrent dans le fichier généré : le contenu du dépôt est rédigé en français.
 * Les champs « En » ne servent qu'à l'interface anglaise de l'assistant.
 */
interface DefinitionSection {
  id: string;
  titre: string;
  titreEn: string;
  consigne: string;
  consigneEn: string;
  exemple: string;
  exempleEn: string;
}

interface DefinitionType {
  nom: string;
  nomEn: string;
  quand: string;
  quandEn: string;
  mots: [number, number];
  sections: DefinitionSection[];
}

const TYPES: Record<TypeFiche, DefinitionType> = {
  rex: {
    nom: "Retour d'expérience",
    nomEn: "Lessons learned",
    quand:
      "Une mission précise, racontée avec ses décisions, ses résultats mesurés et ce que vous feriez autrement. Choisissez-le en fin de phase ou de mission.",
    quandEn:
      "One specific mission, told through its decisions, its measured results and what you would do differently. Choose it at the end of a phase or mission.",
    mots: [400, 800],
    sections: [
      {
        id: "contexte",
        titre: "Contexte",
        titreEn: "Context",
        consigne:
          "Secteur, domaine, problème posé et situation de départ, en ordres de grandeur. Aucun nom, aucun chiffre qui permette de reconnaître le client.",
        consigneEn:
          "Sector, domain, problem and starting situation, in orders of magnitude. No names, no figures that would identify the client.",
        exemple:
          "Opérateur télécom européen de plusieurs millions de clients. Support technique aux PME : plus d'une journée pour résoudre un incident, un incident sur deux seulement réglé au premier contact.",
        exempleEn:
          "European telecoms operator with several million customers. Technical support for SMEs: more than a day to resolve an incident, only one incident in two fixed at first contact.",
      },
      {
        id: "fait",
        titre: "Ce que nous avons fait",
        titreEn: "What we did",
        consigne:
          "Les décisions structurantes, dans l'ordre, et pourquoi chacune a été prise. Pas un journal exhaustif.",
        consigneEn:
          "The structural decisions, in order, and why each was taken. Not an exhaustive log.",
        exemple:
          "La demande de chatbot a été reformulée en problème de délai. Le processus a été reconstruit en trois voies (autonome, assistée, experte). Le golden set a été constitué avant le premier prompt, puis deux semaines de mode fantôme avant toute action réelle.",
        exempleEn:
          "The chatbot request was reframed as a lead-time problem. The process was rebuilt in three lanes (autonomous, assisted, expert). The golden set was built before the first prompt, then two weeks of shadow mode before any real action.",
      },
      {
        id: "resultats",
        titre: "Résultats",
        titreEn: "Results",
        consigne:
          "Ce qui a été mesuré, contre quelle référence et par qui. Préférez les ratios et les évolutions aux valeurs absolues.",
        consigneEn:
          "What was measured, against which baseline and by whom. Prefer ratios and trends to absolute values.",
        exemple:
          "Sur le pilote, délai de résolution divisé par plus de deux et près d'un tiers des tickets résolus sans intervention humaine. Mesure faite contre une référence validée par la finance.",
        exempleEn:
          "On the pilot, resolution time more than halved and nearly a third of tickets resolved without human intervention. Measured against a baseline validated by finance.",
      },
      {
        id: "marche",
        titre: "Ce qui a marché",
        titreEn: "What worked",
        consigne:
          "Deux à quatre pratiques transposables, chacune avec la raison de son effet.",
        consigneEn:
          "Two to four transferable practices, each with the reason it worked.",
        exemple:
          "Le binôme expert métier et FDE pour annoter le golden set : les critères de justesse étaient ceux du métier, et le métier a fait confiance aux résultats.",
        exempleEn:
          "Pairing a business expert with an FDE to annotate the golden set: the correctness criteria were the business's own, and the business trusted the results.",
      },
      {
        id: "autrement",
        titre: "Ce que nous ferions autrement",
        titreEn: "What we would do differently",
        consigne:
          "Les erreurs et ce qu'elles ont coûté, sans chercher de coupable.",
        consigneEn:
          "The mistakes and what they cost, without looking for someone to blame.",
        exemple:
          "Nous aurions lancé le nettoyage de la base de connaissances dès le diagnostic : un tiers des articles étaient obsolètes et l'agent les citait.",
        exempleEn:
          "We would have started cleaning the knowledge base as early as the diagnosis: a third of the articles were out of date and the agent was citing them.",
      },
      {
        id: "retenir",
        titre: "À retenir",
        titreEn: "Key takeaways",
        consigne:
          "Trois à cinq enseignements d'une phrase, utilisables par un FDE qui ne connaît pas la mission.",
        consigneEn:
          "Three to five one-sentence lessons, usable by an FDE who does not know the mission.",
        exemple:
          "- La valeur était dans les files d'attente internes, pas dans l'interface client.",
        exempleEn:
          "- The value was in the internal queues, not in the customer interface.",
      },
    ],
  },
  pattern: {
    nom: "Pattern",
    nomEn: "Pattern",
    quand:
      "Une pratique qui a marché au moins deux fois, dans des contextes différents, et que vous recommanderiez à tout le pool.",
    quandEn:
      "A practice that has worked at least twice, in different contexts, and that you would recommend to the whole pool.",
    mots: [300, 500],
    sections: [
      {
        id: "contexte",
        titre: "Contexte",
        titreEn: "Context",
        consigne:
          "La situation de mission où le problème se pose, et pourquoi la réponse habituelle ne suffit pas.",
        consigneEn:
          "The mission situation where the problem arises, and why the usual answer is not enough.",
        exemple:
          "Au passage du prototype au pilote, il faut autoriser un agent à agir sur le flux réel sans aucune preuve de son comportement en production.",
        exempleEn:
          "When moving from prototype to pilot, an agent has to be allowed to act on the live flow with no evidence of how it behaves in production.",
      },
      {
        id: "pattern",
        titre: "Le pattern",
        titreEn: "The pattern",
        consigne:
          "La pratique énoncée en une phrase à l'impératif, puis décrite en quelques lignes.",
        consigneEn:
          "The practice stated in one imperative sentence, then described in a few lines.",
        exemple:
          "Faire tourner l'agent sur le flux réel, sans aucun effet, et comparer chacune de ses décisions à celle de l'humain avant d'autoriser la première action.",
        exempleEn:
          "Run the agent on the live flow, with no effect at all, and compare each of its decisions with the human's before authorising the first action.",
      },
      {
        id: "pourquoi",
        titre: "Pourquoi ça marche",
        titreEn: "Why it works",
        consigne:
          "Le mécanisme : ce que la pratique change, pour qui, et quel risque elle supprime.",
        consigneEn:
          "The mechanism: what the practice changes, for whom, and which risk it removes.",
        exemple:
          "Les écarts apparaissent sur des cas réels sans conséquence pour le client ; le métier juge sur pièces et l'autonomie s'accorde sur preuves.",
        exempleEn:
          "Gaps show up on real cases with no consequence for the customer; the business judges on the evidence and autonomy is granted on proof.",
      },
      {
        id: "mise-en-oeuvre",
        titre: "Mise en œuvre",
        titreEn: "How to implement it",
        consigne: "Étapes numérotées, durée, rôles et critère de passage.",
        consigneEn:
          "Numbered steps, duration, roles and gate criterion.",
        exemple:
          "1. Brancher l'agent en lecture seule.\n2. Journaliser la décision humaine et celle de l'agent.\n3. Revoir les divergences chaque semaine avec un expert métier.",
        exempleEn:
          "1. Connect the agent read-only.\n2. Log both the human decision and the agent's.\n3. Review the divergences every week with a business expert.",
      },
      {
        id: "limites",
        titre: "Limites",
        titreEn: "Limits",
        consigne:
          "Quand ne pas l'appliquer, ce que cela coûte, ce que cela ne règle pas.",
        consigneEn:
          "When not to apply it, what it costs, what it does not solve.",
        exemple:
          "Inapplicable si la décision humaine n'est pas tracée dans un système. Double la charge de revue pendant la période.",
        exempleEn:
          "Not applicable if the human decision is not recorded in a system. Doubles the review workload during the period.",
      },
    ],
  },
  "anti-pattern": {
    nom: "Anti-pattern",
    nomEn: "Anti-pattern",
    quand:
      "Un échec récurrent, observé sur plusieurs missions, que l'on reconnaît à des symptômes et dont on sait sortir.",
    quandEn:
      "A recurring failure, seen on several missions, recognisable by its symptoms and with a known way out.",
    mots: [300, 500],
    sections: [
      {
        id: "symptomes",
        titre: "Symptômes",
        titreEn: "Symptoms",
        consigne: "Les signes observables, tels qu'on les constate en mission.",
        consigneEn:
          "The observable signs, as you see them on a mission.",
        exemple:
          "Trois prototypes réussis en démonstration, aucun en production ; chaque COPIL demande une démonstration de plus.",
        exempleEn:
          "Three prototypes that succeeded in demos, none in production; every steering committee asks for one more demo.",
      },
      {
        id: "causes",
        titre: "Pourquoi ça arrive",
        titreEn: "Why it happens",
        consigne:
          "Les causes, y compris les incitations qui rendent l'erreur tentante.",
        consigneEn:
          "The causes, including the incentives that make the mistake tempting.",
        exemple:
          "Le prototype est financé comme une expérience, sans propriétaire métier ni budget d'exploitation ; personne n'a défini ce qui le ferait passer à l'étape suivante.",
        exempleEn:
          "The prototype is funded as an experiment, with no business owner and no operating budget; nobody has defined what would move it to the next stage.",
      },
      {
        id: "consequences",
        titre: "Conséquences",
        titreEn: "Consequences",
        consigne: "Ce que cela coûte : valeur, confiance, délais.",
        consigneEn:
          "What it costs: value, trust, lead times.",
        exemple:
          "Le sponsor se lasse, les équipes concluent que « l'IA ne marche pas chez nous », le budget suivant devient difficile à obtenir.",
        exempleEn:
          "The sponsor loses interest, teams conclude that “AI doesn't work here”, and the next budget becomes hard to secure.",
      },
      {
        id: "sortir",
        titre: "Comment en sortir",
        titreEn: "How to get out of it",
        consigne:
          "Les actions à mener, dans l'ordre, quand on est déjà dedans.",
        consigneEn:
          "The actions to take, in order, when you are already in it.",
        exemple:
          "Choisir un seul prototype, lui nommer un propriétaire métier, fixer les critères de passage en pilote et une date de décision en COPIL.",
        exempleEn:
          "Pick a single prototype, appoint a business owner for it, set the criteria for moving to pilot and a decision date at the steering committee.",
      },
      {
        id: "eviter",
        titre: "Comment l'éviter",
        titreEn: "How to avoid it",
        consigne: "Ce qu'il faut faire dès le cadrage pour ne pas y tomber.",
        consigneEn:
          "What to do from framing onwards so as not to fall into it.",
        exemple:
          "Écrire dès la charte les critères de passage de chaque étape et le budget d'exploitation visé.",
        exempleEn:
          "Write into the charter, from the start, the gate criteria for each stage and the target operating budget.",
      },
    ],
  },
};

const CONTROLES_ANONYMISATION: { id: string; libelle: string; libelleEn: string }[] = [
  {
    id: "client",
    libelle:
      "Aucun nom de client, de filiale, de marque, de produit ou de projet interne au client.",
    libelleEn:
      "No name of a client, subsidiary, brand, product or internal client project.",
  },
  {
    id: "personnes",
    libelle:
      "Aucun nom de personne, ni côté client ni côté équipe : uniquement des rôles.",
    libelleEn:
      "No names of people, on either the client or the team side: roles only.",
  },
  {
    id: "chiffres",
    libelle:
      "Aucun chiffre qui permette d'identifier le client (chiffre d'affaires, effectifs, nombre de clients, volumes exacts) : ordres de grandeur et ratios seulement.",
    libelleEn:
      "No figure that would identify the client (revenue, headcount, number of customers, exact volumes): orders of magnitude and ratios only.",
  },
  {
    id: "contexte",
    libelle:
      "Aucun lieu, site, date précise ou événement public qui permette de reconnaître le client.",
    libelleEn:
      "No place, site, exact date or public event that would make the client recognisable.",
  },
  {
    id: "engagements",
    libelle:
      "Les engagements de confidentialité de la mission autorisent ce partage interne ; en cas de doute, vérifier avant de proposer la fiche.",
    libelleEn:
      "The mission's confidentiality commitments allow this internal sharing; if in doubt, check before proposing the sheet.",
  },
];

/* ------------------------------------------------------------------ */
/* Brouillon                                                           */
/* ------------------------------------------------------------------ */

interface Brouillon {
  type: TypeFiche;
  titre: string;
  resume: string;
  phases: PhaseId[];
  motsCles: string;
  secteur: string;
  mois: string;
  /** Contenu par section, clé « type:section » pour conserver la saisie si l'on change de type. */
  sections: Record<string, string>;
  anonymisation: Record<string, boolean>;
}

const INITIAL: Brouillon = {
  type: "rex",
  titre: "",
  resume: "",
  phases: [],
  motsCles: "",
  secteur: "",
  mois: "",
  sections: {},
  anonymisation: {},
};

const stock = creerStock<Brouillon>(
  "fde-atlas:savoir-contribution:v1",
  INITIAL,
);

const cleSection = (type: TypeFiche, section: string) => `${type}:${section}`;

/* ------------------------------------------------------------------ */
/* Génération du fichier                                               */
/* ------------------------------------------------------------------ */

function versIdentifiant(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

function identifiantFiche(b: Brouillon): string {
  const base = versIdentifiant(b.titre);
  if (!base) return "";
  return b.type === "rex" && !base.startsWith("rex-") ? `rex-${base}` : base;
}

/** Valeur YAML entre guillemets doubles, sans guillemet double ni retour à la ligne à l'intérieur. */
function chaineYaml(valeur: string): string {
  const propre = valeur
    .replace(/\s+/g, " ")
    .trim()
    .replace(/"([^"]*)"/g, "« $1 »")
    .replace(/"/g, "'")
    .replace(/\\/g, "\\\\");
  return `"${propre}"`;
}

function listeMotsCles(texte: string): string[] {
  return [...new Set(texte.split(/[,;]/).map(versIdentifiant).filter(Boolean))];
}

function genererMarkdown(b: Brouillon, id: string): string {
  const def = TYPES[b.type];
  const phases = PHASE_IDS.filter((p) => b.phases.includes(p));
  const estRex = b.type === "rex";
  const entete = [
    "---",
    `id: ${id || "a-renseigner"}`,
    `titre: ${chaineYaml(b.titre)}`,
    `resume: ${chaineYaml(b.resume)}`,
    `type: ${b.type}`,
    `phases: [${phases.join(", ")}]`,
    `tags: [${listeMotsCles(b.motsCles).join(", ")}]`,
    `secteur: ${chaineYaml(estRex ? b.secteur : "")}`,
    `date: ${chaineYaml(estRex ? b.mois : "")}`,
    "---",
  ];
  const corps = def.sections.map((s) => {
    const texte = (b.sections[cleSection(b.type, s.id)] ?? "").trim();
    return `## ${s.titre}\n\n${texte}`;
  });
  return `${entete.join("\n")}\n\n${corps.join("\n\n")}\n`;
}

function compterMots(texte: string): number {
  return texte.split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;
}

const sansAccents = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Noms connus de la mission active qui ne doivent pas apparaître dans la fiche. */
function termesSensibles(m: Mission | null): string[] {
  if (!m) return [];
  // Sponsor et auteur sont saisis « Nom, fonction » : seule la partie avant la virgule est un nom.
  const sponsor = m.sponsor.split(",")[0];
  const auteur = m.auteur.split(",")[0];
  const termes = [
    m.client.replace(/\([^)]*\)/g, ""),
    m.nom,
    sponsor,
    auteur,
    ...sponsor.split(/\s+/),
    ...auteur.split(/\s+/),
  ];
  return [...new Set(termes.map((t) => t.trim()).filter((t) => t.length >= 4))];
}

/** Présence du terme en mots entiers (« Anne » ne doit pas attraper « année »). */
function contientMot(texteSansAccents: string, terme: string): boolean {
  const motif = sansAccents(terme).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${motif}(?![\\p{L}\\p{N}])`, "u").test(texteSansAccents);
}

/* ------------------------------------------------------------------ */
/* Pré-remplissage depuis le journal de la mission                     */
/* ------------------------------------------------------------------ */

const nombre = (n: number | null) =>
  n === null ? "non mesuré" : n.toLocaleString("fr-FR");

function preRemplissage(m: Mission): Record<string, string> {
  const parDate = [...m.journal].sort((a, b) => a.date.localeCompare(b.date));
  const decisions = parDate.filter((e) => e.type === "decision");
  const apprentissages = parDate.filter((e) => e.type === "apprentissage");
  const ligne = (titre: string, detail: string) =>
    `- ${titre}${detail.trim() ? ` : ${detail.trim()}` : ""}`;

  const contexte = [
    "_[Décrire le client en ordres de grandeur (secteur, taille, marché) sans le nommer.]_",
    "",
    `Format de mission : ${FORMATS_MISSION[m.format].nom}, phases ${m.phases.map((p) => PHASES_RESUME[p].nom.toLowerCase()).join(", ")}.`,
  ];
  if (m.domaine.trim()) contexte.push(`Domaine : ${m.domaine.trim()}.`);
  if (m.probleme.trim()) contexte.push(`Problème posé : ${m.probleme.trim()}`);
  if (m.ambition.trim()) contexte.push(`Ambition : ${m.ambition.trim()}`);

  const fait = decisions.length
    ? [
        "_[Garder les trois à cinq décisions structurantes et dire pourquoi chacune a été prise.]_",
        "",
        ...decisions.map((d) => ligne(d.titre, d.detail)),
      ]
    : [
        "_[Aucune décision dans le journal : décrire les décisions structurantes, dans l'ordre.]_",
      ];

  const resultats = m.valeur.length
    ? [
        "_[Remplacer les valeurs absolues identifiantes par des ratios ou des évolutions.]_",
        "",
        ...m.valeur.map(
          (v) =>
            `- ${v.indicateur} : référence ${nombre(v.reference)}${v.unite ? ` ${v.unite}` : ""}, cible ${nombre(v.cible)}, réalisé ${nombre(v.realise)} (${STATUTS_VALEUR[v.statut].nom.toLowerCase()}${v.methode.trim() ? `, ${v.methode.trim()}` : ""})`,
        ),
      ]
    : [
        "_[Registre de valeur vide : indiquer ce qui a été mesuré, contre quelle référence et par qui.]_",
      ];

  const marche = apprentissages.length
    ? [
        "_[Répartir ces apprentissages entre « Ce qui a marché » et « Ce que nous ferions autrement ».]_",
        "",
        ...apprentissages.map((a) => ligne(a.titre, a.detail)),
      ]
    : [
        "_[Aucun apprentissage dans le journal : décrire deux à quatre pratiques transposables.]_",
      ];

  return {
    [cleSection("rex", "contexte")]: contexte.join("\n"),
    [cleSection("rex", "fait")]: fait.join("\n"),
    [cleSection("rex", "resultats")]: resultats.join("\n"),
    [cleSection("rex", "marche")]: marche.join("\n"),
  };
}

/* ------------------------------------------------------------------ */
/* Composant                                                           */
/* ------------------------------------------------------------------ */

export function AssistantContribution() {
  const t = useT();
  const langue = useLangue();
  const R = referentiels(langue);
  const [b, setB] = useStock(stock);
  const estClient = useEstClient();
  const { active } = useMissions();
  const mission = estClient ? active : null;
  const [copie, setCopie] = useState(false);

  const def = TYPES[b.type];
  const estRex = b.type === "rex";
  const id = identifiantFiche(b);
  const markdown = genererMarkdown(b, id);
  const corps = def.sections
    .map((s) => b.sections[cleSection(b.type, s.id)] ?? "")
    .join(" ");
  const mots = compterMots(corps);
  const [min, max] = def.mots;

  const maj = (champs: Partial<Brouillon>) =>
    setB((p) => ({ ...p, ...champs }));
  const majSection = (section: string, texte: string) =>
    setB((p) => ({
      ...p,
      sections: { ...p.sections, [cleSection(p.type, section)]: texte },
    }));

  /* Contrôles bloquants avant export */
  const manques: string[] = [];
  if (!id)
    manques.push(
      t(
        "Donner un titre à la fiche (il fournit l'identifiant du fichier).",
        "Give the sheet a title (it provides the file identifier).",
      ),
    );
  if (!b.resume.trim()) manques.push(t("Rédiger le résumé.", "Write the summary."));
  if (b.phases.length === 0)
    manques.push(t("Indiquer au moins une phase concernée.", "Select at least one phase concerned."));
  const sectionsVides = def.sections.filter(
    (s) => !(b.sections[cleSection(b.type, s.id)] ?? "").trim(),
  );
  if (sectionsVides.length)
    manques.push(
      t(
        `Compléter les sections : ${sectionsVides.map((s) => s.titre).join(", ")}.`,
        `Complete the sections: ${sectionsVides.map((s) => s.titreEn).join(", ")}.`,
      ),
    );
  if (/_\[/.test(corps))
    manques.push(
      t(
        "Retirer les indications entre crochets laissées par le pré-remplissage.",
        "Remove the bracketed hints left by the pre-fill.",
      ),
    );
  if (estRex && !b.secteur) manques.push(t("Choisir le secteur.", "Choose the sector."));
  if (estRex && !/^\d{4}-\d{2}$/.test(b.mois))
    manques.push(t("Indiquer le mois de la mission.", "Enter the month of the mission."));
  const nonCoches = estRex
    ? CONTROLES_ANONYMISATION.filter((c) => !b.anonymisation[c.id])
    : [];
  if (nonCoches.length)
    manques.push(
      t(
        "Valider chaque point de la liste de contrôle d'anonymisation.",
        "Tick every item of the anonymisation checklist.",
      ),
    );
  const texteComplet = sansAccents(
    `${b.titre} ${b.resume} ${b.motsCles} ${corps}`,
  );
  const nomsTrouves = termesSensibles(mission).filter((n) =>
    contientMot(texteComplet, n),
  );
  if (nomsTrouves.length)
    manques.push(
      t(
        `Retirer de la fiche les noms de la mission active : ${nomsTrouves.map((n) => `« ${n} »`).join(", ")}.`,
        `Remove the active mission's names from the sheet: ${nomsTrouves.map((n) => `“${n}”`).join(", ")}.`,
      ),
    );
  const pret = manques.length === 0;

  function preRemplir() {
    if (!mission) return;
    const valeurs = preRemplissage(mission);
    const occupees = Object.keys(valeurs).filter((k) =>
      (b.sections[k] ?? "").trim(),
    );
    if (
      occupees.length &&
      !window.confirm(
        t(
          "Certaines sections du retour d'expérience sont déjà rédigées. Les remplacer par le contenu du journal ?",
          "Some sections of the lessons-learned sheet are already written. Replace them with the log content?",
        ),
      )
    )
      return;
    setB((p) => ({
      ...p,
      phases: p.phases.length ? p.phases : [...mission.phases],
      secteur: p.secteur || (mission.secteur ? SECTEURS[mission.secteur] : ""),
      sections: { ...p.sections, ...valeurs },
    }));
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopie(true);
      setTimeout(() => setCopie(false), 1800);
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé) : le téléchargement reste possible.
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      {/* ---------------------------------------------------------- Saisie */}
      <div className="space-y-6">
        <Carte className="p-5">
          {langue === "en" && (
            <p className="mb-4 rounded-lg border border-line bg-surface-2 px-3.5 py-3 text-[0.85rem] leading-relaxed text-ink-2">
              The portal content is written in French, its reference language: write the sheet in French.
              Section headings and the generated file are in French; the English version is translated
              after the sheet is merged.
            </p>
          )}
          <h2 className="text-[1rem] font-semibold text-ink">
            {t("1. Type de fiche", "1. Sheet type")}
          </h2>
          <div
            role="radiogroup"
            aria-label={t("Type de fiche", "Sheet type")}
            className="mt-3 grid gap-2 sm:grid-cols-3"
          >
            {(Object.keys(TYPES) as TypeFiche[]).map((type) => (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={b.type === type}
                onClick={() => maj({ type })}
                className={cn(
                  "flex flex-col justify-start rounded-lg border px-3 py-2.5 text-left transition-[border-color,background-color]",
                  b.type === type
                    ? "border-accent-line bg-accent-soft"
                    : "border-line bg-surface hover:border-line-strong",
                )}
              >
                <span className="block text-[0.9rem] font-semibold text-ink">
                  {t(TYPES[type].nom, TYPES[type].nomEn)}
                </span>
                <span className="mt-0.5 block text-[0.78rem] leading-snug text-ink-2">
                  {t(TYPES[type].quand, TYPES[type].quandEn)}
                </span>
              </button>
            ))}
          </div>
        </Carte>

        <Carte className="space-y-4 p-5">
          <h2 className="text-[1rem] font-semibold text-ink">
            {t("2. En-tête de la fiche", "2. Sheet header")}
          </h2>
          <Champ
            libelle={t("Titre", "Title")}
            aide={
              id
                ? t(`Identifiant et nom du fichier : ${id}.md`, `File identifier and name: ${id}.md`)
                : t("L'identifiant du fichier est dérivé du titre.", "The file identifier is derived from the title.")
            }
          >
            <input
              className={CLASSES_SAISIE}
              value={b.titre}
              onChange={(e) => maj({ titre: e.target.value })}
              placeholder={
                estRex
                  ? t(
                      "REX — Support technique augmenté chez un opérateur télécom",
                      "REX — Augmented technical support at a telecoms operator",
                    )
                  : t("Le mode fantôme", "Shadow mode")
              }
            />
          </Champ>
          <Champ
            libelle={t("Résumé", "Summary")}
            aide={t(
              "Une ou deux phrases : ce que le lecteur apprend, pas ce que la fiche contient.",
              "One or two sentences: what the reader learns, not what the sheet contains.",
            )}
          >
            <textarea
              rows={2}
              className={CLASSES_SAISIE}
              value={b.resume}
              onChange={(e) => maj({ resume: e.target.value })}
            />
          </Champ>
          <fieldset>
            <legend className="text-[0.8rem] font-medium text-ink">
              {t("Phases concernées", "Phases concerned")}
            </legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {PHASE_IDS.map((p) => {
                const actif = b.phases.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={actif}
                    onClick={() =>
                      maj({
                        phases: actif
                          ? b.phases.filter((x) => x !== p)
                          : [...b.phases, p],
                      })
                    }
                    className={cn(
                      "rounded-md border px-2 py-1 text-[0.8rem]",
                      actif
                        ? "border-ink bg-ink text-bg"
                        : "border-line bg-surface text-ink-2 hover:border-line-strong",
                    )}
                  >
                    {R.PHASES_RESUME[p].numero}. {R.PHASES_RESUME[p].nom}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <Champ
            libelle={t("Mots-clés", "Keywords")}
            aide={t(
              "Séparés par des virgules. Ils sont convertis en minuscules et tirets.",
              "Separated by commas. They are converted to lower case and hyphens.",
            )}
          >
            <input
              className={CLASSES_SAISIE}
              value={b.motsCles}
              onChange={(e) => maj({ motsCles: e.target.value })}
              placeholder={t("pilote, validation, risque", "pilot, validation, risk")}
            />
          </Champ>
          {estRex && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Champ
                libelle={t("Secteur", "Sector")}
                aide={t("Le secteur seul, jamais le client.", "The sector only, never the client.")}
              >
                <select
                  className={CLASSES_SAISIE}
                  value={b.secteur}
                  onChange={(e) => maj({ secteur: e.target.value })}
                >
                  <option value="">{t("Choisir…", "Choose…")}</option>
                  {/* La valeur reste le nom français : elle entre dans le fichier généré. */}
                  {(Object.keys(SECTEURS) as (keyof typeof SECTEURS)[]).map((cle) => (
                    <option key={cle} value={SECTEURS[cle]}>
                      {R.SECTEURS[cle]}
                    </option>
                  ))}
                </select>
              </Champ>
              <Champ
                libelle={t("Mois", "Month")}
                aide={t("Mois de fin de la mission ou de la phase racontée.", "Month the mission or phase described ended.")}
              >
                <input
                  type="month"
                  className={CLASSES_SAISIE}
                  value={b.mois}
                  onChange={(e) => maj({ mois: e.target.value })}
                />
              </Champ>
            </div>
          )}
        </Carte>

        <Carte className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[1rem] font-semibold text-ink">{t("3. Contenu", "3. Content")}</h2>
              <p className="mt-0.5 text-[0.85rem] text-ink-2">
                {t(
                  `Sections imposées pour un ${def.nom.toLowerCase()} : ${min} à ${max} mots au total.`,
                  `Required sections for this sheet type (${def.nomEn.toLowerCase()}): ${min} to ${max} words in total.`,
                )}
              </p>
            </div>
            <Pastille
              ton={
                mots === 0
                  ? "neutre"
                  : mots < min || mots > max
                    ? "alerte"
                    : "bon"
              }
            >
              {mots} {t("mots", "words")}
              {mots > 0 &&
                (mots < min
                  ? t(" · trop court", " · too short")
                  : mots > max
                    ? t(" · trop long", " · too long")
                    : t(" · dans la cible", " · on target"))}
            </Pastille>
          </div>

          {estRex && (
            <div className="mt-4 rounded-lg border border-line bg-surface-2 px-3.5 py-3 text-[0.85rem] text-ink-2">
              {mission ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="min-w-0 flex-1">
                    <History
                      className="mr-1.5 inline size-4 align-[-3px] text-ink-3"
                      aria-hidden
                    />
                    {t("Mission active : ", "Active mission: ")}
                    <span className="font-medium text-ink">{mission.nom}</span>.{" "}
                    {t(
                      "Pré-remplir le contexte, les décisions, les résultats et les apprentissages depuis son journal et son registre de valeur, puis anonymiser.",
                      "Pre-fill the context, decisions, results and learnings from its log and value register (in French), then anonymise.",
                    )}
                  </p>
                  <Bouton taille="sm" onClick={preRemplir}>
                    {t("Pré-remplir depuis la mission", "Pre-fill from the mission")}
                  </Bouton>
                </div>
              ) : (
                <p>
                  {t("Avec une ", "With an ")}
                  <Link
                    href="/missions"
                    className="font-medium text-accent hover:underline"
                  >
                    {t("mission active", "active mission")}
                  </Link>
                  {t(
                    ", vous pouvez pré-remplir ce retour d'expérience depuis son journal de décisions et d'apprentissages et son registre de valeur.",
                    ", you can pre-fill this lessons-learned sheet from its log of decisions and learnings and its value register.",
                  )}
                </p>
              )}
            </div>
          )}

          <div className="mt-5 space-y-5">
            {def.sections.map((s) => {
              const champId = `section-${b.type}-${s.id}`;
              return (
                <div key={champId}>
                  <label
                    htmlFor={champId}
                    className="text-[0.9rem] font-semibold text-ink"
                  >
                    {t(s.titre, s.titreEn)}
                  </label>
                  <p
                    id={`${champId}-consigne`}
                    className="mt-0.5 text-[0.82rem] leading-snug text-ink-2"
                  >
                    {t(s.consigne, s.consigneEn)}
                  </p>
                  <textarea
                    id={champId}
                    aria-describedby={`${champId}-consigne`}
                    rows={5}
                    className={cn(CLASSES_SAISIE, "mt-2 leading-relaxed")}
                    value={b.sections[cleSection(b.type, s.id)] ?? ""}
                    onChange={(e) => majSection(s.id, e.target.value)}
                  />
                  <details className="mt-1.5 text-[0.8rem] text-ink-3">
                    <summary className="cursor-pointer hover:text-ink">
                      {t("Voir un exemple", "See an example")}
                    </summary>
                    <p className="mt-1.5 rounded-md border-l-2 border-line-strong bg-surface-2 px-3 py-2 whitespace-pre-line text-ink-2">
                      {t(s.exemple, s.exempleEn)}
                    </p>
                  </details>
                </div>
              );
            })}
          </div>
        </Carte>

        {estRex && (
          <Carte className="p-5">
            <h2 className="flex items-center gap-2 text-[1rem] font-semibold text-ink">
              <ShieldCheck className="size-4 text-accent" aria-hidden />
              {t("4. Anonymisation (obligatoire)", "4. Anonymisation (mandatory)")}
            </h2>
            <p className="mt-0.5 text-[0.85rem] text-ink-2">
              {t(
                "Relisez la fiche entière pour chaque point. L'export reste bloqué tant que tous ne sont pas validés.",
                "Reread the whole sheet for each item. Export stays blocked until every item is ticked.",
              )}
            </p>
            <ul className="mt-3 space-y-2">
              {CONTROLES_ANONYMISATION.map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-start gap-2.5 text-[0.875rem] leading-snug text-ink">
                    <input
                      type="checkbox"
                      className="mt-0.5 size-4 flex-none accent-[var(--accent)]"
                      checked={Boolean(b.anonymisation[c.id])}
                      onChange={(e) =>
                        maj({
                          anonymisation: {
                            ...b.anonymisation,
                            [c.id]: e.target.checked,
                          },
                        })
                      }
                    />
                    {t(c.libelle, c.libelleEn)}
                  </label>
                </li>
              ))}
            </ul>
          </Carte>
        )}
      </div>

      {/* ---------------------------------------------------------- Aperçu et export */}
      <div className="space-y-6">
        <Carte className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[1rem] font-semibold text-ink">
              <FileText className="size-4 text-ink-3" aria-hidden />
              {id ? `${id}.md` : t("Aperçu du fichier", "File preview")}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              <Bouton taille="sm" disabled={!pret} onClick={copier}>
                {copie ? (
                  <Check className="size-3.5 text-good-ink" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copie ? t("Copié", "Copied") : t("Copier", "Copy")}
              </Bouton>
              <Bouton
                variante="primaire"
                taille="sm"
                disabled={!pret}
                onClick={() => telecharger(`${id}.md`, markdown)}
              >
                <Download className="size-3.5" aria-hidden />
                {t("Télécharger", "Download")}
              </Bouton>
            </div>
          </div>

          {pret ? (
            <p className="mt-3 flex items-center gap-1.5 rounded-md bg-good-soft px-3 py-2 text-[0.85rem] text-good-ink">
              <CheckCircle2 className="size-4 flex-none" aria-hidden />
              {t("Fiche complète : prête à être proposée.", "Sheet complete: ready to propose.")}
            </p>
          ) : (
            <div className="mt-3 rounded-md bg-warning-soft px-3 py-2 text-[0.85rem] text-warning-ink">
              <p className="flex items-center gap-1.5 font-medium">
                <AlertTriangle className="size-4 flex-none" aria-hidden />
                {t("À corriger avant l'export", "To fix before export")}
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-6">
                {manques.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          <pre
            aria-label={t("Aperçu du fichier Markdown", "Markdown file preview")}
            tabIndex={0}
            className="defilement-fin mt-3 max-h-[28rem] overflow-auto rounded-lg border border-line bg-surface-2 p-3 text-[0.78rem] leading-relaxed whitespace-pre-wrap text-ink"
          >
            {markdown}
          </pre>
          <div className="mt-3 flex justify-end">
            <Bouton
              variante="discret"
              taille="sm"
              onClick={() => {
                if (window.confirm(t("Effacer le brouillon de cette fiche ?", "Clear the draft of this sheet?")))
                  setB(INITIAL);
              }}
            >
              <RotateCcw className="size-3.5" aria-hidden />
              {t("Effacer le brouillon", "Clear the draft")}
            </Bouton>
          </div>
          <p className="text-right text-[0.75rem] text-ink-3">
            {t("Le brouillon est conservé dans ce navigateur uniquement.", "The draft is kept in this browser only.")}
          </p>
        </Carte>

        <Carte className="p-5">
          <h2 className="text-[1rem] font-semibold text-ink">
            {t("Proposer la contribution", "Propose the contribution")}
          </h2>
{t(
          <ol className="mt-3 space-y-2.5 text-[0.875rem] leading-relaxed text-ink-2">
              <li>
                <span className="font-semibold text-ink">
                  1. Déposer le fichier
                </span>{" "}
                téléchargé dans{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">
                  content/savoir/
                </code>
                , sous le nom{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">
                  {id || "<id>"}.md
                </code>
                . Vérifier qu&apos;aucune fiche proche n&apos;existe déjà : mieux
                vaut compléter une fiche que la dupliquer.
              </li>
              <li>
                <span className="font-semibold text-ink">2. Lancer</span>{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">
                  npm run content
                </code>{" "}
                : la validation contrôle le front matter, les valeurs autorisées
                et les liens internes. Corriger jusqu&apos;à zéro erreur.
              </li>
              <li>
                <span className="font-semibold text-ink">
                  3. Ouvrir une pull request
                </span>{" "}
                sur une branche dédiée, avec une description qui dit ce que le
                pool apprend, sans nommer le client.
              </li>
              <li>
                <span className="font-semibold text-ink">
                  4. Obtenir la relecture d&apos;un pair
                </span>{" "}
                qui n&apos;a pas participé à la mission : il vérifie
                l&apos;anonymisation, la structure et le caractère transposable.
                La fiche est publiée au déploiement suivant la fusion.
              </li>
            </ol>,
          <ol className="mt-3 space-y-2.5 text-[0.875rem] leading-relaxed text-ink-2">
              <li>
                <span className="font-semibold text-ink">1. Put the downloaded file</span> in{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">content/savoir/</code>, named{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">{id || "<id>"}.md</code>. Check that no
                similar sheet already exists: it is better to complete a sheet than to duplicate it.
              </li>
              <li>
                <span className="font-semibold text-ink">2. Run</span>{" "}
                <code className="rounded bg-surface-2 px-1 text-[0.8rem]">npm run content</code>: validation checks the
                front matter, the allowed values and the internal links. Fix until there are zero errors.
              </li>
              <li>
                <span className="font-semibold text-ink">3. Open a pull request</span> on a dedicated branch, with a
                description that says what the pool learns, without naming the client.
              </li>
              <li>
                <span className="font-semibold text-ink">4. Get a review from a peer</span> who did not take part in
                the mission: they check the anonymisation, the structure and how transferable it is. The sheet is
                published at the deployment following the merge.
              </li>
            </ol>,
          )}
          <Link
            href="/guides/capitaliser"
            className="mt-4 inline-flex items-center gap-1 text-[0.85rem] font-medium text-accent hover:underline"
          >
            {t("Guide : capitaliser après une mission", "Guide: capitalising after a mission")}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </Carte>
      </div>
    </div>
  );
}
