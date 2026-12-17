/**
 * English version of src/data/phases.ts: same exports, same identifiers, translated text.
 * The AI-Native Journey: the backbone of the portal. Each phase says what to do, with what,
 * what to produce, and on what conditions we move on or stop.
 */
import type * as FR from "../phases";
import type { Phase, PhaseId } from "../types";

export const phases: typeof FR.phases = [
  /* ---------------------------------------------------------------- */
  {
    id: "cadrer",
    numero: 0,
    nom: "Frame",
    promesse: "Pose the right problem",
    temps: "Strategy",
    duree: "1 to 2 weeks",
    resume:
      "The request arrives as a solution: a chatbot, an agent, a platform. Framing turns it into a quantified business problem, with a sponsor who makes the calls, a manageable scope and a first answer hypothesis to test.",
    objectifs: [
      "Restate the request as a business problem whose resolution can be measured.",
      "Secure a sponsor who decides, a process owner who commits, and the access required.",
      "Pose an initial answer hypothesis and the analysis plan that will confirm or refute it.",
      "Set the ambition, scope, governance and stop criteria.",
    ],
    questions: [
      "What business outcome does the sponsor want to change, by how much and by when?",
      "What happens if we do nothing? Who suffers, and what does it cost?",
      "Who really decides, who can block, who will live with the result?",
      "What has already been tried, and why was it not enough?",
      "Under what conditions should the mission be stopped?",
    ],
    activites: [
      {
        id: "cadrer-0",
        titre: "Prepare the mission before day one",
        description:
          "Before arriving at the client: understand their business, their stakes and their past AI initiatives; obtain the access, environments and authorised test data; know the security and compliance constraints; prepare the discovery questionnaire, sent to the process owner when the charter is signed. An FDE who waits two weeks for access has eroded the sponsor's trust before even starting.",
        resultat: "A complete preparation file and working access on day one.",
        templates: ["dossier-preparation-mission"],
        guides: ["premiers-jours"],
      },
      {
        id: "cadrer-1",
        titre: "Restate the request as a problem",
        description:
          "Question the sponsor on the expected outcome, not on the requested solution. Write a one-sentence problem statement: one indicator, one magnitude, one deadline, the constraints. Have it approved word for word.",
        resultat: "A problem statement signed off by the sponsor.",
        frameworks: ["probleme-hypotheses", "mece"],
        guides: ["premiers-jours", "posture-fde"],
      },
      {
        id: "cadrer-2",
        titre: "Pose the initial answer hypothesis",
        description:
          "Build the issue tree and, in the first week, state the most likely answer given what we know. For each hypothesis, list the analysis that will settle it. A wrong hypothesis posed early saves more time than no hypothesis at all.",
        resultat: "A hypothesis tree and an analysis plan.",
        frameworks: ["probleme-hypotheses"],
        templates: ["arbre-hypotheses"],
      },
      {
        id: "cadrer-3",
        titre: "Map the stakeholders",
        description:
          "Identify the sponsor, process owner, CIO, security, legal, HR, frontline managers and employee representatives. For each: what they gain, what they fear, their power to block. Plan the first conversations.",
        resultat: "A stakeholder map and an engagement plan.",
        frameworks: ["cartographie-parties-prenantes"],
        templates: ["carte-parties-prenantes"],
      },
      {
        id: "cadrer-4",
        titre: "Set the ambition and the value hypothesis",
        description:
          "Estimate the order of magnitude of the target value from known volumes and costs. Open the value register with this first line, however imprecise: it will be refined, never replaced by a statement.",
        resultat: "A quantified ambition and the first line of the value register.",
        frameworks: ["arbre-de-valeur", "registre-de-valeur", "regle-10-20-70"],
      },
      {
        id: "cadrer-5",
        titre: "Define the scope and the stop criteria",
        description:
          "Write down what is in the mission and what is not. Agree with the sponsor on two or three signals that would lead to stopping or redirecting: no usable data, value below a threshold, the business unavailable.",
        resultat: "A written scope and stop criteria.",
        frameworks: ["architecture-processus"],
        templates: ["charte-de-mission"],
      },
      {
        id: "cadrer-6",
        titre: "Set up governance and rituals",
        description:
          "Form the joint team, secure secondments on the client side, schedule the steering committee, the weekly check-in and the daily ritual. Request access to data, tools and the field now: it is the first cause of delay.",
        resultat: "A signed mission charter and a shared mission plan.",
        templates: ["charte-de-mission", "plan-de-mission", "registre-raid", "questionnaire-decouverte"],
        guides: ["piloter-copil"],
      },
    ],
    livrables: [
      {
        template: "charte-de-mission",
        titre: "Mission charter",
        description: "Problem, ambition, scope, governance, stop criteria.",
        obligatoire: true,
      },
      {
        template: "arbre-hypotheses",
        titre: "Hypothesis tree and analysis plan",
        description: "The initial answer hypothesis and what will settle it.",
        obligatoire: true,
      },
      {
        template: "carte-parties-prenantes",
        titre: "Stakeholder map",
        description: "Positions, expectations, fears and engagement strategy.",
        obligatoire: true,
      },
      {
        template: "plan-de-mission",
        titre: "Mission plan",
        description: "Phases, gates, workload, rituals and client prerequisites.",
        obligatoire: false,
      },
      {
        template: "dossier-preparation-mission",
        titre: "Mission preparation file",
        description: "Context, access, environments, security constraints before day one.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G0",
      nom: "Clear mandate",
      question: "Do we know which problem we are solving, for whom, and what success looks like?",
      criteres: [
        "The problem statement is approved by the sponsor and measurable.",
        "A sponsor and a process owner are named and available.",
        "The value hypothesis is quantified as an order of magnitude.",
        "The scope and the stop criteria are written down.",
        "Access to data, tools and the field is obtained or scheduled.",
        "The scope is placed in the process architecture, from macro-process to activity, with its interfaces.",
      ],
      arret: [
        "The sponsor cannot name the indicator they want to move.",
        "Nobody on the business side is seconded to work with the team.",
        "The mission is an order for a demo with no intention of go-live.",
      ],
    },
    fils: {
      valeur: "Open the value register with a first quantified hypothesis and its owner.",
      confiance:
        "Identify the security, legal and data protection contacts, and the known constraints.",
      adoption:
        "Spot the populations whose work will change and the change relays (managers, employee representatives).",
    },
    roles: [
      { role: "Lead FDE", contribution: "Leads the restatement with the sponsor, owns the charter." },
      { role: "Sponsor", contribution: "Approves the problem, the ambition and the stop criteria." },
      {
        role: "Process owner",
        contribution: "Opens up the field, seconds the business experts.",
      },
      { role: "IT and security", contribution: "Grant access and set the constraints." },
    ],
    pieges: [
      {
        titre: "Taking the solution as the starting point",
        parade:
          "Ask “to achieve what?” until you reach a business indicator. Restate it in writing.",
      },
      {
        titre: "A scope too broad to prove anything",
        parade: "Pick one domain, one segment, one flow. Widen on evidence.",
      },
      {
        titre: "A sponsor who signs but does not decide",
        parade:
          "Test their availability in the first week with a real decision to make.",
      },
      {
        titre: "Putting off the question of access",
        parade: "List the access required on day 2 and track it as a major risk.",
      },
    ],
    conseils: [
      "Spend at least half a day in the field before signing the charter.",
      "Present the initial answer hypothesis as a hypothesis, with what would bring it down.",
      "Write the stop criteria while everyone is still in a good mood.",
    ],
    savoir: ["sponsor-fantome", "techno-d-abord", "binome-metier-fde"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "diagnostiquer",
    numero: 1,
    nom: "Diagnose",
    promesse: "Understand the business and measure the starting point",
    temps: "Strategy",
    duree: "3 to 4 weeks",
    resume:
      "Before proposing anything, understand how the work is really done, where time and quality are lost, and what the client has to change with: data, systems, skills, governance. The diagnosis produces the quantified baseline against which all value will be measured.",
    objectifs: [
      "Understand the strategy, economics and pain points of the domain.",
      "Measure the real process: volumes, lead times, costs, quality, variants.",
      "Assess the client's AI-Native maturity and the readiness of their data and IT systems.",
      "Establish the quantified baseline and confirm or refute the framing hypotheses.",
    ],
    questions: [
      "Where does the time really go: processing, waiting, rework?",
      "What share of cases is repetitive and documented, and what share requires judgement?",
      "Does the required data exist, is it reliable and accessible?",
      "What did previous AI initiatives deliver, and why?",
      "Who, in the field, knows the real work best?",
    ],
    activites: [
      {
        id: "diagnostiquer-1",
        titre: "Conduct the interviews",
        description:
          "Fifteen to twenty-five interviews: leadership, business, field, IT, data, security, HR. Look for facts and examples, not opinions. Summarise each interview within the hour and keep a log of findings.",
        resultat: "Substantiated, triangulated findings.",
        templates: ["guide-entretien"],
        guides: ["mener-entretiens"],
      },
      {
        id: "diagnostiquer-2",
        titre: "Observe and map the real process",
        description:
          "Spend time alongside the people who do the work. Map the steps, handoffs, tools and exceptions. Separate processing time from waiting time: that is almost always where the value lies.",
        resultat: "One sheet per process, with measured volumes and lead times.",
        frameworks: ["observation-terrain", "cartographie-processus", "value-stream-mapping", "decomposition-taches"],
        templates: ["fiche-processus-existant"],
        outils: ["redesign-processus"],
      },
      {
        id: "diagnostiquer-3",
        titre: "Analyse the operational data",
        description:
          "Work through twelve months of history: distribution of reasons, lead times, reopenings, volume concentration. Check the figures quoted in interviews. Identify the repetitive, documented share of the flow. When an application timestamps state changes, reconstruct the real journeys, the waits and the rework loops.",
        resultat: "The quantified breakdown of lead times and costs.",
        frameworks: ["process-mining-dmaic", "analyse-80-20", "analyse-causes-racines", "arbre-de-valeur"],
        templates: ["diagnostic-flux-traces"],
        guides: ["socle-transformation-metier"],
      },
      {
        id: "diagnostiquer-4",
        titre: "Assess AI-Native maturity",
        description:
          "Score the client on seven dimensions, with evidence. The profile matters more than the average: the weakest dimension sets the pace of the transformation.",
        resultat: "A maturity profile and the gaps to the ambition.",
        frameworks: ["maturite-ai-native", "rewired-six-capacites"],
        templates: ["diagnostic-maturite"],
        outils: ["maturite"],
      },
      {
        id: "diagnostiquer-5",
        titre: "Review the data and IT systems",
        description:
          "Inventory the sources, their quality, freshness and access rights. Map the applications and their interfaces. Give a verdict per need: ready, to be prepared, blocking.",
        resultat: "A readiness review and a remediation plan.",
        frameworks: ["memoire-connaissance", "architecture-reference", "fil-numerique"],
        templates: ["revue-donnees-si"],
      },
      {
        id: "diagnostiquer-6",
        titre: "Establish the baseline and report back",
        description:
          "Set the starting value of each indicator, its source and its calculation method, and have it approved by finance. Present the diagnosis, stating what confirms and what contradicts the framing hypotheses.",
        resultat: "A signed baseline and a diagnosis shared at the steering committee.",
        frameworks: ["mesure-impact", "pyramide-scqa"],
        templates: ["support-copil"],
      },
    ],
    livrables: [
      {
        template: "diagnostic-maturite",
        titre: "Maturity diagnosis summary",
        description: "Profile on seven dimensions, evidence and recommendations.",
        obligatoire: true,
      },
      {
        template: "fiche-processus-existant",
        titre: "As-is process sheets",
        description: "Measured steps, lead times, volumes, pain points and exceptions.",
        obligatoire: true,
      },
      {
        template: "revue-donnees-si",
        titre: "Data and IT readiness review",
        description: "Sources, interfaces, constraints and a verdict per need.",
        obligatoire: true,
      },
      {
        template: "diagnostic-flux-traces",
        titre: "Trace-based flow diagnosis",
        description: "Real journeys, waits, rework loops, value sorting and a verdict per segment.",
        obligatoire: false,
      },
      {
        template: "guide-entretien",
        titre: "Interview summaries",
        description: "Findings, verbatims and facts per interviewee.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G1",
      nom: "Shared diagnosis",
      question: "Does the client recognise their starting point, with figures to back it up?",
      criteres: [
        "The baseline of each key indicator is measured and approved by finance.",
        "The causes of the gaps are identified and quantified.",
        "The maturity profile is shared and not disputed.",
        "The blocking issues on data and IT systems are known and quantified.",
        "The framing hypotheses are confirmed, amended or dropped.",
        "The real journeys, waits and rework loops are quantified from the traces, where they exist.",
        "Every process step is classified: value-adding, necessary non-value-adding, or waste.",
      ],
      arret: [
        "The required data does not exist or will not be accessible within the mission timeframe.",
        "The measured potential value is far below the framing ambition.",
        "The field is not accessible and the real work remains unknown.",
      ],
    },
    fils: {
      valeur: "Measure the baseline of each indicator and have finance sign it off.",
      confiance:
        "List the sensitive data, the regulatory obligations and the applicable security rules.",
      adoption:
        "Listen to the field: pain points, fears, ideas. Spot the future change relays.",
    },
    roles: [
      { role: "Strategy FDE", contribution: "Conducts the interviews and the value analysis." },
      { role: "Engineering FDE", contribution: "Analyses the data, IT systems and interfaces." },
      {
        role: "Seconded business experts",
        contribution: "Explain the real work and validate the findings.",
      },
      { role: "Management control", contribution: "Validates the baseline figures." },
    ],
    pieges: [
      {
        titre: "Believing the procedure rather than the practice",
        parade: "Observe the work. Ask “show me the last case you handled”.",
      },
      {
        titre: "An exhaustive diagnosis with no hierarchy",
        parade: "Three messages at most, each quantified, linked to the framing problem.",
      },
      {
        titre: "A vague baseline",
        parade:
          "For each indicator: value, period, source, formula. Get it signed before going further.",
      },
      {
        titre: "Underestimating the state of the data",
        parade: "Open the data yourself from the second week. Do not trust the schemas.",
      },
    ],
    conseils: [
      "Summarise each interview within the hour: by the next day, half of it is lost.",
      "Look for the lead-time breakdown before any other analysis.",
      "Show the first findings to the field before showing them to the steering committee.",
    ],
    savoir: ["valeur-declarative", "golden-set-jour-1"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "cibler",
    numero: 2,
    nom: "Target",
    promesse: "Choose where to create value",
    temps: "Strategy",
    duree: "2 to 3 weeks",
    resume:
      "Surface the opportunities, then eliminate most of them. The result is not a long list of use cases but a small number of coherent bets on one domain, each with its value, feasibility, solution level and business case.",
    objectifs: [
      "Identify opportunities from the business's pain points and decisions.",
      "Score them on value and feasibility against explicit criteria.",
      "Build a balanced portfolio and a roadmap in waves.",
      "Have the business case decided by the sponsor and finance.",
    ],
    questions: [
      "Which opportunities reinforce one another on the same flow?",
      "For each one, what is the lowest rung of the solution ladder that is enough?",
      "What share of the potential gain will really be captured, and how?",
      "What must be proven first for the rest to become credible?",
      "What do we explicitly agree not to do?",
    ],
    activites: [
      {
        id: "cibler-1",
        titre: "Surface the opportunities",
        description:
          "Run one or two workshops with the business, starting from the pain points measured in the diagnosis and from the sector's use case library. Aim for quantity, then group by flow.",
        resultat: "A long list of use cases, each described on one page.",
        frameworks: ["approche-par-domaine", "chaine-de-valeur", "deploy-reshape-invent"],
        templates: ["atelier-ideation", "carte-opportunites", "canevas-cas-usage"],
        guides: ["animer-atelier-ideation"],
      },
      {
        id: "cibler-2",
        titre: "Qualify the solution level",
        description:
          "First give a verdict per segment of the flow: eliminate, re-engineer, automate or agentify. Then, for each use case, determine whether it calls for a rule, a model call, a workflow, an agent or a multi-agent system. This decision drives cost, lead time and risk.",
        resultat: "A justified solution rung per use case.",
        frameworks: ["eliminer-automatiser-agentifier", "faut-il-un-agent", "patterns-agentiques"],
        outils: ["agent-ou-pas"],
      },
      {
        id: "cibler-3",
        titre: "Quantify the value",
        description:
          "Volume, unit gain, capture rate: quantify each use case as a range, using the diagnosis baseline. Distinguish the potential gain from the captured gain, and say through which mechanism it will be captured.",
        resultat: "A quantified, sourced value per use case.",
        frameworks: ["arbre-de-valeur", "business-case-tco"],
        guides: ["chiffrer-la-valeur"],
        outils: ["business-case"],
      },
      {
        id: "cibler-4",
        titre: "Score and prioritise",
        description:
          "Score value and feasibility against weighted criteria, in session with the business and IT. Place the cases on the matrix, decide, and write down the reason for every case dropped or deferred.",
        resultat: "A prioritised, argued portfolio.",
        frameworks: ["matrice-valeur-faisabilite", "portefeuille-horizons"],
        templates: ["portefeuille-priorise"],
        outils: ["priorisation"],
      },
      {
        id: "cibler-5",
        titre: "Qualify risk and compliance",
        description:
          "For the selected cases, qualify the regulatory risk level, the personal data involved and the social impact. A high-risk use case is not excluded, but its cost and lead time change.",
        resultat: "A risk qualification per selected case.",
        frameworks: ["eu-ai-act", "ia-responsable"],
      },
      {
        id: "cibler-6",
        titre: "Build the roadmap and the business case",
        description:
          "Sequence in waves according to dependencies and capacity. Consolidate benefits and costs over three years, with three scenarios. Have finance approve the assumptions before the steering committee.",
        resultat: "A decided roadmap and business case.",
        frameworks: ["business-case-tco", "portefeuille-horizons", "communication-executive"],
        templates: ["business-case", "portefeuille-priorise", "support-copil"],
        guides: ["piloter-copil"],
      },
    ],
    livrables: [
      {
        template: "portefeuille-priorise",
        titre: "Prioritised portfolio and roadmap",
        description: "Scored cases, reasoned decisions, waves and dependencies.",
        obligatoire: true,
      },
      {
        template: "business-case",
        titre: "Business case",
        description: "Benefits, costs, scenarios and measurement arrangements.",
        obligatoire: true,
      },
      {
        template: "canevas-cas-usage",
        titre: "Selected use case sheets",
        description: "One page per case: problem, solution, value, risks.",
        obligatoire: true,
      },
      {
        template: "atelier-ideation",
        titre: "Ideation workshop report",
        description: "Workshop output and long list.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G2",
      nom: "Bets decided",
      question: "Is the sponsor committing resources to a small number of clear bets?",
      criteres: [
        "The portfolio fits within one domain and has fewer than seven selected use cases.",
        "Each selected case has a quantified value, a baseline and a business owner.",
        "The solution level of each case is justified.",
        "The business case is approved by finance, including the prudent scenario.",
        "Dropped cases are dropped explicitly, with their reason.",
        "Each segment of the flow has a fact-based verdict: eliminate, re-engineer, automate or agentify.",
      ],
      arret: [
        "No use case exceeds the value threshold agreed at framing.",
        "The high-value cases all depend on unavailable data.",
        "The sponsor refuses to decide and wants to launch everything.",
      ],
    },
    fils: {
      valeur:
        "Each selected case enters the value register with a baseline, target, measurement method and owner.",
      confiance: "Qualify the regulatory risk and the personal data of each selected case.",
      adoption:
        "Involve the business in the scoring: a portfolio scored without them will not be carried by them.",
    },
    roles: [
      { role: "Strategy FDE", contribution: "Runs the workshops, quantifies, builds the business case." },
      { role: "Engineering FDE", contribution: "Assesses feasibility and the solution level." },
      { role: "Process owner", contribution: "Scores the value, carries the selected cases." },
      { role: "Finance department", contribution: "Approves the assumptions and the capture rate." },
    ],
    pieges: [
      {
        titre: "Spreading too thin",
        parade: "Impose one domain. Refuse orphan use cases, however attractive.",
      },
      {
        titre: "Time savings counted as cost savings",
        parade: "Apply a capture rate and name the mechanism: departures not replaced, outsourcing, volume absorbed.",
      },
      {
        titre: "Scoring feasibility without opening the data",
        parade: "The feasibility score rests on the data and IT review, not on intuition.",
      },
      {
        titre: "Choosing the agent for the demo effect",
        parade: "Require the justification of the rung, and the expected result of the rung below.",
      },
    ],
    conseils: [
      "Put a quick win in the first wave: it buys patience for the rest.",
      "Present the dropped cases with as much care as the selected ones.",
      "Have finance approve the business case before the steering committee, never during it.",
    ],
    savoir: ["lighthouse-d-abord", "agent-partout", "valeur-declarative"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "reinventer",
    numero: 3,
    nom: "Reinvent",
    promesse: "Rebuild the process and the organisation around agents",
    temps: "Design",
    duree: "3 to 4 weeks",
    resume:
      "This is the phase that sets an AI-Native transformation apart from an automation project. We do not ask which steps to hand to an agent: we start again from the expected outcome and rebuild the flow, the split between humans and agents, the roles and the governance.",
    objectifs: [
      "Design the target process from the outcome, without inheriting the constraints of the current one.",
      "Split the work between humans and agents, with an autonomy level per activity.",
      "Define the target operating model: roles, skills, governance.",
      "Have the target validated by those who will run it.",
    ],
    questions: [
      "What outcome does the end customer expect, and what is strictly needed to produce it?",
      "Which steps exist only because a human had to pass on, check or wait?",
      "Where is human judgement irreplaceable, and where is it merely habitual?",
      "Who is accountable for the outcome when an agent did the work?",
      "What happens to the people whose work changes?",
    ],
    activites: [
      {
        id: "reinventer-1",
        titre: "Start again from the outcome",
        description:
          "State the process outcome from the beneficiary's point of view. List what is strictly necessary to produce it. Everything else is a candidate for removal.",
        resultat: "A target outcome and design principles.",
        frameworks: ["reinvention-zero-base"],
        guides: ["repenser-un-processus"],
      },
      {
        id: "reinventer-2",
        titre: "Rebuild the flow",
        description:
          "Draw the target flow: event-triggered, parallel processing, lanes differentiated by risk and complexity, humans placed on decisions and exceptions. Compare it step by step with the current process.",
        resultat: "A target process with its lanes and indicators.",
        frameworks: ["reinvention-zero-base", "bpmn-agentique", "design-sprint", "decomposition-taches"],
        templates: ["processus-cible-ai-native", "fiche-conception-processus-agentique"],
        outils: ["redesign-processus"],
      },
      {
        id: "reinventer-3",
        titre: "Split work between humans and agents",
        description:
          "For each activity of the target flow: who performs it, who is accountable for the outcome, what autonomy level, what escalation conditions, what control. Accountability always stays with a named human.",
        resultat: "A human-agent allocation matrix.",
        frameworks: ["niveaux-autonomie", "raci-augmente", "collaboration-humain-agent"],
        templates: ["matrice-humain-agent"],
      },
      {
        id: "reinventer-4",
        titre: "Design the target operating model",
        description:
          "Define the new roles (supervisor, agent owner, agent operations), the skills, the headcount and its trajectory, the governance. Address the employment question explicitly with HR.",
        resultat: "A target operating model and its trajectory.",
        frameworks: ["modele-operationnel-cible", "gouvernance-ia", "gouvernance-processus"],
        templates: ["modele-operationnel-cible"],
      },
      {
        id: "reinventer-5",
        titre: "Test the target with the field",
        description:
          "Walk the target flow through twenty to thirty real cases with the people who handled them. Look for the cases where the target fails. Correct before designing anything.",
        resultat: "An amended target and documented exceptions.",
        guides: ["gerer-resistances"],
      },
      {
        id: "reinventer-6",
        titre: "Prepare the teams' engagement",
        description:
          "Analyse the impact per population, identify likely resistance, set the social commitments with management and employee representatives. Launch the network of change relays.",
        resultat: "An impact analysis and the first commitments.",
        frameworks: ["adkar", "kotter-8-etapes", "modele-influence"],
        templates: ["plan-conduite-changement"],
      },
    ],
    livrables: [
      {
        template: "processus-cible-ai-native",
        titre: "AI-Native target process",
        description: "Flow, lanes, steps, before-and-after comparison, indicators.",
        obligatoire: true,
      },
      {
        template: "matrice-humain-agent",
        titre: "Human-agent allocation matrix",
        description: "Execution, accountability, autonomy and escalation per activity.",
        obligatoire: true,
      },
      {
        template: "modele-operationnel-cible",
        titre: "Target operating model",
        description: "Roles, skills, governance and trajectory.",
        obligatoire: true,
      },
      {
        template: "fiche-conception-processus-agentique",
        titre: "Agentic Process Design Cards",
        description: "Per segment to build: acceptance criteria, flow, classified rules, decision rights, data.",
        obligatoire: true,
      },
    ],
    jalon: {
      code: "G3",
      nom: "Target validated by the business",
      question: "Do those who will run the target process recognise it as their own?",
      criteres: [
        "The target process has been walked through real cases with the field.",
        "Each activity has a performer, an accountable human and an autonomy level.",
        "The target indicators are linked to the business case.",
        "The social commitments are set with HR and management.",
        "The process owner presents the target to the steering committee.",
        "Each business rule in the target is classified: guardrail in the code, judgement entrusted to an agent, or human decision.",
        "Each target indicator has a measurable acceptance criterion, co-signed by Design and Build.",
      ],
      arret: [
        "The target is merely an automated version of the current process: same steps, same handoffs.",
        "The business rejects the proposed split and no compromise preserves the value.",
        "The social impact has no acceptable answer.",
      ],
    },
    fils: {
      valeur: "Check that the target process indicators add up to the business case.",
      confiance:
        "Set the autonomy level per activity according to reversibility and the cost of an error.",
      adoption:
        "Co-design with the field, define the new roles, set the social commitments.",
    },
    roles: [
      { role: "Strategy FDE", contribution: "Leads the rebuilding of the process." },
      { role: "Process owner", contribution: "Makes the calls and carries the target." },
      { role: "Business and field experts", contribution: "Test the target on real cases." },
      { role: "HR", contribution: "Defines the roles, the trajectory and the commitments." },
    ],
    pieges: [
      {
        titre: "Automating the current process",
        parade: "Count the handoffs before and after. If they have not decreased, start again.",
      },
      {
        titre: "Designing in a meeting room, without the field",
        parade: "Walk the target through real cases with the people who handled them.",
      },
      {
        titre: "Leaving the employment question unanswered",
        parade: "Address it early with HR. Silence is always read in the worst light.",
      },
      {
        titre: "Autonomy set across the board",
        parade: "Set it activity by activity, according to risk, with conditions for widening it.",
      },
    ],
    conseils: [
      "Start with the simplest, highest-volume lane.",
      "Name the new role: a name gives a perspective.",
      "Keep a fully human lane for what we do not yet know how to handle.",
    ],
    savoir: ["automatiser-l-existant", "humain-oublie", "autonomie-progressive"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "concevoir",
    numero: 4,
    nom: "Design",
    promesse: "Specify the agents and the system",
    temps: "Design",
    duree: "3 to 4 weeks",
    resume:
      "Turn the target process into a system we know how to build, evaluate, secure and operate. We design the tools and the evaluations before the prompts, and we split into several agents only when one is not enough.",
    objectifs: [
      "Specify each agent: mission, scope, tools, autonomy, guardrails.",
      "Settle the system architecture and its structural decisions.",
      "Build the evaluation plan and the golden set with the business experts.",
      "Analyse the risks and have the access rights approved by security.",
    ],
    questions: [
      "Is a single agent enough? What would prove otherwise?",
      "Which tools does the agent need, and which of them write?",
      "How will we know, objectively, that the agent is doing its job well?",
      "What happens when a tool is unavailable, an input is malicious, or the agent gets it wrong?",
      "Who will be able to stop the agent, and what happens then?",
    ],
    activites: [
      {
        id: "concevoir-1",
        titre: "Define success and build the golden set",
        description:
          "With the business experts, define what a good outcome is for each agent. Build a set of real annotated cases, stratified by type of situation, and an adversarial set. This work comes before any development.",
        resultat: "An evaluation plan and an annotated golden set.",
        frameworks: ["evaluation-agents", "eval-driven-development"],
        templates: ["plan-evaluation", "fiche-conception-processus-agentique"],
        guides: ["construire-les-evals"],
      },
      {
        id: "concevoir-2",
        titre: "Specify the agents",
        description:
          "One sheet per agent: one-sentence mission, what it does not do, inputs and outputs, tools, autonomy per situation, escalation conditions, failure modes. Have the mission and limits approved by the business owner.",
        resultat: "One approved agent sheet per agent.",
        frameworks: ["anatomie-agent", "niveaux-autonomie", "faut-il-un-agent"],
        templates: ["fiche-agent"],
        guides: ["concevoir-un-agent"],
        outils: ["agent-designer"],
      },
      {
        id: "concevoir-3",
        titre: "Design the tools",
        description:
          "Design the tools from the agent's point of view: task-oriented, unambiguously named, with concise responses and actionable errors. Separate read from write, apply least privilege, set the approval rule for every tool that writes.",
        resultat: "One specification per tool, approved by its owner.",
        frameworks: ["conception-outils", "protocoles-mcp-a2a"],
        templates: ["specification-outil"],
      },
      {
        id: "concevoir-4",
        titre: "Settle the architecture",
        description:
          "Choose the topology, state management, context and memory strategy, and the cross-cutting layers (gateways, observability). Record each structural decision with the options rejected and the signal that would trigger a review.",
        resultat: "An architecture file and its decision records.",
        frameworks: [
          "topologies-multi-agents",
          "patterns-agentiques",
          "architecture-reference",
          "context-engineering",
          "memoire-connaissance",
        ],
        templates: ["dossier-architecture-multi-agents", "adr"],
      },
      {
        id: "concevoir-5",
        titre: "Analyse the risks and set the guardrails",
        description:
          "Build the threat model: inputs, tools, memory, outputs. For each scenario, the guardrail and the residual risk. Have the access rights approved by security and the regulatory qualification by legal.",
        resultat: "A risk analysis and approved guardrails.",
        frameworks: ["garde-fous", "securite-agents", "nist-ai-rmf", "eu-ai-act", "bpmn-agentique"],
        templates: ["analyse-risques-agent", "checklist-securite-conformite"],
      },
      {
        id: "concevoir-6",
        titre: "Write the first prompts",
        description:
          "Only now: write the system prompt from the agent sheet. Give the context and the reasons behind the rules, describe the escalation cases, set the output format. The prompt will be iterated against the golden set.",
        resultat: "A first version of the system prompts.",
        frameworks: ["context-engineering"],
        templates: ["system-prompt-agent"],
        guides: ["ecrire-system-prompt"],
      },
    ],
    livrables: [
      {
        template: "fiche-agent",
        titre: "Agent sheets",
        description: "The complete specification of each agent.",
        obligatoire: true,
      },
      {
        template: "dossier-architecture-multi-agents",
        titre: "Architecture file",
        description: "Topology, orchestration, tools, security, operations.",
        obligatoire: true,
      },
      {
        template: "plan-evaluation",
        titre: "Evaluation plan",
        description: "Dimensions, test sets, scoring methods, thresholds.",
        obligatoire: true,
      },
      {
        template: "analyse-risques-agent",
        titre: "Risk analysis and guardrails",
        description: "Threat model, risk register, qualification.",
        obligatoire: true,
      },
      {
        template: "specification-outil",
        titre: "Tool specifications",
        description: "The contract of each tool exposed to the agents.",
        obligatoire: false,
      },
      {
        template: "adr",
        titre: "Architecture decision records",
        description: "The structural decisions and their reasons.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G4",
      nom: "Design approved",
      question: "Do we know how to build this system, judge its quality and control its risks?",
      criteres: [
        "Each agent has a sheet approved by its business owner.",
        "The golden set is built and annotated, and the pass thresholds are set.",
        "Each tool that writes has an approval rule and an owner.",
        "Security has approved the access rights and the threat model.",
        "The regulatory qualification is approved by legal.",
        "The target cost per case is compatible with the business case.",
        "Each guardrail in the rules register has its planned place in the code, outside the prompts, and its test is written.",
      ],
      arret: [
        "We cannot objectively define a good outcome for the agent.",
        "The required tools cannot be exposed under acceptable security conditions.",
        "The estimated cost per case cancels out the value.",
      ],
    },
    fils: {
      valeur: "Check that the target cost per case remains compatible with the business case.",
      confiance:
        "Threat model, guardrails, access rights approved by security, qualification approved by legal.",
      adoption:
        "Design the supervision workstation with its future users.",
    },
    roles: [
      { role: "Engineering FDE", contribution: "Designs agents, tools and architecture." },
      { role: "Business experts", contribution: "Define success, annotate the golden set." },
      { role: "IT architect", contribution: "Approves the integration and the exposure of tools." },
      { role: "CISO and DPO", contribution: "Approve access rights, guardrails and data processing." },
    ],
    pieges: [
      {
        titre: "Writing the prompt before everything else",
        parade: "In order: success, golden set, tools, agent sheet, then prompt.",
      },
      {
        titre: "Splitting into agents too early",
        parade: "Start from a single agent. Split on a measured finding.",
      },
      {
        titre: "Exposing the existing API as is",
        parade: "Design task-oriented tools, with responses built for the agent.",
      },
      {
        titre: "Bringing security in at the end",
        parade: "Involve it from tool design onwards, not at the go-live review.",
      },
    ],
    conseils: [
      "Have the golden set annotated by two experts and measure their agreement: it is the ceiling of achievable quality.",
      "Write the “what the agent does not do” section before the “what it does” section.",
      "Set a hard limit on steps, cost and duration per case.",
    ],
    savoir: ["outils-avant-prompts", "golden-set-jour-1", "multi-agents-premature", "livrer-sans-evals"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "construire",
    numero: 5,
    nom: "Build",
    promesse: "Prove it in real conditions",
    temps: "Delivery",
    duree: "8 to 12 weeks",
    resume:
      "Build a vertical slice that works end to end, iterate it against the evaluations, then confront it with real cases, real users and real constraints. The pilot is not there to show that it works: it is there to measure whether the value is there.",
    objectifs: [
      "Deliver a working vertical slice within a few weeks.",
      "Reach the evaluation thresholds before any real exposure.",
      "Measure the value in real conditions against the baseline.",
      "Decide on evidence: scale up, adjust or stop.",
    ],
    questions: [
      "What is the smallest scope that runs through the whole system end to end?",
      "What do the golden set errors teach us, category by category?",
      "Does the pilot measure value, or only that things work?",
      "Do users rely on it when nobody is watching?",
      "What would make us stop?",
    ],
    activites: [
      {
        id: "construire-1",
        titre: "Build the vertical slice",
        description:
          "Pick one case, one reason, one segment, and handle it end to end: real input, real tools, real output. A narrow flow that works completely is better than every building block half done.",
        resultat: "A working prototype on a narrow scope.",
        frameworks: ["poc-pilote-production", "anatomie-agent"],
        templates: ["plan-de-sprint"],
      },
      {
        id: "construire-2",
        titre: "Iterate against the evaluations",
        description:
          "Measure, read the traces of failures, categorise them, fix one thing at a time, measure again. Automate regression testing. Add every surprising case to the golden set.",
        resultat: "Scores above the thresholds and an evaluation report.",
        frameworks: ["eval-driven-development", "evaluation-agents"],
        templates: ["rapport-evaluation"],
        guides: ["construire-les-evals", "ecrire-system-prompt"],
      },
      {
        id: "construire-3",
        titre: "Prepare the pilot",
        description:
          "Choose the site, the population, the volume and the duration. Set the indicators, the measurement method, the control group, the success and stop criteria. Train the users and their managers.",
        resultat: "An approved pilot plan.",
        frameworks: ["mesure-impact", "poc-pilote-production"],
        templates: ["plan-pilote"],
        guides: ["reussir-le-pilote"],
      },
      {
        id: "construire-4",
        titre: "Run in shadow mode",
        description:
          "Run the system alongside the real process, with no effect. Compare its decisions with those of humans, case by case. Open up real actions only once the gaps are explained.",
        resultat: "An agent-versus-human comparison on real cases.",
        frameworks: ["niveaux-autonomie", "garde-fous"],
      },
      {
        id: "construire-5",
        titre: "Pilot in real conditions",
        description:
          "Open up gradually: low-risk actions first, under supervision. Daily check-in with the field, weekly review of indicators and incidents. Treat every incident as a source of test cases.",
        resultat: "Indicators measured every week and an incident log.",
        frameworks: ["pilotage-adoption", "agentops"],
        templates: ["point-hebdo"],
        guides: ["reussir-le-pilote", "gerer-resistances"],
      },
      {
        id: "construire-6",
        titre: "Measure and decide",
        description:
          "Compare the results with the baseline and the control group. Update the value register with measured figures. Recommend: scale up, adjust or stop, and on what conditions.",
        resultat: "A pilot review and a steering committee decision.",
        frameworks: ["mesure-impact", "registre-de-valeur"],
        templates: ["bilan-pilote", "support-copil"],
      },
    ],
    livrables: [
      {
        template: "rapport-evaluation",
        titre: "Evaluation report",
        description: "Results per dimension, error analysis, verdict.",
        obligatoire: true,
      },
      {
        template: "plan-pilote",
        titre: "Pilot plan",
        description: "Scope, set-up, measurement, success and stop criteria.",
        obligatoire: true,
      },
      {
        template: "bilan-pilote",
        titre: "Pilot review",
        description: "Measured results, lessons and recommendation.",
        obligatoire: true,
      },
      {
        template: "system-prompt-agent",
        titre: "Versioned system prompts",
        description: "The prompts as evaluated and deployed.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G5",
      nom: "Proof of value",
      question: "Is the value measured, in real conditions, against the baseline?",
      criteres: [
        "The evaluation thresholds are reached and held throughout the pilot.",
        "The business indicators are measured against the baseline and a control group.",
        "No serious incident; minor incidents are understood and fixed.",
        "The pilot users use the system day to day.",
        "The observed cost per case is compatible with the business case.",
        "The value register contains measured results.",
        "The guardrails in the rules register are coded and covered by tests.",
      ],
      arret: [
        "The evaluation thresholds are not reached despite several iterations.",
        "The measured value is far below the business case's prudent scenario.",
        "Users work around the system.",
      ],
    },
    fils: {
      valeur: "Replace the value register's hypotheses with measurements, backed by a control group.",
      confiance:
        "Shadow mode, gradual opening of actions, adversarial tests replayed on every version.",
      adoption:
        "Track real day-to-day usage, listen to the field, train frontline managers.",
    },
    roles: [
      { role: "Engineering FDE", contribution: "Builds, evaluates, fixes." },
      { role: "Business experts", contribution: "Review the samples, enrich the golden set." },
      { role: "Pilot site manager", contribution: "Carries the pilot with the teams." },
      { role: "Management control", contribution: "Validates the value measurement." },
    ],
    pieges: [
      {
        titre: "A successful demo mistaken for proof",
        parade: "Require the result on the full golden set and on real cases nobody picked.",
      },
      {
        titre: "A pilot without a control group",
        parade: "Compare with an equivalent population over the same period, not only with history.",
      },
      {
        titre: "Fixing several things at once",
        parade: "One change, one measurement. Otherwise nobody knows what improved or degraded things.",
      },
      {
        titre: "A pilot that never ends",
        parade: "Duration and decision criteria set before the start.",
      },
    ],
    conseils: [
      "Read fifty traces a week yourself: no dashboard replaces that.",
      "Be physically present on the pilot site for the first two weeks.",
      "Publish incidents and their fixes: transparency builds trust.",
    ],
    savoir: ["tranche-verticale", "mode-fantome", "demo-trompeuse", "poc-purgatoire"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "industrialiser",
    numero: 6,
    nom: "Industrialise",
    promesse: "Scale with confidence",
    temps: "Delivery",
    duree: "8 to 12 weeks",
    resume:
      "A successful pilot with eighteen people is not a production system for two hundred. Industrialisation adds what is missing: operations, security, governance, cost control, training, and a rollout in waves that leaves time to learn.",
    objectifs: [
      "Make the system operable: observability, on-call, rollback.",
      "Roll out in waves, with training and support for the teams.",
      "Set up governance: owners, registry, committee.",
      "Keep costs in check and widen autonomy on evidence.",
    ],
    questions: [
      "Who gets woken up when the agent degrades at three in the morning, and what do they do?",
      "How do we detect a quality drift before customers do?",
      "What happens when the vendor updates its model?",
      "Are the teams in the next waves ready?",
      "Does the cost per case hold at scale?",
    ],
    activites: [
      {
        id: "industrialiser-1",
        titre: "Pass the readiness review",
        description:
          "Check point by point: quality, security, compliance, operations, performance and costs, adoption, governance, reversibility. Each point has evidence. Reservations have an owner and a date.",
        resultat: "A signed readiness review.",
        frameworks: ["poc-pilote-production", "securite-agents"],
        templates: ["checklist-mise-en-production"],
        guides: ["passer-en-production"],
      },
      {
        id: "industrialiser-2",
        titre: "Set up operations",
        description:
          "End-to-end tracing, quality, cost and latency dashboards, alerts, versioning of prompts, tools and models, incident and rollback procedures. Build and train the operations team on the client side.",
        resultat: "An operational operations team and its runbooks.",
        frameworks: ["agentops", "architecture-reference"],
        templates: ["runbook-agent", "checklist-llmops"],
      },
      {
        id: "industrialiser-3",
        titre: "Set up governance",
        description:
          "Name a business owner per agent, open the agent registry, set up the committee that decides on go-lives, autonomy extensions and withdrawals. Scale the level of review to the risk. Hand the process owner their control plan: indicators, thresholds and responses.",
        resultat: "An agent registry, a process control plan and a working governance committee.",
        frameworks: ["gouvernance-ia", "gouvernance-processus", "nist-ai-rmf", "ia-responsable"],
        templates: ["registre-agents", "plan-de-controle-processus"],
      },
      {
        id: "industrialiser-4",
        titre: "Roll out in waves",
        description:
          "Sequence by site or by segment. Train before each wave, reinforce support during it, measure after. Launch the next wave only if the previous one holds its indicators.",
        resultat: "A completed rollout, wave by wave.",
        frameworks: ["kotter-8-etapes", "adkar", "pilotage-adoption"],
        templates: ["plan-conduite-changement"],
        guides: ["gerer-resistances", "passer-en-production"],
      },
      {
        id: "industrialiser-5",
        titre: "Control costs",
        description:
          "Track the cost per case handled, not the overall bill. Pull the levers in order: caching, context reduction, routing to the right model, batch processing. Measure the effect of each lever on quality.",
        resultat: "A cost per case that is tracked and held.",
        frameworks: ["finops-ia"],
      },
      {
        id: "industrialiser-6",
        titre: "Widen autonomy and prepare what comes next",
        description:
          "Apply the widening conditions written at design time: move a tool or a reason up a level when the evidence is in. Spot what can be reused for the next agents.",
        resultat: "Autonomy widened on evidence and reusable components identified.",
        frameworks: ["niveaux-autonomie", "usine-agents"],
      },
    ],
    livrables: [
      {
        template: "checklist-mise-en-production",
        titre: "Go-live readiness review",
        description: "Checkpoints, evidence, reservations and decision.",
        obligatoire: true,
      },
      {
        template: "runbook-agent",
        titre: "Operations runbooks",
        description: "Alerts, incident procedures, shutdown and rollback.",
        obligatoire: true,
      },
      {
        template: "registre-agents",
        titre: "Agent registry",
        description: "The governed inventory of agents in service.",
        obligatoire: true,
      },
      {
        template: "plan-conduite-changement",
        titre: "Change management plan",
        description: "Impacts, communication, training, adoption indicators.",
        obligatoire: true,
      },
      {
        template: "plan-de-controle-processus",
        titre: "Process control plan",
        description: "Three-tier indicators, thresholds, responses, change rules and reviews.",
        obligatoire: true,
      },
    ],
    jalon: {
      code: "G6",
      nom: "Ready to scale",
      question: "Does the system hold at scale, and does the client know how to keep it running?",
      criteres: [
        "All waves are rolled out and hold their indicators.",
        "The client's operations team handles incidents without the FDE team.",
        "Each agent has an owner and is listed in the registry.",
        "Regression evaluations run automatically.",
        "The cost per case is tracked and in line with the business case.",
        "Users in every wave are trained and active.",
        "The process owner runs the control plan: indicators, thresholds and responses.",
      ],
      arret: [
        "A wave degrades the indicators and the cause is not understood.",
        "A serious incident reveals a design flaw in the guardrails.",
        "The client does not build the operations team.",
      ],
    },
    fils: {
      valeur: "Track the value build-up wave after wave, and the cost per case.",
      confiance:
        "Readiness review, agent registry, governance committee, continuous adversarial testing.",
      adoption:
        "Train before each wave, track the adoption funnel, deal with workarounds.",
    },
    roles: [
      { role: "Engineering FDE", contribution: "Hardens the system, trains the operations team." },
      { role: "Client operations team", contribution: "Takes over the run." },
      { role: "Frontline managers", contribution: "Carry the rollout in their teams." },
      { role: "Governance committee", contribution: "Decides on go-lives and autonomy." },
    ],
    pieges: [
      {
        titre: "Scaling up in one go",
        parade: "Waves, with a gate criterion between each one.",
      },
      {
        titre: "Operations run by the FDE team",
        parade: "The client's team is on call from the first wave, the FDE team in support.",
      },
      {
        titre: "Building the platform before having three agents",
        parade: "Extract the common components from what already runs, not from a vision.",
      },
      {
        titre: "Being at the mercy of model updates",
        parade: "Pin the versions, replay the golden set before any change.",
      },
    ],
    conseils: [
      "Rehearse an incident dry run before the first wave.",
      "Give supervisors a simple way to report a bad agent decision.",
      "Publish quality indicators and incidents to the committee every month.",
    ],
    savoir: ["plateforme-avant-usages", "dependance-fde", "humain-oublie", "autonomie-progressive"],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "perenniser",
    numero: 7,
    nom: "Sustain",
    promesse: "Measure, hand over, capitalise",
    temps: "Value",
    duree: "Ongoing",
    resume:
      "The mission does not end at go-live. It ends when the value is measured against the baseline, when the client operates and evolves the system without us, and when what we have learned benefits the next missions.",
    objectifs: [
      "Measure the realised value and have it audited by finance.",
      "Transfer skills until the client is fully self-sufficient.",
      "Set up the continuous improvement loop.",
      "Capitalise: lessons learned, patterns, improved templates.",
    ],
    questions: [
      "Does the measured value match the business case? If not, why?",
      "Can the client modify a prompt, add a test case, widen an autonomy level without us?",
      "What is the next domain, and what do we reuse?",
      "What have we learned that should change the way we work?",
    ],
    activites: [
      {
        id: "perenniser-1",
        titre: "Measure the realised value",
        description:
          "At +3, +6 and +12 months, measure each indicator in the register against its baseline, using the agreed method. Explain the gaps. Have finance audit the result and present it to the sponsor.",
        resultat: "An audited value dashboard.",
        frameworks: ["registre-de-valeur", "mesure-impact"],
        templates: ["tableau-de-bord-valeur"],
        outils: ["business-case"],
      },
      {
        id: "perenniser-2",
        titre: "Hand over until self-sufficiency",
        description:
          "Three stages: the client does it with us, the client does it while we observe, the client does it alone. Check self-sufficiency on real acts: fixing a prompt, adding cases to the golden set, handling an incident, preparing an autonomy extension.",
        resultat: "A self-sufficient client team, handover criteria met.",
        templates: ["plan-transfert"],
      },
      {
        id: "perenniser-3",
        titre: "Set up continuous improvement",
        description:
          "Regular review of samples, incidents and user feedback; enrichment of the golden set; changes decided by the agent owner. An agent's quality degrades if nobody looks after it.",
        resultat: "Improvement rituals run by the client.",
        frameworks: ["agentops", "eval-driven-development", "gouvernance-ia", "gouvernance-processus", "process-mining-dmaic"],
        templates: ["plan-de-controle-processus"],
      },
      {
        id: "perenniser-4",
        titre: "Prepare the next domain",
        description:
          "With the sponsor, choose the next domain from the portfolio. Identify what can be reused: tools, guardrails, evaluation templates, operations team. This is where the initial investment starts to pay for itself.",
        resultat: "A proposed roadmap for what comes next.",
        frameworks: ["usine-agents", "portefeuille-horizons", "approche-par-domaine"],
      },
      {
        id: "perenniser-5",
        titre: "Capitalise",
        description:
          "Write the mission's lessons learned, anonymised. Extract the patterns and anti-patterns, improve the templates used, and submit it all to the portal by pull request. Unwritten knowledge leaves with the people who learned it.",
        resultat: "Published lessons learned and contributions to the portal.",
        templates: ["rex-mission"],
        guides: ["capitaliser"],
      },
    ],
    livrables: [
      {
        template: "tableau-de-bord-valeur",
        titre: "Value dashboard",
        description: "Baseline, target and actual per indicator, audited.",
        obligatoire: true,
      },
      {
        template: "plan-transfert",
        titre: "Skills transfer plan",
        description: "Skills, arrangements, self-sufficiency milestones.",
        obligatoire: true,
      },
      {
        template: "rex-mission",
        titre: "Mission lessons learned",
        description: "What worked, what we would do differently.",
        obligatoire: true,
      },
      {
        template: "cloture-mission",
        titre: "Mission close-out",
        description: "Review, remaining commitments, exit checklist.",
        obligatoire: false,
      },
    ],
    jalon: {
      code: "G7",
      nom: "Client self-sufficient",
      question: "Can the client carry on without us, and is the value proven?",
      criteres: [
        "The realised value is measured against the baseline and audited by finance.",
        "The client team has fixed, evaluated and redeployed an agent without assistance.",
        "The continuous improvement rituals are run by the client.",
        "The next domain is identified.",
        "The lessons learned are published on the portal.",
        "The client has run a process performance review on their own; the first improvement review, which replays the analysis of real journeys, is scheduled.",
      ],
      arret: [
        "The measured value is persistently below the recurring cost: say so and decide.",
      ],
    },
    fils: {
      valeur: "Measurement of actuals at +3, +6 and +12 months, audited by finance.",
      confiance: "Governance and periodic reviews work without the FDE team.",
      adoption: "Usage is embedded; newcomers are trained by the client.",
    },
    roles: [
      { role: "Lead FDE", contribution: "Leads the measurement, the handover and the lessons learned." },
      { role: "Agent owners", contribution: "Decide on changes." },
      { role: "Client operations team", contribution: "Operates and improves." },
      { role: "Finance department", contribution: "Audits the realised value." },
    ],
    pieges: [
      {
        titre: "Leaving at go-live",
        parade: "The end criterion is the client's self-sufficiency, written into the charter.",
      },
      {
        titre: "Value announced and never measured",
        parade: "Measurement dates set in the business case, owner named.",
      },
      {
        titre: "A handover by documentation",
        parade: "Transfer through practice: the client does, we observe.",
      },
      {
        titre: "Lessons learned put off until later",
        parade: "Write them within two weeks of the end, from the mission log.",
      },
    ],
    conseils: [
      "Keep a learning log throughout the mission: the lessons learned then take two hours to write.",
      "Also say what did not work. It is the most useful part for those who come next.",
      "Go back to see the client at +6 months, even without a contract.",
    ],
    savoir: ["dependance-fde", "revue-de-valeur-hebdo", "rex-voxalis-sav-augmente"],
  },
];

export const phasesParId = Object.fromEntries(phases.map((p) => [p.id, p])) as Record<PhaseId, Phase>;

export function getPhase(id: string): Phase | undefined {
  return phases.find((p) => p.id === id);
}
