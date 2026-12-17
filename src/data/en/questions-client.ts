/**
 * English version of src/data/questions-client.ts: same exports, same identifiers, translated text.
 * Questions to ask the client, phase by phase and by interviewee, phrased as they are asked,
 * to surface facts (a case, a figure, a name, a date) rather than opinions.
 */
import type * as FR from "../questions-client";

export type { GroupeQuestions } from "../questions-client";

export const QUESTIONS_CLIENT: typeof FR.QUESTIONS_CLIENT = {
  /* ---------------------------------------------------------------- */
  cadrer: [
    {
      interlocuteur: "Sponsor",
      objectif:
        "The expected business outcome, its magnitude, its deadline, and what the sponsor is prepared to decide personally.",
      questions: [
        "Which figure do you want to see move within a year, and who measures it today?",
        "If we do nothing, what happens in eighteen months, and who pays the price?",
        "What has already been tried on this, and why was it not enough?",
        "Which decisions can you take alone, and which go up to the executive committee?",
        "Under what conditions would you rather we stopped the mission?",
      ],
    },
    {
      interlocuteur: "Process owner and business",
      objectif:
        "Their real commitment (time, seconded people, access to the field) and their own reading of the problem.",
      questions: [
        "Who in your team can work with us two days a week from next month?",
        "Where does the work get stuck most often, and how do you know?",
        "What in your current organisation must not change under any circumstances?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "Realistic access lead times and the technical constraints that shape the schedule.",
      questions: [
        "How long does it take, in your organisation, to get read access to a production database, and who signs it off?",
        "Which test environments and which anonymised data can we use from next week?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif:
        "The known red lines before committing to any design.",
      questions: [
        "Which internal rules already govern the use of AI, and who approved them?",
        "Which data must never leave your perimeter, whatever the project?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  diagnostiquer: [
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The process as it is really run, its volumes, its dominant reasons and the reliability of the existing indicators.",
      questions: [
        "Show me the last case you handled, from start to finish.",
        "How many cases a month, and what share is resolved without escalation? Where does that figure come from?",
        "What are the three most frequent reasons, and how long does each one take?",
        "Which indicators do you look at every week, and which ones have you stopped looking at?",
      ],
    },
    {
      interlocuteur: "Field",
      objectif:
        "The real work: the waits between steps, the re-keying and the workarounds that nobody documents.",
      questions: [
        "What did you do yesterday morning between 9 and 11? Show me the screens.",
        "When you wait for someone in order to move forward, who is it, and how long do you wait?",
        "Which personal file or trick do you use that the official tool does not allow?",
        "Which type of case makes you lose the most time, and why?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "Where the information lives, what is accessible through an API, and what the data is really worth.",
      questions: [
        "Which systems hold the information needed to handle a case, and which of them expose an API?",
        "Can we extract twelve months of history? Who has to approve it, and how long will it take?",
        "What share of the knowledge base is up to date, and who is responsible for it?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif:
        "The cost base and the baseline that finance will agree to sign as the starting point.",
      questions: [
        "How do you currently calculate the full cost of a handled case, and what goes into it?",
        "Which baseline would you agree to sign as the starting point of the measurement, and over what period?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  cibler: [
    {
      interlocuteur: "Sponsor",
      objectif:
        "The decision criteria, the time horizon and the appetite for risk.",
      questions: [
        "Between a visible result in six months and twice the value in eighteen months, which do you choose?",
        "What level of agent error would you be prepared to defend in front of your customers?",
        "What must the steering committee show in three months for the executive committee to keep backing the project?",
      ],
    },
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The real value of each opportunity and the organisation's capacity to absorb change.",
      questions: [
        "If this use case worked tomorrow, which indicator would move, and by how much in your view?",
        "How many simultaneous changes can your team absorb without degrading the service?",
        "Which of these use cases are your teams really waiting for, and which do they dread?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "The real feasibility of each opportunity: data, integrations, teams to mobilise.",
      questions: [
        "For this use case, does the data exist, is it reliable, and how often is it updated?",
        "Which integrations need to be built, and which teams need to be mobilised for them?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif:
        "The business case assumptions finance will accept, and how the gains will be captured.",
      questions: [
        "What share of the efficiency gain do you consider genuinely capturable, and through which mechanism: non-replacement, outsourcing, redeployment?",
        "What payback period does your investment committee require?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif: "The opportunities to rule out or to frame from the outset.",
      questions: [
        "Among these use cases, which involve personal data or a decision that affects a customer?",
        "Which one worries you most, and why?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  reinventer: [
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The expected outcome of the process and what can be challenged without taboo.",
      questions: [
        "If you started from a blank sheet, what outcome must the customer get, and how quickly?",
        "Which step in this process exists only because a tool or an organisation imposes it?",
        "Which decisions must remain human, whatever happens, and why?",
      ],
    },
    {
      interlocuteur: "Field",
      objectif:
        "What people want to keep, delegate and control, and what they need in order to trust.",
      questions: [
        "Which part of your work would you like never to do again?",
        "Which part would you not entrust to anyone else, and why?",
        "To accept an agent's proposal, what would you need to see on screen?",
      ],
    },
    {
      interlocuteur: "HR",
      objectif:
        "The social commitments, how roles will evolve and the bodies to involve.",
      questions: [
        "What employment commitments is management prepared to make, in writing?",
        "Which employee representative bodies must be informed or consulted, and within what timeframe?",
        "Which skills will future supervisors need to acquire, and how will you recognise them?",
      ],
    },
    {
      interlocuteur: "Sponsor",
      objectif:
        "Approval of the target and of what it implies for the organisation.",
      questions: [
        "Who will be accountable for the outcome when an agent has acted alone?",
        "Are you prepared to change the organisation and the roles, and not just the tools?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif:
        "Acceptable control conditions for the lanes handled without human intervention.",
      questions: [
        "For cases handled without human intervention, what after-the-fact control would you consider sufficient?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  concevoir: [
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The business rules, the exceptions and the correctness criteria that will feed the golden set.",
      questions: [
        "How does an expert know that a diagnosis is right? Show me three cases where it was not.",
        "Which exceptions does a beginner systematically miss?",
        "Who will annotate the reference cases, how many hours can they spend on it, and who settles a disagreement?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "The tools that can be exposed to agents, the associated rights and the architecture and operations constraints.",
      questions: [
        "For each system, which write action would you agree to expose to an agent, and with what limit?",
        "Which hosting, architecture and logging standards apply to a new component?",
        "Who will step in at 3 a.m. if the system malfunctions?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif:
        "The security, data protection and traceability requirements to build in from the design stage.",
      questions: [
        "Which personal data will the agent see, and on what legal basis?",
        "What trace of an agent decision do you need for an audit, and for how long?",
        "Which abuse scenario worries you most: prompt injection, data leakage, unauthorised action?",
        "Has your legal team qualified this solution against the EU AI Act risk levels?",
      ],
    },
    {
      interlocuteur: "Sponsor",
      objectif:
        "The acceptance thresholds and the rule for widening autonomy.",
      questions: [
        "What error rate, on what type of case, would make the solution unacceptable?",
        "Who will sign off the move from human approval to supervised autonomy for each action, and on what evidence?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif:
        "The operating cost ceiling the design must respect.",
      questions: [
        "Above what cost per case handled does the solution stop being profitable?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  construire: [
    {
      interlocuteur: "Field",
      objectif:
        "Real usage, friction and the level of trust placed in the agents during the pilot.",
      questions: [
        "Show me the last case where you corrected the agent. What should it have done?",
        "When did you redo the work yourself instead of checking the proposal?",
        "How long does it take you to check a proposal?",
        "What would make you stop using the tool tomorrow?",
      ],
    },
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The gaps between measured and expected results, and the conditions for scaling up.",
      questions: [
        "On the shadow mode cases, where do the agent and your teams diverge, and who was right?",
        "What pilot result would be enough for you to scale up?",
        "What has changed in the way the site is organised since the start of the pilot?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "Technical robustness in real conditions and the teams' ability to take over the system.",
      questions: [
        "Which incidents or slowdowns have you seen on the integrations this week?",
        "What would your teams need to take over the code and the evaluations without us?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif: "Compliance with the guardrails as observed in real conditions.",
      questions: [
        "Have you reviewed the traces of the agent's actions? What surprised you?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif:
        "Whether the pilot measurement is comparable with the signed baseline.",
      questions: [
        "Does the pilot measurement follow exactly the method of the baseline you signed? If not, how does it differ?",
      ],
    },
    {
      interlocuteur: "Sponsor",
      objectif: "How the sponsor reads the proof of value.",
      questions: [
        "Which pilot figure would you present to the executive committee, and which one worries you?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  industrialiser: [
    {
      interlocuteur: "Sponsor",
      objectif:
        "The pace of scaling up and the conditions for stopping a wave.",
      questions: [
        "What must be true before launching the next wave?",
        "Who can stop a rollout, and on what signal?",
      ],
    },
    {
      interlocuteur: "Process owner and managers",
      objectif:
        "The teams' capacity to absorb change, and the local relays to rely on.",
      questions: [
        "Which frontline managers will carry the change, and which are holding it back?",
        "From when will newcomers be trained directly in the new way of working?",
        "Which adoption indicators will you look at every week, and who collects them?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "Operability: monitoring, incident management, change process.",
      questions: [
        "Who receives the alert when an agent's quality degrades, and what do they do in the first hour?",
        "How does a prompt or tool change go into production in your organisation, and who approves it?",
        "What happens if the model in use changes version or becomes unavailable?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif:
        "The go-live conditions and the continuous control of agents.",
      questions: [
        "Which controls do you need to see before signing off the go-live?",
        "How often do you want to review the agents' rights and actions?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif: "Control of recurring costs.",
      questions: [
        "What monthly operating budget, and what drift threshold should trigger an alert?",
      ],
    },
    {
      interlocuteur: "HR",
      objectif: "Embedding the new roles in the organisation.",
      questions: [
        "Do the job descriptions, objectives and training paths already reflect the new roles?",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  perenniser: [
    {
      interlocuteur: "Sponsor",
      objectif:
        "The realised value, as the sponsor will defend it, and the next step.",
      questions: [
        "Has the figure you wanted to see move actually moved, and who measured it?",
        "Which domain would you transform next, and with which internal team?",
      ],
    },
    {
      interlocuteur: "Process owner and business",
      objectif:
        "The client team's real self-sufficiency, proven by recent facts.",
      questions: [
        "Who in your team modified an agent on their own this month? Show me the latest change.",
        "On what topic would you still call us, and what would it take to no longer need to?",
        "What changes do you expect in six months, and who will prioritise them?",
      ],
    },
    {
      interlocuteur: "IT and data",
      objectif:
        "The operations team's command of evaluations, incidents and changes.",
      questions: [
        "When did you last replay the evaluations, and what did they show?",
        "How is the golden set enriched with the new cases encountered?",
      ],
    },
    {
      interlocuteur: "Finance",
      objectif:
        "Confirmation of actuals against the baseline and effective capture of the gains.",
      questions: [
        "Are you ready to confirm the actuals against the signed baseline, and by what date?",
        "Where do the gains show up in next year's budget?",
      ],
    },
    {
      interlocuteur: "Field",
      objectif:
        "The real work after the transformation, including what has got worse.",
      questions: [
        "What has changed in your day over the last six months, and what is not as good?",
        "Which type of case do you still systematically pass on to a colleague?",
      ],
    },
    {
      interlocuteur: "Security and compliance",
      objectif:
        "AI governance working in practice, not just on paper.",
      questions: [
        "Has the AI governance committee met this quarter, and what did it decide?",
      ],
    },
  ],
};
