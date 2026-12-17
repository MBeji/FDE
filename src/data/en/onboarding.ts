/**
 * English version of src/data/onboarding.ts: same exports, same identifiers, translated text.
 * Durations, rituals and validation points are a proposed framework, to be adjusted by the pool's leadership.
 */
import type * as FR from "../onboarding";

/* ------------------------------------------------------------------ */
/* Arrival checklist                                                   */
/* ------------------------------------------------------------------ */

export const CHECKLIST_ARRIVEE: typeof FR.CHECKLIST_ARRIVEE = [
  { id: "arr-mentor", libelle: "Meet your mentor and book the weekly check-in slot for the 13 weeks" },
  { id: "arr-direction", libelle: "Talk to the pool's leadership: expectations, current missions, journey calendar" },
  { id: "arr-acces", libelle: "Get access to the pool's workspaces and check that it works" },
  {
    id: "arr-charte",
    libelle: "Read the FDE charter and the pool's rules, in particular client data confidentiality",
    ressource: { libelle: "The FDE role", href: "/metier" },
  },
  {
    id: "arr-profil",
    libelle: "Choose your background profile above and read its learning priorities",
  },
  {
    id: "arr-autoeval",
    libelle: "Complete your initial self-assessment against the skills framework",
    ressource: { libelle: "Skills", href: "/competences" },
  },
  {
    id: "arr-mission",
    libelle: "Create a training mission with “New mission” (client: Voxalis) to hold your exercises. Do not confuse it with the example mission, already run through to phase 7 and there to be consulted as a model",
    ressource: { libelle: "Missions", href: "/missions" },
  },
  {
    id: "arr-copilote",
    libelle: "Try the copilot on a method question, and learn its limits",
    ressource: { libelle: "Copilot", href: "/copilote" },
  },
  {
    id: "arr-plan",
    libelle: "Agree your 30 / 60 / 90-day plan and the order of the exercises with your mentor",
  },
];

/* ------------------------------------------------------------------ */
/* Practical exercises (step 3)                                        */
/* ------------------------------------------------------------------ */

export const EXERCICES: typeof FR.EXERCICES = [
  {
    id: "ex-diagnostic",
    titre: "Diagnosis case study: where do the 31 hours go?",
    enonce:
      "You are Hugo, at the end of W6 at Voxalis. Using the baseline indicators (420,000 tickets, MTTR of 31 h, FCR of 54%, reopening rate of 14%, cost of €41 per ticket) and the diagnosis findings (MTTR breakdown, 12 reasons accounting for 58% of incidents, a knowledge base 35% out of date, 6 applications of which 4 have an API), write the summary page presented to the steering committee. It must say what explains the delay, what does not, and what this means for what comes next. Flag at least two claims that the available data cannot yet support.",
    duree: "3 h",
    livrable: "A one-page summary in SCQA format, plus an appendix listing the source of every figure and the missing data.",
    criteres: [
      "The conclusion comes first and answers the problem set in the charter (halve the MTTR).",
      "Every finding is quantified and tied to its source; no figure is extrapolated without saying so.",
      "Causes are separated from symptoms: waiting between tiers weighs more than handling time.",
      "The limits of the analysis and the checks still to do are explicit.",
    ],
    ressources: [
      { libelle: "Framework: root cause analysis", href: "/frameworks/analyse-causes-racines" },
      { libelle: "Framework: pyramid and SCQA", href: "/frameworks/pyramide-scqa" },
      { libelle: "Template: as-is process sheet", href: "/templates/fiche-processus-existant" },
      { libelle: "Running case", href: "/guides/cas-fil-rouge" },
    ],
  },
  {
    id: "ex-hypotheses",
    titre: "Build the mission's hypothesis tree",
    enonce:
      "Start from the question reframed in W1: “how do we halve the resolution time for SME incidents while cutting the cost per ticket by a third?”. Build a three-level hypothesis tree without looking at the phase 1 diagnosis. For each leaf hypothesis, state the analysis that would confirm or refute it, the data needed and who holds it at Voxalis. Then compare your tree with the actual diagnosis: which branches were right, which were useless?",
    duree: "2 h 30",
    livrable: "A hypothesis tree (diagram or table) and a half-page comparison with the actual diagnosis.",
    criteres: [
      "The branches at each level are mutually exclusive and collectively exhaustive.",
      "Every hypothesis is phrased so it can be refuted, with a threshold or an order of magnitude.",
      "Every leaf is linked to an analysis, a piece of data and an identified holder.",
      "The three hypotheses to test first are chosen by their likely weight (80/20 logic).",
    ],
    ressources: [
      { libelle: "Framework: problem and hypotheses", href: "/frameworks/probleme-hypotheses" },
      { libelle: "Framework: MECE", href: "/frameworks/mece" },
      { libelle: "Template: hypothesis tree", href: "/templates/arbre-hypotheses" },
      { libelle: "Framework: 80/20 analysis", href: "/frameworks/analyse-80-20" },
    ],
  },
  {
    id: "ex-sponsor",
    titre: "Role play: first meeting with the sponsor",
    enonce:
      "The mentor plays Claire Besson, Deputy CEO, Business Market. She opens with: “I want a chatbot for SME after-sales service, live in three months. Can you do it?” You have 30 minutes to understand the real problem, reframe a measurable ambition, get her agreement on the next steps (access to ticket data, interviews, contacts) and set at least one stop criterion. The mentor raises two objections: pressure on the timeline and a previous POC that “came to nothing”.",
    duree: "1 h of preparation, 30 min of role play, 30 min of debrief",
    livrable: "The one-page meeting note sent to the sponsor after the meeting, and a first draft of the mission charter.",
    criteres: [
      "Questions about the problem and its effects come before any discussion of a solution.",
      "The ambition is reframed as a quantified business outcome, confirmed out loud by the sponsor.",
      "Objections are handled without a flat refusal or an untenable promise.",
      "The meeting ends with concrete commitments: access, names, date of the next meeting.",
      "The note fits on one page, conclusion first, and goes out within 24 hours.",
    ],
    ressources: [
      { libelle: "Guide: talking to executives", href: "/guides/dialoguer-avec-les-dirigeants" },
      { libelle: "Template: mission charter", href: "/templates/charte-de-mission" },
      { libelle: "Anti-pattern: technology first", href: "/savoir/techno-d-abord" },
      { libelle: "Guide: the FDE stance", href: "/guides/posture-fde" },
    ],
  },
  {
    id: "ex-chiffrage",
    titre: "Quantify a use case and stress-test the business case",
    enonce:
      "Rebuild the Voxalis business case in the dedicated workshop (annual value of €5.4M, investment of €3.1M, recurring cost of €1.2M, 3-year ROI of 85%). Then run two sensitivity tests: a capture rate for efficiency gains of 40% instead of 60%, and retention delivering only half of the expected gain. Find the capture rate below which the 3-year net gain turns negative. Conclude in three sentences for Julien Faure, CFO.",
    duree: "3 h",
    livrable: "The recalculated business case, a sensitivity table and a three-sentence note for the CFO.",
    criteres: [
      "Every assumption is stated, sourced and kept apart from measured facts.",
      "The calculations are correct and can be reproduced by someone else.",
      "The break-even point is calculated and interpreted, not just displayed.",
      "The financial note says what is solid, what is fragile and what must be measured in the pilot.",
    ],
    ressources: [
      { libelle: "Workshop: business case", href: "/outils/business-case" },
      { libelle: "Guide: quantifying value", href: "/guides/chiffrer-la-valeur" },
      { libelle: "Framework: business case and TCO", href: "/frameworks/business-case-tco" },
      { libelle: "Framework: value tree", href: "/frameworks/arbre-de-valeur" },
    ],
  },
  {
    id: "ex-redesign",
    titre: "Process redesign: change requests",
    enonce:
      "Change requests account for 23% of Voxalis tickets and stayed outside the pilot's scope. Design their AI-Native target process starting from the outcome the SME customer expects, not from the current process. State the steps removed, how work is split between humans and agents, the autonomy level of each step and its justification by risk, and the effect on the roles of tier-1 advisors and the back office.",
    duree: "4 h",
    livrable: "A target process (diagram and table), a human-agent matrix and a half page on business impacts and indicators.",
    criteres: [
      "The design starts from the expected outcome; it does not transpose the existing steps.",
      "The number of steps and handoffs goes down, and the reduction is quantified.",
      "Every autonomy level is justified by the reversibility and the risk of the action.",
      "The impacts on people are explicit and consistent with the social commitment made by Voxalis.",
      "Two to four indicators measure success, with their baseline.",
    ],
    ressources: [
      { libelle: "Workshop: process redesign", href: "/outils/redesign-processus" },
      { libelle: "Framework: zero-based reinvention", href: "/frameworks/reinvention-zero-base" },
      { libelle: "Template: human-agent matrix", href: "/templates/matrice-humain-agent" },
      { libelle: "Guide: rethinking a process", href: "/guides/repenser-un-processus" },
    ],
  },
  {
    id: "ex-agent",
    titre: "Design an agent with the Agent Designer workshop",
    enonce:
      "Design the Communication Agent of the Augmented Support: it informs the customer at every step, at L3 for status messages and at L2 for any commercial gesture. Specify its mission, its inputs, the tools it may call (at least crm.lire_ticket and client.envoyer_message), its guardrails, its escalation rules and its evaluation criteria. Explicitly handle two risks: a message sent twice and a malicious instruction slipped into the text of a ticket.",
    duree: "3 h",
    livrable: "The agent sheet exported from the workshop, completed with the specification of the client.envoyer_message tool.",
    criteres: [
      "Autonomy is set per tool and per situation, not globally.",
      "Every tool has precise inputs, outputs, effects and permissions; write access is kept to the strict minimum.",
      "The guardrails cover idempotent sending, prompt injection and excessive agency.",
      "The evaluation criteria are measurable and tied to the message compliance threshold (98%).",
    ],
    ressources: [
      { libelle: "Workshop: Agent Designer", href: "/outils/agent-designer" },
      { libelle: "Template: agent sheet", href: "/templates/fiche-agent" },
      { libelle: "Template: tool specification", href: "/templates/specification-outil" },
      { libelle: "Framework: guardrails", href: "/frameworks/garde-fous" },
    ],
  },
  {
    id: "ex-golden-set",
    titre: "Build a golden set",
    enonce:
      "Build a reduced golden set of 40 cases for the Qualification Agent (accuracy threshold: 95%). Write realistic tickets that follow the Voxalis mix (62% technical incidents, 23% change requests, 15% complaints and billing), and include at least 6 edge cases and 6 adversarial cases. Give the expected output for each case. Have a peer annotate 10 cases without showing them your answers, measure agreement, and fix the ambiguous cases.",
    duree: "4 h",
    livrable: "The golden set (table) and the method note: mix, annotation rules, agreement measure, version.",
    criteres: [
      "The mix reflects the real flow and covers the 12 recurring reasons represented.",
      "Edge cases and adversarial cases are present and documented.",
      "Expected outputs are unambiguous; annotation disagreements have been settled and recorded.",
      "The metric, the pass threshold and the versioning rule are written before any test.",
    ],
    ressources: [
      { libelle: "Guide: building evals", href: "/guides/construire-les-evals" },
      { libelle: "Pattern: golden set from day 1", href: "/savoir/golden-set-jour-1" },
      { libelle: "Template: evaluation plan", href: "/templates/plan-evaluation" },
      { libelle: "Framework: agent evaluation", href: "/frameworks/evaluation-agents" },
    ],
  },
  {
    id: "ex-incident",
    titre: "Analyse a production incident",
    enonce:
      "In W24 of the pilot, messages were sent twice to customers. Write the post-incident review: plausible timeline, root cause (not just the symptom), fix, guardrail added, regression case added to the golden set, and decision on the Communication Agent's autonomy level while the fix is in progress. Also write the four lines addressed to Nadia Cherif, site manager.",
    duree: "2 h",
    livrable: "A one-page post-incident review and the message to the site.",
    criteres: [
      "The review is factual and blameless.",
      "The root cause is separated from the trigger, with at least two successive “whys”.",
      "The fix comes with an automated test and a runbook update.",
      "The autonomy decision is proportionate and comes with a condition for restoring it.",
    ],
    ressources: [
      { libelle: "Framework: AgentOps", href: "/frameworks/agentops" },
      { libelle: "Template: agent runbook", href: "/templates/runbook-agent" },
      { libelle: "Framework: root cause analysis", href: "/frameworks/analyse-causes-racines" },
      { libelle: "Pattern: progressive autonomy", href: "/savoir/autonomie-progressive" },
    ],
  },
  {
    id: "ex-executif",
    titre: "Executive presentation: deciding the roll-out",
    enonce:
      "Prepare the end-of-pilot steering committee (W29). Results in Nantes: MTTR from 31 h to 14.5 h, FCR from 54% to 71%, 31% of tickets resolved without human intervention, reopening from 14% to 8%, CSAT from 3.6 to 4.3, two minor incidents fixed. Decision requested: roll out in three regional waves. Five slides at most. Present in 10 minutes to the mentor, who plays Claire Besson, and a peer who plays Julien Faure and challenges how representative the pilot is.",
    duree: "3 h of preparation, 10 min of presentation, 20 min of questions and debrief",
    livrable: "The deck of five slides at most and the list of questions received with the answer given.",
    criteres: [
      "The decision requested appears on the first slide.",
      "Every result is compared with the baseline, with its limits (one site, one region, 9,400 tickets).",
      "Risks, conditions for the roll-out and stop criteria are presented.",
      "Financial objections get a quantified answer or a commitment to measure.",
      "The timing is respected.",
    ],
    ressources: [
      { libelle: "Framework: executive communication", href: "/frameworks/communication-executive" },
      { libelle: "Template: steering committee deck", href: "/templates/support-copil" },
      { libelle: "Guide: running a steering committee", href: "/guides/piloter-copil" },
      { libelle: "Template: pilot review", href: "/templates/bilan-pilote" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* The five steps                                                      */
/* ------------------------------------------------------------------ */

export const ETAPES_ONBOARDING: typeof FR.ETAPES_ONBOARDING = [
  {
    id: "comprendre",
    numero: 1,
    nom: "Understand",
    periode: "Week 1",
    duree: "1 week",
    objectif:
      "Understand what the FDE role is, what the pool promises its clients and the logic of the method, before learning its tools.",
    critereValidation:
      "In five minutes, you explain to your mentor the 8-phase method, its three cross-cutting threads and its eight convictions, telling the Voxalis mission from the “chatbot” request through to measuring the value.",
    actions: [
      { id: "c-metier", libelle: "Read the Role page: role, charter, pool rules, tricky situations", ressource: { libelle: "The FDE role", href: "/metier" } },
      { id: "c-methode", libelle: "Read the method overview, the gates and the eight convictions", ressource: { libelle: "Method", href: "/methode" } },
      { id: "c-voxalis", libelle: "Read the Voxalis case in full, then reread it phase by phase", ressource: { libelle: "Running case", href: "/guides/cas-fil-rouge" } },
      { id: "c-posture", libelle: "Read the guide on the FDE stance", ressource: { libelle: "The FDE stance", href: "/guides/posture-fde" } },
      { id: "c-rex", libelle: "Read the Voxalis lessons learned and note three decisions you would not have taken", ressource: { libelle: "Voxalis lessons learned", href: "/savoir/rex-voxalis-sav-augmente" } },
      { id: "c-antipatterns", libelle: "Read the POC purgatory anti-pattern", ressource: { libelle: "POC purgatory", href: "/savoir/poc-purgatoire" } },
      { id: "c-agent-partout", libelle: "Read the agents-everywhere anti-pattern", ressource: { libelle: "Agents everywhere", href: "/savoir/agent-partout" } },
      { id: "c-automatiser-existant", libelle: "Read the automating-the-existing-process anti-pattern", ressource: { libelle: "Automating the existing process", href: "/savoir/automatiser-l-existant" } },
      { id: "c-standards", libelle: "Browse the pool's engineering standards", ressource: { libelle: "Standards", href: "/standards" } },
      { id: "c-glossaire", libelle: "Browse the glossary and note the terms to clarify with your mentor", ressource: { libelle: "Glossary", href: "/glossaire" } },
    ],
  },
  {
    id: "apprendre",
    numero: 2,
    nom: "Learn",
    periode: "Weeks 2 to 4",
    duree: "3 weeks, alongside the first exercises",
    objectif:
      "Acquire the fundamentals used in every mission: structure a problem, choose the right level of solution, design and evaluate an agent, quantify value, handle trust.",
    critereValidation:
      "For three needs drawn at random by your mentor, you choose the rung on the solution ladder and the autonomy level, and justify each choice by risk, value and verifiability.",
    actions: [
      { id: "a-probleme", libelle: "Problem and hypotheses, then pyramid and SCQA", ressource: { libelle: "Problem and hypotheses", href: "/frameworks/probleme-hypotheses" } },
      { id: "a-domaine", libelle: "Domain-based approach and value-feasibility matrix", ressource: { libelle: "Domain-based approach", href: "/frameworks/approche-par-domaine" } },
      { id: "a-reinvention", libelle: "Zero-based reinvention and autonomy levels L0 to L5", ressource: { libelle: "Zero-based reinvention", href: "/frameworks/reinvention-zero-base" } },
      { id: "a-echelle", libelle: "The solution ladder, then the “Agent or not” workshop on three Voxalis needs", ressource: { libelle: "Agent or not workshop", href: "/outils/agent-ou-pas" } },
      { id: "a-anatomie", libelle: "Anatomy of an agent, agentic patterns and context engineering", ressource: { libelle: "Anatomy of an agent", href: "/frameworks/anatomie-agent" } },
      { id: "a-evals", libelle: "Agent evaluation and eval-driven development", ressource: { libelle: "Agent evaluation", href: "/frameworks/evaluation-agents" } },
      { id: "a-valeur", libelle: "Value tree, value register and business case", ressource: { libelle: "Value tree", href: "/frameworks/arbre-de-valeur" } },
      { id: "a-confiance", libelle: "Guardrails, agent security and responsible AI", ressource: { libelle: "Agent security", href: "/frameworks/securite-agents" } },
      { id: "a-adoption", libelle: "The 10-20-70 rule and managing adoption", ressource: { libelle: "The 10-20-70 rule", href: "/frameworks/regle-10-20-70" } },
    ],
  },
  {
    id: "pratiquer",
    numero: 3,
    nom: "Practise",
    periode: "Weeks 3 to 6",
    duree: "4 weeks",
    objectif:
      "Apply the fundamentals to realistic cases, produce deliverables to the pool's standard and get structured feedback before touching a real mission.",
    critereValidation:
      "At least six exercises validated by the mentor with the grid, including the diagnosis, the quantification and the golden set; every deliverable is stored in the training mission.",
    actions: [
      { id: "p-planifier", libelle: "Choose the order of the exercises with your mentor according to your background profile" },
      { id: "p-maturite", libelle: "Redo the Voxalis maturity diagnosis and compare it with the score of 2.1", ressource: { libelle: "Maturity workshop", href: "/outils/maturite" } },
      { id: "p-priorisation", libelle: "Reprioritise the 14 Voxalis use cases in the prioritisation workshop", ressource: { libelle: "Prioritisation workshop", href: "/outils/priorisation" } },
      { id: "p-templates", libelle: "Browse the templates for phases 0 to 4 and spot the Voxalis examples", ressource: { libelle: "Templates", href: "/templates" } },
      { id: "p-cas-usage", libelle: "Browse the use cases of a sector you do not know", ressource: { libelle: "Use cases", href: "/cas-usage" } },
      { id: "p-retours", libelle: "Have your mentor review each deliverable with the grid and note the recurring gaps" },
      { id: "p-autoeval", libelle: "Update your self-assessment after the exercises", ressource: { libelle: "Skills", href: "/competences" } },
    ],
    exercices: EXERCICES,
  },
  {
    id: "observer",
    numero: 4,
    nom: "Observe and collaborate",
    periode: "Weeks 5 to 9",
    duree: "4 to 5 weeks, embedded in a mission",
    objectif:
      "See the method at work with a real client alongside an experienced FDE, contribute to real deliverables under supervision and learn the codes of the client relationship.",
    critereValidation:
      "The mission lead confirms that you have produced at least two real deliverables accepted without major rework and conducted at least two interviews in a pair.",
    actions: [
      { id: "o-dossier", libelle: "Read the host mission's preparation pack before day one", ressource: { libelle: "Preparation pack", href: "/templates/dossier-preparation-mission" } },
      { id: "o-premiers-jours", libelle: "Read the guide to the first days at the client", ressource: { libelle: "First days", href: "/guides/premiers-jours" } },
      { id: "o-entretiens", libelle: "Observe three interviews, then conduct two in a pair", ressource: { libelle: "Conducting interviews", href: "/guides/mener-entretiens" } },
      { id: "o-terrain", libelle: "Observe at least twenty cases at the desks of two operational staff (one day), with the procedure / practice grid", ressource: { libelle: "Field observation", href: "/frameworks/observation-terrain" } },
      { id: "o-hebdo", libelle: "Write two of the mission's weekly updates", ressource: { libelle: "Weekly update", href: "/templates/point-hebdo" } },
      { id: "o-raid", libelle: "Keep the RAID log for two weeks", ressource: { libelle: "RAID log", href: "/templates/registre-raid" } },
      { id: "o-copil", libelle: "Attend a steering committee and write up its decision log", ressource: { libelle: "Running a steering committee", href: "/guides/piloter-copil" } },
      { id: "o-binome", libelle: "Spend a day working in a pair with a client business expert", ressource: { libelle: "Business-FDE pair", href: "/savoir/binome-metier-fde" } },
    ],
  },
  {
    id: "autonomie",
    numero: 5,
    nom: "Deploy and become self-sufficient",
    periode: "Weeks 9 to 13",
    duree: "4 to 5 weeks",
    objectif:
      "Own a defined scope (a workstream, an agent or a phase) on a real mission on your own, with lighter supervision, and reach client readiness.",
    critereValidation:
      "The readiness verdict on the skills framework is “Ready to work alone” or “Ready, with a pair on the gaps”, confirmed in review by the mentor and the mission lead; you have presented to the client at least once.",
    actions: [
      { id: "d-situations", libelle: "Prepare to take on your scope using the situations entry point", ressource: { libelle: "Situations", href: "/situations" } },
      { id: "d-livrable", libelle: "Own a deliverable end to end, from framing to client sign-off", ressource: { libelle: "Method", href: "/methode" } },
      { id: "d-atelier", libelle: "Facilitate a client workshop, with your mentor observing", ressource: { libelle: "Facilitating an ideation workshop", href: "/guides/animer-atelier-ideation" } },
      { id: "d-copil", libelle: "Present an item to the steering committee", ressource: { libelle: "Steering committee deck", href: "/templates/support-copil" } },
      { id: "d-resistances", libelle: "Handle real resistance and debrief it with your mentor", ressource: { libelle: "Managing resistance", href: "/guides/gerer-resistances" } },
      { id: "d-readiness", libelle: "Redo the self-assessment and prepare the readiness review", ressource: { libelle: "Skills", href: "/competences" } },
      { id: "d-capitaliser", libelle: "Write a contribution to field knowledge from your immersion", ressource: { libelle: "Contribute", href: "/savoir/contribuer" } },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 30 / 60 / 90-day plan                                               */
/* ------------------------------------------------------------------ */

export const PLAN_30_60_90: typeof FR.PLAN_30_60_90 = [
  {
    id: "j30",
    horizon: "30 days",
    titre: "Understand and practise",
    objectifs: [
      "Master the method, its gates and the Voxalis case.",
      "Acquire the fundamentals of step 2.",
      "Have completed and had at least three exercises validated.",
    ],
    livrables: [
      "Initial self-assessment against the skills framework.",
      "Three exercise deliverables reviewed with the grid.",
      "A personal list of five areas for improvement.",
    ],
    validation:
      "One-hour review with the mentor: oral walkthrough of the method, review of the exercises, confirmation of the host mission for step 4.",
  },
  {
    id: "j60",
    horizon: "60 days",
    titre: "Contribute on a mission",
    objectifs: [
      "Complete the series of exercises (six at least).",
      "Join a mission team and contribute to its deliverables.",
      "Practise interviews, field observation and steering rituals.",
    ],
    livrables: [
      "Two real deliverables accepted by the mission lead.",
      "Notes from the interviews conducted in a pair.",
      "Updated self-assessment.",
    ],
    validation:
      "Three-way review with the mentor and the mission lead: client feedback if available, remaining gaps, scope entrusted for the next 30 days.",
  },
  {
    id: "j90",
    horizon: "90 days",
    titre: "Own a scope",
    objectifs: [
      "Own a defined scope on a real mission on your own.",
      "Reach the minimum readiness level on every critical skill.",
      "Deliver your first contribution to the pool's knowledge.",
    ],
    livrables: [
      "The deliverable carried end to end and its client sign-off.",
      "Final self-assessment and development plan for the half-year.",
      "A contribution to field knowledge.",
    ],
    validation:
      "Readiness review with the mentor, the mission lead and a representative of the pool's leadership. Three possible outcomes, taken from the self-assessment: ready to work alone; ready, with a pair on the gaps; not ready yet, four-week extension with a targeted plan.",
  },
];

/* ------------------------------------------------------------------ */
/* Mentoring                                                           */
/* ------------------------------------------------------------------ */

export const MENTORAT: typeof FR.MENTORAT = {
  roleMentor: [
    "Builds the newcomer's 30 / 60 / 90 plan with them and adapts the order of the exercises to their profile.",
    "Reviews every exercise deliverable with the grid and says precisely what is missing to reach the standard.",
    "Plays the client roles in role plays and gives candid feedback.",
    "Finds the host mission for step 4 and agrees the expected contribution with its lead.",
    "Tests the self-assessment against observed evidence, without scoring it on the newcomer's behalf.",
    "Alerts the pool's leadership as soon as a blocking gap risks not being closed by day 90.",
  ],
  roleArrivant: [
    "Drives their own journey: keeps their progress up to date and prepares each check-in.",
    "Backs their self-assessment with evidence: deliverables, feedback, situations experienced.",
    "Asks for feedback early, on drafts, rather than for late sign-off.",
    "Reports a blocker, an ethical doubt or a difficulty with a client without delay.",
    "Respects the confidentiality of client data, including in the exercises.",
    "Shares what they learn: useful questions, mistakes, suggestions to improve the portal.",
  ],
  rituels: [
    { nom: "Weekly check-in", frequence: "45 min a week", contenu: "Journey progress, review of a deliverable, the week's difficulty, next week's objective." },
    { nom: "Exercise review", frequence: "after each exercise", contenu: "Scoring with the grid, two strengths, two gaps, one resource to revisit." },
    { nom: "Role play", frequence: "three times over the journey", contenu: "Sponsor meeting, executive presentation, handling an objection; immediate debrief." },
    { nom: "Cross-observation", frequence: "once a month from step 4", contenu: "The mentor observes the newcomer with the client, or the other way round, then debriefs straight away." },
    { nom: "30 / 60 / 90 review", frequence: "on days 30, 60 and 90", contenu: "Formal validation point of the plan, with the mission lead from D60." },
  ],
  validations: [
    "The observable validation criterion of each of the five steps.",
    "Every exercise, criterion by criterion, with the grid.",
    "The level retained for each critical skill, backed by evidence.",
    "The readiness verdict proposed at the 90-day review.",
  ],
};

/* ------------------------------------------------------------------ */
/* Background profiles                                                 */
/* ------------------------------------------------------------------ */

export const PROFILS: typeof FR.PROFILS = [
  {
    id: "logiciel",
    nom: "Software engineer",
    acquis: [
      "Design, test and ship production code.",
      "Integrate APIs and existing systems.",
      "Work with code review, continuous integration and continuous deployment.",
    ],
    aAcquerir: [
      "Start from the business problem and the value before the solution.",
      "Evaluate non-deterministic systems: golden set, thresholds, adversarial cases.",
      "Hold an executive conversation: synthesis, figures, decision.",
    ],
    ressources: [
      { libelle: "Guide: the FDE stance", href: "/guides/posture-fde" },
      { libelle: "Framework: problem and hypotheses", href: "/frameworks/probleme-hypotheses" },
      { libelle: "Guide: building evals", href: "/guides/construire-les-evals" },
    ],
    priorites: ["c-posture", "a-probleme", "a-evals", "a-valeur", "ex-diagnostic", "ex-sponsor", "ex-golden-set", "ex-executif"],
  },
  {
    id: "donnees",
    nom: "Data engineer",
    acquis: [
      "Build reliable data pipelines and measure their quality.",
      "Model and document business data.",
      "Understand data governance and data protection constraints.",
    ],
    aAcquerir: [
      "Design an agent: tools, context, memory, autonomy.",
      "Conduct interviews and read a process from the business's point of view.",
      "Link a technical improvement to a quantified gain.",
    ],
    ressources: [
      { libelle: "Framework: anatomy of an agent", href: "/frameworks/anatomie-agent" },
      { libelle: "Framework: memory and knowledge", href: "/frameworks/memoire-connaissance" },
      { libelle: "Guide: conducting interviews", href: "/guides/mener-entretiens" },
    ],
    priorites: ["a-anatomie", "a-reinvention", "a-valeur", "ex-agent", "ex-redesign", "ex-sponsor", "ex-chiffrage"],
  },
  {
    id: "ia",
    nom: "AI engineer",
    acquis: [
      "Design prompts, retrieval pipelines and agents.",
      "Measure a model's quality and know its limits.",
      "Follow the state of the art and its cost, latency and quality trade-offs.",
    ],
    aAcquerir: [
      "Choose the simplest solution that is enough, including one without a model.",
      "Quantify value and defend a business case in front of finance.",
      "Industrialise: operations, costs, adoption by teams.",
    ],
    ressources: [
      { libelle: "Framework: do you need an agent?", href: "/frameworks/faut-il-un-agent" },
      { libelle: "Guide: quantifying value", href: "/guides/chiffrer-la-valeur" },
      { libelle: "Framework: AgentOps", href: "/frameworks/agentops" },
    ],
    priorites: ["a-echelle", "a-valeur", "a-adoption", "c-antipatterns", "c-agent-partout", "ex-chiffrage", "ex-redesign", "ex-executif", "ex-incident"],
  },
  {
    id: "cloud",
    nom: "Cloud architect",
    acquis: [
      "Design secure, observable and cost-controlled architectures.",
      "Manage identities, access rights and networking.",
      "Work with an IT department and a CISO.",
    ],
    aAcquerir: [
      "Specify what an agent does and the tools it calls, not just where it runs.",
      "Build the evals that gate go-live.",
      "Understand the business process the architecture serves.",
    ],
    ressources: [
      { libelle: "Framework: anatomy of an agent", href: "/frameworks/anatomie-agent" },
      { libelle: "Framework: tool design", href: "/frameworks/conception-outils" },
      { libelle: "Guide: building evals", href: "/guides/construire-les-evals" },
    ],
    priorites: ["a-anatomie", "a-evals", "a-reinvention", "ex-agent", "ex-golden-set", "ex-diagnostic", "ex-redesign"],
  },
  {
    id: "business",
    nom: "Business or product profile",
    acquis: [
      "Structure a problem and carry out an analysis.",
      "Facilitate workshops and talk to executives.",
      "Prioritise a portfolio and reason in terms of value.",
    ],
    aAcquerir: [
      "Understand what an agent can and cannot do, and why.",
      "Read and discuss an agent, tool and evaluation specification.",
      "Earn technical credibility with the client's engineering teams.",
    ],
    ressources: [
      { libelle: "Framework: do you need an agent?", href: "/frameworks/faut-il-un-agent" },
      { libelle: "Framework: anatomy of an agent", href: "/frameworks/anatomie-agent" },
      { libelle: "Framework: agent evaluation", href: "/frameworks/evaluation-agents" },
    ],
    priorites: ["a-echelle", "a-anatomie", "a-evals", "a-confiance", "c-standards", "ex-agent", "ex-golden-set", "ex-incident"],
  },
];
