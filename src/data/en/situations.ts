/**
 * English version of src/data/situations.ts: same exports, same identifiers, translated text.
 * Entry by situation: what an FDE should open, and in what order, depending on what they are going through.
 */
import type * as FR from "../situations";

export const TYPES_RESSOURCE: typeof FR.TYPES_RESSOURCE = {
  phase: { nom: "Method phases", ordre: 0 },
  guide: { nom: "Practical guides", ordre: 1 },
  framework: { nom: "Frameworks", ordre: 2 },
  template: { nom: "Templates", ordre: 3 },
  atelier: { nom: "Interactive workshops", ordre: 4 },
  section: { nom: "Portal pages", ordre: 5 },
};

export const SITUATIONS: typeof FR.SITUATIONS = [
  /* ---------------------------------------------------------------- */
  {
    id: "rejoindre-le-pool",
    intitule: "I am joining the pool",
    commencer:
      "Follow the onboarding path in order, then read the Voxalis case in full: the whole portal builds on it.",
    etapes: [
      {
        titre: "First, follow the onboarding path",
        detail:
          "It sets out your first weeks: what to read, practise and validate before your first mission.",
        href: "/onboarding",
        lien: "Onboarding path",
      },
      {
        titre: "Next, understand the job and the pool's rules",
        detail:
          "The FDE role, the charter, what is expected of you at the client and how to handle tricky situations.",
        href: "/metier",
        lien: "The FDE role",
      },
      {
        titre: "Then read the running case from start to finish",
        detail:
          "A complete mission, from framing to measuring the value. Every example deliverable in the portal reuses its figures.",
        href: "/guides/cas-fil-rouge",
        lien: "Running case: Voxalis",
      },
      {
        titre: "Go through the 8-phase method",
        detail:
          "For each phase, remember its promise, its mandatory deliverables and its exit gate: this is the lens through which to read any mission.",
        href: "/methode",
        lien: "The AI-Native Journey",
      },
      {
        titre: "Finally, place yourself on the skills matrix",
        detail:
          "The self-assessment brings out the two or three skills to work on first; share it with your mentor.",
        href: "/competences",
        lien: "Skills matrix",
      },
    ],
    ressources: [
      {
        type: "guide",
        href: "/guides/posture-fde",
        titre: "The FDE stance",
        usage:
          "What sets an FDE apart from a seconded developer or a traditional consultant.",
      },
      {
        type: "framework",
        href: "/frameworks/faut-il-un-agent",
        titre: "Do you need an agent?",
        usage:
          "The first reflex to acquire: the lowest rung of the solution ladder that is enough.",
      },
      {
        type: "framework",
        href: "/frameworks/regle-10-20-70",
        titre: "The 10-20-70 rule",
        usage:
          "Why most of the value lies in people and processes.",
      },
      {
        type: "section",
        href: "/standards",
        titre: "Engineering standards",
        usage:
          "The level of rigour expected on code, evals and operations.",
      },
      {
        type: "section",
        href: "/savoir",
        titre: "Field knowledge",
        usage:
          "Patterns, anti-patterns and lessons learned: the mistakes others have already made.",
      },
      {
        type: "section",
        href: "/glossaire",
        titre: "Glossary",
        usage:
          "The pool's shared vocabulary, to use as is with the client.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "preparer-une-mission",
    intitule: "I am preparing a mission",
    commencer:
      "Open the preparation file as soon as the contract is signed: understand the client and request access before day one; the discovery questionnaire goes out when the charter is signed.",
    etapes: [
      {
        titre: "First, put together the preparation file",
        detail:
          "Business, stakes, past AI initiatives, security constraints, access and environments to obtain. Access requests go out this week: they are the number one cause of delay.",
        href: "/templates/dossier-preparation-mission",
        lien: "Mission preparation file",
      },
      {
        titre: "Next, prepare the discovery questionnaire",
        detail:
          "Volumes, metrics tracked, systems, contacts: what the client can provide in writing should not take up your diagnostic interviews. It goes to the process owner when the charter is signed, with a week to reply.",
        href: "/templates/questionnaire-decouverte",
        lien: "Discovery questionnaire",
      },
      {
        titre: "Then set out a first problem hypothesis",
        detail:
          "Reframe the request you received as a measurable business problem, even a provisional one. At Voxalis, “deploy a chatbot” became “halve the resolution time”.",
        href: "/frameworks/probleme-hypotheses",
        lien: "Problem and hypotheses",
      },
      {
        titre: "Finally, prepare the stakeholder map",
        detail:
          "Sponsor, process owner, IT department, security, HR: who decides, who can block, who will live with the result. Schedule the first meetings.",
        href: "/templates/carte-parties-prenantes",
        lien: "Stakeholder map",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/cadrer",
        titre: "Phase 0 — Frame",
        usage:
          "The activities, deliverables and criteria of gate G0 that you are preparing for.",
      },
      {
        type: "guide",
        href: "/guides/premiers-jours",
        titre: "Getting the first days right",
        usage:
          "What you must have secured by the end of the first week.",
      },
      {
        type: "guide",
        href: "/guides/dialoguer-avec-les-dirigeants",
        titre: "Talking to executives",
        usage: "Prepare the first conversation with the sponsor.",
      },
      {
        type: "framework",
        href: "/frameworks/cartographie-parties-prenantes",
        titre: "Stakeholder mapping",
        usage: "The method behind the map: power, interest, position.",
      },
      {
        type: "template",
        href: "/templates/plan-de-mission",
        titre: "Mission plan",
        usage:
          "Phases, gates, effort and client prerequisites to have approved at kick-off.",
      },
      {
        type: "section",
        href: "/savoir/sponsor-fantome",
        titre: "Anti-pattern: the phantom sponsor",
        usage:
          "The signals to spot during preparation, before they cost you the mission.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "demarrer-une-mission",
    intitule: "I am starting a mission",
    commencer:
      "In the first week, get the sponsor to approve, word for word, a quantified problem statement: everything else follows from it.",
    etapes: [
      {
        titre: "First, get the first days right",
        detail:
          "Meet the sponsor and the process owner, obtain access, go into the field. Whatever is not secured in week 1 costs double in week 4.",
        href: "/guides/premiers-jours",
        lien: "Getting the first days right",
      },
      {
        titre: "Next, set out the initial answer hypothesis",
        detail:
          "State the most likely answer with what you know, and the analysis that will settle it. At Voxalis, it was set out on day 3.",
        href: "/templates/arbre-hypotheses",
        lien: "Hypothesis tree",
      },
      {
        titre: "Then write the mission charter and get it signed",
        detail:
          "Problem, quantified ambition, scope, governance and two or three stop criteria. An unsigned charter is not a mandate.",
        href: "/templates/charte-de-mission",
        lien: "Mission charter",
      },
      {
        titre: "Set up the rituals and risk tracking",
        detail:
          "Steering committee, weekly update, daily ritual; open the log of risks, actions, issues and decisions on day one.",
        href: "/templates/registre-raid",
        lien: "RAID log",
      },
      {
        titre: "Finally, create the mission in the workspace",
        detail:
          "Activity tracking, decision log and value register; the templates are then pre-filled with the client's and the sponsor's names.",
        href: "/missions",
        lien: "My missions",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/cadrer",
        titre: "Phase 0 — Frame",
        usage:
          "The criteria of gate G0 “Clear mandate” and the stop conditions.",
      },
      {
        type: "framework",
        href: "/frameworks/probleme-hypotheses",
        titre: "Problem and hypotheses",
        usage: "Move from a request for a solution to a measurable problem.",
      },
      {
        type: "framework",
        href: "/frameworks/mece",
        titre: "MECE",
        usage: "Build a question tree with no gaps and no overlaps.",
      },
      {
        type: "framework",
        href: "/frameworks/registre-de-valeur",
        titre: "Value register",
        usage:
          "Open the first value line at framing, even if it is imprecise.",
      },
      {
        type: "template",
        href: "/templates/point-hebdo",
        titre: "Weekly update",
        usage: "The format of the meeting that avoids surprises at the steering committee.",
      },
      {
        type: "guide",
        href: "/guides/piloter-copil",
        titre: "Running a steering committee",
        usage: "Prepare the first committee and come out of it with decisions.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "realiser-un-diagnostic",
    intitule: "I am carrying out a diagnosis",
    commencer:
      "Launch the data extract, field observation and interviews in parallel: measured facts settle the hypotheses, interviews explain them.",
    etapes: [
      {
        titre: "First, prepare and conduct the interviews",
        detail:
          "One guide per interviewee, questions that bring out facts (“show me the last case”), a summary the same day.",
        href: "/guides/mener-entretiens",
        lien: "Conducting diagnostic interviews",
      },
      {
        titre: "Next, observe the real work",
        detail:
          "Two to three days in the field, stopwatch in hand: waits, re-keying, workarounds. At Voxalis, observation showed up to six applications open for a single case and personal resolution notes; the timestamps then put the share of waiting between tiers at 41%.",
        href: "/frameworks/observation-terrain",
        lien: "Field observation",
      },
      {
        titre: "Then describe and measure the current process",
        detail:
          "Steps, actors, tools, handoffs, volumes and times. Break the key metric down into its components before drawing conclusions.",
        href: "/templates/fiche-processus-existant",
        lien: "Current process sheet",
      },
      {
        titre: "Let the traces speak, then sort the value",
        detail:
          "When an application timestamps the cases, reconstruct the real paths, the waits and the rework loops. Then classify each step: value-adding, necessary, waste. At Voxalis, two thirds of the lead time was waste.",
        href: "/templates/diagnostic-flux-traces",
        lien: "Trace-based flow diagnosis",
      },
      {
        titre: "Get to the root causes",
        detail:
          "Separate symptoms from causes before proposing anything: a misidentified cause produces a use case that does not move the metric.",
        href: "/frameworks/analyse-causes-racines",
        lien: "Root cause analysis",
      },
      {
        titre: "Finally, measure AI-Native maturity",
        detail:
          "Seven dimensions scored with evidence, not impressions. The score guides the level of ambition and the prerequisites to address.",
        href: "/outils/maturite",
        lien: "Maturity diagnostic workshop",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/diagnostiquer",
        titre: "Phase 1 — Diagnose",
        usage: "The deliverables expected at gate G1 “Shared diagnosis”.",
      },
      {
        type: "template",
        href: "/templates/guide-entretien",
        titre: "Interview guide",
        usage: "The outline to adapt for each interviewee.",
      },
      {
        type: "template",
        href: "/templates/revue-donnees-si",
        titre: "Data and IT review",
        usage: "Systems, APIs, data quality and accessibility.",
      },
      {
        type: "framework",
        href: "/frameworks/approche-par-domaine",
        titre: "Domain-based approach",
        usage:
          "Diagnose an entire domain rather than a list of use cases.",
      },
      {
        type: "framework",
        href: "/frameworks/cartographie-processus",
        titre: "Process mapping",
        usage: "Represent the real flow and its waiting points.",
      },
      {
        type: "framework",
        href: "/frameworks/process-mining-dmaic",
        titre: "Process mining and augmented DMAIC",
        usage: "Reconstruct the real flow from event logs.",
      },
      {
        type: "framework",
        href: "/frameworks/value-stream-mapping",
        titre: "Value stream mapping",
        usage: "Decide what to remove before talking about agents.",
      },
      {
        type: "framework",
        href: "/frameworks/analyse-80-20",
        titre: "80/20 analysis",
        usage:
          "Spot the concentration: at Voxalis, 12 reasons accounted for 58% of incidents.",
      },
      {
        type: "framework",
        href: "/frameworks/decomposition-taches",
        titre: "Task decomposition",
        usage: "Prepare to score opportunities task by task.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "concevoir-une-solution",
    intitule: "I am designing an AI-Native solution",
    commencer:
      "Rebuild the process from the expected outcome before drawing a single agent, then choose for each task the lowest rung that is enough.",
    etapes: [
      {
        titre: "Before designing, give a verdict on each segment of the flow",
        detail:
          "Eliminate, re-engineer, automate or agentify: in that order, on measured facts. An agent placed on a broken flow absorbs its defects instead of making them disappear.",
        href: "/frameworks/eliminer-automatiser-agentifier",
        lien: "Decision grid",
      },
      {
        titre: "First, rethink the process from the outcome",
        detail:
          "Start from “a customer restored to service and kept informed”, not from the 9 existing steps. Voxalis's three lanes did not exist in the original organisation.",
        href: "/guides/repenser-un-processus",
        lien: "Rethinking a process",
      },
      {
        titre: "Next, split the work between humans and agents",
        detail:
          "For each task: who does it, who decides, who checks, at what autonomy level. Autonomy is set per tool and per situation.",
        href: "/templates/matrice-humain-agent",
        lien: "Human-agent matrix",
      },
      {
        titre: "Then check that an agent is needed",
        detail:
          "A rule, a model call or a workflow is often enough. The workshop settles it in a few questions and keeps a record of the reasoning.",
        href: "/outils/agent-ou-pas",
        lien: "Agent or not? workshop",
      },
      {
        titre: "Specify each agent",
        detail:
          "Mission, tools, read and write permissions, autonomy level, escalations, guardrails, evaluation criteria.",
        href: "/outils/agent-designer",
        lien: "Agent design workshop",
      },
      {
        titre: "Finally, write the evaluation plan before the code",
        detail:
          "Golden set annotated by business experts, adversarial cases, quantified pass thresholds. At Voxalis: 600 historical cases and 120 adversarial cases.",
        href: "/templates/plan-evaluation",
        lien: "Evaluation plan",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/reinventer",
        titre: "Phase 3 — Reinvent",
        usage:
          "Gate G3: a target validated by the business, not by the project team.",
      },
      {
        type: "phase",
        href: "/methode/concevoir",
        titre: "Phase 4 — Design",
        usage: "The design deliverables expected at gate G4.",
      },
      {
        type: "framework",
        href: "/frameworks/reinvention-zero-base",
        titre: "Zero-based reinvention",
        usage: "Rebuild instead of automating what exists.",
      },
      {
        type: "framework",
        href: "/frameworks/niveaux-autonomie",
        titre: "Autonomy levels L0 to L5",
        usage: "Set and justify the level of each action.",
      },
      {
        type: "framework",
        href: "/frameworks/topologies-multi-agents",
        titre: "Multi-agent topologies",
        usage:
          "Choose a topology only if several agents are justified.",
      },
      {
        type: "template",
        href: "/templates/dossier-architecture-multi-agents",
        titre: "Multi-agent architecture document",
        usage: "The document that the IT department and security approve.",
      },
      {
        type: "template",
        href: "/templates/checklist-securite-conformite",
        titre: "Security and compliance checklist",
        usage:
          "The requirements to build in from design, not at the end of the project.",
      },
      {
        type: "guide",
        href: "/guides/concevoir-un-agent",
        titre: "Designing an agent",
        usage: "The complete approach, from the mission to the tools.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "developper-et-industrialiser",
    intitule: "I am building and industrialising",
    commencer:
      "Build the golden set and an end-to-end vertical slice before widening: no prompt change without an eval that says whether it is better.",
    etapes: [
      {
        titre: "First, build the evals",
        detail:
          "Golden set, adversarial cases, automated evals rerun on every change. They are the agent's executable specification.",
        href: "/guides/construire-les-evals",
        lien: "Building the evals",
      },
      {
        titre: "Next, plan the sprints around a vertical slice",
        detail:
          "One reason handled end to end before adding a second. At Voxalis: “access synchronisation lost”, in 4 weeks.",
        href: "/templates/plan-de-sprint",
        lien: "Sprint plan",
      },
      {
        titre: "Then run the pilot in real conditions",
        detail:
          "Shadow mode first, then real actions on a restricted catalogue. Measure against the signed baseline, not against an impression.",
        href: "/guides/reussir-le-pilote",
        lien: "Running a successful pilot",
      },
      {
        titre: "Pass the go-live checklist",
        detail:
          "Monitoring, logging, incident management, permissions, rollback plan. Each item has a named owner on the client side.",
        href: "/templates/checklist-mise-en-production",
        lien: "Go-live checklist",
      },
      {
        titre: "Finally, write the operations runbook",
        detail:
          "What the operations team does when quality degrades, when a tool goes down, when a customer complains about an agent's action.",
        href: "/templates/runbook-agent",
        lien: "Agent runbook",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/construire",
        titre: "Phase 5 — Build",
        usage: "Gate G5 “Proof of value” and its criteria.",
      },
      {
        type: "phase",
        href: "/methode/industrialiser",
        titre: "Phase 6 — Industrialise",
        usage: "Gate G6 “Ready to scale”.",
      },
      {
        type: "framework",
        href: "/frameworks/eval-driven-development",
        titre: "Eval-driven development",
        usage:
          "Develop against evals, the way you develop against tests.",
      },
      {
        type: "framework",
        href: "/frameworks/agentops",
        titre: "AgentOps",
        usage:
          "Running agents in production: monitoring, incidents, changes.",
      },
      {
        type: "template",
        href: "/templates/checklist-llmops",
        titre: "LLMOps checklist",
        usage: "Versions, continuous evals, costs, observability.",
      },
      {
        type: "guide",
        href: "/guides/passer-en-production",
        titre: "Going live",
        usage: "The steps and the sign-offs required.",
      },
      {
        type: "section",
        href: "/standards",
        titre: "Engineering standards",
        usage:
          "The expected level on code, evals and operations.",
      },
      {
        type: "section",
        href: "/savoir/mode-fantome",
        titre: "Pattern: shadow mode",
        usage:
          "Compare the agent with humans on the real flow before its first action.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "preparer-une-restitution",
    intitule: "I am preparing a presentation of findings",
    commencer:
      "First write the conclusion in one sentence and the decision you need from the committee: every page of the deck must serve to justify them.",
    etapes: [
      {
        titre: "First, structure the message",
        detail:
          "Conclusion first, arguments grouped without overlap, then the facts. Situation, complication, question, answer.",
        href: "/frameworks/pyramide-scqa",
        lien: "Pyramid and SCQA",
      },
      {
        titre: "Next, tailor it to the audience",
        detail:
          "What the executive has to decide, what they fear, the figure they will remember. Test the message with the process owner before the committee.",
        href: "/guides/dialoguer-avec-les-dirigeants",
        lien: "Talking to executives",
      },
      {
        titre: "Then build the deck",
        detail:
          "A decision page up front, progress against plan, value against baseline, risks and the decisions requested.",
        href: "/templates/support-copil",
        lien: "Steering committee deck",
      },
      {
        titre: "Finally, prepare the meeting itself",
        detail:
          "Pre-meetings with the key members, a decision-oriented agenda, a record of decisions sent the same day.",
        href: "/guides/piloter-copil",
        lien: "Running a steering committee",
      },
    ],
    ressources: [
      {
        type: "framework",
        href: "/frameworks/communication-executive",
        titre: "Executive communication",
        usage:
          "Say what matters in two minutes and handle the follow-up question.",
      },
      {
        type: "framework",
        href: "/frameworks/mece",
        titre: "MECE",
        usage:
          "Check that the arguments do not overlap and leave no gaps.",
      },
      {
        type: "framework",
        href: "/frameworks/mesure-impact",
        titre: "Impact measurement",
        usage: "Present a result that finance can confirm.",
      },
      {
        type: "template",
        href: "/templates/tableau-de-bord-valeur",
        titre: "Value dashboard",
        usage: "Baseline, target and realised, with their measurement method.",
      },
      {
        type: "section",
        href: "/savoir/demo-trompeuse",
        titre: "Anti-pattern: the misleading demo",
        usage:
          "Do not show in the meeting what the system cannot sustain in production.",
      },
      {
        type: "section",
        href: "/savoir/valeur-declarative",
        titre: "Anti-pattern: declared value",
        usage:
          "Why a gain announced without a baseline weakens the whole presentation.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "transferer-la-solution",
    intitule: "I am handing the solution over to the client",
    commencer:
      "Open the handover plan as early as industrialisation: name who, on the client side, operates, evaluates and evolves each agent, and have them practise before you leave.",
    etapes: [
      {
        titre: "First, draw up the handover plan",
        detail:
          "For each skill (operate, evaluate, change a prompt, add a tool): a client owner, a date, evidence of mastery.",
        href: "/templates/plan-transfert",
        lien: "Handover plan",
      },
      {
        titre: "Next, bring the agent registry up to date",
        detail:
          "Each agent with its owner, autonomy level, tools, evals and date of last review.",
        href: "/templates/registre-agents",
        lien: "Agent registry",
      },
      {
        titre: "Then set up AI governance",
        detail:
          "A committee that decides on autonomy increases and new agents. At Voxalis, co-chaired by the business and the IT department, every month.",
        href: "/frameworks/gouvernance-ia",
        lien: "AI governance",
      },
      {
        titre: "Measure the realised value",
        detail:
          "Realised value against the signed baseline, with the measurement method; schedule the measurements at +3 and +6 months.",
        href: "/templates/tableau-de-bord-valeur",
        lien: "Value dashboard",
      },
      {
        titre: "Finally, close the mission and capitalise",
        detail:
          "Exit criteria met, remaining commitments, lessons learned shared with the pool.",
        href: "/templates/cloture-mission",
        lien: "Mission close-out",
      },
    ],
    ressources: [
      {
        type: "phase",
        href: "/methode/perenniser",
        titre: "Phase 7 — Sustain",
        usage:
          "Gate G7 “Client self-sufficient”: the real criterion for ending a mission.",
      },
      {
        type: "framework",
        href: "/frameworks/agentops",
        titre: "AgentOps",
        usage: "What the client team must be able to do on its own.",
      },
      {
        type: "framework",
        href: "/frameworks/pilotage-adoption",
        titre: "Managing adoption",
        usage: "The usage metrics to hand over with the solution.",
      },
      {
        type: "template",
        href: "/templates/runbook-agent",
        titre: "Agent runbook",
        usage: "The operating procedures handed to the client team.",
      },
      {
        type: "template",
        href: "/templates/rex-mission",
        titre: "Mission lessons learned",
        usage: "The internal review to produce before leaving the client.",
      },
      {
        type: "guide",
        href: "/guides/capitaliser",
        titre: "Capitalising",
        usage: "Turn the mission into knowledge the pool can reuse.",
      },
      {
        type: "section",
        href: "/savoir/dependance-fde",
        titre: "Anti-pattern: FDE dependency",
        usage: "The signs that a client will not be able to do without you.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "chercher-un-template",
    intitule: "I am looking for a template",
    commencer:
      "Start from the phase you are in: each phase page lists its deliverables, mandatory or not, with their template. Read the filled-in example before copying the blank one.",
    etapes: [
      {
        titre: "First, identify your phase",
        detail:
          "The method overview links to each phase, its deliverables and its templates.",
        href: "/methode",
        lien: "The AI-Native Journey",
      },
      {
        titre: "Next, search the library",
        detail:
          "Filter by phase, type or format. Cross-cutting templates (steering committee, weekly update, RAID) serve every phase.",
        href: "/templates",
        lien: "Template library",
      },
      {
        titre: "Then read the Voxalis example before filling in",
        detail:
          "Each template contains a fully filled-in example: it shows the expected standard. The agent sheet is the reference page.",
        href: "/templates/fiche-agent",
        lien: "Agent sheet (reference example)",
      },
      {
        titre: "Finally, activate your mission",
        detail:
          "With an active mission, the templates are pre-filled (client, sponsor, domain, date) and workshop results are saved to it.",
        href: "/missions",
        lien: "My missions",
      },
    ],
    ressources: [
      {
        type: "template",
        href: "/templates/charte-de-mission",
        titre: "Mission charter",
        usage: "The first mandatory deliverable of any mission.",
      },
      {
        type: "template",
        href: "/templates/business-case",
        titre: "Business case",
        usage: "The figures that finance approves at gate G2.",
      },
      {
        type: "template",
        href: "/templates/support-copil",
        titre: "Steering committee deck",
        usage: "Cross-cutting: every steering committee.",
      },
      {
        type: "template",
        href: "/templates/point-hebdo",
        titre: "Weekly update",
        usage: "Cross-cutting: tracking each week.",
      },
      {
        type: "template",
        href: "/templates/registre-raid",
        titre: "RAID log",
        usage: "Cross-cutting: risks, actions, issues, decisions.",
      },
      {
        type: "section",
        href: "/outils",
        titre: "Interactive workshops",
        usage:
          "When a deliverable is better built in a workshop than from a blank page.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "rencontrer-une-difficulte",
    intitule: "I have run into a difficulty",
    commencer:
      "Name the symptom in writing and compare it with the anti-patterns: most missions in difficulty repeat a known failure, which has a known way out.",
    etapes: [
      {
        titre: "First, diagnose the mission",
        detail:
          "Value, sponsor, adoption, technology: where is it slipping? The guide suggests an order of treatment and wording for raising it with the client.",
        href: "/guides/redresser-mission",
        lien: "Turning a mission around",
      },
      {
        titre: "Next, look for the matching anti-pattern",
        detail:
          "Each card describes the symptoms, the causes and the way out. If your case is not there, it deserves a card.",
        href: "/savoir",
        lien: "Field knowledge",
      },
      {
        titre: "Then deal with resistance if it is the cause",
        detail:
          "Distinguish legitimate concern from opposition, and respond to each differently.",
        href: "/guides/gerer-resistances",
        lien: "Handling resistance",
      },
      {
        titre: "Look at the job's tricky situations",
        detail:
          "Out-of-scope request, conflict with the client, pressure on a figure, ethical issue: how to handle it and when to raise the alarm.",
        href: "/metier",
        lien: "The FDE role",
      },
      {
        titre: "Finally, log and escalate",
        detail:
          "Log the risk with an owner and a due date; if it threatens a stop criterion, take it to the sponsor before the next steering committee.",
        href: "/templates/registre-raid",
        lien: "RAID log",
      },
    ],
    ressources: [
      {
        type: "guide",
        href: "/guides/posture-fde",
        titre: "The FDE stance",
        usage: "Tell the client hard truths without losing their trust.",
      },
      {
        type: "guide",
        href: "/guides/piloter-copil",
        titre: "Running a steering committee",
        usage: "Put a difficult decision on the agenda.",
      },
      {
        type: "framework",
        href: "/frameworks/analyse-causes-racines",
        titre: "Root cause analysis",
        usage: "Do not treat the symptom instead of the cause.",
      },
      {
        type: "framework",
        href: "/frameworks/modele-influence",
        titre: "Influence model",
        usage: "Four levers to change a behaviour.",
      },
      {
        type: "section",
        href: "/savoir/sponsor-fantome",
        titre: "Anti-pattern: the phantom sponsor",
        usage: "The sponsor no longer shows up and no longer decides.",
      },
      {
        type: "section",
        href: "/savoir/poc-purgatoire",
        titre: "Anti-pattern: POC purgatory",
        usage: "The prototype works but does not move towards production.",
      },
      {
        type: "section",
        href: "/savoir/humain-oublie",
        titre: "Anti-pattern: the forgotten human",
        usage: "The solution works and nobody uses it.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "partager-un-retour-d-experience",
    intitule: "I am sharing lessons learned",
    commencer:
      "Open the contribution assistant: it enforces the structure and the anonymisation checklist, and produces the file ready for the pull request.",
    etapes: [
      {
        titre: "First, choose what is worth sharing",
        detail:
          "A decision that changed the course of the mission, an avoidable mistake, a practice that worked twice: not a full narrative.",
        href: "/guides/capitaliser",
        lien: "Capitalising",
      },
      {
        titre: "Next, write the card with the assistant",
        detail:
          "Lessons learned, pattern or anti-pattern: each section has its instructions. The active mission's log can pre-fill lessons learned.",
        href: "/savoir/contribuer",
        lien: "Contribution assistant",
      },
      {
        titre: "Then compare with published lessons learned",
        detail:
          "Level of detail and tone: the Voxalis lessons learned; anonymisation: the insurance lessons learned, written with no identifying names or figures.",
        href: "/savoir/rex-voxalis-sav-augmente",
        lien: "Lessons learned: Augmented Support",
      },
      {
        titre: "Finally, propose the card through a pull request",
        detail:
          "Put the file in content/savoir, validate with npm run content, open the pull request and ask a peer to review it.",
        href: "/savoir/contribuer",
        lien: "Step-by-step procedure",
      },
    ],
    ressources: [
      {
        type: "section",
        href: "/savoir/rex-exemple-assurance-sinistres",
        titre: "Lessons learned: claims management at an insurer",
        usage: "The anonymisation model: lessons learned written with no identifying names or figures, on a mission that was redirected.",
      },
      {
        type: "phase",
        href: "/methode/perenniser",
        titre: "Phase 7 — Sustain",
        usage:
          "Capitalising is part of gate G7, not an optional post-mission extra.",
      },
      {
        type: "template",
        href: "/templates/rex-mission",
        titre: "Mission lessons learned",
        usage:
          "The full internal review, of which the field knowledge card is an anonymised extract.",
      },
      {
        type: "template",
        href: "/templates/cloture-mission",
        titre: "Mission close-out",
        usage: "The natural moment to write the card.",
      },
      {
        type: "section",
        href: "/savoir",
        titre: "Field knowledge",
        usage:
          "Check that a similar card does not already exist, and add to it instead.",
      },
      {
        type: "section",
        href: "/missions",
        titre: "My missions",
        usage:
          "The decision and learning log, the raw material for lessons learned.",
      },
    ],
  },
];
