/**
 * English version of src/data/raci.ts: same exports, same identifiers, translated text.
 *
 * The FDE Design · FDE Build pair: roles, RACI matrix, handoffs, rituals, remote working
 * conditions and arbitration rules. Rows are resolved against the English method
 * (`./phases`), so activity, deliverable and gate titles are in English. `controlerRaci()`
 * checks this version too; the module throws on load if the matrix and the method diverge.
 */

import type * as FR from "../raci";
import { contientA, contientR } from "../raci";
import type { CodeRaci, LigneRaci, LigneResolue, TypeLigne } from "../raci";
import { phases } from "./phases";

export type {
  RoleBinome,
  DefinitionRole,
  CodeRaci,
  ColonneRaci,
  TypeLigne,
  LigneRaci,
  LigneResolue,
  Artefact,
  Relais,
  RituelBinome,
  Pratique,
  Contrainte,
  RegleArbitrage,
  NiveauEscalade,
} from "../raci";
export { contientA, contientR, ancrePhaseRaci } from "../raci";

/* ------------------------------------------------------------------ */
/* 1. The two roles                                                    */
/* ------------------------------------------------------------------ */

export const ROLES_BINOME: typeof FR.ROLES_BINOME = {
  design: {
    id: "design",
    nom: "FDE Design",
    accroche: "The problem, the target, the value, the adoption",
    mission:
      "Make sure the pair solves the right problem, that the target process belongs to the business, and that the value is measured and adopted.",
    responsabilites: [
      "Own the relationship with the sponsor, the process owner and the field.",
      "Lead discovery: interviews, observation, quantified baseline.",
      "Rebuild the process and the human-agent split with the business.",
      "Quantify, track and defend the value until actuals are measured.",
      "Prepare the client's decisions: options, recommendation, consequences.",
      "Carry the pilot, the rollout and change management.",
    ],
    presence: {
      mode: "On site, at the client",
      detail: "Present several days a week alongside the sponsor and the teams; the pair's eyes and ears in the field.",
    },
    competences: [
      "Problem restatement and structuring (hypothesis tree, MECE)",
      "Interviews, observation and process mapping",
      "Value quantification and business case",
      "Workshop facilitation and dialogue with executives",
      "Change management and adoption",
      "Enough grasp of engineering to challenge feasibility",
    ],
    dominante: "The business half",
  },
  build: {
    id: "build",
    nom: "FDE Build",
    accroche: "The architecture, the agents, the proof, production",
    mission:
      "Make sure that what the pair promises works on real cases, integrates with the client's IT systems, is measured through evaluation and holds up in production.",
    responsabilites: [
      "Qualify feasibility and the lowest solution level that is enough.",
      "Settle the architecture, specify the agents and their tools.",
      "Build the integrations with the IT systems and the guardrails.",
      "Own the evaluations: tooled golden set, thresholds, error analysis.",
      "Set up LLMOps: observability, costs, versioning.",
      "Industrialise and hand operations over to the client's team.",
    ],
    presence: {
      mode: "Remote, from the back office",
      detail: "Works remotely in the client's environment; immerses in the field every week through a screen and comes on site at key moments.",
    },
    competences: [
      "Architecture of agents and multi-agent systems",
      "Integration with IT systems: APIs, rights, data, security",
      "Evaluation: golden set, LLM as a judge, error analysis",
      "LLMOps: observability, inference costs, progressive rollout",
      "Software engineering and DevSecOps",
      "Enough grasp of the business to challenge the value and the target",
    ],
    dominante: "The engineering half",
  },
};

/** The principle of the pair, shown at the top of the page. */
export const PRINCIPE_BINOME: typeof FR.PRINCIPE_BINOME =
  "The pair is the FDE's dual skill set spread across two people. Design and Build jointly own the same outcome: a business problem solved, measured in production, and a self-sufficient client. It is not subcontracting: Build does not execute an order from Design, and Design does not sell what Build has not qualified.";

export const ENGAGEMENTS_COMMUNS: typeof FR.ENGAGEMENTS_COMMUNS = [
  "One objective, one target indicator, one value register for both.",
  "Each holds both conversations: Design can say what is feasible, Build can say why it is useful.",
  "Neither presents the client with a decision the other is discovering.",
  "A failure belongs to the pair: it is never pinned on the other half, in front of the client or the pool.",
];

/* ------------------------------------------------------------------ */
/* 2. RACI matrix                                                      */
/* ------------------------------------------------------------------ */

export const LEGENDE_RACI: typeof FR.LEGENDE_RACI = {
  R: { nom: "Responsible", definition: "Does the work. There can be several Rs." },
  A: {
    nom: "Accountable",
    definition: "Only one per row. Guarantees it is done, and done well; settles any disagreement within the pair.",
  },
  C: { nom: "Consulted", definition: "Gives their view beforehand: two-way exchange." },
  I: { nom: "Informed", definition: "Kept up to date afterwards: one-way exchange." },
};

export const LIBELLES_COLONNES: typeof FR.LIBELLES_COLONNES = {
  design: "FDE Design",
  build: "FDE Build",
  client: "Client",
};

function act(ref: string, design: CodeRaci, build: CodeRaci, client: CodeRaci, precision?: LigneRaci["precision"]): LigneRaci {
  return { type: "activite", ref, design, build, client, precision };
}
function liv(ref: string, design: CodeRaci, build: CodeRaci, client: CodeRaci = "C", precision?: LigneRaci["precision"]): LigneRaci {
  return { type: "livrable", ref, design, build, client, precision };
}
/** The gate is the client's decision: the client is its only A. */
function jal(ref: string, design: CodeRaci, build: CodeRaci, precision: { design: string; build: string }): LigneRaci {
  return { type: "jalon", ref, design, build, client: "A", precision };
}

export const MATRICE_RACI: typeof FR.MATRICE_RACI = [
  /* Phase 0 — Frame */
  act("cadrer-0", "AR", "R", "I", {
    build: "Launches the remote access requests during preparation and identifies the compliance constraints.",
  }),
  act("cadrer-1", "AR", "C", "C"),
  act("cadrer-2", "AR", "C", "C", { build: "Checks that the hypothesis does not promise an unrealistic solution level." }),
  act("cadrer-3", "AR", "I", "C"),
  act("cadrer-4", "AR", "C", "C"),
  act("cadrer-5", "AR", "C", "C", { build: "Proposes the technical stop criteria: unavailable data, quality thresholds." }),
  act("cadrer-6", "AR", "R", "C", { build: "Sets up the backlog, the decision log and the pair's rituals." }),
  liv("charte-de-mission", "AR", "C"),
  liv("arbre-hypotheses", "AR", "C"),
  liv("carte-parties-prenantes", "AR", "I"),
  liv("plan-de-mission", "A", "R", "C", { build: "Writes the build section: technical milestones, environments, dependencies." }),
  liv("dossier-preparation-mission", "AR", "C", "I"),
  jal("G0", "R", "C", {
    design: "Prepares and presents the charter: problem, ambition, scope, stop criteria.",
    build: "Prepares the delivery conditions page: access, data, compliance; answers feasibility questions.",
  }),

  /* Phase 1 — Diagnose */
  act("diagnostiquer-1", "AR", "C", "C", {
    build: "Joins some of the interviews remotely, or listens to the recordings with consent.",
  }),
  act("diagnostiquer-2", "AR", "C", "C"),
  act("diagnostiquer-3", "C", "AR", "C", { design: "Frames the business questions the data must answer." }),
  act("diagnostiquer-4", "AR", "C", "C", { build: "Assesses the data, IT systems and security dimensions of maturity." }),
  act("diagnostiquer-5", "C", "AR", "C"),
  act("diagnostiquer-6", "AR", "C", "C"),
  liv("diagnostic-maturite", "AR", "C"),
  liv("fiche-processus-existant", "AR", "C"),
  liv("revue-donnees-si", "C", "AR"),
  liv("diagnostic-flux-traces", "A", "R", "C", {
    design: "Frames the question, classifies the value of each step and gives the verdicts.",
    build: "Extracts the event log and reconstructs journeys, waits and rework loops.",
  }),
  liv("guide-entretien", "AR", "I"),
  jal("G1", "R", "R", {
    design: "Presents the diagnosis, the quantified baseline and the priority pain points.",
    build: "Presents the real state of the data and IT systems, and what it does or does not make possible.",
  }),

  /* Phase 2 — Target */
  act("cibler-1", "AR", "C", "C"),
  act("cibler-2", "C", "AR", "C"),
  act("cibler-3", "AR", "C", "C", { build: "Provides the build and inference costs." }),
  act("cibler-4", "A", "R", "C", { build: "Scores the feasibility of each opportunity, with the data opened." }),
  act("cibler-5", "C", "AR", "C", { design: "Liaises with the DPO and compliance on site." }),
  act("cibler-6", "AR", "C", "C"),
  liv("portefeuille-priorise", "AR", "C"),
  liv("business-case", "AR", "C"),
  liv("canevas-cas-usage", "A", "R", "C", { build: "Writes the feasibility, the solution level and the data prerequisites." }),
  liv("atelier-ideation", "AR", "I"),
  jal("G2", "R", "R", {
    design: "Presents the prioritised portfolio and the business case.",
    build: "Presents the feasibility, costs and prerequisites of each selected bet.",
  }),

  /* Phase 3 — Reinvent */
  act("reinventer-1", "AR", "C", "C"),
  act("reinventer-2", "AR", "C", "C"),
  act("reinventer-3", "A", "R", "C", { build: "Proposes the autonomy levels in light of what the evaluations will be able to prove." }),
  act("reinventer-4", "AR", "C", "C"),
  act("reinventer-5", "AR", "C", "C", { design: "Keeps hands-on control of the prototypes shown to the field." }),
  act("reinventer-6", "AR", "I", "C"),
  liv("processus-cible-ai-native", "AR", "C"),
  liv("matrice-humain-agent", "A", "R"),
  liv("modele-operationnel-cible", "AR", "I"),
  liv("fiche-conception-processus-agentique", "AR", "R", "C", {
    design: "Writes the outcome, the rules and the decision rights of each segment to build.",
    build: "Reviews each probabilistic gateway, co-signs the acceptance criteria and declares the segment ready.",
  }),
  jal("G3", "R", "C", {
    design: "Presents the target with the process owner, who carries it before the committee.",
    build: "Confirms that the target can be built and flags the points that depend on it.",
  }),

  /* Phase 4 — Design */
  act("concevoir-1", "AR", "R", "R", {
    design: "Defines success with the business and organises the annotation by the experts.",
    build: "Tools the golden set: format, sampling, adversarial cases, versioning.",
  }),
  act("concevoir-2", "R", "AR", "C", { design: "Writes the mission, scope and business rules of each agent sheet." }),
  act("concevoir-3", "I", "AR", "C"),
  act("concevoir-4", "I", "AR", "C"),
  act("concevoir-5", "C", "AR", "C"),
  act("concevoir-6", "C", "AR", "I"),
  liv("fiche-agent", "R", "AR"),
  liv("dossier-architecture-multi-agents", "I", "AR"),
  liv("plan-evaluation", "C", "AR"),
  liv("analyse-risques-agent", "C", "AR"),
  liv("specification-outil", "I", "AR"),
  liv("adr", "I", "AR", "C"),
  jal("G4", "R", "R", {
    design: "Restates the expected success and links it to the business target validated at G3.",
    build: "Presents the architecture, the evaluation plan and the risk analysis. Comes on site if possible.",
  }),

  /* Phase 5 — Build */
  act("construire-1", "C", "AR", "I"),
  act("construire-2", "C", "AR", "C", { design: "Organises the sample reviews with the business experts." }),
  act("construire-3", "AR", "R", "C", { build: "Prepares the environment, the instrumentation and the degraded mode." }),
  act("construire-4", "C", "AR", "I"),
  act("construire-5", "A", "R", "R", {
    design: "Runs the pilot with the teams and collects feedback.",
    build: "Provides support and fixes, on site at launch.",
  }),
  act("construire-6", "AR", "R", "C", { build: "Provides the measurements from observability and the control group." }),
  liv("rapport-evaluation", "C", "AR", "I"),
  liv("plan-pilote", "AR", "R"),
  liv("bilan-pilote", "AR", "R"),
  liv("system-prompt-agent", "I", "AR", "I"),
  jal("G5", "R", "R", {
    design: "Presents the value measured against the baseline and the recommendation.",
    build: "Presents the evaluation report and the technical robustness in real conditions.",
  }),

  /* Phase 6 — Industrialise */
  act("industrialiser-1", "C", "AR", "C"),
  act("industrialiser-2", "I", "AR", "R"),
  act("industrialiser-3", "AR", "C", "R"),
  act("industrialiser-4", "A", "R", "R", {
    design: "Plans the waves with the managers and tracks adoption.",
    build: "Puts each wave into service and monitors the technical indicators.",
  }),
  act("industrialiser-5", "C", "AR", "C"),
  act("industrialiser-6", "A", "R", "C", { build: "Brings the evaluation evidence that justifies more autonomy." }),
  liv("checklist-mise-en-production", "I", "AR"),
  liv("runbook-agent", "I", "AR"),
  liv("registre-agents", "C", "AR"),
  liv("plan-conduite-changement", "AR", "C"),
  liv("plan-de-controle-processus", "A", "R", "R", {
    design: "Builds the plan with the process owner and hands its upkeep over to them.",
    build: "Connects each indicator to its source: traces, evaluations, costs.",
  }),
  jal("G6", "R", "R", {
    design: "Presents the rollout plan, adoption and governance.",
    build: "Presents the readiness review, operations and costs. On site for the go-live.",
  }),

  /* Phase 7 — Sustain */
  act("perenniser-1", "AR", "C", "C"),
  act("perenniser-2", "A", "R", "R", {
    design: "Hands over the management of value and governance.",
    build: "Trains the operations team until it operates and evolves the system on its own.",
  }),
  act("perenniser-3", "C", "AR", "R"),
  act("perenniser-4", "AR", "C", "C"),
  act("perenniser-5", "A", "R", "I", { build: "Contributes reusable components, prompts and evaluations to the pool." }),
  liv("tableau-de-bord-valeur", "AR", "C"),
  liv("plan-transfert", "A", "R"),
  liv("rex-mission", "A", "R", "I"),
  liv("cloture-mission", "AR", "C"),
  jal("G7", "R", "R", {
    design: "Presents the realised value and the close-out.",
    build: "Presents the observed technical self-sufficiency: handover completed, operations run by the client.",
  }),
];

/* Resolving references --------------------------------------------- */

function resoudre(l: LigneRaci): LigneResolue | null {
  for (const p of phases) {
    if (l.type === "activite") {
      const a = p.activites.find((x) => x.id === l.ref);
      if (a) return { ...l, phase: p.id, ancre: `raci-${l.ref}`, intitule: a.titre };
    } else if (l.type === "livrable") {
      const v = p.livrables.find((x) => x.template === l.ref);
      if (v) return { ...l, phase: p.id, ancre: `raci-livrable-${l.ref}`, intitule: v.titre, template: l.ref };
    } else if (p.jalon.code === l.ref) {
      return { ...l, phase: p.id, ancre: `raci-${l.ref.toLowerCase()}`, intitule: `Gate ${p.jalon.code} · ${p.jalon.nom}` };
    }
  }
  return null;
}

/** Gaps between the matrix and the method. Empty if everything is consistent. */
export function controlerRaci(): string[] {
  const erreurs: string[] = [];
  const vues = new Map<string, number>();
  for (const l of MATRICE_RACI) {
    const cle = `${l.type}:${l.ref}`;
    vues.set(cle, (vues.get(cle) ?? 0) + 1);
    if (!resoudre(l)) erreurs.push(`${cle} matches nothing in en/phases.ts`);
    const nbA = [l.design, l.build, l.client].filter(contientA).length;
    if (nbA !== 1) erreurs.push(`${cle}: ${nbA} As instead of exactly one`);
    if (![l.design, l.build, l.client].some(contientR)) erreurs.push(`${cle}: no R`);
    if (l.type === "jalon" && (!l.precision?.design || !l.precision?.build))
      erreurs.push(`${cle}: a gate must say what each member of the pair prepares`);
  }
  for (const [cle, n] of vues) if (n > 1) erreurs.push(`${cle}: ${n} rows instead of one`);
  for (const p of phases) {
    for (const a of p.activites) if (!vues.has(`activite:${a.id}`)) erreurs.push(`activity ${a.id} has no RACI row`);
    for (const v of p.livrables) {
      if (!v.template) erreurs.push(`deliverable “${v.titre}” (${p.id}) has no template identifier: cannot be linked`);
      else if (!vues.has(`livrable:${v.template}`)) erreurs.push(`deliverable ${v.template} has no RACI row`);
    }
    if (!vues.has(`jalon:${p.jalon.code}`)) erreurs.push(`gate ${p.jalon.code} has no RACI row`);
  }
  return erreurs;
}

const ERREURS_RACI = controlerRaci();
if (ERREURS_RACI.length) {
  throw new Error(`RACI matrix inconsistent with the method (src/data/en/raci.ts):\n- ${ERREURS_RACI.join("\n- ")}`);
}

const ORDRE_TYPE: Record<TypeLigne, number> = { activite: 0, livrable: 1, jalon: 2 };

/** Resolved rows, in method order: activities, deliverables, then gate. */
export const LIGNES_RACI: typeof FR.LIGNES_RACI = phases.flatMap((p) =>
  MATRICE_RACI.map(resoudre)
    .filter((l): l is LigneResolue => l !== null && l.phase === p.id)
    .sort((a, b) => ORDRE_TYPE[a.type] - ORDRE_TYPE[b.type]),
);

/* ------------------------------------------------------------------ */
/* 3. Handoffs                                                         */
/* ------------------------------------------------------------------ */

export const RELAIS: typeof FR.RELAIS = [
  {
    phase: "cadrer",
    versBuild: [
      { libelle: "Draft mission charter: problem, target indicator, scope", template: "charte-de-mission" },
      { libelle: "Stakeholder map, including the IT and security contacts", template: "carte-parties-prenantes" },
    ],
    versDesign: [
      { libelle: "List of access, data and compliance approvals to obtain, with lead times" },
      { libelle: "Technical stop criteria to write into the charter" },
    ],
    quand: "Before the G0 session.",
  },
  {
    phase: "diagnostiquer",
    versBuild: [
      { libelle: "Interview summaries and authorised recordings", template: "guide-entretien" },
      { libelle: "As-is process sheets, with volumes and exceptions", template: "fiche-processus-existant" },
    ],
    versDesign: [
      { libelle: "Data and IT readiness review", template: "revue-donnees-si" },
      { libelle: "Data analyses that confirm or refute the pain points" },
      { libelle: "Real journeys, waits and loops reconstructed from the traces", template: "diagnostic-flux-traces" },
    ],
    quand: "As the interviews progress, and one week before the readout.",
  },
  {
    phase: "cibler",
    versBuild: [
      { libelle: "Shortlist of opportunities to qualify", template: "canevas-cas-usage" },
      { libelle: "Value hypotheses to test against the costs", template: "business-case" },
    ],
    versDesign: [
      { libelle: "Solution level and feasibility score for each opportunity" },
      { libelle: "Build and inference costs, data prerequisites" },
    ],
    quand: "Before the prioritisation workshop.",
  },
  {
    phase: "reinventer",
    versBuild: [
      { libelle: "AI-Native target process", template: "processus-cible-ai-native" },
      { libelle: "Draft human-agent matrix", template: "matrice-humain-agent" },
      {
        libelle: "Design card for each segment to build: classified rules and acceptance criteria",
        template: "fiche-conception-processus-agentique",
      },
    ],
    versDesign: [
      { libelle: "Achievable autonomy levels and what will need to be proven for each" },
      { libelle: "Throwaway prototypes to test the target with the field" },
    ],
    quand: "Before each session with the field.",
  },
  {
    phase: "concevoir",
    versBuild: [
      { libelle: "Definition of success and cases annotated by the business experts" },
      { libelle: "Mission, scope and business rules of each agent", template: "fiche-agent" },
    ],
    versDesign: [
      { libelle: "Evaluation plan and tooled golden set", template: "plan-evaluation" },
      { libelle: "Architecture file and structural decisions", template: "dossier-architecture-multi-agents" },
      { libelle: "Risk analysis and guardrails, to review with the business", template: "analyse-risques-agent" },
    ],
    quand: "Before the G4 design review.",
  },
  {
    phase: "construire",
    versBuild: [
      { libelle: "Prioritised sprint backlog, with business acceptance criteria", template: "plan-de-sprint" },
      { libelle: "Expert feedback on the reviewed samples" },
      { libelle: "Pilot plan: site, control group, schedule", template: "plan-pilote" },
    ],
    versDesign: [
      { libelle: "Evaluation report for each version", template: "rapport-evaluation" },
      { libelle: "The week's demo, prepared for the client" },
      { libelle: "Pilot measurements from observability" },
    ],
    quand: "Every week, before the client demo.",
  },
  {
    phase: "industrialiser",
    versBuild: [
      { libelle: "Change management plan and wave schedule", template: "plan-conduite-changement" },
      { libelle: "Governance committee decisions" },
      { libelle: "Process control plan: indicators to instrument", template: "plan-de-controle-processus" },
    ],
    versDesign: [
      { libelle: "Go-live readiness review", template: "checklist-mise-en-production" },
      { libelle: "Runbooks and agent registry", template: "runbook-agent" },
      { libelle: "Inference cost tracking", template: "checklist-llmops" },
    ],
    quand: "Before each wave.",
  },
  {
    phase: "perenniser",
    versBuild: [
      { libelle: "Realised value dashboard", template: "tableau-de-bord-valeur" },
      { libelle: "Agent owners' feedback on expected changes" },
    ],
    versDesign: [
      { libelle: "State of the technical handover, skill by skill", template: "plan-transfert" },
      { libelle: "Components and evaluations contributed to the pool, for the lessons learned", template: "rex-mission" },
    ],
    quand: "Before the G7 review.",
  },
];

/** When a topic passes from Design to Build. */
export const DEFINITION_PRET: typeof FR.DEFINITION_PRET = [
  "The business problem and the indicator it moves are written down, with the baseline.",
  "Real examples are provided: at least ten cases, including hard cases and counter-examples.",
  "The acceptance criteria are stated by the business and testable.",
  "The business rules and known exceptions are listed, with their source.",
  "The required access and data are obtained, or the date they will be obtained is known.",
  "Build has been able to ask its questions and has received a written answer.",
  "The segment's design card is signed by the process owner, Design and Build.",
];

/** When a topic comes back from Build to Design. */
export const DEFINITION_TERMINE: typeof FR.DEFINITION_TERMINE = [
  "The agreed evaluation thresholds are reached, and the report shows it, failures included.",
  "Design has been able to try it on real cases, without Build's help.",
  "Behaviour on failure or doubt is planned: escalation to a human, degraded mode.",
  "It is observable: traces, costs and indicators visible in the dashboard.",
  "The documentation the client needs is up to date: agent sheet, runbook, decisions.",
  "The client demo is ready, on cases the client will recognise.",
];

/* ------------------------------------------------------------------ */
/* 4. The pair's rituals                                               */
/* ------------------------------------------------------------------ */

export const RITUELS_BINOME: typeof FR.RITUELS_BINOME = [
  {
    nom: "Daily sync",
    frequence: "Every day, 15 minutes, camera on",
    qui: "Design and Build",
    contenu: "What the field said yesterday, what is blocking, today's decision. Not a recap of what is already written down.",
  },
  {
    nom: "Asynchronous writing by default",
    frequence: "Continuously",
    qui: "Design and Build",
    contenu: "Questions, decisions and feedback go in writing through a single channel, with a reply within half a day. An important verbal exchange is summarised in writing the same day.",
  },
  {
    nom: "Weekly client demo",
    frequence: "Every week, 30 minutes",
    qui: "Build presents, Design facilitates",
    contenu: "What works, on real cases, with the failures. Build presents in person: the client sees who builds, and Build hears the reactions first-hand.",
  },
  {
    nom: "Shared backlog",
    frequence: "Reviewed every week, before the demo",
    qui: "Design prioritises, Build estimates",
    contenu: "A single backlog for the pair, each item linked to the problem or indicator it serves. The sprint plan is the week's extract from it.",
  },
  {
    nom: "Shared decision log",
    frequence: "At every decision",
    qui: "Whoever took or obtained the decision",
    contenu: "Date, decision, options rejected, who decided. Architecture decisions point to their ADR; client decisions to the RAID log.",
  },
  {
    nom: "Pair retrospective",
    frequence: "Every two weeks, 30 minutes",
    qui: "Design and Build, alone",
    contenu: "What got lost between the two, what each expects of the other. The split is corrected here, not in front of the client.",
  },
];

/* ------------------------------------------------------------------ */
/* 5. Avoiding broken telephone                                        */
/* ------------------------------------------------------------------ */

export const CONTRE_TELEPHONE_ARABE: typeof FR.CONTRE_TELEPHONE_ARABE = [
  {
    titre: "Build listens to the field directly",
    texte: "Build joins some of the discovery interviews and observations remotely, or listens to the recordings when the people involved have consented. Build never works only from Design's summary.",
  },
  {
    titre: "Build comes on site at key moments",
    texte: "At the mission kick-off, at the first production release and at go-live, as a minimum. Build meets the sponsor, the process owner, the IT department and the pilot users.",
  },
  {
    titre: "Weekly remote immersion",
    texte: "Every week, Build spends time with users through a screen: observing a workstation, reviewing samples with an expert, listening to authorised calls.",
  },
  {
    titre: "Design keeps hands-on control of prototypes",
    texte: "Design can launch, modify and show a prototype without waiting for Build: prompt, case set, demo version. Design checks before promising.",
  },
  {
    titre: "A single, shared evaluation set",
    texte: "The golden set is the shared definition of “it works”. Design brings the cases and business annotations, Build tools it; neither has a private version.",
  },
  {
    titre: "Examples rather than descriptions",
    texte: "A need is passed on with real cases, screenshots and counter-examples, not with a restatement. When in doubt, call the business expert together.",
  },
];

/* ------------------------------------------------------------------ */
/* 6. Remote working constraints                                       */
/* ------------------------------------------------------------------ */

export const CONTRAINTES_DISTANCE: typeof FR.CONTRAINTES_DISTANCE = [
  {
    titre: "The client's data stays with the client",
    regle: "Build works in the client's environment, through a virtual desktop (VDI) or a bastion provided and logged by the IT department. No production data on a pool workstation or storage space.",
    controle: "Access method written into the mission charter and approved by the CISO before day one.",
  },
  {
    titre: "Anonymised or synthetic test sets",
    regle: "Outside the client's environment, only irreversibly anonymised or synthetic data is handled. Pseudonymisation is not anonymisation: the data remains personal.",
    controle: "Anonymisation process described and approved by the DPO; synthetic sets generated from rules, not disguised copies.",
  },
  {
    titre: "Named, minimal access rights",
    regle: "Named accounts, rights limited to the needs of the phase, reviewed at each gate and withdrawn at the end of the mission. No shared account within the pair.",
    controle: "List of access kept in the RAID log; reviewed at each gate; withdrawal confirmed at close-out.",
  },
  {
    titre: "Transfers outside the European Union, where applicable",
    regle: "If Build accesses personal data from a country outside the European Union, even remotely and without copying, it is a transfer within the meaning of the GDPR. It requires a European Commission adequacy decision for that country or, failing that, standard contractual clauses together with a transfer impact assessment.",
    controle: "Legal basis for the transfer identified with the client's DPO and the pool's lawyer before any access; recorded in the client's record of processing activities.",
  },
  {
    titre: "Client-specific constraints",
    regle: "Some clients forbid any access from abroad, or require security clearance for certain data. We find out at framing, not at the first sprint.",
    controle: "Question asked during mission preparation; if remote access is impossible, the pair's split is revisited before G0.",
  },
];

/* ------------------------------------------------------------------ */
/* 7. Escalation and arbitration                                       */
/* ------------------------------------------------------------------ */

export const ARBITRAGES: typeof FR.ARBITRAGES = [
  {
    sujet: "The problem, the scope, the backlog priority",
    tranche: "Design",
    comment: "After hearing Build on the cost and risk of each option.",
  },
  {
    sujet: "Feasibility, architecture, technical quality",
    tranche: "Build",
    comment: "After hearing Design on what the business loses or gains.",
  },
  {
    sujet: "A go-live that does not pass the evaluation thresholds",
    tranche: "Build has a veto",
    comment: "No schedule pressure lifts it; only the client can accept a risk, in writing, at the gate.",
  },
  {
    sujet: "A promise to the client that has not been qualified",
    tranche: "Design does not make it",
    comment: "Design says “we will come back to you” and qualifies it with Build within 48 hours.",
  },
  {
    sujet: "A conflict between scope and feasibility",
    tranche: "The client, on options prepared by the pair",
    comment: "See escalation below: the pair never leaves the client to choose between two competing versions from its consultants.",
  },
];

export const ESCALADE: typeof FR.ESCALADE = [
  {
    niveau: "1. Within the pair",
    delai: "Within 24 hours",
    qui: "Design and Build",
    comment: "Each writes their option in five lines: what it costs, what it brings, what it risks. Whoever holds the A on the row concerned decides, and the decision goes in the log.",
  },
  {
    niveau: "2. With the mission lead or a pool peer",
    delai: "Within 48 hours",
    qui: "The mission's Lead FDE, or failing that an experienced peer",
    comment: "When the disagreement persists or affects both columns at once. They hear both sides, decide, or restate the options for the client.",
  },
  {
    niveau: "3. In front of the client",
    delai: "At the next weekly check-in, or at the steering committee",
    qui: "Sponsor or process owner",
    comment: "When the decision changes the scope, the value, the timeline or the accepted risk. The pair presents joint options and a single recommendation.",
  },
];

/* ------------------------------------------------------------------ */
/* Markdown export                                                     */
/* ------------------------------------------------------------------ */

function cellule(c: CodeRaci): string {
  return c === "AR" ? "A/R" : c;
}

/** The whole page as Markdown, for a wiki or an appendix to the mission charter. */
export function raciEnMarkdown(): string {
  const l: string[] = ["# RACI of the FDE Design · FDE Build pair", "", `> ${PRINCIPE_BINOME}`, ""];

  l.push("## The two roles", "");
  for (const r of Object.values(ROLES_BINOME)) {
    l.push(`### ${r.nom} — ${r.accroche}`, "", r.mission, "", `**Presence**: ${r.presence.mode}. ${r.presence.detail}`, "", "**Responsibilities**", "");
    r.responsabilites.forEach((x) => l.push(`- ${x}`));
    l.push("", `**Core skills** (${r.dominante.toLowerCase()})`, "");
    r.competences.forEach((x) => l.push(`- ${x}`));
    l.push("");
  }
  l.push("**Shared commitments**", "");
  ENGAGEMENTS_COMMUNS.forEach((x) => l.push(`- ${x}`));
  l.push("");

  l.push("## RACI matrix", "");
  (Object.keys(LEGENDE_RACI) as (keyof typeof LEGENDE_RACI)[]).forEach((k) =>
    l.push(`- **${k}** — ${LEGENDE_RACI[k].nom}: ${LEGENDE_RACI[k].definition}`),
  );
  l.push("- **A/R** — accountable for the outcome and does the work.", "");
  for (const p of phases) {
    l.push(`### Phase ${p.numero} — ${p.nom}`, "", "| Item | Design | Build | Client | Details |", "| --- | :-: | :-: | :-: | --- |");
    for (const x of LIGNES_RACI.filter((y) => y.phase === p.id)) {
      const type = x.type === "livrable" ? "Deliverable: " : "";
      const precisions = [
        x.precision?.design && `Design: ${x.precision.design}`,
        x.precision?.build && `Build: ${x.precision.build}`,
      ]
        .filter(Boolean)
        .join(" ")
        .replace(/\|/g, "\\|");
      l.push(`| ${type}${x.intitule} | ${cellule(x.design)} | ${cellule(x.build)} | ${cellule(x.client)} | ${precisions} |`);
    }
    l.push("");
  }

  l.push("## Handoffs", "");
  for (const r of RELAIS) {
    const p = phases.find((x) => x.id === r.phase)!;
    l.push(`### Phase ${p.numero} — ${p.nom} (${r.quand})`, "", "**From Design to Build**", "");
    r.versBuild.forEach((a) => l.push(`- ${a.libelle}`));
    l.push("", "**From Build to Design**", "");
    r.versDesign.forEach((a) => l.push(`- ${a.libelle}`));
    l.push("");
  }
  l.push("### Definition of ready (from Design to Build)", "");
  DEFINITION_PRET.forEach((x) => l.push(`- [ ] ${x}`));
  l.push("", "### Definition of done (from Build to Design)", "");
  DEFINITION_TERMINE.forEach((x) => l.push(`- [ ] ${x}`));
  l.push("");

  l.push("## The pair's rituals", "", "| Ritual | Frequency | Who | Content |", "| --- | --- | --- | --- |");
  RITUELS_BINOME.forEach((r) => l.push(`| ${r.nom} | ${r.frequence} | ${r.qui} | ${r.contenu} |`));
  l.push("");

  l.push("## Avoiding broken telephone", "");
  CONTRE_TELEPHONE_ARABE.forEach((x) => l.push(`- **${x.titre}.** ${x.texte}`));
  l.push("");

  l.push("## Remote working: data and compliance", "");
  CONTRAINTES_DISTANCE.forEach((x) => l.push(`- **${x.titre}.** ${x.regle} *Control: ${x.controle}*`));
  l.push("");

  l.push("## Escalation and arbitration", "", "| Topic | Who decides | How |", "| --- | --- | --- |");
  ARBITRAGES.forEach((a) => l.push(`| ${a.sujet} | ${a.tranche} | ${a.comment} |`));
  l.push("");
  ESCALADE.forEach((e) => l.push(`- **${e.niveau}** (${e.delai}, ${e.qui}): ${e.comment}`));
  l.push("");
  return l.join("\n");
}
