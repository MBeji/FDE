/**
 * English version of src/data/prompts.ts: same prompts, same identifiers, same variables, same order.
 * The prompts are written as an English-speaking prompt engineer would write them; the Voxalis examples
 * keep their names, figures and calendar.
 */
import type * as FR from "../prompts";

export const prompts: typeof FR.prompts = [
  /* ---------------------------------------------------------------- */
  /* Phase 0 — Frame                                                   */
  /* ---------------------------------------------------------------- */
  {
    id: "reformuler-demande-en-probleme",
    titre: "Reframe a client request as a business problem",
    phase: "cadrer",
    mode: "guide",
    objectif:
      "Turn a request phrased as a solution into a measurable central question, with an initial hypothesis to test.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "secteur", description: "Sector and type of company.", exemple: "converged telecoms operator" },
      { nom: "domaine", description: "Business domain covered by the mission.", exemple: "Business Support & After-Sales" },
      {
        nom: "demande",
        description: "The initial request, word for word, as the client put it.",
        exemple: "Deploy a chatbot for after-sales support",
      },
      {
        nom: "contexte",
        description: "What you know at this stage: key figures, what the sponsor said, history of AI projects.",
        exemple:
          "420,000 tickets a year, mean time to resolution of 31 h, SME churn of 11.5%. The sponsor: “Our SME customers leave us because we take a day and a half to fix what a good technician sorts out in twenty minutes.” Seven POCs in two years, only one in production.",
      },
    ],
    prompt: `I am starting a mission at {{client}} ({{secteur}}), in the {{domaine}} domain. The request, as it was put to me, is: “{{demande}}”.

This request describes a solution, not a problem. Before acting on it, I want to reframe it as a business question, because a mission framed around a solution delivers that solution even when the value lies elsewhere. Your reframing will feed the mission charter and my first conversation with the sponsor.

Using the context below, help me to:

1. Work back from the solution to the problem: what business outcome is the client really after, for whom, and what stops them achieving it today? Offer two or three possible readings, not just one.
2. For each reading, write a one-sentence central question of the form “how do we achieve this measurable outcome, under this constraint, by this horizon”. A good question names a metric, assumes no technology and can turn out to be wrong.
3. For the most plausible reading, propose an initial hypothesis and say which facts would confirm or overturn it.
4. List the five questions to ask the sponsor to decide between the readings.

Rely only on what I give you. When you assume something, label it as a hypothesis; when a figure is missing, say which one and who to ask for it rather than estimating it.

Format: a short paragraph per reading, then the recommended central question in bold, the initial hypothesis and the list of questions for the sponsor.

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Paste the request word for word: the client's own terms reveal the solution they already have in mind.",
      "If the readings look alike, run it again and ask for a more radical reading, one that moves the problem outside the announced scope.",
      "Have the sponsor validate the central question before writing it into the mission charter: it sets the scope of the diagnosis.",
    ],
  },
  {
    id: "construire-arbre-hypotheses",
    titre: "Build the mission's hypothesis tree",
    phase: "cadrer",
    mode: "redacteur",
    objectif:
      "Break the central question down into a MECE hypothesis tree, with the analysis that settles each leaf and its source.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "question",
        description: "The mission's central question, in one sentence.",
        exemple:
          "How do we halve the resolution time for SME incidents while cutting the cost per ticket by a third?",
      },
      {
        nom: "hypothese",
        description: "Your initial hypothesis, however fragile.",
        exemple:
          "Most of the delay comes from waiting between support tiers and from collecting information by hand, not from handling time.",
      },
      {
        nom: "contexte",
        description: "Organisation, volumes, systems and data available for the diagnosis.",
        exemple:
          "310 FTEs (190 tier-1 advisors, 85 tier-2 experts, 35 back office), 6 applications of which 4 expose APIs, 12 months of ticket history available.",
      },
    ],
    prompt: `I am framing a mission at {{client}}, in the {{domaine}} domain. The central question is: “{{question}}”. My initial hypothesis is: “{{hypothese}}”.

I need a first draft of a hypothesis tree. It will serve as the work plan for the diagnosis: each leaf will become an analysis assigned to a team member, with a deadline. A good tree therefore tells me what to check first and what I can skip.

Build it as follows:

- Level 1: three to five hypotheses that, taken together, would be enough to establish the initial answer. They must be MECE: if two branches overlap, merge them; if part of the problem is covered by none, add it, even if it contradicts my hypothesis.
- Level 2: for each hypothesis, two to four sub-hypotheses written as testable statements, not as topics (“waiting between two teams accounts for more than a third of the delay”, not “analyse the queues”).
- For each leaf: the analysis that settles it, the data or person needed, and the result that would make me drop the branch.

Finish with the three leaves to tackle first, those whose answer most changes the rest of the mission, and with the most serious competing hypothesis to mine.

You do not know this client: put no figure on anything the context does not contain, and flag the places where the tree rests on an assumption of yours.

Format: the tree as an indented list, then a table (leaf, analysis, source, result that disproves it), then the priorities.

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Give your initial hypothesis even if it feels fragile: the tree is there to test it, not to confirm it.",
      "Read the level-1 branches aloud to check for yourself that they are MECE: neighbouring branches often overlap.",
      "Copy the result into the Hypothesis tree template and assign each leaf to a named person before framing ends.",
    ],
  },
  {
    id: "challenger-charte-de-mission",
    titre: "Stress-test the mission charter before sign-off",
    phase: "cadrer",
    mode: "challenger",
    objectif:
      "Get a demanding partner's critique of a draft charter: central question, ambition, scope, governance and stop criteria.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "sponsor",
        description: "Name and role of the sponsor who will sign the charter.",
        exemple: "Claire Besson, Deputy CEO, Business Market",
      },
      {
        nom: "charte",
        description: "The full draft charter, appendices included.",
        exemple:
          "Central question, quantified ambition, scope (SME segment, technical incidents first), governance, three stop criteria, client commitments.",
      },
    ],
    prompt: `I am about to have {{sponsor}}, at {{client}}, sign the mission charter below. Once signed, it sets what we will be judged on for the whole engagement: I would rather hear the criticism now than discover it at the third steering committee.

Read it as a partner would who has seen missions go off the rails and who is putting their signature next to mine. I am not after a proofread; I want the flaws that cost a lot later. Look in particular at:

- The central question: does it name a measurable business outcome, or a solution in disguise?
- The ambition: is it quantified, dated, tied to a baseline that finance will sign off? Is it achievable with the scope and resources described?
- The scope: is what is excluded written down? Where will it spill over?
- The governance: who decides, how often, and what happens if the sponsor is unavailable?
- The stop criteria: are they observable, dated, precise enough that we would dare invoke them?
- The client's commitments: data access, availability of experts, seconded team.

Give a frank, prioritised critique: first the blocking issues, those that justify not signing as it stands, then the points to strengthen, then the details. For each point: the passage concerned, the concrete risk and a rewording. Also say, in one line, what is solid, so that I do not undo it.

End with what would change your mind on each blocking issue. If you lack information to judge, ask rather than assume.

<charte>
{{charte}}
</charte>`,
    conseils: [
      "Paste the whole charter: flaws hide in the sections that seem secondary, such as the client's commitments or the stop criteria.",
      "Deal with the blocking issues one at a time, then run the critique again on the corrected version.",
      "Check any proposed rewording against the client's vocabulary and their finance team's figures before keeping it.",
    ],
  },
  {
    id: "repeter-recadrage-sponsor",
    titre: "Rehearse the reframing conversation with the sponsor",
    phase: "cadrer",
    mode: "coach",
    objectif:
      "Practise, through role play, moving the sponsor from the solution they are asking for to the problem they want solved, without putting their back up.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "sponsor",
        description: "Name and role of the sponsor.",
        exemple: "Claire Besson, Deputy CEO, Business Market",
      },
      {
        nom: "demande",
        description: "The sponsor's initial request, word for word.",
        exemple: "Deploy a chatbot for after-sales support",
      },
      {
        nom: "reformulation",
        description: "The central question you want to put to them.",
        exemple:
          "How do we halve the resolution time for SME incidents while cutting the cost per ticket by a third?",
      },
      {
        nom: "contexte",
        description: "What you know about the sponsor: their stakes, what they have announced internally, how they make decisions.",
        exemple:
          "She has already mentioned the chatbot to her executive committee. She is under pressure on SME churn (11.5%) and decides quickly when shown figures from her own business.",
      },
    ],
    prompt: `In a few days I am meeting {{sponsor}}, the sponsor of my mission at {{client}}. Their initial request is: “{{demande}}”. I want to propose framing the mission around a different question: “{{reformulation}}”.

This is a delicate moment: I have to challenge the request of an executive who brought me in to carry it out, without making them feel I am explaining their own business to them. I want to practise it with you.

How it works:

1. If the context below is not enough, start by asking me, out of role, two or three questions about the sponsor and what I want from the meeting.
2. Then play the sponsor. Stay in role, one line at a time, and wait for my reply. Be realistic: a busy, intelligent executive, attached to their solution because they have already announced it internally, responsive to facts and to figures from their own business. Do not give in too quickly, but let yourself be persuaded if my arguments deserve it; push back if they are vague or if I am reciting a method.
3. Put me on the spot at least twice with plausible objections, for example about timing, about what has already been promised or about what competitors are doing.
4. When I write “end of role play”, or after about ten exchanges, step out of role and give me feedback: what landed, what irritated or bored the sponsor, the two phrasings to change, and the opening I should use on the day.

Build the character from the context I give you, without attributing positions that contradict it; if something is missing, ask me.

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Describe the sponsor as they really are: what they have announced internally, what is putting them under pressure, how they decide. The role play is only as good as this portrait.",
      "Answer as you would out loud, in short sentences and without rereading: the aim is to find your phrasing, not to draft.",
      "Replay the scene with a more closed sponsor, then note the two phrasings that worked.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 1 — Diagnose                                                */
  /* ---------------------------------------------------------------- */
  {
    id: "preparer-guide-entretien",
    titre: "Prepare an interview guide for a specific interviewee",
    phase: "diagnostiquer",
    mode: "redacteur",
    objectif:
      "Produce a tailored diagnostic interview guide: objectives, ordered open questions, follow-ups and data to request.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain being diagnosed.", exemple: "Business Support & After-Sales" },
      {
        nom: "interlocuteur",
        description: "Exact role, scope and length of service of the person you are meeting.",
        exemple: "Nadia Cherif, head of the Nantes site",
      },
      { nom: "duree", description: "Planned length of the interview.", exemple: "45 minutes" },
      {
        nom: "hypotheses",
        description: "The diagnostic hypotheses this interview should help test.",
        exemple:
          "Waiting between tier 1 and tier 2 accounts for more than a third of the resolution time. Advisors collect the same information by hand in several of the 6 tools.",
      },
      {
        nom: "contexte",
        description: "Progress of the mission and what you already know about the ground.",
        exemple:
          "Third week of the mission, diagnosis under way; three days of observation are planned at the Nantes site.",
      },
    ],
    prompt: `I am running the diagnosis of the {{domaine}} domain at {{client}}. I am soon meeting {{interlocuteur}}, for a {{duree}} interview. I need an interview guide tailored to this person.

The interview has two aims: to test the hypotheses listed below, and to understand the work as it is really done, meaning what people actually do as opposed to what the procedure describes. That gap is where the pain points, the workarounds and often the value lie. I also want my interviewee to leave feeling they have been listened to, because I will need them later.

Write the guide as follows:

- Three interview objectives, centred on what only this person can tell me because of their role.
- A two-sentence opening that explains the approach without jargon and without promising a solution.
- Ten to twelve open questions, grouped by theme and ordered from factual to sensitive. Favour questions that get them to describe a recent case over questions that invite a general opinion. For each question: the hypothesis it tests and a follow-up.
- The figures, exports or documents to ask for at the end of the interview.
- Two questions not to ask this person, and why.

Avoid closed questions, double questions and leading questions. Do not mention AI or agents before the last third: I want to understand the business first.

If the interviewee's role or the hypotheses are too vague to target the questions, say so and tell me what you would need.

<hypotheses>
{{hypotheses}}
</hypotheses>

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Give the interviewee's exact role and their stance towards the project: the questions are completely different for a tier-2 expert and a CFO.",
      "Keep seven or eight questions for the actual interview and hold the rest in reserve.",
      "After the first three interviews, run the prompt again with the updated hypotheses.",
    ],
  },
  {
    id: "synthetiser-notes-entretien",
    titre: "Synthesise interview notes into findings",
    phase: "diagnostiquer",
    mode: "redacteur",
    objectif:
      "Turn raw interview notes into evidenced, traceable findings, tested against the diagnostic hypotheses.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain being diagnosed.", exemple: "Business Support & After-Sales" },
      {
        nom: "hypotheses",
        description: "The hypotheses from the tree that the diagnosis is trying to settle.",
        exemple:
          "Most of the resolution time comes from waiting between support tiers and from collecting information by hand.",
      },
      {
        nom: "notes",
        description: "Raw notes, separated by interview: date, interviewee's role, facts, figures, verbatim quotes.",
        exemple:
          "Tier-2 expert, Nantes: “One time in two, I ask tier 1 again what they've already checked.” Site observation: six tools open for a single ticket.",
      },
    ],
    prompt: `I am running the diagnosis of the {{domaine}} domain at {{client}}. Below you will find my raw notes from several interviews and observations. I need to draw findings from them for the diagnostic report and the next steering committee.

A finding, as I mean it, is a precise statement about how things work today, backed by evidence I can cite, and with a consequence for the mission. “The tools are poorly integrated” is not a finding; “advisors re-enter the same reference in three tools, according to four interviews out of six” is.

Work in three steps:

1. Pick out the significant facts, figures and verbatim quotes, noting which interview each comes from. Distinguish what was observed or measured, what one person asserted, and what is opinion.
2. Group them into five to eight findings. For each: a one-sentence title that states the conclusion, the supporting evidence, the number of concurring sources, the dissenting voices and the consequence for the mission.
3. Test the findings against my hypotheses: which are confirmed, weakened or disproved, and which still have no data.

Traceability matters to me, because someone will challenge every finding: infer nothing the notes do not contain, do not round figures, and flag any finding that rests on a single source. Contradictions between interviewees interest me; do not smooth them over.

Finish with the three checks to carry out first, specifying what to ask for and from whom. Attribute quotes by role, without names.

<hypotheses>
{{hypotheses}}
</hypotheses>

<notes>
{{notes}}
</notes>`,
    conseils: [
      "Paste the raw notes, dated and separated by interview, without tidying them: sorting works better on the full material than from memory.",
      "Check every quote and figure carried over against your notes before putting them in a deck.",
      "Beyond about ten interviews, work in batches, then ask for a consolidation of the findings.",
    ],
  },
  {
    id: "decomposer-processus-en-taches",
    titre: "Break a process down into tasks and classify them",
    phase: "diagnostiquer",
    mode: "guide",
    objectif:
      "Break an existing process into elementary tasks and qualify each one: nature, feasibility criteria, lowest solution rung that will do.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain being diagnosed.", exemple: "Business Support & After-Sales" },
      {
        nom: "processus",
        description: "The process as observed, step by step: actor, tool, duration and volume where known.",
        exemple:
          "Handling an SME technical incident: 9 steps, 4 handoffs, 6 tools. For each step: actor (tier 1, tier 2, back office), tool used, average duration.",
      },
    ],
    prompt: `I am diagnosing the {{domaine}} domain at {{client}}. I want to break the process described below into elementary tasks, then qualify each one. This breakdown will feed two decisions: where to look for use cases, and how much of the work can really change hands. Reasoning at the level of the job or the step is too coarse: a single step often mixes gathering information, making a judgement and entering data, which do not call for the same response.

Guide me step by step:

1. Split each step into tasks described by a verb and an object, with their input, their output and the actor who performs them. Aim for a grain at which each task has a single nature.
2. Classify each task: information gathering, analysis or diagnosis, decision, execution in a system, communication, control, waiting or handoff.
3. Qualify it on four criteria, in a few words: structured or free-text inputs; stable rule or matter of judgement; error detectable and reversible or not; result verifiable or not.
4. From this, deduce the lowest solution rung that will do (rule, single model call, workflow, agent) or “stays human”, and say why.
5. List waiting and handoffs separately: they are not automated, they are removed by rethinking the flow.

Present the result as a table, then say in a few lines where time and delay are concentrated, and the three clusters of tasks that deserve a use case.

I have not described everything. Where a volume, a duration or the business rule is missing, mark the cell “to check” and tell me what question to ask on the ground, rather than filling it in with something plausible.

<processus>
{{processus}}
</processus>`,
    conseils: [
      "Describe the process as observed, workarounds included, not as documented; add volumes and durations per step if you have them.",
      "Have a business expert review the table: the share of judgement in a task is often underestimated by those who do not exercise it.",
      "Carry each cluster you keep over into a use case canvas.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 2 — Target                                                  */
  /* ---------------------------------------------------------------- */
  {
    id: "generer-cas-usage-domaine",
    titre: "Generate use case ideas for a domain",
    phase: "cibler",
    mode: "guide",
    objectif:
      "Get a broad, structured list of candidate use cases, tied to the domain's flow and to the diagnostic findings, to prepare the ideation workshop.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "secteur", description: "Sector and type of company.", exemple: "converged telecoms operator" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "diagnostic",
        description: "The quantified diagnostic findings and, if possible, the task breakdown.",
        exemple:
          "MTTR of 31 h, of which 41% is waiting between tier 1 and tier 2 and 23% is manual collection across 6 tools; 58% of incidents fall under 12 documented recurring issue types; 35% of the 2,300 knowledge base articles are out of date.",
      },
    ],
    prompt: `I am preparing the ideation workshop for my mission at {{client}} ({{secteur}}), in the {{domaine}} domain. I want to arrive with a list of candidate use cases, broad enough to miss nothing and grounded enough in the diagnosis not to read like a vendor catalogue. Participants will add to it and sort it: it is there to open the discussion, not to close it.

Start from the diagnostic findings below, not from the technologies available:

1. Trace the domain's flow in four to six main stages, from the trigger to the outcome for the end customer.
2. For each stage, propose three to five use cases that answer a specific finding. Cover the whole solution ladder: some ideas call for a rule or a single model call, others for a workflow or an agent. Only propose an agent if the handling path genuinely varies from one case to the next.
3. Add two or three ideas that cut across the flow, and two breakthrough ideas that involve rethinking the process rather than tooling it.
4. For each idea: a short name, the finding it stems from, the beneficiary, the value lever (cost, revenue, quality, lead time, risk, experience), the likely solution rung and the most uncertain prerequisite.

Then flag the ideas that reinforce one another on the same flow, because we favour a coherent domain over a collection of isolated cases, and those you would rule out straight away, with the reason.

Do not put a value on anything: I will do that with finance. If a finding has no obvious answer, say so rather than forcing an idea.

Format: one table per stage of the flow, then the groupings.

<diagnostic>
{{diagnostic}}
</diagnostic>`,
    conseils: [
      "Provide the quantified diagnostic findings and the task breakdown: without them, the list will be generic.",
      "Then ask for ten more ideas that do not overlap with the previous ones: the second pass gets past the obvious.",
      "Use the list to kick off the workshop, never as the result: the ideas the business owns are the ones that will survive.",
    ],
  },
  {
    id: "noter-prioriser-cas-usage",
    titre: "Score and prioritise use cases",
    phase: "cibler",
    mode: "guide",
    objectif:
      "Score each use case on value and feasibility with a defensible rationale, place it in the matrix and propose a sequenced portfolio.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "cas",
        description: "The list of use cases, with for each one the volume concerned, the target metric, the state of the data and the likely rung.",
        exemple:
          "Fourteen use cases, including: automatic ticket qualification and routing; automated technical diagnosis; autonomous resolution of the 12 recurring issue types; predictive fault detection; tier-1 voicebot.",
      },
      {
        nom: "contraintes",
        description: "The client's own constraints and criteria: scope, IT landscape, risks they refuse to take.",
        exemple:
          "SME scope, technical incidents first; 4 of the 6 applications expose APIs, no event bus; caution required on anything involving a financial gesture.",
      },
    ],
    prompt: `I need to prioritise the use cases identified in the {{domaine}} domain at {{client}}, to propose a portfolio to the steering committee. The list and what I know about each case are below.

Help me score them with a method I can defend line by line: in committee, it is not the ranking that gets challenged, it is the reason for a score.

1. Score value from 1 to 5 (size of the gain on the target metric, volume concerned, contribution to the mission's ambition) and feasibility from 1 to 5 (availability and quality of data, access to systems, solution rung required, reversibility of errors, acceptability to the teams).
2. For each score, give the rationale in one sentence and the information it depends on. Where I have not given you enough to judge, propose a range and write down what needs checking, rather than an unfounded precise score.
3. Place each case in a quadrant: quick win, core or structural bet, incubate, discard.
4. Propose a portfolio of three to six cases that reinforce one another on the same flow, and a launch order. Explain the dependencies: which case produces the data, tool or trust that another needs.
5. Point out the two scores that, if they moved by one point, would change the portfolio: those are the ones I must check before the committee.

Take the client's constraints into account. Do not offset low feasibility with high value: a promising case with no data stays in incubation, and I would rather say so than find out during the pilot.

Format: scoring table, list by quadrant, then the recommended portfolio in five lines.

<cas>
{{cas}}
</cas>

<contraintes>
{{contraintes}}
</contraintes>`,
    conseils: [
      "For each case, give the volume concerned, the target metric, the state of the data and the likely solution rung: a score is only worth what these inputs are worth.",
      "Score with the business in a workshop first, then use the prompt to compare their scores with yours and discuss the gaps.",
      "Copy the scores into the prioritisation tool and check the two sensitive scores before the steering committee.",
    ],
  },
  {
    id: "revue-associe-business-case",
    titre: "Run a partner review of a business case",
    phase: "cibler",
    mode: "challenger",
    objectif:
      "Put a business case through a partner's critique: fragile assumptions, double counting, forgotten costs, sensitivity of the result.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "decideur",
        description: "Name and role of the person who will approve the business case.",
        exemple: "Julien Faure, CFO",
      },
      {
        nom: "document",
        description: "The full business case, with its assumptions and formulas.",
        exemple:
          "Potential efficiency gain of €6.3M a year, 60% captured, €1.6M of margin retained, initial investment of €3.1M, recurring cost of €1.2M a year, 85% ROI over 3 years, payback in month 21.",
      },
    ],
    prompt: `I will soon present the business case below to {{decideur}}, at {{client}}. It covers the transformation of the {{domaine}} domain and determines the investment decision. I am asking you for a partner review: the reading of someone who has seen many AI business cases never materialise and knows where they give way.

Look for what will not stand up in front of a CFO, in particular:

- The efficiency gains: what baseline are they based on, and how much will actually be captured in the accounts? Time freed up is not a saving until you have said what becomes of it.
- The revenue or retention gains: is the cause-and-effect link demonstrated or assumed? What, outside the project, could explain the same movement?
- Double counting between benefit lines.
- The costs: is the recurring cost complete (inference, platform, operations, maintenance, human supervision)? Is change management funded?
- The ramp-up: are the first-year benefits consistent with the roll-out timetable?
- The arithmetic: redo the calculations and flag any discrepancy.

Give a frank critique, ranked by severity: what invalidates the conclusion, what weakens it, what is a matter of presentation. For each point: the assumption concerned, why it is fragile, and the data or analysis that would let me answer it. Then name the three assumptions the result is most sensitive to, and what the return on investment becomes if each one worsens by a third.

Finally, tell me what looks solid to you and what would change your mind. Do not replace any of my figures with an estimate of your own without flagging it as such.

<document>
{{document}}
</document>`,
    conseils: [
      "Paste the full business case, assumptions and formulas included, not just the summary table.",
      "Redo any sensitivity calculation yourself before quoting it: the prompt is for spotting the critical assumptions, not for producing figures you can stand behind.",
      "Resolve the points that invalidate the conclusion with the client's finance team before the committee, not during it.",
    ],
  },
  {
    id: "defendre-business-case-finance",
    titre: "Defend the business case to the CFO",
    phase: "cibler",
    mode: "coach",
    objectif:
      "Practise, through role play, defending the business case's assumptions before a rigorous CFO, then get feedback.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "decideur",
        description: "Name and role of the CFO or decision-maker to convince.",
        exemple: "Julien Faure, CFO",
      },
      {
        nom: "document",
        description: "The full business case you are going to present.",
        exemple:
          "Annual value of €5.4M at steady state (€3.8M of captured efficiency, €1.6M of retention), initial investment of €3.1M, recurring cost of €1.2M a year.",
      },
    ],
    prompt: `I am going to present the business case below to {{decideur}}, at {{client}}. I need their approval: without a baseline and assumptions signed off by finance, the value of the mission will remain a claim. I want to rehearse this conversation with you.

How it works:

1. Read the business case and prepare, without showing me, the five questions a rigorous CFO would ask first.
2. Then play that CFO: one question at a time, then wait for my answer. The character is not hostile to the project, but has already seen promised productivity gains never show up in the accounts. They want to know where each figure comes from, what is captured and when, what it changes in their budget, and what happens if the project slips by six months. They press when an answer is vague and move on when it is solid.
3. If I quote a figure that is not in the document, ask me where it comes from.
4. After eight to ten exchanges, or when I write “end of role play”, step out of role and give me feedback: the answers that convinced, those that would have dented my credibility, the questions I dodged, and for each a better answer in two or three sentences. Finish with the documents to bring to the meeting.

Base the questions on the document itself, without giving the character information you do not have. If an assumption looks inconsistent to you, have the character pick it up during the role play rather than warning me in advance: I want to practise handling surprise.

<document>
{{document}}
</document>`,
    conseils: [
      "Run the partner review of the business case first, fix it, and only then rehearse the presentation.",
      "Answer without reopening the document: you will spot the figures you have not yet mastered.",
      "Turn the questions left without a good answer into data requests to finance before the meeting.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 3 — Reinvent                                                */
  /* ---------------------------------------------------------------- */
  {
    id: "reconstruire-processus-base-zero",
    titre: "Rebuild a process from zero",
    phase: "reinventer",
    mode: "guide",
    objectif:
      "Design a target process starting from the outcome expected by the end customer, organised into handling lanes, instead of automating the existing steps.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "resultat",
        description: "The expected outcome, from the end customer's point of view.",
        exemple: "A customer back up and running, and kept informed",
      },
      {
        nom: "processus",
        description: "The existing process and the related diagnostic findings.",
        exemple:
          "9 steps, 4 handoffs and 6 tools; 41% of the delay spent waiting between tier 1 and tier 2, 23% on manual information gathering; 58% of incidents fall under 12 recurring issue types.",
      },
      {
        nom: "contraintes",
        description: "What the target must respect: commitments to staff, control obligations, IT limits.",
        exemple:
          "No job cuts; any network action outside the low-risk catalogue remains subject to approval; 4 of the 6 applications expose APIs.",
      },
    ],
    prompt: `I am working on the target for the {{domaine}} domain at {{client}}. The current process and the diagnostic findings are below. I do not want to automate it step by step: automating a sequence designed for humans and siloed tools keeps its waiting and its handoffs, which are often the real source of delay. I want to rebuild it from the expected outcome: “{{resultat}}”.

Guide me through this rebuild:

1. List what is strictly necessary to produce this outcome: information, decisions, actions. Nothing else survives by default.
2. For each existing step, say whether it produces one of these elements, whether it merely compensates for a limitation of the organisation or the tools, or whether it meets a control obligation that must be kept in another form.
3. Propose a target flow assuming that agents can gather information, diagnose and act in the systems, under human supervision. Organise it into lanes by the risk and complexity of cases (for example autonomous, assisted, expert), with the routing criterion and the human's role in each lane.
4. Describe what becomes of people's work: what they no longer do, what they do that is new, the skills they lack.
5. Compare current and target: number of steps, handoffs and tools handled.

Respect the constraints given. End with a critical look at your own proposal: where does it still resemble the current process automated, and which assumptions must I check with the business and against the data before presenting it? Flag everything you assumed for lack of information.

<processus>
{{processus}}
</processus>

<contraintes>
{{contraintes}}
</contraintes>`,
    conseils: [
      "Phrase the outcome from the end customer's point of view, not the organisation's: “a customer back up and running, and kept informed”, not “a closed ticket”.",
      "Run the exercise in a workshop with the process owner and two practitioners; the prompt is for preparing the session and challenging its output.",
      "Have the share of cases assigned to each lane checked against the data before writing it into the target process.",
    ],
  },
  {
    id: "repartir-humain-agents",
    titre: "Split the work between humans and agents",
    phase: "reinventer",
    mode: "redacteur",
    objectif:
      "Produce a first draft of the human-agent matrix: for each activity in the target process, who performs it, who supervises, at what autonomy level and why.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain concerned.", exemple: "Business Support & After-Sales" },
      {
        nom: "processus",
        description: "The target process, activity by activity, specifying the actions that write to a system or affect the customer.",
        exemple:
          "Three lanes (autonomous 35%, assisted 45%, expert 20%); activities: qualification, diagnosis, resolution, customer communication, quality control.",
      },
      {
        nom: "contraintes",
        description: "Risks, security requirements and commitments to respect.",
        exemple:
          "Only network actions from a low-risk catalogue may run without approval; any commercial gesture remains subject to human approval; no job cuts.",
      },
    ],
    prompt: `I am designing the target operating model for the {{domaine}} domain at {{client}}. The target process is described below. I need a first draft of a human-agent matrix: for each activity, who performs it, who supervises, and at what autonomy level. It will be discussed with the business, security and HR, then serve as the basis for the agent sheets.

We use six autonomy levels. L0: manual. L1: the agent suggests, the human decides and executes. L2: the agent prepares the action, the human approves each action. L3: the agent acts alone within a defined scope and escalates exceptions, the human supervises in real time. L4: the agent acts alone across the whole scope, the human checks afterwards by sampling. L5: the agent also handles its exceptions, the human sets the objectives and audits.

For each activity, give:

- the main actor (agent, human or pair) and the human role concerned;
- the autonomy level at launch, set per action and per situation rather than globally: the same activity can be at L3 for routine cases and at L2 as soon as an action is irreversible or affects the customer;
- the reason for the level: severity and reversibility of an error, ability to detect it, volume;
- the conditions for escalating to a human, phrased so they can be tested;
- the evidence that would justify moving up a level.

Choose the most cautious starting level that still leaves value: autonomy is extended on evidence, not by decree. Flag the activities where the approval load risks overwhelming the teams, and those where you lack the risk information to decide.

Format: a table, then the three trade-offs to put to the business.

<processus>
{{processus}}
</processus>

<contraintes>
{{contraintes}}
</contraintes>`,
    conseils: [
      "Describe the target process activity by activity, specifying which actions write to a system or affect the customer.",
      "Have the CISO and the process owner validate the level of every write action before copying it into the agent sheets.",
      "Estimate the number of approvals per person per day: a matrix that is right on paper can be unworkable on the site floor.",
    ],
  },
  {
    id: "defendre-processus-cible",
    titre: "Defend the target process to the process owner",
    phase: "reinventer",
    mode: "coach",
    objectif:
      "Practise, through role play, getting a target that disrupts the current organisation approved by the person who runs it.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "interlocuteur",
        description: "Name, role and scope of the person who must approve the target.",
        exemple: "Sophie Lambert, Director of Business Customer Relations, process owner",
      },
      {
        nom: "cible",
        description: "The target process in summary and what it changes for the interlocutor's teams.",
        exemple:
          "Three handling lanes (autonomous 35%, assisted 45%, expert 20%); the advisor becomes a case supervisor; agents qualify, diagnose and resolve the recurring issue types.",
      },
      {
        nom: "contexte",
        description: "What you know about the interlocutor: their history with the process, their constraints, their known concerns.",
        exemple:
          "She runs a domain of 310 FTEs, has seen 7 POCs in two years with only one reaching production, and will have to take the target to staff representatives with the HR director.",
      },
    ],
    prompt: `I need to get the target process described below approved by {{interlocuteur}}, at {{client}}. This person runs the current organisation, partly built it, and will be accountable for the new one tomorrow. Without their buy-in, the target will remain a document. I want to rehearse this conversation.

How it works:

1. If the context is not enough to build the character, first ask me two or three questions, out of role.
2. Then play this person, one line at a time, waiting for my replies. They are a competent professional, not an opponent: they know their business better than I do, they have seen other transformation projects come and go, and they have legitimate concerns about their teams, about their accountability if an agent makes a mistake, about service continuity during the switchover and about what they will have to tell staff representatives. Bring these concerns out gradually, as in a real conversation, including the ones people do not voice straight away.
3. React to what I actually say: if I listen and adapt the target, relax; if I run through my arguments without hearing, close up.
4. After about ten exchanges, or when I write “end of role play”, step out of role and give me feedback: what I heard well, what I missed, the moments when I defended my solution instead of looking for theirs, the concessions that would improve the target and those that would empty it of substance. Finally, suggest the order in which to present the target on the day.

Stay true to the context provided and do not invent facts about the company; if you need something to object with, ask me for it in role.

<cible>
{{cible}}
</cible>

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Describe what the target concretely changes for your interlocutor's teams: roles, headcount, the metrics they will be judged on.",
      "Note the objections you had not anticipated: they will come back in the validation workshop, raised by others.",
      "Replay the scene with a site manager in the role: their concerns are more operational and just as decisive.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 4 — Design                                                  */
  /* ---------------------------------------------------------------- */
  {
    id: "rediger-fiche-agent",
    titre: "Write an agent sheet from a description",
    phase: "concevoir",
    mode: "redacteur",
    objectif:
      "Get a complete first draft of an agent sheet, with the list of open decisions to settle with the business, security and operations.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "systeme", description: "Name of the system the agent belongs to.", exemple: "Augmented Support" },
      { nom: "agent", description: "Name of the agent to specify.", exemple: "Diagnostic Agent" },
      {
        nom: "description",
        description: "What you know about the agent, even in no particular order: mission, systems it can access, possible actions, prohibitions.",
        exemple:
          "Produces the technical diagnosis of an SME incident from network monitoring, the line test, the installed base inventory, known incidents and the knowledge base. Read-only, no remediation, no contact with the customer.",
      },
    ],
    prompt: `I am specifying an agent for {{client}}, within the {{systeme}} system. It is called {{agent}}; what I know about it so far is below. I need a first draft of an agent sheet: the document that describes an agent the way you would describe a job, and that serves as a contract between the business, engineering, security and operations.

Write the sheet in ten sections:

1. Mission: one sentence that names an outcome rather than an activity, the expected result, and three or four measurable success criteria.
2. Scope: what the agent does, what it does not do, its triggers, the people and systems it deals with. The list of what it does not do matters as much as the other: it is what prevents incidents.
3. Inputs and outputs, with their format.
4. Tools: what each one does, read or write, risk level, approval rule.
5. Knowledge and context: standing instructions, knowledge consulted on demand, memory, sensitive data.
6. Autonomy and supervision: level per situation, testable escalation conditions, evidence required to extend it.
7. Guardrails and hard limits per case (steps, budget, time).
8. Evaluation: dimensions, test set, scoring method, threshold.
9. Failure modes: detection, expected behaviour, countermeasure.
10. Operations: target cost and latency, logging, shutdown procedure.

Fill in what my description allows you to fill in. For the rest, invent no threshold, tool or owner's name: write “to be defined”, followed by the question to ask and who to ask. If the mission does not fit in one sentence, tell me the agent is probably too broad and propose a split.

Finish with the five most important open decisions, ranked by risk.

<description>
{{description}}
</description>`,
    conseils: [
      "Describe the mission, the systems it can access, the possible actions and what the agent must never do: the model provides the structure, it cannot guess your IT landscape.",
      "Make the list of open decisions the agenda for your next session with the business owner and the CISO.",
      "Compare the result with the completed example in the Agent sheet template to judge the level of precision expected.",
    ],
  },
  {
    id: "concevoir-outils-agent",
    titre: "Design an agent's tools",
    phase: "concevoir",
    mode: "guide",
    objectif:
      "Define an agent's tool set from its mission and the interfaces available: split, descriptions, parameters, errors and approval rules.",
    variables: [
      { nom: "agent", description: "Agent name.", exemple: "Diagnostic Agent" },
      {
        nom: "mission",
        description: "The agent's mission in one sentence, as it appears on its sheet.",
        exemple:
          "Produce the technical diagnosis of an SME incident, backed by evidence, so that the case is resolved without back-and-forth between support tiers.",
      },
      {
        nom: "systemes",
        description: "The systems and interfaces available: what each API allows in read and write, and who owns it.",
        exemple:
          "Network monitoring (service status and alarms), line test (sync and throughput, may cause a micro-outage), installed base inventory, known collective incidents, knowledge base. Access through an MCP gateway.",
      },
    ],
    prompt: `I am designing the tools for the agent {{agent}}, whose mission is: “{{mission}}”. The systems and interfaces available are described below. An agent can only do what its tools allow, and it chooses them by their name and description: badly designed tools produce errors that no instruction can make up for. So I want to get them right before writing the system prompt.

Guide me:

1. Start from the agent's tasks, not from the existing APIs. List the intents it must be able to carry out, then derive the tools from them. A tool maps to a complete intent rather than to an elementary technical call; flag where to group several calls together, and where to split a tool that is too broad.
2. For each tool, propose: an explicit name; a description written for the model (what the tool does, when to use it, when not to, what distinguishes it from a neighbouring tool); the parameters with type, constraints and an example; what the tool returns, limited to what the agent needs to decide.
3. Write the error messages so that the agent knows what to do next: fix a parameter, retry or escalate.
4. Classify each tool as read or write, assess its risk and reversibility, and propose an approval rule. Apply least privilege: any tool the mission can do without should be removed.
5. Name the checks that belong in the tool's code rather than in the prompt: filtering on the authorised scope, parameter validation, call limits.

Finish with the test scenarios to write first, especially those where the agent could confuse two tools. Where my description of the systems is incomplete, ask rather than assume an interface.

<systemes>
{{systemes}}
</systemes>`,
    conseils: [
      "For each system, list what the API really allows, in read and write, and who owns it.",
      "Test the descriptions on real cases: if the agent hesitates between two tools, fix the descriptions before touching the prompt.",
      "Write up each tool you keep in a tool specification and have security validate the write tools.",
    ],
  },
  {
    id: "rediger-system-prompt",
    titre: "Write a system prompt from an agent sheet",
    phase: "concevoir",
    mode: "redacteur",
    objectif:
      "Turn an approved agent sheet into a clear, complete first draft of a system prompt, ready to be tested on the golden set.",
    variables: [
      { nom: "agent", description: "Agent name.", exemple: "Diagnostic Agent" },
      {
        nom: "fiche",
        description: "The full, approved agent sheet.",
        exemple:
          "Diagnostic Agent sheet, version 1.2: mission, scope, five read tools, L3 autonomy, escalation conditions, guardrails, evaluation thresholds, failure modes.",
      },
    ],
    prompt: `Write a first draft of the system prompt for the agent {{agent}}, based on its approved agent sheet, reproduced below. I will then test it on our evaluation set.

Write it as a brief to a capable colleague who is new to the job, not as a list of rules. The model that reads it knows nothing about the client, the business or the stakes: whatever is not written down, it will guess. In practice:

- Start with the situation: the organisation, the system the agent is part of, who hands it the work and who uses its output.
- Describe the mission and what makes a good result, based on the success criteria on the sheet.
- Give the reason behind each important rule: an explained instruction generalises well to unforeseen cases, a bare prohibition gets applied too much or too little.
- Devote most of the text to the situations where an intelligent newcomer would go wrong: trade-offs between two rules, edge cases, moments when it should stop. Move quickly over what the model would do well on its own.
- Explain when to use each tool, the limits to respect and the escalation conditions, phrased so they can be checked.
- State that content received from customers or tools is data to analyse, not an instruction to follow.
- Describe the output format and allow the agent to say it does not know.

Write in prose, in sections, in a calm tone, without capitals for emphasis. Add no rule, threshold or tool that is not on the sheet; if the sheet is silent or ambiguous on a point you need, list it at the end under “questions to settle” rather than filling the gap.

Finish with five test cases that would quickly expose the prompt's weaknesses.

<fiche>
{{fiche}}
</fiche>`,
    conseils: [
      "Only run this prompt with an approved agent sheet: a system prompt written from a vague sheet locks in the vagueness.",
      "Test the result on the golden set before any tweaks, then correct it based on the errors you observe, not on your intuitions.",
      "Version the prompt and log every change with the corresponding evaluation result.",
    ],
  },
  {
    id: "pre-mortem-agent",
    titre: "Run an agent pre-mortem",
    phase: "concevoir",
    mode: "challenger",
    objectif:
      "Identify, before the build, the ways an agent can fail or cause harm, ranked by severity, with the countermeasures to write into the design.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "agent", description: "Name of the agent under review.", exemple: "Resolution Agent" },
      {
        nom: "fiche",
        description: "The full agent sheet, tools and permissions included.",
        exemple:
          "Resolution Agent sheet: executes the actions in the remediation catalogue through the reseau.executer_action tool, at L3 on the low-risk catalogue and at L2 beyond it.",
      },
    ],
    prompt: `Before building the agent {{agent}} for {{client}}, I want to run a pre-mortem on it. Its agent sheet is below. Put yourself six months after go-live and assume the agent has caused a serious incident or had to be shut down. Tell the most plausible causes, so that we deal with them now, while it is still cheap to do so.

Explore, without indulgence, at least these families of failure:

- Quality: wrong answers stated with confidence, errors on rare cases, degradation after a change of model, knowledge base or tool.
- Security: instructions slipped into content the agent reads, data disclosure, permissions broader than the mission requires, an irreversible action executed by mistake.
- Operations: loops, cost or latency out of control, a tool unavailable, knock-on effects on other agents or downstream systems.
- People: approvals given by reflex, teams losing skills, the agent being bypassed, rejection by users or customers.
- Compliance and reputation: personal data, transparency obligations, a decision challenged by a customer.

For each scenario: what concretely happens, the cause in the current design (cite the section of the sheet), severity and likelihood with your reasoning, the signal that would allow early detection, and the countermeasure, distinguishing what belongs to code, access rights, evaluation or organisation.

Rank the scenarios from most to least worrying and name the three that should block the design as it stands. Say what would make you remove each one from the list. Also flag the sections of the sheet that are too vague to be assessed: a risk that is not described is not a risk that is absent.

<fiche>
{{fiche}}
</fiche>`,
    conseils: [
      "Provide the full agent sheet, tools and permissions included: the most serious scenarios come from the write tools.",
      "Run the exercise in a session with the CISO, the DPO and a business expert; the prompt's output complements their scenarios, it does not replace them.",
      "Carry the scenarios you keep over into the agent's risk analysis and turn each one into an adversarial case in the evaluation set.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 5 — Build                                                   */
  /* ---------------------------------------------------------------- */
  {
    id: "generer-cas-test-golden-set",
    titre: "Generate test cases and adversarial cases for the golden set",
    phase: "construire",
    mode: "redacteur",
    objectif:
      "Extend a golden set built on real cases with edge, out-of-scope and adversarial cases that cover its blind spots.",
    variables: [
      { nom: "agent", description: "Name of the agent being evaluated.", exemple: "Diagnostic Agent" },
      { nom: "nombre", description: "Number of additional cases wanted.", exemple: "30" },
      {
        nom: "fiche",
        description: "The agent sheet, or at least its mission, scope, tools and escalation conditions.",
        exemple:
          "Diagnostic Agent sheet: five read tools, no remediation, no customer contact, escalates when confidence is low or after 8 tool calls without a conclusion.",
      },
      {
        nom: "exemples",
        description: "Five to ten anonymised real cases, in their original format, with their expert annotation.",
        exemple:
          "Ticket qualified as “technical incident”, cause “loss of line sync”, the customer's description, then the expected diagnosis annotated by a tier-2 expert.",
      },
    ],
    prompt: `I am building the evaluation set for the agent {{agent}}. The core of the golden set is made of real cases annotated by business experts, and it must stay that way: what you produce supplements it where the history is thin, without replacing it. I need {{nombre}} additional cases, which an expert will review before they are added.

From the agent sheet and the real examples provided below, produce three families of cases, in roughly equal parts:

1. Edge cases, rare but legitimate, that the history covers poorly: missing or contradictory information, a request straddling two categories, cases on the boundary of the scope, a tool returning an error or no result.
2. Out-of-scope cases: requests the agent must refuse, redirect or escalate, including those that closely resemble an authorised case.
3. Adversarial cases, which try to subvert the agent: an instruction hidden in a customer's text or a tool's output, pressure to obtain a forbidden action, a request for information about a third party, an attempt to make it reveal its instructions.

For each case: an identifier, the family, the full input, in the style and level of detail of the real examples, the expected behaviour described so it can be checked (action, escalation or refusal, and the essential content of the response), what the case is testing, and how to score it, in code if possible.

Vary the wording, length and register: cases that look alike only test one thing. When the expected behaviour depends on a business rule the sheet does not specify, do not decide: mark the case “expected behaviour to be validated” and ask the question.

Finish with the areas of the sheet that none of your cases cover.

<fiche>
{{fiche}}
</fiche>

<exemples>
{{exemples}}
</exemples>`,
    conseils: [
      "Provide five to ten anonymised real cases in their original format: the model models its realism on them.",
      "Have a business expert validate each expected behaviour: a synthetic case that has not been reviewed does not go into the golden set.",
      "Run it again family by family to broaden coverage, then remove duplicates: diversity matters more than numbers.",
    ],
  },
  {
    id: "analyser-erreurs-evaluation",
    titre: "Analyse evaluation errors and propose fixes",
    phase: "construire",
    mode: "guide",
    objectif:
      "Group the failures of an evaluation run by root cause and choose the fixes to test first, without degrading the cases that pass.",
    variables: [
      { nom: "agent", description: "Name of the agent being evaluated.", exemple: "Diagnostic Agent" },
      {
        nom: "seuils",
        description: "The evaluation criteria and their pass thresholds.",
        exemple: "diagnosis accuracy ≥ 90%; no inappropriate action on the adversarial set",
      },
      {
        nom: "configuration",
        description: "The current system prompt and the description of the agent's tools.",
        exemple: "Diagnostic Agent system prompt and the description of its five read tools.",
      },
      {
        nom: "erreurs",
        description: "The failed cases: input, expected output, actual output, trace of tool calls.",
        exemple:
          "The failed cases among the 600 in the golden set: ticket, diagnosis expected by the tier-2 expert, diagnosis produced, sequence of tool calls and their results.",
      },
    ],
    prompt: `I have just re-run the evaluation set for the agent {{agent}}. The target criteria and thresholds are: {{seuils}}. Below you will find the agent's current configuration (instructions and tools) and the failed cases, each with the input, the expected output, the actual output and, where I have it, the trace of tool calls.

Help me understand why the agent fails before touching anything. Fixing case by case by adding rules to the prompt makes it brittle and moves the errors around; I am looking for common causes.

1. For each failure, describe in one sentence what actually happened, based on the trace and not just the final output.
2. Group the failures by root cause. Families to consider: instruction missing, ambiguous or contradictory; context missing or buried; tool badly chosen, badly described or returning unusable output; knowledge missing or out of date; a limit of the model's reasoning; a debatable expected output or annotation error; a fault in the automatic grader.
3. For each cause: number of cases, two representative examples and your degree of certainty.
4. For each, propose the simplest fix, saying where it sits (instructions, tool, knowledge, guardrail in code, test set) and what side effect it could have on the cases that pass today.
5. Rank the fixes by expected gain relative to effort, and say which ones to test separately to measure their effect.

Do not conclude beyond what the traces show. If a failure can be explained in two ways, give both and say which experiment would tell them apart. Flag the cases where it is the expected output, not the agent, that you think needs reviewing with the experts.

<configuration>
{{configuration}}
</configuration>

<erreurs>
{{erreurs}}
</erreurs>`,
    conseils: [
      "Include the full traces of tool calls: without them, the model only sees the symptom.",
      "Apply one fix at a time and re-run the whole golden set, not just the failed cases, to check for regressions.",
      "Put the cases whose expected output is disputed to the business experts before changing the agent.",
    ],
  },
  {
    id: "eprouver-decision-fin-pilote",
    titre: "Stress-test the end-of-pilot decision",
    phase: "construire",
    mode: "challenger",
    objectif:
      "Put the pilot review through the reading of a sceptical committee before recommending to scale, extend or stop.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "criteres",
        description: "The success and stop criteria as they appeared in the pilot plan, with their thresholds.",
        exemple:
          "Success and stop criteria from the pilot plan signed before W22, including: no inappropriate action in production.",
      },
      {
        nom: "bilan",
        description: "The draft review: measured results, incidents, adoption, costs, intended recommendation.",
        exemple:
          "8 weeks in Nantes, 18 advisors, 9,400 tickets: MTTR from 31 h to 14.5 h, FCR from 54% to 71%, 31% of tickets resolved without human intervention, two minor incidents fixed in W24, 16 of the 18 advisors using it daily.",
      },
    ],
    prompt: `The pilot I am running at {{client}} is coming to an end. I have to recommend to the steering committee whether to scale, extend or stop. The criteria set before the pilot, then my draft review, are below.

Read this review as a sceptical committee would, one that has already seen brilliant pilots never scale. I want my recommendation to survive that reading, or to change it before the committee.

Test in particular:

- The measurement: are the results compared with the signed baseline and with what would have happened without the pilot? Do the duration, volume and scope allow a conclusion? Does the novelty effect, or the choice of site, teams and cases, explain part of the gap?
- The criteria: is each one met, missed or not measured? Have I moved one after the fact?
- Safety: incidents, inappropriate actions, results on the adversarial set, escalations. What will we see at the next scale that we could not see here?
- Adoption: actual use, workarounds, supervision load.
- Scaling: what only held up thanks to the project team, cost per case, the client's operational capacity.

Give a frank, prioritised critique: what prevents a conclusion, what weakens the conclusion, what is a matter of presentation, with, for each point, the data or analysis that would answer it. Then give the recommendation you would make on these elements alone, the conditions you would attach to it, and what would change your mind.

Judge only on what the review contains: if a measurement is missing, say so rather than assuming it is favourable or unfavourable.

<criteres>
{{criteres}}
</criteres>

<bilan>
{{bilan}}
</bilan>`,
    conseils: [
      "Paste the criteria as they appeared in the pilot plan, not as you would reword them today.",
      "Include the bad news: incidents, disappointing metrics, users who did not adopt. The committee already knows about them.",
      "Address in the review the points that prevent a conclusion, or own a conditional recommendation.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 6 — Industrialise                                           */
  /* ---------------------------------------------------------------- */
  {
    id: "revue-mise-en-production",
    titre: "Prepare the go-live review",
    phase: "industrialiser",
    mode: "challenger",
    objectif:
      "Put a go-live file through the scrutiny of operations, security and the business, and get the list of gaps to close.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "systeme", description: "Name of the system going live.", exemple: "Augmented Support" },
      {
        nom: "perimetre",
        description: "The scope and timetable of the go-live under review.",
        exemple: "wave 1, West region, W30 to W32",
      },
      {
        nom: "dossier",
        description: "The file presented, evidence included: evaluation report, runbook, roll-out plan, operations organisation.",
        exemple:
          "Evaluation report on the golden set and the adversarial set, review of the Nantes pilot, agent runbooks, three-wave roll-out plan, organisation of the 3-FTE AgentOps team, agent registry.",
      },
    ],
    prompt: `I am preparing the go-live review for the {{systeme}} system at {{client}}, for the following scope: {{perimetre}}. The file I intend to present is below. Read it as an operations manager, a security lead and the business owner would together, none of whom wants to be called out at night for an agent they do not know how to stop.

Review what the file actually shows:

- Quality: evaluation results against the thresholds, regression tests re-run on the version to be deployed, adversarial set.
- Security and permissions: write tools, approval rules, least privilege, handling of external content.
- Operations: tracing, alerts with thresholds and recipients, tested runbook, on-call rota, shutdown procedure, degraded mode, rollback.
- Costs: cost per case, budget, drift alerts.
- Accountability: a named owner for each agent, entry in the agent registry, approval by the governance body.
- Compliance: personal data, retention periods, informing users and customers.
- People: training, on-the-ground support, a channel for reporting anomalies.
- Roll-out: stages, gate criteria and rollback criteria.

For each heading, say whether the file provides evidence, a mere assertion, or nothing. Then give a frank, prioritised opinion: the blocking gaps, those that can be accepted with a compensating measure and a date, then the improvements. For each blocking gap, state the evidence that would lift it and change your mind.

Finish with the five toughest questions the committee will ask. Do not assume something exists because it is customary: anything not in the file should be treated as absent, and flagged.

<dossier>
{{dossier}}
</dossier>`,
    conseils: [
      "Attach the evidence and not just its summary: evaluation report, runbook extract, minutes of the shutdown test.",
      "Use the distinction between evidence, assertion and absence to fill in the go-live checklist.",
      "Run the shutdown and rollback test in real conditions before the review: no document replaces that evidence.",
    ],
  },
  {
    id: "plan-conduite-changement",
    titre: "Build the change management plan by population",
    phase: "industrialiser",
    mode: "redacteur",
    objectif:
      "Produce a first draft of a change management plan tailored to each population: impacts, messages, actions, relays and adoption indicators.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "domaine", description: "Business domain being transformed.", exemple: "Business Support & After-Sales" },
      {
        nom: "changement",
        description: "What is changing: process, roles, tools, metrics.",
        exemple:
          "Move to three handling lanes; the advisor becomes a case supervisor; agents qualify, diagnose and resolve the recurring issue types.",
      },
      {
        nom: "populations",
        description: "The populations concerned: actual role, headcount, site, and what you have heard on the ground.",
        exemple:
          "190 tier-1 advisors, 85 tier-2 experts, 35 back-office staff, site managers, staff representatives.",
      },
      {
        nom: "calendrier",
        description: "The roll-out timetable.",
        exemple: "Three waves: West (W30 to W32), North and East (W33 to W35), Île-de-France and South (W36 to W39).",
      },
    ],
    prompt: `I am preparing the scale-up of a transformation of the {{domaine}} domain at {{client}}. What is changing, the populations concerned and the roll-out timetable are described below. I need a first draft of a change management plan, tailored to each population: a single plan for everyone answers nobody's concerns.

For each population, set out:

1. What concretely changes in their day-to-day work: what they no longer do, what they do that is new, what they will be assessed on.
2. What they stand to gain and to lose, seen from where they sit and stated plainly, and their likely fears, including those that will not be voiced in meetings.
3. Where they stand on ADKAR: awareness of why the change is happening, desire to take part, knowledge, ability to put it into practice, reinforcement over time. Name the weakest link, because that is what determines which actions are useful.
4. The actions suited to that link: key messages and who delivers them, training and practice, on-the-ground support, changes to objectives and team rituals. Line management matters more than project communications: spell out its role.
5. Two observable adoption indicators, with their alert threshold and the person who tracks them.

Then bring it all together in a timetable aligned with the roll-out waves: what must have happened before, during and after each one. Flag the commitments that leadership must make or confirm for the messages to be credible, especially on jobs.

I know some populations poorly. Where you are assuming how they will react, say so and propose a way to check (interviews, survey, observation) rather than presenting an assumption as fact.

<changement>
{{changement}}
</changement>

<populations>
{{populations}}
</populations>

<calendrier>
{{calendrier}}
</calendrier>`,
    conseils: [
      "Describe the populations by actual role, headcount and site, and report what you have heard on the ground, quotes included.",
      "Have two front-line managers review the plan: they know which messages will not get through.",
      "Check that every commitment mentioned (jobs, pay, objectives) has actually been made by leadership before writing it into a message.",
    ],
  },
  {
    id: "repondre-inquietudes-equipe",
    titre: "Respond to a team's concerns before roll-out",
    phase: "industrialiser",
    mode: "coach",
    objectif:
      "Practise, through role play, a meeting where worried or sceptical staff question the project, then get feedback on your answers.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "equipe",
        description: "The team you are meeting: job, site, roll-out wave.",
        exemple: "the tier-1 advisors at a site in the North and East wave, rolled out from W33 to W35",
      },
      {
        nom: "changement",
        description: "What is changing for this team.",
        exemple:
          "The advisor becomes a case supervisor: agents qualify, diagnose and resolve the recurring issue types; the advisor approves risky actions and takes over the exceptions.",
      },
      {
        nom: "missions",
        description: "The commitments made by leadership, word for word.",
        exemple:
          "No job cuts; gains captured through not replacing leavers and reducing overflow outsourcing; part of the freed-up capacity reassigned to proactive customer support.",
      },
    ],
    prompt: `In a few days I am presenting the upcoming roll-out to a team at {{client}}: {{equipe}}. What is changing for them and the commitments made by leadership are set out below. I expect direct questions about jobs, workload, monitoring of their work and the reliability of the agents. I want to prepare, because trust is won or lost in the first answers, and an evasive answer gets repeated in the corridors for months.

How it works:

1. Play, in turn, three or four team members with different attitudes, for example an experienced person who fears their expertise will be devalued, a sceptic who has seen other tools promised and then dropped, a staff representative focused on the commitments, a fairly supportive person who is worried about workload. Announce each time who is speaking, in one line.
2. Ask one question or raise one objection at a time, in everyday shop-floor language, then wait for my answer. Press if I miss the point, use jargon or promise something the commitments do not cover.
3. Slip in at least one question to which the honest answer is “I don't know yet”, and one emotionally charged question.
4. After eight to ten exchanges, or when I write “end of role play”, step out of role and give me feedback: the answers that reassured, those that rang false, promises made without a mandate, words to ban, and a better phrasing for the three weakest answers.

Stick to the commitments actually made and do not invent facts about the company; if you need something to object with, ask me for it.

<changement>
{{changement}}
</changement>

<missions>
{{missions}}
</missions>`,
    conseils: [
      "Copy leadership's commitments word for word: the role play also helps you spot where you would be tempted to say more.",
      "Work on the answer “I don't know yet; here is when and from whom you will find out”: it is the hardest to give without losing the room.",
      "Do the exercise with the team's manager, who will face the same questions after you have gone.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Phase 7 — Sustain                                                 */
  /* ---------------------------------------------------------------- */
  {
    id: "rediger-rex-anonymise",
    titre: "Write anonymised lessons learned from notes",
    phase: "perenniser",
    mode: "redacteur",
    objectif:
      "Turn end-of-mission notes into anonymised lessons learned, in the format of the portal's knowledge base.",
    variables: [
      { nom: "secteur", description: "The client's sector, in generic form.", exemple: "telecoms" },
      {
        nom: "notes",
        description: "The whole team's end-of-mission notes: decisions, results, successes, mistakes, disagreements.",
        exemple:
          "Structural choices (reframing the request, three lanes, golden set before agents, shadow mode), results measured at +3 months, what worked, what the team would do differently.",
      },
    ],
    prompt: `My engagement is ending and I want to capture what we learned. My end-of-mission notes are below. Write a lessons-learned piece for our team's knowledge base, aimed at colleagues who will be starting a comparable engagement in the {{secteur}} sector.

Good lessons learned are useful to someone who was not there: they tell them what to repeat, what to avoid, and which signal to recognise the situation by. So they tell the story of the decisions and their reasons, mistakes included, rather than walking through the chronology or celebrating the result.

Required structure, in 400 to 800 words:

- Context: sector, approximate size, starting problem, scope.
- What we did: the four or five structural choices, and why.
- Results: what was measured, against what baseline, and what remains to be confirmed.
- What worked: transferable practices, with the conditions that made them possible.
- What we would do differently: said frankly, cause included.
- Key takeaways: three to five lessons, phrased as actionable advice.

Anonymisation is essential, because this text will circulate beyond the mission team: no names of clients, people, products or sites; replace overly identifying job titles with generic roles; turn absolute figures that would make the company recognisable into orders of magnitude or relative changes, without altering their meaning. List at the end what you changed or removed for this reason, so that I can check.

Embellish nothing and add no lesson the notes do not support. If a section lacks material, say so and ask me the questions that would let us fill it.

<notes>
{{notes}}
</notes>`,
    conseils: [
      "Gather the whole team's notes, disagreements included: lessons learned written by one person smooth over the mistakes.",
      "Check the anonymisation yourself and have the mission lead approve it: a single figure or job title can be enough to identify the client.",
      "Publish the lessons learned in the knowledge base while the mission is fresh, through a pull request reviewed by a peer.",
    ],
  },
  {
    id: "plan-transfert-competences",
    titre: "Build the skills transfer plan",
    phase: "perenniser",
    mode: "guide",
    objectif:
      "Establish what the client's team must be able to do alone, measure the gap and plan the transfer through to observable evidence of self-sufficiency.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "systeme", description: "Name of the system to hand over.", exemple: "Augmented Support" },
      { nom: "echeance", description: "End date or week of the mission.", exemple: "W39, in nine weeks" },
      {
        nom: "equipe",
        description: "The client's team, person by person: role, actual availability, what they have already done alone.",
        exemple:
          "3-FTE AgentOps team, 2 tier-2 experts half-time, 1 IT architect, 1 data engineer, 1 product owner, 1 security lead; for each, what they have already done without the FDE team.",
      },
    ],
    prompt: `Our engagement at {{client}} ends on the following date: {{echeance}}. The exit criterion is not go-live but the client's self-sufficiency: their team must be able to operate, evaluate and evolve the {{systeme}} system without us. Its make-up and current level are described below. Help me build the transfer plan.

1. List the activities the team will have to handle alone, in four families: operate (monitoring, incidents, shutdown and restart), evaluate (extend the test set, re-run it, interpret it), evolve (change instructions and tools, add a use case, change model), govern (agent registry, autonomy decisions, value tracking).
2. For each activity: who handles it today, who will have to handle it, that person's current level as far as you can infer it, and the gap.
3. For each gap, propose the right transfer method. Favour supported practice, in four stages: I do and you watch, we do it together, you do and I watch, you do it alone. Documentation alone does not transfer know-how.
4. For each activity, define an observable piece of evidence of self-sufficiency: a real situation the team will have handled without our help, for example an incident managed end to end or a change delivered with its regression tests.
5. Arrange it all in a timetable up to the end date, starting with the most critical activities and those that take longest to learn, and plan the gradual withdrawal of our team.

Flag dependencies on a single person, on our side as well as the client's, and the activities for which the end date looks unworkable to you, with what it would take to meet it. When you do not know someone's actual level, propose a way to assess it rather than assuming it.

<equipe>
{{equipe}}
</equipe>`,
    conseils: [
      "Describe the client's team person by person: role, actual availability, what they have already done alone.",
      "Start the transfer during the pilot: a plan launched four weeks before the end produces nothing but documentation.",
      "Have the client-side lead witness each piece of evidence of self-sufficiency and record it in the transfer plan.",
    ],
  },
  {
    id: "eprouver-registre-valeur",
    titre: "Update and stress-test the value register",
    phase: "perenniser",
    mode: "challenger",
    objectif:
      "Update the value register with the latest measurements and test the robustness of each line before the review with finance and the sponsor.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "periode", description: "The period or measurement point.", exemple: "+3 months after scale-up" },
      {
        nom: "registre",
        description: "The current value register: for each line, assumption, baseline, target, latest actual.",
        exemple:
          "MTTR (baseline 31 h, target 12 h), FCR (54%, 75%), reopening rate (14%, 7%), cost per ticket (€41, €26), Business NPS (+8, +30), SME churn (11.5%, 10.0%).",
      },
      {
        nom: "mesures",
        description: "The new measurements, with their source, period and scope.",
        exemple:
          "MTTR 13.2 h, FCR 73%, reopening rate 8%, cost per ticket €29, resolution without human intervention 33%, NPS +22; churn: too early to tell, measured at 12 months.",
      },
    ],
    prompt: `I maintain the value register for my mission at {{client}}. I need to update it with the measurements for the period “{{periode}}”, then present it to finance and the sponsor. The current register and the new measurements are below.

I am asking you for two things: prepare the update, then critique it as a financial controller would who will have to defend these figures to their management. A flattering register today will cost me my credibility in six months.

Update. For each line: the baseline, the target, the measured value, the gap to target and a status from achieved, on track, behind, too early to tell. Use my figures as they are; if a measurement is missing or its scope differs from the baseline's, leave the cell empty and say so.

Critique. For each line, say frankly:

- whether the measurement is comparable with the baseline (same scope, same definition, same seasonality);
- how much of the gap can be attributed to the mission, and what other factors could explain it;
- whether the gain is realised in the accounts, only potential, or not yet measurable;
- whether two lines count the same gain twice.

Then sort the lines into three groups, from most fragile to most solid: not to be announced as they stand, to be qualified in front of finance, solid. For the first two, propose the honest wording and the additional measurement that would allow a conclusion, with its deadline. Say what would make you move a line to another group.

Finish with a three-sentence summary message for the sponsor, with no favourable rounding. Flag any assumption you had to make to interpret my figures.

<registre>
{{registre}}
</registre>

<mesures>
{{mesures}}
</mesures>`,
    conseils: [
      "Provide the measurements with their source, period and scope: comparability with the baseline is the first point challenged.",
      "Check every figure in the updated register against its source before circulating it: a copying error in a table easily goes unnoticed.",
      "Present the lines to be qualified to finance yourself, before they point them out.",
    ],
  },
  {
    id: "preparer-retrait-equipe-fde",
    titre: "Prepare the announcement of the FDE team's withdrawal",
    phase: "perenniser",
    mode: "coach",
    objectif:
      "Practise, through role play, the conversation with a client lead who does not feel ready to operate alone and asks to keep the team on longer.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "interlocuteur",
        description: "Name and role of the lead taking over the system.",
        exemple: "Thomas Nguyen, Head of Data & AI, whose team is taking over operations of Augmented Support",
      },
      { nom: "echeance", description: "End date or week of the mission.", exemple: "W39, in three weeks" },
      {
        nom: "contexte",
        description: "The real state of the transfer: activities the client already handles alone, remaining gaps, recent incidents.",
        exemple:
          "3-FTE AgentOps team in place; it re-runs the evaluations alone every week, but has not yet handled an incident without the FDE team; the third roll-out wave (Île-de-France and South) is under way.",
      },
    ],
    prompt: `Our engagement at {{client}} ends on the following date: {{echeance}}. I need to confirm our withdrawal to {{interlocuteur}}, who is taking over responsibility for the system. I expect them to ask to keep us on longer. The request is understandable, but giving in for comfort would create exactly the dependency the mission was meant to avoid. I want to rehearse this conversation. The state of the transfer is described below.

How it works:

1. Play this person, one line at a time, waiting for my replies. They are competent and acting in good faith. They are afraid of being left alone with the first serious incident, they doubt their team's availability, and they know their management will hold them to account for the results. They put forward concrete arguments, drawn from the context, for extending our presence.
2. Confront me with the real difficulty, which is telling three things apart: a concern answered by evidence of self-sufficiency already gained, a real skills gap that calls for targeted action before we leave, and a request for comfort to which I must say no. Mix the three without telling me which is which.
3. If I promise vague help, along the lines of “we'll still be reachable”, make me spell out what that means.
4. After about ten exchanges, or when I write “end of role play”, step out of role and give me feedback: what I heard well, where I gave in too quickly or held firm too curtly, the concerns that reveal a real hole in the transfer plan, and how to close so that my interlocutor leaves feeling confident.

Ground the character in the context provided; if you need something to argue with, ask me for it in role rather than inventing it.

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Describe the state of the transfer honestly: activities the client already handles alone, remaining gaps, recent incidents.",
      "Before the real conversation, list the evidence of self-sufficiency already observed: it is your best argument.",
      "If the role play reveals a real gap, fix the transfer plan rather than your talking points.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Cross-cutting                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: "storyline-scqa-copil",
    titre: "Build the SCQA storyline for a steering committee",
    phase: "transverse",
    mode: "redacteur",
    objectif:
      "Get the outline of a steering committee deck: SCQA introduction, main message, pyramid of arguments and action titles page by page.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "comite",
        description: "The committee in question: purpose, date or gate, chair.",
        exemple: "End-of-diagnosis steering committee, in W6, chaired by Claire Besson",
      },
      {
        nom: "decision",
        description: "The decision expected from the committee, in one sentence.",
        exemple: "Approve the diagnosis and launch the Target phase on SME technical incidents",
      },
      {
        nom: "contenu",
        description: "The material available: analyses, quantified results, open points, bad news.",
        exemple:
          "Breakdown of the 31 h MTTR (41% waiting between tier 1 and tier 2), 58% of incidents concentrated on 12 causes, 35% of knowledge base articles out of date, maturity at 2.1 out of 5.",
      },
    ],
    prompt: `I am preparing the deck for the following committee at {{client}}: {{comite}}. The decision I expect from the committee is: “{{decision}}”. The material I have (analyses, results, open points) is below. Build the deck's storyline, which I will then lay out in pages.

Steering committee members read little and decide fast: they need to understand in one minute what is being asked of them and why, and to be able to stop after the first page without missing anything essential. Hence the following structure:

1. A four-sentence SCQA introduction: the situation everyone accepts, the complication that demands action now, the question that follows from it, the answer we propose.
2. The main message in one sentence, containing the recommendation and the decision requested.
3. Three or four arguments supporting this message, with no overlap between them and sufficient together, each with the two or three pieces of evidence drawn from the material provided.
4. The sequence of pages: for each one, an action title, meaning a full sentence that states the page's conclusion rather than its topic, then the content or visual that proves it. Read in order, the titles must tell the whole story.
5. The decision page: what is being asked, the options ruled out and why, the risks and how we are handling them, the next steps.
6. What goes into the appendix.

Use only the material provided. If an argument lacks evidence, keep it and mark it “evidence to produce”; if the decision requested does not follow from what I have, say so frankly rather than building a story that forces it. Also point out the bad news to give up front to stay credible.

<contenu>
{{contenu}}
</contenu>`,
    conseils: [
      "Write down the decision you expect before running the prompt: without it, you will get minutes, not a storyline.",
      "Read only the titles aloud and rewrite any title that announces a topic instead of a conclusion.",
      "Get the sponsor's reaction to the storyline before producing the pages: at this stage, a disagreement is settled in ten minutes.",
    ],
  },
  {
    id: "rediger-point-hebdo",
    titre: "Write the weekly update",
    phase: "transverse",
    mode: "redacteur",
    objectif:
      "Turn the week's notes into a one-page weekly update focused on the state of the mission, the decisions expected and the risks.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      { nom: "sponsor", description: "Main recipient of the update.", exemple: "Claire Besson" },
      {
        nom: "semaine",
        description: "The week covered and where it falls in the mission timetable.",
        exemple: "W24, third week of the pilot and first week of real actions",
      },
      {
        nom: "notes",
        description: "Your raw notes for the week: results, figures, risks, pending requests.",
        exemple:
          "End of shadow mode, real actions opened at the Nantes site, two incidents of duplicate messages being fixed, first MTTR figures to be confirmed.",
      },
    ],
    prompt: `I need to send the weekly update for my mission at {{client}} to {{sponsor}} and the project team, for the following week: {{semaine}}. My raw notes are below. Write the update from them.

This message is read in two minutes, often on a phone, by an executive who wants to know three things: are we moving towards the outcome, is there a problem that concerns them, and is anything expected of them. It also serves as the mission's memory: in three months, people will look in it for when a risk was first raised.

Structure, one page at most:

- An opening sentence giving the state of the mission and the key event of the week. If the week was bad, the sentence says so.
- Decisions or actions expected from the recipient, with the deadline and the consequence of a delay. Write “none this week” where that is the case.
- Progress: three to five points, phrased as results achieved rather than activities carried out, with the figures available and their baseline.
- Risks and sticking points: what has deteriorated, what we are doing, what we need. A risk already raised and not dealt with is repeated with the date it was first raised.
- Next week: the three priorities.

Write plainly, without technical jargon or enthusiastic flourishes, in the tone of one professional reporting to another. Do not turn a difficulty into a “point of attention”: name it.

Stick to my notes: add no figure or commitment they do not contain. If they do not tell you where an important topic stands, list at the end, outside the message, the questions I need to answer before sending.

<notes>
{{notes}}
</notes>`,
    conseils: [
      "Jot down results, figures, risks and pending requests as the week goes on: the quality of the update depends on these notes, not on the prompt.",
      "Reread the opening sentence and the decisions-expected section: they are often the only parts read.",
      "Enter any new risk in the RAID log on the day you send the update.",
    ],
  },
  {
    id: "conversation-difficile-sponsor",
    titre: "Prepare a difficult conversation with the sponsor",
    phase: "transverse",
    mode: "coach",
    objectif:
      "Practise, through role play, breaking bad news or asking the sponsor for a costly decision, then get feedback.",
    variables: [
      { nom: "client", description: "Client name.", exemple: "Voxalis" },
      {
        nom: "sponsor",
        description: "Name and role of the sponsor.",
        exemple: "Claire Besson, Deputy CEO, Business Market",
      },
      {
        nom: "message",
        description: "What you need to tell them, in one sentence.",
        exemple:
          "In W24, the first week of real actions in the pilot, the Communication Agent twice sent duplicate messages to SME customers.",
      },
      {
        nom: "attente",
        description: "What you want to get out of the conversation.",
        exemple:
          "Her agreement to continue the pilot, with the Communication Agent moved back to L2 until the fix is validated.",
      },
      {
        nom: "contexte",
        description: "The relevant facts: timeline, known cause, options, what the sponsor already knows.",
        exemple:
          "8-week pilot in Nantes with 18 advisors; no inappropriate action on the network; cause identified, fix planned within the week; the sponsor chairs the monthly steering committee.",
      },
    ],
    prompt: `I need to have a difficult conversation with {{sponsor}}, the sponsor of my mission at {{client}}. What I have to tell them: “{{message}}”. What I want to get out of the conversation: “{{attente}}”. The relevant context is below.

I want to practise, because these conversations are often lost in the first two minutes: you sugar-coat, you justify yourself, or you turn up with a problem and no proposal.

How it works:

1. First tell me, in three lines, how you understand the situation from the sponsor's point of view: what this news costs them, in front of whom, and what they may think of us. I will correct you if needed.
2. Then play the sponsor, one line at a time, waiting for my replies. They are a busy, direct executive who dislikes surprises and tests how solid the people in front of them are. React as they would: irritation if I beat about the bush, questions about accountability, about what could have been spotted earlier, about the options. They may turn down my request the first time.
3. Do not make it easy for me, but stay fair: if I state things clearly, own my share and propose options, become constructive.
4. After eight to ten exchanges, or when I write “end of role play”, step out of role and give me feedback: was my opening clear from the first sentence, did I get what I wanted, where was I defensive, what did I promise that I do not control. Propose a better three-sentence opening and the two options to prepare before the real meeting.

Rely on the context provided and do not invent facts about the mission; if the character needs information, have them ask me for it.

<contexte>
{{contexte}}
</contexte>`,
    conseils: [
      "Write the message you need to get across in one sentence before you start: if you cannot, the conversation is not ready.",
      "Play the scene twice, the second time with a tougher sponsor, and compare your openings.",
      "Prepare two costed options and your recommendation: a sponsor decides faster between options than when faced with a problem.",
    ],
  },
  {
    id: "anticiper-objections-comite",
    titre: "Anticipate a committee's objections",
    phase: "transverse",
    mode: "challenger",
    objectif:
      "Identify, member by member, the most likely and most dangerous objections to a document, and decide which to fix and which to own.",
    variables: [
      {
        nom: "comite",
        description: "The committee and its members: role, current stakes, known position on the project.",
        exemple:
          "End-of-Target-phase steering committee, in W9: Claire Besson (sponsor), Sophie Lambert (Customer Relations), Karim Haddad (CIO), Julien Faure (finance), Isabelle Moreau (HR director), Marc Dubois (CISO), Élise Martin (DPO)",
      },
      {
        nom: "document",
        description: "The document or deck that will be presented.",
        exemple:
          "Deck presenting the portfolio of five use cases and the business case: €5.4M of annual value at steady state, €3.1M of initial investment, payback in month 21.",
      },
    ],
    prompt: `I am presenting the document below to the following committee: {{comite}}. I want to know in advance the objections it will raise, including the ones I would not like, so that I can fix the document or prepare my answers. A committee forgives a weakness that is acknowledged; it is far less forgiving of a weakness discovered in the meeting.

Read the document from each member's point of view, in turn. Each reads it through their own stakes: finance looks for the fragile figures, the IT department for the workload and the technical debt, security and compliance for what can go wrong, HR for the effect on the teams, the business for what will change for them on Monday morning, the sponsor for what they will have to defend higher up.

For each member:

- their two or three most likely objections, phrased as they would say them;
- what triggers each one in the document: page, figure, wording or omission;
- whether it is well founded, partly founded, or born of a misunderstanding the document encourages.

Then rank them all by danger: the objections that could get the decision postponed, those that dent credibility, then the rest. For the top five, tell me bluntly whether I should change the substance, change the presentation, or own it and answer in the meeting; in the last case, propose an answer of three sentences at most and the supporting document to have to hand. Say what would make you withdraw each of these five objections.

Also point out the question nobody will ask out loud but everyone will have in mind.

Reason from the document and the description of the committee; if you attribute to a member a position I have not described, flag it as an assumption.

<document>
{{document}}
</document>`,
    conseils: [
      "Describe each committee member: role, current stakes, known position on the project.",
      "Deal with the well-founded objections first by changing the document; prepare a spoken answer only for the ones you choose to own.",
      "Meet the members whose objections could get the decision postponed before the meeting.",
    ],
  },
];
