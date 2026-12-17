/**
 * English version of src/data/metier.ts: same exports, same identifiers, translated text.
 * Role, comparison with other roles, charter, pool operating rules and playbook cards for tricky situations.
 */
import type * as FR from "../metier";

/* ------------------------------------------------------------------ */
/* 1. The role                                                         */
/* ------------------------------------------------------------------ */

export const MISSION_FDE: typeof FR.MISSION_FDE =
  "Turn a client's business problem into a result measured in production, then make the client able to run it and repeat it without us.";

export const RESPONSABILITES: typeof FR.RESPONSABILITES = [
  {
    titre: "A problem worth solving",
    resultat:
      "The sponsor has approved a problem stated in business terms, a target metric, a starting baseline and stop criteria.",
    preuve: "Mission charter signed at gate G0. At Voxalis: “halve the MTTR of SME incidents”, not “deploy a chatbot”.",
  },
  {
    titre: "Value that is quantified and defensible",
    resultat:
      "The value hypothesis is quantified at framing, the baseline is signed off by finance and the value register is kept up to date until realised value is measured.",
    preuve: "Business case approved by the CFO; value register up to date at every steering committee.",
  },
  {
    titre: "Decisions taken in time",
    resultat:
      "Every decision the mission depends on is prepared (options, recommendation, consequences) and obtained within the week it arises.",
    preuve: "No decision pending for more than two weeks in the RAID log; no steering committee member discovers an issue in the meeting.",
  },
  {
    titre: "A system that holds up on real cases",
    resultat:
      "The agents pass evaluation thresholds set before they are built, on a golden set drawn from the client's data.",
    preuve: "Evaluation report up to date. At Voxalis: 600 annotated cases and 120 adversarial cases, zero inappropriate actions required on the adversarial set.",
  },
  {
    titre: "Safe, operable production",
    resultat:
      "Whatever goes into production is observed, bounded by guardrails, documented in a runbook and approved by security and data protection.",
    preuve: "Go-live checklist passed; CISO and DPO review recorded; incident procedure tested.",
  },
  {
    titre: "Real adoption",
    resultat:
      "The people whose work changes use the system every day and have contributed to its design.",
    preuve: "Usage metrics tracked every week. At Voxalis: 16 advisors out of 18 use the supervision workstation every day by W29.",
  },
  {
    titre: "A self-sufficient client",
    resultat:
      "The client's team operates, evaluates and evolves the system on its own; the mission ends on that finding, not when the budget runs out.",
    preuve: "Handover plan completed and gate G7 confirmed by the client. At Voxalis: handover completed in W39.",
  },
  {
    titre: "Knowledge that serves the next mission",
    resultat:
      "What was learned, built or got wrong is given back to the pool in a reusable form.",
    preuve: "Mission lessons learned published, patterns or anti-patterns proposed, improved components and templates contributed to the pool.",
  },
];

export const DOUBLE_COMPETENCE: typeof FR.DOUBLE_COMPETENCE = {
  business: {
    nom: "The business half",
    question: "Which problem is worth solving, for whom, and who decides?",
    apporte: [
      "Reframe a request for a solution as a measurable problem.",
      "Quantify value and defend it in front of finance.",
      "Read the stakeholder dynamics and prepare decisions rather than observations.",
      "Understand the operators' real work, not just the documented process.",
    ],
    quandElleManque:
      "A technically sound system that solves the wrong problem, or that nobody funds beyond the pilot.",
    signal: "People are discussing architecture while the target metric and the baseline have not been written down.",
  },
  ingenierie: {
    nom: "The engineering half",
    question: "What works on real cases, at what cost and with what risk?",
    apporte: [
      "Know what is feasible, and choose the lowest rung of the solution ladder that is enough.",
      "Prove through evaluation rather than through demonstration.",
      "Integrate with the client's real IT estate: APIs, permissions, data, security.",
      "Run in production: observability, incidents, inference costs.",
    ],
    quandElleManque:
      "Recommendations and demos that do not survive production; the client discovers the complexity after we leave.",
    signal: "Performance promises backed by no evaluation, or a third party needed for the smallest prototype.",
  },
  synthese:
    "The FDE is not an expert in everything. They go deep enough in both halves to depend on no one to know whether an idea is worth pursuing and whether it holds up. A team splits the main strengths (at Voxalis, Hugo leads strategy and product, Léo and Inès agent engineering), but everyone holds both conversations.",
};

/* ------------------------------------------------------------------ */
/* 2. The FDE and other roles                                          */
/* ------------------------------------------------------------------ */

export const ROLES: typeof FR.ROLES = [
  { id: "fde", nom: "FDE", complementarite: "" },
  {
    id: "developpeur",
    nom: "Developer",
    complementarite:
      "The FDE prototypes and proves the value; the client's development team industrialises and maintains, first with the FDE, then without. The FDE follows its coding standards rather than imposing their own.",
  },
  {
    id: "consultant",
    nom: "Consultant",
    complementarite:
      "The consultant shapes the overall strategy and the roadmap; the FDE turns one domain of that roadmap into a system measured in production, and feeds the strategy with what they learn in the field.",
  },
  {
    id: "architecte",
    nom: "Architect",
    complementarite:
      "The FDE fits their agents within the architect's principles and submits their decisions as ADRs; they do not build a shadow IT estate. The architect ensures that what works in one domain can serve the next ones.",
  },
  {
    id: "chefProjet",
    nom: "Project manager",
    complementarite:
      "The project manager owns the plan, the commitments and the coordination; the FDE owns the content, the proof of value and the design trade-offs. On a large mission, both roles coexist and split the management explicitly.",
  },
];

export const COMPARATIF: typeof FR.COMPARATIF = [
  {
    id: "repond",
    nom: "What they are accountable for",
    valeurs: {
      fde: "A business metric improved in production, and a client able to carry on alone.",
      developpeur: "The quality, reliability and maintainability of the software they build.",
      consultant: "The soundness of a diagnosis and a recommendation, and their ownership by leadership.",
      architecte: "The coherence, security and durability of the IT estate as a whole.",
      chefProjet: "Delivering the committed scope, timeline and budget, and coordinating the parties.",
    },
  },
  {
    id: "ou",
    nom: "Where they work",
    valeurs: {
      fde: "At the client, alongside the teams who do the work and IT.",
      developpeur: "Within a product or project team, often with indirect access to the business.",
      consultant: "With leadership and the teams, in interviews, workshops and committees.",
      architecte: "Across projects, between the IT department and security.",
      chefProjet: "At the interface between the commissioning party, the delivery teams and the suppliers.",
    },
  },
  {
    id: "livre",
    nom: "What they deliver",
    valeurs: {
      fde: "A reframed problem, a system evaluated in production, a measurement of the value, a trained client team.",
      developpeur: "Tested, documented code, features in production.",
      consultant: "A diagnosis, a recommendation, a roadmap, a business case.",
      architecte: "Principles, reference architectures, decisions and reviews.",
      chefProjet: "A plan, tracking of risks and commitments, organised acceptance testing, a close-out.",
    },
  },
  {
    id: "horizon",
    nom: "Their time horizon",
    valeurs: {
      fde: "The mission, from a few months to a year, until realised value is measured and handover is done.",
      developpeur: "The sprint and the release, then the life of the product.",
      consultant: "The mission, from a few weeks to a few months.",
      architecte: "The trajectory of the IT estate, over several years.",
      chefProjet: "The project, from kick-off to acceptance and close-out.",
    },
  },
  {
    id: "interlocuteurs",
    nom: "Who they work with",
    valeurs: {
      fde: "Sponsor, process owner, operators, IT department, CISO, DPO, finance: all in the same week.",
      developpeur: "Product owner, peers, operations teams.",
      consultant: "Executive committee, business leadership.",
      architecte: "IT department, project teams, security, solution vendors.",
      chefProjet: "Commissioning party, business owner, delivery teams, suppliers.",
    },
  },
  {
    id: "reussite",
    nom: "How their success is measured",
    valeurs: {
      fde: "The measured gap against the baseline on the business metric, adoption, and the client's self-sufficiency when they leave.",
      developpeur: "Code quality, delivery pace, incident levels.",
      consultant: "The quality of the recommendation and its uptake in leadership decisions.",
      architecte: "Coherence of the IT estate, debt under control, security, reuse.",
      chefProjet: "Meeting the scope, timeline and budget commitments.",
    },
  },
  {
    id: "nefaitpas",
    nom: "What is not theirs to carry",
    valeurs: {
      fde: "The permanent role of a client team: they replace neither the IT department, nor the product team, nor project management.",
      developpeur: "Choosing the business problem to solve and measuring the value created.",
      consultant: "Building, deploying and operating the system.",
      architecte: "Delivering a use case end to end within a domain.",
      chefProjet: "Design choices and the content of the solution.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* 3. The FDE charter                                                  */
/* ------------------------------------------------------------------ */

export const CHARTE: typeof FR.CHARTE = [
  {
    numero: 1,
    titre: "I am accountable for a result, not an activity",
    principe: "My work is judged on a business metric measured against a baseline, not on the number of deliverables or hours.",
    comportements: [
      "I can state in one sentence the client's problem, the target metric and its baseline.",
      "Every week, I link what I have done to the metric or to the value register.",
      "I propose stopping or redirecting a workstream when it no longer serves the result.",
    ],
    jamais: [
      "Present a go-live as a success without measuring its effect.",
      "Report value that finance has not validated.",
    ],
    ressources: [
      { libelle: "Value register", href: "/frameworks/registre-de-valeur" },
      { libelle: "Declared value", href: "/savoir/valeur-declarative" },
    ],
  },
  {
    numero: 2,
    titre: "The problem before the technology",
    principe: "I go back to the problem before proposing a solution, and I choose the simplest solution that is enough.",
    comportements: [
      "Faced with “we need an agent”, I ask which metric should move and what inaction costs.",
      "I place every need on the solution ladder and justify the rung chosen.",
      "I write an answer hypothesis in the first few days, to test it and revise it.",
    ],
    jamais: [
      "Draw an architecture before writing down the problem.",
      "Propose a multi-agent system where a workflow is enough.",
    ],
    ressources: [
      { libelle: "Problem and hypotheses", href: "/frameworks/probleme-hypotheses" },
      { libelle: "Agent or not?", href: "/outils/agent-ou-pas" },
    ],
  },
  {
    numero: 3,
    titre: "I owe the sponsor the truth",
    principe: "The sponsor relies on me to hear what their organisation does not tell them, in time to act.",
    comportements: [
      "I report bad news within 24 hours, to the sponsor first, with an option.",
      "I show a disappointing evaluation the same day, with an error analysis.",
      "I say no to a request that does not serve the problem, and explain why.",
    ],
    jamais: [
      "Let a steering committee member discover a problem in the meeting.",
      "Doctor a result for a demo.",
    ],
    ressources: [
      { libelle: "Talking to executives", href: "/guides/dialoguer-avec-les-dirigeants" },
      { libelle: "Preparing and running a steering committee", href: "/guides/piloter-copil" },
    ],
  },
  {
    numero: 4,
    titre: "I work as close as possible to the business and IT",
    principe: "I understand the work as it is done and the IT estate as it is, not as they are described.",
    comportements: [
      "I spend at least half a day a week in the field, with users. As the FDE Build of a pair, I immerse myself remotely every week and come on site at key moments.",
      "I have a named business counterpart and a named contact in the IT department.",
      "I submit my architecture choices to the client's teams before applying them.",
    ],
    jamais: [
      "Design a target process without having observed the current process.",
      "Build a shadow IT estate outside the IT department's principles.",
    ],
    ressources: [
      { libelle: "Business-FDE pair", href: "/savoir/binome-metier-fde" },
      { libelle: "Conducting interviews", href: "/guides/mener-entretiens" },
    ],
  },
  {
    numero: 5,
    titre: "I deliver real things, early",
    principe: "Real means: the client's data, its cases, its users. Never more than two weeks without showing something that runs or can be measured.",
    comportements: [
      "I start with a vertical slice handled end to end rather than with a platform.",
      "I present results on a representative sample, not on hand-picked cases.",
      "I go through shadow mode before any real action by an agent.",
    ],
    jamais: [
      "Present a mock-up on dummy data as proof.",
      "Build the platform before the first use.",
    ],
    ressources: [
      { libelle: "Vertical slice", href: "/savoir/tranche-verticale" },
      { libelle: "The misleading demo", href: "/savoir/demo-trompeuse" },
    ],
  },
  {
    numero: 6,
    titre: "I protect the client's data and systems",
    principe: "The client's trust can be lost in a single confidentiality incident. The client's security rules apply to me without exception.",
    comportements: [
      "I ask for the minimum access needed: read-only, pseudonymised data, isolated environment.",
      "I have every write tool and every data flow approved by the CISO and the DPO.",
      "I return or delete the data and have my access revoked at the end of the mission.",
    ],
    jamais: [
      "Copy client data to an unauthorised machine or service.",
      "Bypass an access control, even to unblock a demo.",
    ],
    ressources: [
      { libelle: "Agent security", href: "/frameworks/securite-agents" },
      { libelle: "Security and compliance checklist", href: "/templates/checklist-securite-conformite" },
    ],
  },
  {
    numero: 7,
    titre: "I keep engineering discipline",
    principe: "Evals before agents; autonomy is earned on evidence.",
    comportements: [
      "I build the golden set before writing the first prompt.",
      "I version prompts, tools and evaluation sets; I record my decisions in ADRs.",
      "I only raise an agent's autonomy level on measured results.",
    ],
    jamais: [
      "Put an agent into production without evaluation or an incident procedure.",
      "Fix an incident quietly, without adding the case to the evals.",
    ],
    ressources: [
      { libelle: "Building the evals", href: "/guides/construire-les-evals" },
      { libelle: "Engineering standards", href: "/standards" },
    ],
  },
  {
    numero: 8,
    titre: "I am honest about what AI cannot do",
    principe: "I describe limits, error rates and risks as clearly as capabilities.",
    comportements: [
      "I always present a result with its error rate and failure categories.",
      "I say when a deterministic rule or a human does better than a model.",
      "I distinguish potential, hypothesis and realised in every figure I give.",
    ],
    jamais: [
      "Promise a gain that no measurement has shown.",
      "Let people believe an agent is infallible or can act without appropriate supervision.",
    ],
    ressources: [
      { libelle: "Agent evaluation", href: "/frameworks/evaluation-agents" },
      { libelle: "Responsible AI", href: "/frameworks/ia-responsable" },
    ],
  },
  {
    numero: 9,
    titre: "I respect the people whose work changes",
    principe: "Most of the value lies in people and processes. Those who will run the system are involved from the diagnosis onwards.",
    comportements: [
      "I listen to frontline pain points and visibly fix one of them in the first few weeks.",
      "I involve the experts in annotating the evals and in design choices.",
      "I check that leadership's commitments on jobs and roles are written down before responding to concerns.",
    ],
    jamais: [
      "Judge an operator's work in front of their management.",
      "Make personal promises about what is a leadership commitment.",
    ],
    ressources: [
      { libelle: "Handling resistance", href: "/guides/gerer-resistances" },
      { libelle: "The forgotten human", href: "/savoir/humain-oublie" },
    ],
  },
  {
    numero: 10,
    titre: "I make the client self-sufficient",
    principe: "Success means making the client self-sufficient. Self-sufficiency is built from day one, not in the last month.",
    comportements: [
      "My client counterpart is at the keyboard half the time.",
      "Every week, I ask myself what would stop if we left on Friday, and I add the answer to the handover plan.",
      "I write down decisions, procedures and the reasons for choices as I go.",
    ],
    jamais: [
      "Be the only one who knows how to run a component.",
      "Accept an extension with no objective and no end criterion.",
    ],
    ressources: [
      { libelle: "Handover plan", href: "/templates/plan-transfert" },
      { libelle: "FDE dependency", href: "/savoir/dependance-fde" },
    ],
  },
  {
    numero: 11,
    titre: "I capitalise and reuse",
    principe: "Learning that stays in one FDE's head is lost by the next mission. I start from what the pool already knows.",
    comportements: [
      "Before building, I search the portal for the existing template, pattern or lessons learned.",
      "I note as I go what works, what fails and what the method is missing.",
      "I write the mission lessons learned and propose at least one pattern or anti-pattern.",
    ],
    jamais: [
      "Reuse at one client anything that contains another client's data or secrets.",
      "Close a mission without giving back to the pool.",
    ],
    ressources: [
      { libelle: "Capitalising", href: "/guides/capitaliser" },
      { libelle: "Contributing field knowledge", href: "/savoir/contribuer" },
    ],
  },
  {
    numero: 12,
    titre: "I rely on the pool and I help it",
    principe: "No FDE covers every skill alone. Asking for help early is a sign of rigour, not weakness.",
    comportements: [
      "I have a peer review my structural choices before presenting them to the client.",
      "I flag a mission in difficulty to the pool at the first signals, without waiting for the steering committee.",
      "I respond to other FDEs' requests and give my time to onboarding newcomers.",
    ],
    jamais: [
      "Hide a difficulty to preserve the image of a successful mission.",
      "Criticise another FDE's work in front of a client.",
    ],
    ressources: [
      { libelle: "Turning a mission around", href: "/guides/redresser-mission" },
      { libelle: "Onboarding", href: "/onboarding" },
    ],
  },
];

/** The charter in Markdown, to copy into a document or a wiki. */
export function charteEnMarkdown(): string {
  const lignes: string[] = [
    "# The FDE charter",
    "",
    `> ${MISSION_FDE}`,
    "",
    "Twelve commitments that every member of the pool makes to their clients and to the pool.",
    "",
  ];
  for (const e of CHARTE) {
    lignes.push(`## ${e.numero}. ${e.titre}`, "", e.principe, "", "**In practice**", "");
    e.comportements.forEach((c) => lignes.push(`- ${c}`));
    lignes.push("", "**Never**", "");
    e.jamais.forEach((j) => lignes.push(`- ${j}`));
    lignes.push("");
  }
  return lignes.join("\n");
}

/* ------------------------------------------------------------------ */
/* 4. Pool operating rules                                             */
/* ------------------------------------------------------------------ */

export const REGLES_POOL: typeof FR.REGLES_POOL = [
  {
    id: "avant",
    titre: "Before the mission",
    objectif: "Arrive at the client with a hypothesis and questions, not a blank page.",
    standards: [
      "The preparation file is complete: context, stakes, known stakeholders, what was promised during the sale.",
      "An initial answer hypothesis and stop criteria are written before the first meeting.",
      "The data access conditions and confidentiality clauses are known before arrival.",
      "A pool peer who is not on the mission has reviewed the preparation.",
    ],
    rituels: [
      {
        nom: "Sales handover",
        frequence: "Once, before kick-off",
        contenu: "What was promised, what was not, the sponsor's known sensitivities.",
      },
      {
        nom: "Preparation review",
        frequence: "Once, about an hour",
        contenu: "An experienced FDE challenges the hypothesis, the stakeholder map and the plan for the first two weeks.",
      },
    ],
    livrables: [
      { libelle: "Mission preparation file", href: "/templates/dossier-preparation-mission" },
      { libelle: "Mission charter (draft)", href: "/templates/charte-de-mission" },
      { libelle: "Stakeholder map", href: "/templates/carte-parties-prenantes" },
      { libelle: "Mission plan", href: "/templates/plan-de-mission" },
    ],
    remontees: [
      "Sales promises that look untenable, before kick-off.",
      "Skills the team will need and does not have.",
    ],
  },
  {
    id: "pendant",
    titre: "During the mission",
    objectif: "Make the mission legible to the sponsor and to the pool, every week.",
    standards: [
      "A written weekly update is sent to the sponsor: progress, value, decisions needed, risks.",
      "The RAID log and the value register are up to date before every steering committee.",
      "No go-live without a passed evaluation, a checklist and an incident procedure.",
      "Every FDE has a client-side counterpart and spends at least half a day a week in the field. In an FDE Design · FDE Build pair, the FDE Build immerses themselves remotely every week and comes on site at kick-off, at the first production release and at go-live.",
    ],
    rituels: [
      {
        nom: "Weekly update",
        frequence: "Every week, 30 minutes",
        contenu: "With the process owner; written summary sent to the sponsor. Three decisions at most, prepared with options and a recommendation.",
      },
      {
        nom: "Steering committee",
        frequence: "Monthly, as set in the charter",
        contenu: "Measured value, gates, decisions; no issue discovered in the meeting.",
      },
      {
        nom: "Peer review",
        frequence: "Every two weeks, 45 minutes",
        contenu: "Each mission presents a decision taken and a difficulty; the pool challenges and suggests.",
      },
      {
        nom: "Pool alert",
        frequence: "Within 48 hours of the signal",
        contenu: "Gate slipped by more than two weeks, sponsor unavailable, data blocked, production incident.",
      },
    ],
    livrables: [
      { libelle: "Weekly update", href: "/templates/point-hebdo" },
      { libelle: "Steering committee deck", href: "/templates/support-copil" },
      { libelle: "RAID log", href: "/templates/registre-raid" },
      { libelle: "Evaluation report", href: "/templates/rapport-evaluation" },
    ],
    remontees: [
      "Mission alerts, without waiting for them to become crises.",
      "Components and prompts that are candidates for reuse, stripped of all client data.",
      "Gaps in the method and the templates found in the field.",
    ],
  },
  {
    id: "apres",
    titre: "After the mission",
    objectif: "Leave behind a self-sufficient client and a stronger pool.",
    standards: [
      "Handover is confirmed by the client, not declared by the team.",
      "Access is revoked and data returned or deleted in line with the contract.",
      "The lessons learned are written within two weeks of close-out.",
      "Value measurements at +3 and +6 months are scheduled with the client.",
    ],
    rituels: [
      {
        nom: "Close-out review with the sponsor",
        frequence: "Once, at the end",
        contenu: "Value measured against the baseline, handover status, possible next steps.",
      },
      {
        nom: "Lessons learned workshop with the pool",
        frequence: "Once, about an hour",
        contenu: "What worked, what we would do differently, what becomes a pattern or an anti-pattern.",
      },
      {
        nom: "Measurement points",
        frequence: "At +3 and +6 months",
        contenu: "Metrics collected with the client, value dashboard updated.",
      },
    ],
    livrables: [
      { libelle: "Handover plan", href: "/templates/plan-transfert" },
      { libelle: "Mission close-out", href: "/templates/cloture-mission" },
      { libelle: "Mission lessons learned", href: "/templates/rex-mission" },
      { libelle: "Value dashboard", href: "/templates/tableau-de-bord-valeur" },
    ],
    remontees: [
      "The anonymised lessons learned and the proposed patterns or anti-patterns.",
      "Improved templates and reusable assets.",
      "Training needs revealed by the mission.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 5. Tricky situations                                                */
/* ------------------------------------------------------------------ */

export const SITUATIONS: typeof FR.SITUATIONS = [
  {
    id: "agent-sans-probleme",
    titre: "The sponsor wants “an agent” with no defined problem",
    enjeu:
      "The mission risks starting with the solution. An agent without a metric becomes one more POC: at Voxalis, seven POCs in two years, only one in production, none measured.",
    actions48h: [
      "Get 45 minutes with the sponsor to go back to the problem: which metric, by how much, and what inaction costs.",
      "Propose two or three reframings as business problems, each with its metric.",
      "Write an answer hypothesis and place it on the solution ladder.",
      "Put the chosen reframing into the draft mission charter.",
    ],
    formulation:
      "“I can build an agent. First, help me choose what it should change: which metric do you want to see move in six months, and by how much? Once we know, I will tell you whether you need an agent, a workflow or a simple rule.”",
    eviter: [
      "Draw an architecture in the first meeting.",
      "Answer “you don't need an agent” without offering anything else.",
    ],
    ressources: [
      { libelle: "Problem and hypotheses", href: "/frameworks/probleme-hypotheses" },
      { libelle: "Agent or not?", href: "/outils/agent-ou-pas" },
      { libelle: "Technology first", href: "/savoir/techno-d-abord" },
      { libelle: "Mission charter", href: "/templates/charte-de-mission" },
    ],
    motsCles: "chatbot solution framing request",
  },
  {
    id: "perimetre-glisse",
    titre: "The scope is creeping",
    enjeu:
      "Every addition dilutes the proof of value and pushes back the gate. The sponsor ends up believing everything is possible at once, and judges the mission on promises it never made.",
    actions48h: [
      "Log every new request in the RAID log with its impact on timeline and value.",
      "Go back to the charter: what is in scope, what is not.",
      "Present the trade-off to the sponsor: adding means removing or postponing.",
      "Get the decision in writing and announce it to the team.",
    ],
    formulation:
      "“It's a good idea and I'm noting it. If we add it now, the pilot slips by about three weeks. I suggest putting it at the top of the next wave; if it is a priority, tell me what we take out.”",
    eviter: [
      "Say yes in the meeting to please.",
      "Absorb the addition quietly, through overtime.",
    ],
    ressources: [
      { libelle: "RAID log", href: "/templates/registre-raid" },
      { libelle: "Preparing and running a steering committee", href: "/guides/piloter-copil" },
      { libelle: "Agents everywhere", href: "/savoir/agent-partout" },
      { libelle: "Turning a mission around", href: "/guides/redresser-mission" },
    ],
    motsCles: "scope creep drift addition request",
  },
  {
    id: "donnees-absentes",
    titre: "The promised data does not arrive",
    enjeu:
      "Without real data, the golden set cannot exist and the team is tempted to build on dummy data. Every week lost lands on the proof-of-value gate.",
    actions48h: [
      "Name precisely what is missing (source, period, fields, volume) and who holds it.",
      "Alert the sponsor with the dated impact on the schedule and a precise request.",
      "Propose a fallback plan: one-off pseudonymised extract, hand-annotated sample, preliminary ticket analysis.",
      "Log the blocker in the RAID log with an owner and a due date.",
    ],
    formulation:
      "“We are missing the extract of twelve months of tickets due on the 15th. Without it, the golden set cannot start and the pilot slips by the same amount. I need you to unblock the right person this week; in the meantime, we are annotating a hundred cases by hand with two experts.”",
    eviter: [
      "Build on synthetic data without saying so.",
      "Wait in silence hoping the situation will unblock itself.",
    ],
    ressources: [
      { libelle: "Data and IT review", href: "/templates/revue-donnees-si" },
      { libelle: "Golden set from day 1", href: "/savoir/golden-set-jour-1" },
      { libelle: "The misleading demo", href: "/savoir/demo-trompeuse" },
      { libelle: "Turning a mission around", href: "/guides/redresser-mission" },
    ],
    motsCles: "data access extract delay blocker",
  },
  {
    id: "metier-mefiant",
    titre: "The business is wary",
    enjeu:
      "The people whose work changes fear for their jobs or for the recognition of their expertise. Without them, there is no reliable golden set, no adoption, and workarounds from the moment of launch.",
    actions48h: [
      "Spend half a day on the site observing and listening, without selling anything.",
      "Collect the pain points and choose the one that can be visibly fixed within a few weeks.",
      "Invite the recognised experts to annotate the evaluation cases and judge the results.",
      "Check with the sponsor and the HR director what has been committed on jobs before responding to concerns.",
    ],
    formulation:
      "“I'm not here to tell you how to do your job. I'm here to understand where you lose time and what frustrates you. You will judge the tool on your own cases, and nothing will go into production without your team's opinion.”",
    eviter: [
      "Promise “no impact on jobs” without a written commitment from leadership.",
      "Ask the manager to call people to order.",
    ],
    ressources: [
      { libelle: "Handling resistance", href: "/guides/gerer-resistances" },
      { libelle: "Business-FDE pair", href: "/savoir/binome-metier-fde" },
      { libelle: "The forgotten human", href: "/savoir/humain-oublie" },
      { libelle: "ADKAR", href: "/frameworks/adkar" },
    ],
    motsCles: "resistance adoption frontline trust union",
  },
  {
    id: "demo-realite",
    titre: "The demo worked better than reality",
    enjeu:
      "The sponsor has anchored their expectations on a few favourable cases. The later the gap is discovered, the more it destroys trust, including in the results that are sound.",
    actions48h: [
      "Measure the gap on the full golden set, not on new hand-picked cases.",
      "Classify the errors by category and estimate what each costs to fix.",
      "Alert the sponsor before any committee, with figures and a correction plan.",
      "Reset the autonomy level and the schedule to what the evals show.",
    ],
    formulation:
      "“The demo covered five hand-picked cases. On the 600 cases of the golden set, diagnostic accuracy is [x]% against a threshold set at 90%. Here are the three error categories and what we are doing about each. I propose staying in shadow mode for two more weeks.”",
    eviter: [
      "Pick favourable cases again for the next presentation.",
      "Downplay the gap or blame it on the data without having checked.",
    ],
    ressources: [
      { libelle: "The misleading demo", href: "/savoir/demo-trompeuse" },
      { libelle: "Building the evals", href: "/guides/construire-les-evals" },
      { libelle: "Evaluation report", href: "/templates/rapport-evaluation" },
      { libelle: "Shadow mode", href: "/savoir/mode-fantome" },
    ],
    motsCles: "demo evaluation gap expectations performance",
  },
  {
    id: "chiffres-contestes",
    titre: "An executive disputes the figures",
    enjeu:
      "If the baseline is not shared, any value measurement becomes an opinion. The challenge is often legitimate on a specific point: scope, period, method or attribution.",
    actions48h: [
      "Identify exactly what is being disputed: the baseline, the scope, the method or the attribution.",
      "Go back to the baseline signed off by finance and the written calculation method.",
      "Meet the executive one to one, with financial control if possible.",
      "Correct publicly if the objection is well founded, and update the value register.",
    ],
    formulation:
      "“You may be right, and I want to check it with you. The MTTR of 13.2 h is measured on all SME incidents, against a baseline of 31 h approved by the finance department. What looks wrong to you: the baseline, the scope or the method?”",
    eviter: [
      "Defend the figure head-on in the meeting.",
      "Round in the favourable direction or change the scope to improve the result.",
    ],
    ressources: [
      { libelle: "Value register", href: "/frameworks/registre-de-valeur" },
      { libelle: "Impact measurement", href: "/frameworks/mesure-impact" },
      { libelle: "Quantifying value", href: "/guides/chiffrer-la-valeur" },
      { libelle: "Talking to executives", href: "/guides/dialoguer-avec-les-dirigeants" },
    ],
    motsCles: "value measurement baseline finance dispute",
  },
  {
    id: "it-bloque",
    titre: "IT is blocking access",
    enjeu:
      "The IT department and the CISO often have good reasons: security, compliance, workload. Bypassing them destroys trust and creates real risk; putting up with it without reacting blocks the mission.",
    actions48h: [
      "Meet the IT department or the CISO to understand the exact reason for the refusal.",
      "Present the minimum need: read-only, pseudonymised data, isolated environment, list of tools.",
      "Propose the risk analysis and the security review as the path to approval.",
      "If the blocker persists, ask the sponsor to decide with the IT department in the room.",
    ],
    formulation:
      "“I understand the concern. Here is exactly what we need: read-only access to two APIs, on a test environment, with pseudonymised data. What conditions would need to be met for you to say yes?”",
    eviter: [
      "Work around it: personal accounts, data copied to a laptop, unauthorised services.",
      "Escalate to the sponsor before talking to the IT department.",
    ],
    ressources: [
      { libelle: "Security and compliance checklist", href: "/templates/checklist-securite-conformite" },
      { libelle: "Agent risk analysis", href: "/templates/analyse-risques-agent" },
      { libelle: "Agent security", href: "/frameworks/securite-agents" },
      { libelle: "Tool specification", href: "/templates/specification-outil" },
    ],
    motsCles: "it cio ciso security access permissions blocker",
  },
  {
    id: "promettre-gain",
    titre: "I am asked to promise a gain",
    enjeu:
      "A figure promised before any measurement becomes the target the mission will be judged against. Refusing to give any figure is also a mistake: the sponsor has to decide on and defend a budget.",
    actions48h: [
      "Distinguish three figures: the potential, the retained hypothesis and the realised value to be measured.",
      "Give a range with its explicit assumptions, validated by finance.",
      "Propose the method and the schedule for measuring realised value.",
    ],
    formulation:
      "“I can't promise you a figure we have not measured. The potential is €6.3M a year; with prudent assumptions validated by finance, we are retaining €3.8M. You will have the measurement of realised value at the end of the pilot, against the baseline we will have signed together.”",
    eviter: [
      "Quote a generic gain percentage heard elsewhere.",
      "Commit to a figure without the CFO.",
    ],
    ressources: [
      { libelle: "Business case", href: "/templates/business-case" },
      { libelle: "Business case workshop", href: "/outils/business-case" },
      { libelle: "Business case and TCO", href: "/frameworks/business-case-tco" },
      { libelle: "Declared value", href: "/savoir/valeur-declarative" },
    ],
    motsCles: "roi commitment promise gain business case",
  },
  {
    id: "incident-production",
    titre: "An incident occurs in production",
    enjeu:
      "How the incident is handled weighs more on trust than the incident itself. At Voxalis, two minor incidents (duplicate messages sent) were fixed in W24 without calling the pilot into question.",
    actions48h: [
      "Contain first, following the runbook: suspend the write tool or bring the agent down to a lower autonomy level.",
      "Inform the process owner and the sponsor within the hour, with the known facts and the measures taken.",
      "Analyse the cause in the traces, add the case to the evals before reactivating.",
      "Hold a blameless post-mortem and share the actions.",
    ],
    formulation:
      "“Since this morning, the Communication agent has sent duplicate messages to some customers. We have suspended automatic sending: messages go back through human approval. The probable cause has been identified; the fix and the test case will be in place tomorrow, and the post-mortem is on Thursday.”",
    eviter: [
      "Fix it quietly and hope nobody noticed.",
      "Reactivate autonomy before the case is covered by the evals.",
    ],
    ressources: [
      { libelle: "Agent runbook", href: "/templates/runbook-agent" },
      { libelle: "AgentOps", href: "/frameworks/agentops" },
      { libelle: "Guardrails", href: "/frameworks/garde-fous" },
      { libelle: "Progressive autonomy", href: "/savoir/autonomie-progressive" },
    ],
    motsCles: "incident production error crisis postmortem",
  },
  {
    id: "garder-indefiniment",
    titre: "The client wants to keep me indefinitely",
    enjeu:
      "It is flattering, and it is a sign that the client's self-sufficiency has not been built. An extension with no purpose creates a costly dependence for the client and ties up the FDE.",
    actions48h: [
      "Run the test: if we leave on Friday, what stops?",
      "Turn each answer into a dated action in the handover plan, with a client-side owner.",
      "Propose a gradual exit with a date and end criteria.",
      "Raise it with pool leadership: a new mission on another scope is better than an extension with no objective.",
    ],
    formulation:
      "“I take it as a mark of trust. But my work will have succeeded when your team no longer needs me. I suggest an exit over six weeks: here, step by step, is what your team will be able to do on its own.”",
    eviter: [
      "Accept an extension with no objective and no end criterion.",
      "Remain the only one who knows how to run a component.",
    ],
    ressources: [
      { libelle: "FDE dependency", href: "/savoir/dependance-fde" },
      { libelle: "Handover plan", href: "/templates/plan-transfert" },
      { libelle: "Mission close-out", href: "/templates/cloture-mission" },
      { libelle: "Capitalising", href: "/guides/capitaliser" },
    ],
    motsCles: "handover extension dependence self-sufficiency exit",
  },
];

/** A playbook card in Markdown. */
export function situationEnMarkdown(s: FR.SituationDelicate): string {
  return [
    `## ${s.titre}`,
    "",
    `**What is at stake.** ${s.enjeu}`,
    "",
    "**Within 48 hours**",
    "",
    ...s.actions48h.map((a, i) => `${i + 1}. ${a}`),
    "",
    "**What to say**",
    "",
    `> ${s.formulation}`,
    "",
    "**What to avoid**",
    "",
    ...s.eviter.map((e) => `- ${e}`),
    "",
    "**Resources**",
    "",
    ...s.ressources.map((r) => `- [${r.libelle}](${r.href})`),
    "",
  ].join("\n");
}
