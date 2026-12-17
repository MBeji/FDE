/**
 * English version of src/data/cas-usage.ts: same use cases, same identifiers, same order, translated text.
 * Value and feasibility scores are typical orders of magnitude, to be recalibrated with each client
 * (see /frameworks/matrice-valeur-faisabilite).
 * The autonomy level is the one recommended at the start; it widens on evidence.
 */
import type * as FR from "../cas-usage";

export const casUsage: typeof FR.casUsage = [
  /* ---------------------------------------------------------------- */
  /* Telecoms                                                          */
  /* ---------------------------------------------------------------- */
  {
    id: "telecoms-qualification-routage-tickets",
    titre: "Automatic ticket qualification and routing",
    secteur: "telecoms",
    fonction: "service-client",
    probleme:
      "Incoming tickets are qualified by hand, and classification errors send them to the wrong queue and lengthen resolution time.",
    description:
      "When a ticket is created, the solution reads the customer's message, classifies the reason, extracts the useful information (service, site, symptoms) and enriches the record from the CRM and the installed-base inventory. It then assigns the ticket to the right queue with a priority level. Advisors only pick up low-confidence cases; the rest is checked by sampling.",
    solution: "workflow",
    autonomie: 4,
    leviers: ["delai", "cout", "qualite"],
    kpis: [
      "Qualification error rate",
      "Ticket pick-up time",
      "Share of tickets reassigned after first routing",
    ],
    prerequis: [
      "Ticket history labelled by reason, to build the evaluation set",
      "Read and write API on the ticketing tool and the CRM",
      "A stable reason taxonomy shared across support tiers",
      "A shadow mode period to measure accuracy before switching on live routing",
    ],
    risques: [
      "An ambiguous or overly granular reason taxonomy that caps accuracy",
      "Silent classification drift when new offers or new reasons appear",
    ],
    valeur: 4,
    faisabilite: 5,
    horizon: "gain-rapide",
  },
  {
    id: "telecoms-diagnostic-technique-automatise",
    titre: "Automated technical diagnosis of incidents",
    secteur: "telecoms",
    fonction: "service-client",
    probleme:
      "Diagnosis means checking several monitoring, testing and inventory tools by hand, which eats expert time and delays resolution.",
    description:
      "An agent queries network monitoring, line tests and the installed-base inventory in read-only mode, then correlates the results with known incidents and the knowledge base. It produces a reasoned diagnosis, with its supporting evidence and a confidence level. The advisor or expert validates the diagnosis before any remediation action.",
    solution: "agent",
    autonomie: 3,
    leviers: ["delai", "qualite", "cout"],
    kpis: [
      "Mean time to resolution (MTTR)",
      "First contact resolution rate (FCR)",
      "Diagnosis accuracy measured on a set of labelled cases",
      "Escalation rate to tier 2",
    ],
    prerequis: [
      "Read API on monitoring, line tests and inventory",
      "A set of historical cases whose diagnosis has been labelled by experts",
      "An up-to-date known-incidents database",
    ],
    risques: [
      "A plausible but wrong diagnosis, followed uncritically by a hurried advisor",
      "Incomplete or outdated inventory data that skews the correlation",
    ],
    valeur: 5,
    faisabilite: 4,
    horizon: "coeur",
  },
  {
    id: "telecoms-resolution-autonome-motifs-recurrents",
    titre: "Autonomous resolution of recurring incident types",
    secteur: "telecoms",
    fonction: "service-client",
    probleme:
      "Most incidents fall into a handful of recurring types whose resolution is documented, yet each one waits in a queue for a technician to apply the same procedure.",
    description:
      "A system of specialised agents (qualification, diagnosis, resolution, communication), coordinated by an orchestrator, handles low-risk recurring incident types end to end. The resolution agent only executes actions from a validated remediation catalogue (reset, remote reconfiguration, service restart), and the customer is informed at every step. Any action outside the catalogue, and any failure, is escalated to an advisor with the full case file.",
    solution: "multi-agents",
    autonomie: 3,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Share of tickets resolved without human intervention",
      "Mean time to resolution (MTTR)",
      "Reopening rate",
      "Cost per ticket",
    ],
    prerequis: [
      "A catalogue of remediation actions classified by risk level",
      "Secure write API on network equipment and the ticketing tool",
      "An adversarial set and a shadow mode period before any live action",
      "Real-time human supervision, with the ability to take back control",
    ],
    risques: [
      "An inappropriate action on a customer's network, with immediate impact on their business",
      "The action catalogue widening faster than the evidence justifies",
      "Advisors' concern about how their job will change",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "pari",
  },
  {
    id: "telecoms-communication-proactive-incident",
    titre: "Proactive customer communication during an incident",
    secteur: "telecoms",
    fonction: "service-client",
    probleme:
      "Customers are not kept informed of their incident's progress and call support back, which hurts satisfaction and clogs the queues.",
    description:
      "At each change in ticket status, the solution drafts and sends the customer a clear status message: diagnosis made, action under way, estimated time, service restored. Status messages go out without approval, within a framework of templates and tone rules; any commercial gesture or sensitive message is submitted to an advisor.",
    solution: "workflow",
    autonomie: 3,
    leviers: ["experience", "cout"],
    kpis: [
      "Repeat-call rate for the same incident",
      "Post-incident customer satisfaction (CSAT)",
      "Message compliance checked by sampling",
    ],
    prerequis: [
      "Status-change events available from the ticketing tool",
      "A sending channel (email, SMS) linked to the CRM, with contact preferences",
      "A tone charter and a list of permitted commitments",
    ],
    risques: [
      "A missed time commitment, more damaging than silence",
      "Duplicate or contradictory messages when a ticket is reopened",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "telecoms-assistant-expert-niveau-2",
    titre: "Tier-2 expert assistant: case research and summary",
    secteur: "telecoms",
    fonction: "service-client",
    probleme:
      "Tier-2 experts spend a large share of their time reconstructing a case's history and searching a partly outdated knowledge base.",
    description:
      "The assistant summarises the ticket history, past interventions on the site and similar incidents, then searches the knowledge base for the applicable procedures, citing its sources. The expert leads the case and makes every decision; the assistant also flags any contradictory or outdated articles it comes across.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite"],
    kpis: [
      "Average handling time for a tier-2 case",
      "Daily usage rate among experts",
      "Number of outdated articles flagged and then corrected",
    ],
    prerequis: [
      "An indexed knowledge base, with a validity date and an owner for each article",
      "Read access to ticket and intervention history",
      "Lead experts involved in design and evaluation",
    ],
    risques: [
      "Answers based on outdated articles if the knowledge base is not cleaned up",
      "Low adoption if the assistant is not built into the expert's workstation",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "telecoms-detection-predictive-pannes",
    titre: "Predictive detection of access line faults",
    secteur: "telecoms",
    fonction: "operations",
    probleme:
      "Faults are discovered when the customer calls, even though signs of degradation were visible on the network hours or days earlier.",
    description:
      "The solution continuously analyses line quality measurements, equipment alarms and incident history to spot access lines that are degrading. It produces a prioritised list of at-risk lines, with the probable cause and the suggested preventive action. Operations decide on interventions; no network action is triggered automatically.",
    solution: "workflow",
    autonomie: 1,
    leviers: ["experience", "cout", "risque"],
    kpis: [
      "Share of incidents detected before the customer calls",
      "False alert rate",
      "Number of incidents avoided through preventive intervention",
    ],
    prerequis: [
      "A long, reliable history of line measurements, linked to recorded incidents",
      "Streaming collection of monitoring data",
      "Preventive intervention capacity sized on the operations side",
    ],
    risques: [
      "Insufficient or poorly labelled data, the leading cause of failure for this type of project",
      "False alerts that swamp the teams and discredit the tool",
    ],
    valeur: 4,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "telecoms-correlation-alarmes-supervision",
    titre: "Alarm correlation and root cause analysis in the network operations centre",
    secteur: "telecoms",
    fonction: "operations",
    probleme:
      "A network incident triggers hundreds of cascading alarms, and monitoring operators lose precious time isolating the root cause.",
    description:
      "An agent groups the alarms linked to the same event, drawing on the network topology, recent changes and past incidents. It proposes a probable root cause, the scope of affected customers and the response playbook to apply, then prepares the incident ticket. The operator validates the analysis and triggers network actions personally.",
    solution: "agent",
    autonomie: 2,
    leviers: ["delai", "qualite", "risque"],
    kpis: [
      "Time to identify the root cause",
      "Average restoration time for network incidents",
      "Number of alarms to handle per operator",
    ],
    prerequis: [
      "An up-to-date, queryable network topology repository",
      "Access to alarm feeds and the change log",
      "Formalised response playbooks for standard incidents",
    ],
    risques: [
      "A wrong root cause that sends teams in the wrong direction during a major incident",
      "Unreliable topology on the oldest network segments",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "telecoms-plans-retention-comptes-pme",
    titre: "Retention plans for at-risk SME accounts",
    secteur: "telecoms",
    fonction: "ventes-marketing",
    probleme:
      "Sales reps discover the risk of churn when the cancellation request arrives, too late to act, and have no time to prepare each account.",
    description:
      "The solution cross-references risk signals (repeated incidents, complaints, end of commitment period, falling usage) and drafts, for each at-risk account, a situation note and a proposed action within the authorised commercial grid. The sales rep decides on the offer and leads the conversation; the proposal is logged in the CRM to measure what works.",
    solution: "assistant",
    autonomie: 2,
    leviers: ["revenu", "experience"],
    kpis: [
      "Churn rate of the accounts handled",
      "Conversion rate of retention actions",
      "Recurring revenue preserved",
    ],
    prerequis: [
      "A churn risk score or signals available per account",
      "A consolidated account view: installed base, incidents, billing, commitments",
      "A grid of authorised commercial gestures by segment",
    ],
    risques: [
      "Commercial gestures granted to customers who would not have left",
      "An unreliable risk signal that steers sales reps away from the right accounts",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "telecoms-controle-factures-entreprises",
    titre: "Checking business customer invoices before issue",
    secteur: "telecoms",
    fonction: "finance",
    probleme:
      "Billing errors on bespoke contracts are discovered by the customer and lead to complaints, credit notes and late payments.",
    description:
      "Before each billing cycle, the solution reconciles business account invoices with the contractual terms, the services actually in use and recent changes. It flags discrepancies (a cancelled line still billed, a forgotten discount, a wrong rate), justifies them and prepares the correction. The billing back office approves or rejects each correction; no credit note is issued automatically.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["qualite", "revenu", "experience"],
    kpis: [
      "Disputed invoice rate",
      "Value of credit notes issued for errors",
      "Average payment time for business customers",
    ],
    prerequis: [
      "Contracts and special terms digitised and usable",
      "Read access to billing and the installed-base inventory",
      "A pre-issue correction process agreed with the back office",
    ],
    risques: [
      "Heterogeneous or undigitised contractual terms on older contracts",
      "A volume of false discrepancies that delays the billing cycle",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },

  /* ---------------------------------------------------------------- */
  /* Banking                                                           */
  /* ---------------------------------------------------------------- */
  {
    id: "banque-dossiers-kyc-personnes-morales",
    titre: "Building and reviewing KYC files for legal entities",
    secteur: "banque",
    fonction: "juridique-conformite",
    probleme:
      "Onboarding and periodic reviews of corporate clients tie up analysts for days collecting documents and reconstructing ownership chains.",
    description:
      "The solution reads articles of association, registry extracts and identity documents, reconstructs the ownership chain up to the ultimate beneficial owners and screens the individuals identified against sanctions and politically exposed persons lists. It produces a pre-filled file flagging missing documents, inconsistencies and a proposed risk level. The compliance analyst checks, completes and validates; only the analyst sets the client's classification.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "cout", "risque"],
    kpis: [
      "Onboarding time",
      "Number of files handled per analyst",
      "Share of files passing the second-line control",
      "Backlog of overdue periodic reviews",
    ],
    prerequis: [
      "API access to company registries and sanctions lists",
      "A formalised risk acceptance policy and classification grid",
      "Electronic document management linked to the KYC tool",
    ],
    risques: [
      "A beneficial owner or namesake misidentified, exposing the bank to a supervisory sanction",
      "An audit trail too thin to justify the due diligence in the event of an inspection",
      "Foreign documents or complex ownership structures misinterpreted",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "banque-pre-instruction-alertes-lcb-ft",
    titre: "Pre-investigation of anti-money laundering alerts",
    secteur: "banque",
    fonction: "juridique-conformite",
    probleme:
      "Transaction monitoring tools produce a large majority of false alerts that AML analysts must nevertheless investigate one by one.",
    description:
      "For each alert, an agent gathers the client's KYC profile, transaction history, counterparties and past alerts, then drafts a reasoned analysis proposing closure or escalation. Every element of the analysis points to its source to make checking easier. The analyst reads, corrects and decides; filing a suspicious activity report remains an entirely human decision.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "risque", "delai"],
    kpis: [
      "Average investigation time per alert",
      "Backlog of pending alerts",
      "Agreement rate between the proposal and the analyst's decision",
      "File quality at the second-line control",
    ],
    prerequis: [
      "Read access to the monitoring tool, the client repository and transactions",
      "A set of historical alerts with their decision and its rationale",
      "Approval of the set-up by compliance and permanent control",
    ],
    risques: [
      "A genuine money laundering case closed with no action: criminal risk and regulatory sanction",
      "Analysts approving without reading when volumes are high",
      "Confidentiality of reports and banking secrecy to be guaranteed end to end",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "banque-instruction-credit-immobilier",
    titre: "Processing mortgage applications",
    secteur: "banque",
    fonction: "operations",
    probleme:
      "The time between submitting a mortgage application and issuing the offer loses customers to faster competitors.",
    description:
      "Specialised agents share out the collection and checking of documents, the analysis of income and outgoings, the verification of the property and the guarantees, then the preparation of the summary note. The system chases the borrower for missing documents and flags inconsistencies. The credit analyst and the delegated authority decide on the loan; the system never approves or declines.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["delai", "revenu", "cout"],
    kpis: [
      "Time between a complete file and the loan offer",
      "Application conversion rate",
      "Number of back-and-forth exchanges with the borrower",
      "Number of files processed per analyst",
    ],
    prerequis: [
      "A credit processing tool open via API",
      "Formalised lending standards and delegation rules",
      "A set of historical files with decision and reasons",
      "A prior compliance analysis on the use of AI in lending decisions",
    ],
    risques: [
      "Creditworthiness assessment of individuals: a high-risk use under the AI Act, human decision mandatory",
      "Discriminatory bias in the analysis of atypical situations",
      "Forged supporting documents going undetected",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "banque-preparation-entretiens-conseiller",
    titre: "Meeting preparation for relationship managers",
    secteur: "banque",
    fonction: "ventes-marketing",
    probleme:
      "Relationship managers arrive at meetings without an up-to-date view of the client's situation, for lack of time to go through multiple screens.",
    description:
      "Before each meeting, the assistant summarises the client's situation: products held, recent flows, detected life events, contract renewal dates, latest exchanges. It suggests topics to raise and drafts the meeting notes afterwards. The relationship manager remains solely responsible for the advice and for any product recommendation.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["revenu", "experience", "delai"],
    kpis: [
      "Preparation time per meeting",
      "Number of meetings per relationship manager",
      "Product holding rate among clients met",
      "Client satisfaction after the meeting",
    ],
    prerequis: [
      "A consolidated client view accessible from the relationship manager's workstation",
      "Customer protection and duty-of-advice rules built into the instructions",
      "Training relationship managers to critically review the summaries",
    ],
    risques: [
      "A sales suggestion unsuited to the client's profile, amounting to a breach of the duty of advice",
      "Use of payment data for sales purposes beyond the client's consent",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "banque-traitement-reclamations-clients",
    titre: "Handling customer complaints",
    secteur: "banque",
    fonction: "service-client",
    probleme:
      "Complaints are handled with uneven response times and quality, even though response times are regulated and monitored by the supervisor.",
    description:
      "The solution classifies the complaint, gathers the relevant transactions and exchanges, checks whether it is justified against the pricing and contractual terms, then drafts a reasoned response. The complaints handler validates the response and decides on any commercial gesture. Complaint reasons are aggregated to feed root cause analysis.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "qualite", "risque"],
    kpis: [
      "Average complaint response time",
      "Share of complaints handled within the regulatory deadline",
      "Ombudsman referral rate",
      "Repeat complaint rate",
    ],
    prerequis: [
      "A complaints management tool open via API",
      "Versioned, dated general and pricing terms",
      "A delegation grid for commercial gestures",
    ],
    risques: [
      "A legally inaccurate response that commits the bank",
      "An inappropriate tone with a customer in financial difficulty",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "banque-contestations-operations-carte",
    titre: "Investigating card transaction disputes",
    secteur: "banque",
    fonction: "service-client",
    probleme:
      "Every card transaction dispute requires manual investigation within short regulatory deadlines, with volumes rising sharply because of fraud.",
    description:
      "An agent takes the customer's statement, analyses the disputed transaction (authentication, merchant, payment habits) and qualifies the case: fraud, commercial dispute, forgotten transaction. It proposes a refund or a request for documents and prepares the chargeback file for the payment network. A case handler approves each proposal; any refusal to refund is justified by the handler.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "delai", "experience"],
    kpis: [
      "Dispute handling time",
      "Chargeback recovery rate",
      "Handling cost per file",
      "Reopened dispute rate",
    ],
    prerequis: [
      "Access to payment authorisation and authentication data",
      "Formalised payment network chargeback rules",
      "Defined delegation thresholds and cases requiring enhanced approval",
    ],
    risques: [
      "An unjustified refusal to refund, contrary to payment services regulations",
      "Refund fraud exploiting overly automatic handling",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "banque-modernisation-code-coeur-bancaire",
    titre: "Reverse documentation and modernisation of core banking code",
    secteur: "banque",
    fonction: "it",
    probleme:
      "Core banking applications rest on a huge volume of legacy code that fewer and fewer experts understand, making every change more expensive and slower.",
    description:
      "Coding agents analyse the existing code, extract the business rules, produce functional documentation and propose a module-by-module rewrite, with non-regression tests. Developers and functional experts review each batch; nothing goes into production without human review and a full test campaign.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "risque", "delai"],
    kpis: [
      "Share of the application estate documented",
      "Time to implement a regulatory change",
      "Non-regression test coverage",
      "Number of defects found in acceptance testing per migrated batch",
    ],
    prerequis: [
      "Access to the source code and test datasets",
      "A test environment representative of production",
      "Functional experts available to validate the extracted business rules",
    ],
    risques: [
      "A misunderstood business rule causing an accounting error in production",
      "Operational resilience requirements applicable to critical systems",
      "Underestimating the human validation effort",
    ],
    valeur: 4,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "banque-instruction-dossiers-succession",
    titre: "Processing estate files",
    secteur: "banque",
    fonction: "operations",
    probleme:
      "Settling an estate takes months, between missing documents and exchanges with notaries, at the very moment families are most vulnerable.",
    description:
      "The solution reads the death certificate, the affidavit of inheritance and the notary's letters, lists the deceased's assets and contracts, then draws up the list of missing documents and operations to carry out. It prepares the letters to the heirs and the notary. The estates handler validates each letter and releases the funds personally.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "experience", "cout"],
    kpis: [
      "Time to settle an estate",
      "Number of exchanges per file",
      "Number of files handled per case handler",
      "Number of estate-related complaints",
    ],
    prerequis: [
      "A reliable inventory of each client's assets across the various systems",
      "Letter templates approved by legal",
      "Digitisation of documents received by post",
    ],
    risques: [
      "Funds released to someone not entitled to them",
      "A clumsy tone with bereaved relatives",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "banque-memos-credit-entreprises",
    titre: "Drafting corporate credit memos",
    secteur: "banque",
    fonction: "operations",
    probleme:
      "Credit analysts spend most of their time keying in accounts and writing, at the expense of analysing the risk itself.",
    description:
      "The assistant reads tax returns, consolidated accounts and sector information, calculates the ratios, spots notable changes and drafts a credit memo following the bank's outline. Every figure points to its source document. The analyst brings their judgement, adjusts the rating and takes the file to the credit committee, which decides.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite"],
    kpis: [
      "Time to produce a credit memo",
      "Response time to the corporate client",
      "Number of files per analyst",
      "Rate of data-entry errors found in review",
    ],
    prerequis: [
      "Tax returns and accounts available in digital form",
      "A documented memo outline and rating methodology",
      "An environment compliant with banking secrecy for client data",
    ],
    risques: [
      "A figure wrongly extracted from a financial document, skewing the analysis",
      "Standardised analyses and a weakening of critical thinking",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },

  /* ---------------------------------------------------------------- */
  /* Insurance                                                         */
  /* ---------------------------------------------------------------- */
  {
    id: "assurance-ouverture-qualification-sinistres",
    titre: "Opening and qualifying claim notifications",
    secteur: "assurance",
    fonction: "service-client",
    probleme:
      "Claims arrive by phone, email or form, and keying them in by hand delays opening the file and multiplies requests for documents.",
    description:
      "The solution reads the claim notification, the photos and the accident report, extracts the circumstances, checks the policy and the cover in force, then opens the file in the claims system. It asks the policyholder for missing documents and routes the file to the right handling stream. Ambiguous, bodily injury or high-stakes cases are passed to a claims handler as soon as they are opened.",
    solution: "workflow",
    autonomie: 3,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Time to open a file",
      "Share of files complete at the first exchange",
      "Routing error rate",
      "Policyholder satisfaction at notification",
    ],
    prerequis: [
      "Write API on the claims management system",
      "Access to the policies, cover and excesses in force",
      "Formalised routing rules by handling stream",
    ],
    risques: [
      "Cover misinterpreted at opening, sending the file down the wrong path",
      "Elderly or distressed policyholders poorly served by an over-automated journey",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "assurance-proposition-reglement-sinistres-simples",
    titre: "Settlement proposals for simple home claims",
    secteur: "assurance",
    fonction: "operations",
    probleme:
      "Simple, low-value claims wait in the same queue as complex files, even though handling them is repetitive.",
    description:
      "For low-value claims (water damage, glass breakage), an agent checks the cover, verifies the supporting documents and quotes, applies the excess and depreciation, then prepares a reasoned settlement proposal. The claims handler approves each proposal before payment; any refusal or reduction in compensation is theirs alone.",
    solution: "agent",
    autonomie: 2,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Time between notification and settlement",
      "Handling cost per claim",
      "File reopening rate",
      "Gap between the proposal and the amount finally paid",
    ],
    prerequis: [
      "Formalised depreciation scales and compensation rules",
      "A set of closed claims with their documents and the amount paid",
      "Value thresholds and eligibility criteria for the simple stream",
    ],
    risques: [
      "A compensation decision affecting an individual: human approval mandatory, refusals justified by a claims handler",
      "Systematic over-compensation going unnoticed",
      "Forged quotes or invoices",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "assurance-gestion-sinistres-auto-materiels",
    titre: "End-to-end handling of motor property damage claims",
    secteur: "assurance",
    fonction: "operations",
    probleme:
      "A motor property damage claim successively involves a claims handler, an assessor, a repairer and sometimes the other party's insurer, with idle time at every handoff.",
    description:
      "A system of agents coordinates determining liability from the accident report, estimating damage from photos, referral to a repairer and tracking the repair through to settlement. An orchestrator keeps track of the file's status and keeps the policyholder informed. The claims handler validates liability, estimates and any settlement; the assessor steps in on complex cases.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Average file lifetime",
      "Average claim cost and handling cost",
      "Share of files with no manual rework",
      "Policyholder satisfaction at file closure",
    ],
    prerequis: [
      "Integration with the tools of assessors and the repairer network",
      "Claims history with photos, estimates and liability decisions",
      "Formalised rules of inter-insurer compensation agreements",
      "Tooled human supervision at every step",
    ],
    risques: [
      "A liability error, with consequences for the policyholder's no-claims bonus",
      "Unreliable photo-based estimates for damage that cannot be seen",
      "Integration complexity with many partners",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "assurance-detection-indices-fraude",
    titre: "Detecting fraud indicators and preparing the investigation file",
    secteur: "assurance",
    fonction: "juridique-conformite",
    probleme:
      "Fraud indicators are scattered across the file's documents and slip past claims handlers who have no time to cross-check everything.",
    description:
      "An agent cross-checks statements, supporting documents, the policyholder's history and similar claims to identify inconsistencies: dates, amounts, edited documents, recurring third parties. It produces a sourced indicator note for the counter-fraud unit. The investigator decides what happens next; no claim is refused and no policyholder accused on the basis of this note alone.",
    solution: "agent",
    autonomie: 1,
    leviers: ["cout", "risque"],
    kpis: [
      "Value of fraud detected and avoided",
      "Share of flagged files confirmed after investigation",
      "Investigation time for suspicious files",
    ],
    prerequis: [
      "A history of proven fraud and false suspicions",
      "Cross-functional access to claim files and their documents",
      "An approved counter-fraud procedure and data protection framework",
    ],
    risques: [
      "Wrongful suspicion of a policyholder acting in good faith, delaying compensation",
      "Bias indirectly targeting certain populations or geographical areas",
      "Counter-fraud processing subject to strict personal data rules",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "assurance-synthese-dossiers-dommage-corporel",
    titre: "Summarising bodily injury files",
    secteur: "assurance",
    fonction: "operations",
    probleme:
      "A serious bodily injury file contains hundreds of pages of medical and expert reports that the claims handler has to reread at every stage.",
    description:
      "The assistant reads the medical assessment reports, clinical notes and supporting documents, then builds a timeline, a summary by head of loss and the list of missing or contradictory documents. Every element points to its source page. The specialist claims handler and the medical adviser assess the loss and conduct the negotiation themselves.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite"],
    kpis: [
      "Time to get up to speed on a file",
      "Time to present the compensation offer",
      "Number of files managed per claims handler",
    ],
    prerequis: [
      "Digitised files with good-quality character recognition",
      "Hosting and access rights suited to health data",
      "The nomenclature of heads of loss used as the outline",
    ],
    risques: [
      "Omitting a medical element decisive for assessing the loss",
      "Health data: restricted access and medical confidentiality",
      "Statutory deadlines for presenting the offer to be met whatever the tool",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "assurance-preparation-souscription-risques-entreprises",
    titre: "Preparing commercial risk underwriting",
    secteur: "assurance",
    fonction: "ventes-marketing",
    probleme:
      "Underwriters receive large, heterogeneous broker submissions and respond too late on the deals that are worth it.",
    description:
      "An agent reads the broker's submission (questionnaires, risk survey reports, loss histories), extracts the risk characteristics and compares them with the underwriting rules and risk appetite. It ranks the submission by priority, flags the sticking points and prepares a quotation basis. The underwriter decides on acceptance, pricing and clauses.",
    solution: "agent",
    autonomie: 2,
    leviers: ["revenu", "delai", "qualite"],
    kpis: [
      "Response time to the broker",
      "Quote conversion rate",
      "Number of deals reviewed per underwriter",
      "Loss ratio of the business written",
    ],
    prerequis: [
      "An up-to-date underwriting guide and delegated authorities",
      "A history of submissions with decision and price",
      "Access to the rating tool and the broker repository",
    ],
    risques: [
      "An aggravating factor missed in an appended document",
      "Underwriting policy drift if the proposals are followed without perspective",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "assurance-assistant-garanties-intermediaires",
    titre: "Answering cover questions from agents and brokers",
    secteur: "assurance",
    fonction: "ventes-marketing",
    probleme:
      "Intermediaries call the insurer's teams to check what a policy covers, and wait for the answer while the customer grows impatient.",
    description:
      "The assistant answers intermediaries' questions on cover, exclusions and excesses based on the general and special conditions applicable to the policy, citing the relevant clause. It explicitly flags cases where the wording does not allow a conclusion and then refers them to an underwriter. It makes no commitment to cover a claim.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "experience", "cout"],
    kpis: [
      "Volume of calls from intermediaries to internal teams",
      "Response time to a cover question",
      "Answer accuracy on a reference question set",
    ],
    prerequis: [
      "General conditions versioned by product and effective date",
      "Access to the special conditions of the policy concerned",
      "A question-and-answer set validated by product experts",
    ],
    risques: [
      "A wrong answer on an exclusion, then presented to the customer as a commitment",
      "Confusion between successive versions of the general conditions",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },
  {
    id: "assurance-actes-gestion-contrats",
    titre: "Handling routine policy administration requests",
    secteur: "assurance",
    fonction: "service-client",
    probleme:
      "Changes of address, vehicle or bank details and requests for certificates swamp the administration centres for little added value.",
    description:
      "An agent understands the policyholder's request, checks their identity and the documents provided, then carries out the change in the policy administration system: simple endorsement, certificate, contact details update. It acts alone on a list of changes with no significant pricing impact; changes that alter the premium beyond a threshold, and cancellations, are prepared and then validated by an administrator.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "delai", "experience"],
    kpis: [
      "Share of requests handled without human intervention",
      "Handling time for an administration request",
      "Endorsement error rate",
      "Cost per request",
    ],
    prerequis: [
      "Write API on the policy administration system",
      "A list of eligible changes and approval thresholds",
      "A policyholder authentication mechanism",
    ],
    risques: [
      "Fraudulent change of bank details through identity theft",
      "A wrong endorsement creating a gap in cover discovered at claim time",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "assurance-recours-contre-tiers",
    titre: "Identifying and pursuing recoveries from liable third parties",
    secteur: "assurance",
    fonction: "finance",
    probleme:
      "Possible recoveries from liable third parties or their insurers are never pursued, for lack of time to spot and follow them up.",
    description:
      "The solution reviews settled claims, spots those where a third party is liable and assesses the chances of recovery based on the documents. It prepares the quantified claim and the reminders according to a schedule. The recoveries handler validates each dispatch and arbitrates disputes.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["revenu", "cout"],
    kpis: [
      "Value of recoveries collected",
      "Share of claims with an identified recovery",
      "Average time to collect a recovery",
    ],
    prerequis: [
      "Closed claim files accessible with their documents",
      "Formalised recovery rules and inter-insurer agreements",
      "Recovery tracking in the claims system or technical accounting",
    ],
    risques: [
      "Recoveries pursued wrongly, damaging relations with other insurers",
      "Limitation periods missed because the backlog is not handled in the right order",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },

  /* ---------------------------------------------------------------- */
  /* Retail                                                            */
  /* ---------------------------------------------------------------- */
  {
    id: "distribution-enrichissement-fiches-produit",
    titre: "Producing and enriching product pages",
    secteur: "distribution",
    fonction: "ventes-marketing",
    probleme:
      "Thousands of items go online with incomplete or thin product pages, which hurts search ranking, conversion and return rates.",
    description:
      "From supplier data, images and technical sheets, the solution writes titles, descriptions and standardised attributes, following the retailer's style guide and the rules of each category. Pages in standard categories are published after automated checks; regulated categories (food, cosmetics, toys) go through human approval.",
    solution: "workflow",
    autonomie: 3,
    leviers: ["revenu", "cout", "delai"],
    kpis: [
      "Time to put a new item online",
      "Attribute completeness rate",
      "Conversion rate of enriched pages",
      "Return rate for products not matching their description",
    ],
    prerequis: [
      "A product repository open via API",
      "An editorial style guide and an attribute taxonomy per category",
      "Minimally structured supplier data",
    ],
    risques: [
      "An invented claim or characteristic, engaging the retailer's liability",
      "Incorrect mandatory information on regulated products (allergens, composition)",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },
  {
    id: "distribution-suivi-retours-commandes",
    titre: "Autonomous handling of order tracking and return requests",
    secteur: "distribution",
    fonction: "service-client",
    probleme:
      "Where is my order, how do I return it, when will I be refunded: these simple requests swamp customer service, especially at peak times.",
    description:
      "A conversational agent identifies the customer and the order, queries the order management system and the carrier, then answers and acts: rescheduling a delivery, generating a return label, triggering a refund within the limits of the commercial policy. Disputes, high amounts and unhappy customers are transferred to an advisor with the full context.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "experience", "delai"],
    kpis: [
      "Share of requests resolved without an advisor",
      "Resolution time",
      "Customer satisfaction after contact",
      "Cost per contact",
    ],
    prerequis: [
      "APIs for the order management system and carriers",
      "Return and refund policy expressed as rules",
      "Autonomous action limits and a procedure for transfer to an advisor",
    ],
    risques: [
      "Improper refunds obtained by manipulating the agent",
      "Wrong delivery promises for lack of reliable carrier data",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "distribution-ajustement-commandes-reapprovisionnement",
    titre: "Adjusting store replenishment orders",
    secteur: "distribution",
    fonction: "achats-supply",
    probleme:
      "Automatic order proposals ignore local events, and replenishment planners have no time to correct them item by item, hence stock-outs and overstocks.",
    description:
      "An agent reviews the forecasting engine's proposals in the light of actual stock, promotions, weather, local events and feedback from stores. It proposes reasoned adjustments, which the replenishment planner approves in batches. Only minor corrections, within a range set in advance, may be applied without approval once reliability has been demonstrated.",
    solution: "agent",
    autonomie: 2,
    leviers: ["revenu", "cout", "qualite"],
    kpis: [
      "On-shelf stock-out rate",
      "Stock level and days of cover",
      "Markdowns and shrink due to overstock",
      "Share of proposals accepted without change",
    ],
    prerequis: [
      "Reliable sales forecasts and store stock at item level",
      "API for the replenishment tool",
      "Promotional calendar and local event data accessible",
    ],
    risques: [
      "Inaccurate book stock, which makes any recommendation useless",
      "A large-scale ordering error, costly on fresh products",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "distribution-preparation-negociations-fournisseurs",
    titre: "Preparing annual supplier negotiations",
    secteur: "distribution",
    fonction: "achats-supply",
    probleme:
      "Buyers prepare their negotiations in a rush, without making full use of the supplier's performance data or the history of commitments.",
    description:
      "For each supplier, the assistant compiles sales and margin trends, service level, penalties, the commitments in the previous agreement and changes in raw material prices. It drafts a negotiation file with arguments, likely counter-arguments and costed scenarios. The buyer sets the strategy and negotiates in person.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["revenu", "delai"],
    kpis: [
      "Time to prepare a negotiation file",
      "Margin gain negotiated against target",
      "Share of suppliers negotiated with a complete file",
    ],
    prerequis: [
      "Consolidated supplier performance data (sales, margin, service level)",
      "Previous commercial agreements digitised",
      "Raw material price indices by category",
    ],
    risques: [
      "A wrong figure used in negotiation, undermining the buyer's credibility",
      "Confidentiality of commercial terms and the legal framework governing supplier-retailer relations",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "distribution-pilotage-prix-promotions",
    titre: "Coordinated pricing and promotion management by category",
    secteur: "distribution",
    fonction: "ventes-marketing",
    probleme:
      "Pricing, promotions and range are managed by separate teams, with campaigns that cannibalise each other and whose real profitability is rarely measured.",
    description:
      "Specialised agents analyse elasticity, competitor prices, stock and supplier agreements, then jointly build pricing and promotional plan scenarios by category, with the expected effect on revenue and margin. The category manager arbitrates and approves each plan; no price is changed without their agreement.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["revenu", "qualite"],
    kpis: [
      "Margin by category",
      "Incremental profitability of promotional campaigns",
      "Price index against competitors",
      "Time to build a promotional plan",
    ],
    prerequis: [
      "Sales, price and promotion history at item and store level",
      "Regular competitor price checks",
      "Elasticity models validated by the pricing teams",
      "A clear arbitration process between buying, marketing and stores",
    ],
    risques: [
      "A pricing error spread at scale, in store and online",
      "Legal rules on promotions and selling below cost",
      "A siloed organisation that rejects joint arbitration",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "distribution-conseiller-achat-conversationnel",
    titre: "Conversational shopping adviser on the e-commerce site",
    secteur: "distribution",
    fonction: "ventes-marketing",
    probleme:
      "In technical categories, customers abandon their basket because they cannot find the product that fits their need among hundreds of items.",
    description:
      "An agent talks with the customer to understand their need, queries the catalogue, stock and reviews, then recommends a few products, explaining its choices and the trade-offs. It builds the basket and suggests compatible accessories, sticking strictly to catalogue information. On request or when in doubt, it hands over to a remote sales assistant.",
    solution: "agent",
    autonomie: 3,
    leviers: ["revenu", "experience"],
    kpis: [
      "Conversion rate of assisted sessions",
      "Average basket value",
      "Return rate of recommended products",
      "Post-purchase satisfaction",
    ],
    prerequis: [
      "A catalogue with rich, reliable attributes",
      "Stock and prices available in real time",
      "A recommendation evaluation set built with expert sales staff",
    ],
    risques: [
      "Recommending an unsuitable or incompatible product, leading to returns",
      "An inaccurate statement about a product, binding towards the consumer",
      "Bias towards high-margin products, perceived as deception",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "distribution-reduction-demarque-frais",
    titre: "Reducing waste on fresh products",
    secteur: "distribution",
    fonction: "operations",
    probleme:
      "Fresh products nearing their use-by date are marked down too late or thrown away, and waste weighs heavily on store margins.",
    description:
      "Every day, the solution cross-references stock by use-by date, sales forecasts and expected footfall to recommend, aisle by aisle, short-date markdowns, transfers and donations to charities. The department manager approves the list on their handheld terminal, which triggers the labelling. The results then feed into the order recommendations.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["cout", "revenu", "risque"],
    kpis: [
      "Known waste rate on fresh products",
      "Share of short-date products sold rather than thrown away",
      "Volume donated to charities",
      "Time the department manager spends on date management",
    ],
    prerequis: [
      "Stock tracking by batch or use-by date",
      "Sales forecasts by store and by day",
      "In-aisle terminals linked to labelling",
    ],
    risques: [
      "Stock by date unavailable in a large share of store systems",
      "Food safety: no expired product may remain on the shelf",
      "Extra workload for teams if the tool is poorly built into their routine",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "distribution-litiges-reception-fournisseurs",
    titre: "Resolving goods-receipt discrepancies and supplier disputes",
    secteur: "distribution",
    fonction: "finance",
    probleme:
      "Discrepancies between order, receipt and invoice block thousands of invoices and fuel endless disputes with suppliers.",
    description:
      "An agent matches purchase order, goods receipt and invoice, qualifies the discrepancy (price, quantity, breakage, delay) and applies the commercial agreement to propose the resolution: credit note to request, logistics penalty, adjustment. It prepares the letter to the supplier with the supporting documents. The accounts payable clerk validates each resolution before it is sent.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "delai", "qualite"],
    kpis: [
      "Backlog of blocked invoices",
      "Time to resolve a dispute",
      "Value of credit notes and penalties recovered",
      "Compliance with supplier payment terms",
    ],
    prerequis: [
      "Access to the ERP: orders, receipts, invoices",
      "Commercial agreements and penalty scales digitised",
      "Approval rules defined with accounting and purchasing",
    ],
    risques: [
      "Penalties applied wrongly, damaging the supplier relationship",
      "Legal limits on logistics penalties and payment terms",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "distribution-analyse-avis-clients",
    titre: "Analysing customer reviews and verbatims to steer the offer",
    secteur: "distribution",
    fonction: "produit-rd",
    probleme:
      "Thousands of reviews, return reasons and verbatims go unused, and product defects are spotted after weeks of sales.",
    description:
      "The solution continuously reads reviews, return reasons and customer service contacts, classifies them by product and theme, detects emerging signals (recurring defect, wrong size information, misunderstood instructions) and produces a weekly summary by category. It takes no action: the offer and quality teams decide what happens next.",
    solution: "workflow",
    autonomie: 1,
    leviers: ["qualite", "experience"],
    kpis: [
      "Time to detect a product defect",
      "Return rate on flagged items",
      "Number of offer decisions based on the summaries",
    ],
    prerequis: [
      "Centralised review, return and contact feeds linked to the product item",
      "A theme taxonomy validated by the offer and quality teams",
      "Named recipients to act on alerts",
    ],
    risques: [
      "Summaries that nobody uses, for lack of a named owner",
      "Over-interpreting signals based on a handful of reviews",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },

  /* ---------------------------------------------------------------- */
  /* Manufacturing                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: "industrie-assistant-diagnostic-maintenance",
    titre: "Fault diagnosis assistant for maintenance technicians",
    secteur: "industrie",
    fonction: "operations",
    probleme:
      "Faced with a breakdown, the technician searches through binders and scattered records, and the knowledge of experienced staff retires with them.",
    description:
      "From their tablet, the technician describes the symptom; the assistant queries the CMMS history, the manufacturer's documentation, the diagrams and lessons learned, then proposes ranked probable causes, the checks to carry out and the work procedure. The technician diagnoses and intervenes; their dictated report enriches the knowledge base.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite", "cout"],
    kpis: [
      "Mean time to repair (MTTR)",
      "Overall equipment effectiveness (OEE) of the lines concerned",
      "Share of breakdowns fixed at the first intervention",
      "Quality of intervention reports",
    ],
    prerequis: [
      "Usable intervention history in the CMMS",
      "Digitised technical documentation, diagrams included",
      "Tablets or terminals usable on the shop floor",
    ],
    risques: [
      "A wrong instruction on hazardous equipment: lockout and safety rules always take precedence",
      "Historical reports too thin to be useful",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "industrie-planification-maintenance-predictive",
    titre: "Scheduling interventions from predictive maintenance",
    secteur: "industrie",
    fonction: "operations",
    probleme:
      "Predictive maintenance alerts pile up without being turned into interventions scheduled at the right time, and the breakdown eventually happens.",
    description:
      "An agent receives the alerts from the monitoring models, assesses the equipment's criticality, checks the availability of parts and skills, and looks for the best slot in the production plan. It prepares the complete work order in the CMMS and the parts reservation. The maintenance manager approves each order and arbitrates with production.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "qualite", "delai"],
    kpis: [
      "Unplanned downtime rate",
      "Share of preventive and predictive maintenance in the total",
      "Time between alert and intervention",
      "Overall equipment effectiveness (OEE)",
    ],
    prerequis: [
      "Reliable detection models on critical equipment",
      "CMMS, parts stock and production schedule accessible via API",
      "An equipment criticality ranking shared between maintenance and production",
    ],
    risques: [
      "False alerts leading to needless stoppages and a loss of trust",
      "The trade-off between production and maintenance left unresolved in the organisation",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "industrie-analyse-non-conformites",
    titre: "Analysing non-conformities and drafting 8D reports",
    secteur: "industrie",
    fonction: "operations",
    probleme:
      "Every non-conformity triggers a root cause analysis that takes a long time to document, and the same defects come back because past analyses are not used.",
    description:
      "The solution reads the non-conformity report and the batch data (process parameters, inspections, materials), then searches for similar cases already handled. It proposes root cause hypotheses, containment actions and a draft 8D report. The quality engineer leads the analysis, settles the causes and validates the report sent to the customer.",
    solution: "workflow",
    autonomie: 1,
    leviers: ["qualite", "delai", "cout"],
    kpis: [
      "Time to close a non-conformity",
      "Defect recurrence rate",
      "Cost of poor quality",
      "Response time to customer complaints",
    ],
    prerequis: [
      "Digitised history of non-conformities and 8D reports",
      "Batch traceability linked to process parameters",
      "A formalised 8D outline and customer requirements",
    ],
    risques: [
      "An appealing but wrong root cause that lets the defect recur",
      "A report sent to the customer without review, contractually binding the company",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "industrie-reponse-appels-offres-techniques",
    titre: "Responding to technical tenders and costing bids",
    secteur: "industrie",
    fonction: "ventes-marketing",
    probleme:
      "Responding to a tender ties up the engineering department for weeks to break down the specifications, and some tenders are dropped for lack of time.",
    description:
      "The solution breaks the specifications down into requirements, builds the compliance matrix, finds comparable past projects and prepares a first costing from bills of materials and actual hours. It drafts the technical proposal following the company's outline. The bid manager and the engineering department correct it, arbitrate the deviations and commit the offer.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["revenu", "delai"],
    kpis: [
      "Time to respond to a tender",
      "Number of bids submitted",
      "Bid success rate",
      "Gap between the initial costing and the project's actual cost",
    ],
    prerequis: [
      "A database of past projects with costings and actual costs",
      "Bills of materials and standard times accessible",
      "A library of reference technical proposals",
    ],
    risques: [
      "A contractual requirement missed and discovered during execution",
      "An underestimated costing that eats into the project's margin",
      "Confidentiality of customer documents, sometimes subject to export restrictions",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "industrie-gestion-retards-fournisseurs",
    titre: "Managing supply delays and shortages",
    secteur: "industrie",
    fonction: "achats-supply",
    probleme:
      "Buyers discover supplier delays too late and spend their days chasing, while lines stop for lack of components.",
    description:
      "An agent monitors order acknowledgements, shipping notices and open orders, chases suppliers on its own for at-risk orders and updates the dates in the ERP. For confirmed shortages, it assesses the impact on the production plan and proposes countermeasures: alternative source, change of transport mode, rescheduling. The buyer decides on any countermeasure that incurs a cost.",
    solution: "agent",
    autonomie: 3,
    leviers: ["delai", "cout", "risque"],
    kpis: [
      "Supplier service level (OTIF)",
      "Number of line stoppages due to missing parts",
      "Time to detect a delay",
      "Cost of expedited transport",
    ],
    prerequis: [
      "Up-to-date open orders and net requirements in the ERP",
      "A structured exchange channel with suppliers (portal, EDI or email)",
      "A list of approved alternative sources",
    ],
    risques: [
      "Unreliable supplier dates that propagate errors into planning",
      "Automatic reminders badly received by strategic suppliers",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "industrie-tracabilite-exigences-conception",
    titre: "Requirements analysis and traceability in design",
    secteur: "industrie",
    fonction: "produit-rd",
    probleme:
      "Customer specifications and applicable standards amount to thousands of requirements, some of which are forgotten or turn out to be contradictory late in development.",
    description:
      "The assistant extracts requirements from specifications and standards, classifies them, detects duplicates, ambiguities and contradictions, then proposes linking them to design elements and validation tests. Systems engineers validate each requirement and each link; the tool then flags the consequences of any change.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["qualite", "delai", "risque"],
    kpis: [
      "Number of requirements discovered late",
      "Time to analyse a new specification",
      "Requirements coverage by tests",
      "Number of late-stage design changes",
    ],
    prerequis: [
      "A requirements management tool or structured repository",
      "Standards and specifications available in digital form",
      "Systems engineers available to validate the extractions",
    ],
    risques: [
      "A safety requirement misinterpreted in a sector subject to certification",
      "Overconfidence in the completeness of the extraction",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "industrie-replanification-production-aleas",
    titre: "Rescheduling production in response to disruptions",
    secteur: "industrie",
    fonction: "operations",
    probleme:
      "Machine breakdown, component shortage or rush order: every disruption forces the plan to be redone by hand, with sub-optimal trade-offs between workshops.",
    description:
      "Agents representing scheduling, maintenance, supply and quality jointly assess the impact of a disruption and build rescheduling scenarios using the scheduling engine. For each scenario, they quantify customer delays, costs and risks. The production manager chooses the scenario and launches its execution.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Customer service level (OTIF)",
      "Rescheduling time after a disruption",
      "Overall equipment effectiveness (OEE)",
      "Work-in-progress level",
    ],
    prerequis: [
      "An open, reliable manufacturing execution system and ERP",
      "A scheduling engine the agents can query",
      "Real-time data on machine and stock status",
      "Explicit priority rules between customers",
    ],
    risques: [
      "Shop-floor data not reliable enough for real-time decisions",
      "An unstable plan, changed too often for teams to follow",
      "Disproportionate technical complexity for workshops with little variability",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "industrie-documentation-technique-instructions",
    titre: "Producing technical documentation and work instructions",
    secteur: "industrie",
    fonction: "produit-rd",
    probleme:
      "User manuals, maintenance manuals and work instructions are written late, updated with a delay after each change and translated at great expense.",
    description:
      "From design data, bills of materials and engineering changes, the solution writes or updates the documents concerned, adapts them for each product variant and translates them. It lists the documents affected by each change. Technical writers and manufacturing engineering review and approve before release.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["cout", "delai", "qualite"],
    kpis: [
      "Time to update documentation after an engineering change",
      "Production and translation cost per document",
      "Number of discrepancies between documentation and product found in audit",
    ],
    prerequis: [
      "Design data and bills of materials accessible",
      "Document templates and controlled terminology",
      "A defined document approval workflow",
    ],
    risques: [
      "A wrong instruction affecting the safety of operators or users",
      "Regulatory requirements on manuals (machinery safety, marking)",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "industrie-support-apres-vente-equipements",
    titre: "After-sales technical support for installed equipment",
    secteur: "industrie",
    fonction: "service-client",
    probleme:
      "Customers whose equipment is down wait for an expert to become available, while every hour of downtime costs them dearly.",
    description:
      "An agent analyses the customer's request, looks up the exact configuration of the installed equipment, its history and, where available, its telemetry, then prepares a step-by-step troubleshooting guide and the list of spare parts needed. The support technician validates the response before it is sent to the customer. Cases involving safety or warranty are handled by an expert.",
    solution: "agent",
    autonomie: 2,
    leviers: ["experience", "revenu", "delai"],
    kpis: [
      "Time to get the customer's equipment back in service",
      "Remote resolution rate",
      "Parts and services revenue",
      "Satisfaction of customers under service contract",
    ],
    prerequis: [
      "A known installed base: configuration and history by serial number",
      "Structured troubleshooting documentation and parts catalogue",
      "Access to telemetry from connected equipment",
    ],
    risques: [
      "Troubleshooting advice that endangers the customer's operator",
      "Liability incurred in the event of an error on equipment under warranty",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },

  /* ---------------------------------------------------------------- */
  /* Energy                                                            */
  /* ---------------------------------------------------------------- */
  {
    id: "energie-reclamations-facturation",
    titre: "Investigating billing complaints",
    secteur: "energie",
    fonction: "service-client",
    probleme:
      "Billing complaints (estimated reading, true-up, meter change) require an investigation across several systems and often exceed response deadlines.",
    description:
      "An agent reconstructs the history of the supply point: readings, meter indexes, offer changes, interventions, payments. It identifies the source of the anomaly, calculates the correction and drafts the response explaining the calculation. The advisor validates the response and the correction before sending; cases falling to the network operator are passed on with the file.",
    solution: "agent",
    autonomie: 2,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Complaint handling time",
      "Repeat complaint rate",
      "Ombudsman referral rate",
      "Cost per complaint",
    ],
    prerequis: [
      "Access to metering, billing and contract data by supply point",
      "Formalised billing and true-up rules",
      "A defined exchange process with the network operator",
    ],
    risques: [
      "A wrong correction that worsens the dispute with the customer",
      "Consumer protection rules on back-billing",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "energie-instruction-demandes-raccordement",
    titre: "Processing grid connection requests",
    secteur: "energie",
    fonction: "operations",
    probleme:
      "Connection requests, driven by the growth of renewables and electric mobility, are piling up and processing times are lengthening.",
    description:
      "The solution checks the file is complete, extracts the project's characteristics, checks consistency with the network's hosting capacity and prepares the elements of the technical and financial proposal from the standard rates. It also prepares the request for missing documents to the applicant. The design engineer validates the technical solution and the costing.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "experience", "cout"],
    kpis: [
      "Time to send the connection offer",
      "Share of files complete at first submission",
      "Number of files processed per design engineer",
      "Compliance with regulatory deadlines",
    ],
    prerequis: [
      "Network hosting capacity and topology data accessible",
      "Formalised connection charging schedules",
      "A request submission portal linked to the processing tool",
    ],
    risques: [
      "A sizing error resulting in extra works costs",
      "A procedure overseen by the regulator: equal treatment and traceability of requests",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "energie-priorisation-maintenance-ouvrages",
    titre: "Using inspection reports and prioritising asset maintenance",
    secteur: "energie",
    fonction: "operations",
    probleme:
      "Inspections of lines, substations and pipelines produce volumes of photos and reports that teams cannot process in time.",
    description:
      "An agent analyses inspection reports and images, qualifies the anomalies according to the technical standard and matches them with the asset's history and its criticality for the network. It proposes a ranking of interventions and groupings of work sites. Maintenance experts validate the qualification of anomalies and set the programme.",
    solution: "agent",
    autonomie: 1,
    leviers: ["risque", "cout", "qualite"],
    kpis: [
      "Time between inspection and maintenance decision",
      "Incident rate on inspected assets",
      "Share of the maintenance programme based on the actual condition of assets",
      "Average outage duration per customer",
    ],
    prerequis: [
      "Centralised, geolocated inspection images and reports",
      "An anomaly classification standard",
      "An up-to-date asset register",
    ],
    risques: [
      "A critical anomaly missed on an asset: a matter of personal safety and continuity of service",
      "Uneven image quality between inspection campaigns",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "energie-retablissement-incident-majeur",
    titre: "Coordinating restoration after a major network incident",
    secteur: "energie",
    fonction: "operations",
    probleme:
      "During a storm, thousands of simultaneous faults overwhelm network control, crew dispatch and communication with customers and local authorities.",
    description:
      "Specialised agents consolidate fault reports and control data, estimate the extent of the damage, propose the restoration order and crew assignments, and prepare communications for customers, elected officials and government services. The crisis unit validates priorities and messages; no switching operation on the network is commanded by the system.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["delai", "experience", "risque"],
    kpis: [
      "Restoration time for customers off supply",
      "Average outage duration per customer",
      "Accuracy of announced restoration times",
      "Volume of incoming calls during the crisis",
    ],
    prerequis: [
      "Control, smart metering and fault report data available in real time",
      "A register of priority and vulnerable customers",
      "Formalised crisis procedures and regular exercises",
      "A degraded mode planned in case the system is unavailable",
    ],
    risques: [
      "A prioritisation error affecting vulnerable customers (healthcare facilities, patients at home)",
      "A critical system subject to the security and resilience requirements for operators of vital importance",
      "A little-tested tool, since it is only called upon during rare events",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "energie-retour-experience-exploitation",
    titre: "Searching operational lessons learned",
    secteur: "energie",
    fonction: "operations",
    probleme:
      "Decades of event reports and incident analyses exist, but operators cannot find them when preparing an activity.",
    description:
      "The assistant searches event reports, incident analyses and lessons-learned sheets for those relating to the activity or equipment being prepared. It returns the lessons and countermeasures, with references to the source documents. The planner remains responsible for the risk analysis; the assistant approves no work file.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["risque", "qualite", "delai"],
    kpis: [
      "Time to prepare an intervention",
      "Share of work files incorporating lessons learned",
      "Number of recurring events",
    ],
    prerequis: [
      "A digitised, indexed lessons-learned document base",
      "An equipment and activity repository to link documents",
      "Hosting suited to the documents' sensitivity level",
    ],
    risques: [
      "A lesson from a different technical context, wrongly applied",
      "Documents sensitive for the safety or security of installations",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "energie-conseil-maitrise-consommation",
    titre: "Personalised energy-saving advice",
    secteur: "energie",
    fonction: "ventes-marketing",
    probleme:
      "Customers understand neither their bill nor the levers to reduce it, and advisors have no time to analyse each consumption curve.",
    description:
      "An agent analyses the customer's load curve, their home or business and their contract, then explains their consumption and recommends actions: a better-suited tariff option, shifting usage, equipment, available grants. It answers the customer's questions on its own in their online account. Any contract change is confirmed by the customer, and complex cases are taken over by an advisor.",
    solution: "agent",
    autonomie: 3,
    leviers: ["experience", "revenu"],
    kpis: [
      "Satisfaction and recommendation rate of supported customers",
      "Churn rate of supported customers",
      "Take-up of related offers and services",
      "Observed reduction in consumption",
    ],
    prerequis: [
      "Smart meter data accessible with the customer's consent",
      "An up-to-date catalogue of offers, services and grants",
      "A customer portal able to host a conversational agent",
    ],
    risques: [
      "Tariff advice unfavourable to the customer, amounting to a misleading commercial practice",
      "Consent required for the use of detailed consumption data",
      "Promised savings not delivered",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "energie-accompagnement-clients-difficulte-paiement",
    titre: "Supporting customers in payment difficulty",
    secteur: "energie",
    fonction: "service-client",
    probleme:
      "Unpaid bills are rising, and standardised reminders help neither the customer in difficulty nor debt collection.",
    description:
      "The solution identifies situations of vulnerability (repeated payment incidents, a sudden bill increase) and prepares a suitable proposal: payment plan, monthly instalments, referral to grants and social services. The customer support advisor validates the proposal and contacts the customer. Any decision to reduce power or suspend supply remains human and follows the legal procedure.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["risque", "cout", "experience"],
    kpis: [
      "Unpaid rate and value of bad debt",
      "Share of payment plans honoured",
      "Number of supply suspensions avoided",
      "Time to take charge of a customer in difficulty",
    ],
    prerequis: [
      "Payment and billing history by customer",
      "Formalised payment plan rules and support schemes",
      "A trained customer support team and partnerships with social services",
    ],
    risques: [
      "Access to an essential service: no automated adverse decision, legal protections for vulnerable customers",
      "Stigmatisation or discriminatory targeting of certain customers",
      "An unrealistic payment plan that deepens debt",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "energie-prefaisabilite-projets-renouvelables",
    titre: "Pre-feasibility studies for renewable energy projects",
    secteur: "energie",
    fonction: "produit-rd",
    probleme:
      "Project developers spend weeks studying sites, most of which will be ruled out by a planning, environmental or grid connection constraint.",
    description:
      "For each candidate site, an agent gathers and reads planning documents, easements, environmental zoning and connection capacity, then drafts a pre-feasibility note listing constraints, risks and points to check, with sources. The project manager decides whether to proceed and commissions the detailed studies.",
    solution: "agent",
    autonomie: 1,
    leviers: ["delai", "cout", "revenu"],
    kpis: [
      "Number of sites studied per developer",
      "Time to pre-qualify a site",
      "Share of projects abandoned after costly studies have been commissioned",
    ],
    prerequis: [
      "Access to public planning, environmental and grid data",
      "The company's pre-qualification criteria grid",
      "Lead project managers to assess the quality of the notes",
    ],
    risques: [
      "A deal-breaking constraint missed, discovered after study costs have been incurred",
      "Heterogeneous planning documents, sometimes undigitised or outdated",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "energie-analyse-contrats-achat-electricite",
    titre: "Analysing long-term power purchase agreements",
    secteur: "energie",
    fonction: "achats-supply",
    probleme:
      "Each long-term power purchase agreement is negotiated to measure, and the company can no longer say quickly what it has committed to across its whole portfolio.",
    description:
      "The assistant reads the contracts and their amendments, extracts the key clauses (price and indexation, volumes, penalties, guarantees, termination) into a common grid and flags deviations from the company's standard positions. Lawyers and portfolio managers validate the extractions and retain the interpretation of the clauses.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["risque", "delai"],
    kpis: [
      "Time to review a contract",
      "Share of the contract portfolio mapped",
      "Number of deviations from standard positions detected before signature",
    ],
    prerequis: [
      "Contracts and amendments digitised and centralised",
      "A grid of key clauses and standard positions defined by legal",
      "A set of already-analysed contracts for evaluation",
    ],
    risques: [
      "An indexation or penalty clause misinterpreted, with heavy financial consequences",
      "Confidentiality of contracts covered by non-disclosure clauses",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },

  /* ---------------------------------------------------------------- */
  /* Public sector                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: "secteur-public-pre-instruction-demandes-aides",
    titre: "Pre-processing applications for grants and benefits",
    secteur: "secteur-public",
    fonction: "operations",
    probleme:
      "Benefit applications pile up, processing times lengthen and citizens wait months for a decision on which their budget depends.",
    description:
      "The solution checks the file is complete, extracts information from the supporting documents, cross-checks it with data the administration already holds and checks the eligibility conditions against the legislation. It gives the caseworker a summary sheet with the points to verify and the documents to request. The caseworker decides; the system neither grants nor rejects.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "qualite", "experience"],
    kpis: [
      "Average processing time",
      "Backlog of pending files",
      "Share of files complete at first submission",
      "Rate of decisions overturned on appeal",
    ],
    prerequis: [
      "Paperless files and documents",
      "Eligibility rules formalised and kept up to date with the legislation",
      "Access to data exchanges between administrations",
      "A data protection impact assessment and consultation of staff representative bodies",
    ],
    risques: [
      "Individuals' social rights: a high-risk use under the AI Act, a reasoned human decision is mandatory",
      "Obligation to inform citizens that an algorithm is used and to explain its logic",
      "Bias against atypical situations or people with limited digital access",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "secteur-public-reponses-ecrites-usagers",
    titre: "Assisted drafting of written replies to citizens",
    secteur: "secteur-public",
    fonction: "service-client",
    probleme:
      "Citizens' messages receive late replies, uneven from one officer to the next and often written in hard-to-understand administrative language.",
    description:
      "For each message received, the assistant identifies the procedure concerned, searches the applicable regulations and guidance sheets, then drafts a reply in plain language, with sources. The officer reviews, corrects if needed and sends; they remain the author of the reply. Complex individual situations are flagged for handling by an expert officer.",
    solution: "assistant",
    autonomie: 2,
    leviers: ["delai", "qualite", "experience"],
    kpis: [
      "Response time to citizens",
      "Citizen satisfaction with the clarity of the reply",
      "Rate of follow-up requests on the same subject",
      "Share of draft replies sent without major changes",
    ],
    prerequis: [
      "An up-to-date regulatory document base and guidance sheets",
      "Integration with the citizen relationship management tool",
      "Hosting that meets the administration's requirements for citizen data",
    ],
    risques: [
      "An inaccurate reply that commits the administration towards the citizen",
      "Perfunctory review by officers under volume pressure",
      "Acceptance by officers, to be addressed through dialogue with staff representatives",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "secteur-public-analyse-offres-marches-publics",
    titre: "Preparing bid evaluation in public procurement",
    secteur: "secteur-public",
    fonction: "achats-supply",
    probleme:
      "Bid evaluation ties up buyers and requesting departments for weeks and delays contract award.",
    description:
      "The assistant reads the bids, checks that the required documents are present, extracts each bidder's response for every criterion in the tender rules and presents them in a sourced comparison table. It prepares the outline of the bid evaluation report. The buyer and the requesting department assess the bids and assign the scores themselves.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite", "risque"],
    kpis: [
      "Time between bid submission and award",
      "Evaluation time per bid",
      "Number of challenges related to bid evaluation",
    ],
    prerequis: [
      "Bids submitted in a usable electronic form",
      "Criteria and sub-criteria precisely defined in the tender rules",
      "An environment guaranteeing the confidentiality of bids",
    ],
    risques: [
      "A breach of equal treatment of bidders if extraction is uneven from one bid to another",
      "Litigation in the event of an evaluation error: scoring and its rationale remain human",
      "Bidders' trade secrets",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "secteur-public-redaction-actes-administratifs",
    titre: "Drafting administrative orders and council resolutions",
    secteur: "secteur-public",
    fonction: "juridique-conformite",
    probleme:
      "Orders, resolutions and explanatory notes are drafted from old templates, with outdated legal citations and legal weaknesses discovered during the legality review.",
    description:
      "From the information provided by the department, the assistant drafts the instrument using the authority's template, proposes up-to-date legal citations and recitals and flags points of legal vigilance. The legal department and the originating department review, correct and validate; signature and adoption follow the usual process.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite", "risque"],
    kpis: [
      "Time to draft an instrument",
      "Number of observations from the legality review",
      "Rate of instruments returned by the legal department for correction",
    ],
    prerequis: [
      "A library of approved instrument templates",
      "Access to an up-to-date legal database",
      "A legal approval process kept in place",
    ],
    risques: [
      "A non-existent or repealed legal reference inserted into an instrument",
      "An unlawful instrument, exposing the authority to annulment",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "secteur-public-synthese-consultations-publiques",
    titre: "Summarising responses to public consultations",
    secteur: "secteur-public",
    fonction: "operations",
    probleme:
      "A public consultation gathers thousands of free-text responses that the administration lacks the resources to read in full within the deadline.",
    description:
      "The solution reads every response, groups them by theme and position, spots new arguments, concrete proposals and identical-message campaigns, then produces a faithful summary with representative quotations. Policy officers check the summary by sampling the source responses and write the conclusions themselves.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "qualite"],
    kpis: [
      "Time to publish the summary",
      "Share of responses actually taken into account",
      "Gap found during sample checks",
    ],
    prerequis: [
      "Responses available in a usable digital form",
      "A published analysis method and theme grid",
      "Time for sample checks built into the schedule",
    ],
    risques: [
      "Minority positions flattened by the summary, undermining the integrity of the consultation",
      "The method challenged if it is not transparent",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },
  {
    id: "secteur-public-instruction-autorisations-urbanisme",
    titre: "Processing planning permission applications",
    secteur: "secteur-public",
    fonction: "operations",
    probleme:
      "Planning departments struggle to meet statutory deadlines, and an incomplete file detected late costs the applicant weeks.",
    description:
      "An agent checks the file is complete as soon as it is submitted, reads the plans and the design statement, compares the project with the planning rules applicable to the plot and identifies the bodies to consult. It prepares the request for additional documents and an analysis note, article by article. The planning officer checks, assesses the points open to interpretation and proposes the decision to the competent authority.",
    solution: "agent",
    autonomie: 2,
    leviers: ["delai", "qualite", "experience"],
    kpis: [
      "Average processing time",
      "Share of document requests issued within the first month",
      "Number of files processed per officer",
      "Rate of permissions granted by default",
    ],
    prerequis: [
      "Online submission of applications",
      "Planning regulations digitised and structured by zone",
      "A geographic information system accessible via API",
      "A set of already-processed files to serve as reference",
    ],
    risques: [
      "Misreading plans or a rule open to interpretation",
      "An unlawful decision exposing the authority to litigation: the planning officer and the signing authority decide",
      "Regulations that vary from one area to another",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "secteur-public-guichet-evenements-de-vie",
    titre: "Supporting citizens through life events",
    secteur: "secteur-public",
    fonction: "service-client",
    probleme:
      "For a birth, a house move or a death, citizens must complete numerous procedures themselves with administrations that do not talk to each other.",
    description:
      "The citizen describes their situation once; an orchestrator mobilises agents specialised by domain (civil registration, benefits, tax, housing) that identify the procedures and entitlements concerned and prepare the files with the data already known. The citizen validates each procedure before it is submitted. Each administration retains the processing and the decision.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["experience", "delai", "qualite"],
    kpis: [
      "Number of procedures completed per journey",
      "Benefit non-take-up rate",
      "Overall time to complete a journey",
      "Citizen satisfaction",
    ],
    prerequis: [
      "Operational and legally grounded data exchanges between administrations",
      "The citizen's digital identity and the collection of their consent",
      "Cross-administration governance of the journey",
      "Human support maintained for people with limited digital access",
    ],
    risques: [
      "Wrong information about an entitlement, leading the citizen to give it up",
      "Data sharing between administrations strictly regulated",
      "Complex governance across many administrations",
    ],
    valeur: 5,
    faisabilite: 1,
    horizon: "pari",
  },
  {
    id: "secteur-public-questions-rh-statutaires",
    titre: "Answering civil servants' questions on terms of service and careers",
    secteur: "secteur-public",
    fonction: "rh",
    probleme:
      "HR officers are overwhelmed with questions on leave, careers, pay or pensions, whose answers depend on complex civil service rules.",
    description:
      "The assistant answers the questions of staff and HR officers based on civil service legislation, the employer's management rules and internal notes, citing its sources. It only gives general information; any individual situation (career simulation, pension entitlement, dispute) is referred to the competent HR officer.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "cout", "experience"],
    kpis: [
      "Volume of first-level requests sent to HR officers",
      "Response time to staff",
      "Answer accuracy on a reference question set",
    ],
    prerequis: [
      "An up-to-date, versioned corpus of civil service rules and internal management rules",
      "A question-and-answer set validated by HR experts",
      "An escalation channel to HR officers",
    ],
    risques: [
      "An inaccurate answer on an individual entitlement, causing harm and litigation",
      "Legislation amended without the corpus being updated",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "secteur-public-controle-pieces-depense",
    titre: "Checking supporting documents for expenditure",
    secteur: "secteur-public",
    fonction: "finance",
    probleme:
      "Checking documents before payment is repetitive, ties up qualified staff and lengthens supplier payment times.",
    description:
      "The solution matches invoice, legal commitment and certificate of service delivered, checks that the documents required by the official list are present and valid, and checks amounts, budget codes and contract references. Compliant files are presented ready for approval; anomalies are flagged with reasons. The finance officer or the public accountant approves each payment.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "cout", "risque"],
    kpis: [
      "Overall payment time",
      "Payment request rejection rate",
      "Number of files checked per officer",
      "Value of late-payment interest paid",
    ],
    prerequis: [
      "Paperless invoices and documents",
      "Access to the financial information system and contract data",
      "The official list of supporting documents translated into control rules",
    ],
    risques: [
      "An undue or duplicate payment going undetected",
      "Accountability of public finance officers: approving expenditure cannot be delegated to a system",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },

  /* ---------------------------------------------------------------- */
  /* Healthcare                                                        */
  /* ---------------------------------------------------------------- */
  {
    id: "sante-comptes-rendus-consultation",
    titre: "Drafting consultation reports from the conversation",
    secteur: "sante",
    fonction: "operations",
    probleme:
      "Doctors spend a growing share of their time entering data in the patient record, at the expense of time spent with the patient.",
    description:
      "With the patient's agreement, the assistant transcribes the consultation, structures the report (reason for visit, history, examination, conclusion, care plan) and prepares the letters and items to add to the patient record. The doctor reviews, corrects and validates each document; nothing is saved to the record without their validation.",
    solution: "assistant",
    autonomie: 2,
    leviers: ["delai", "qualite", "experience"],
    kpis: [
      "Documentation time per consultation",
      "Time to send the report to the patient's GP",
      "Rate of corrections made by the doctor",
      "Clinician satisfaction",
    ],
    prerequis: [
      "Integration with the electronic patient record",
      "Certified hosting for health data",
      "Informing the patient and obtaining their agreement to recording",
      "Evaluation by specialty with lead clinicians",
    ],
    risques: [
      "An error or omission in the report (dosage, laterality, negation) validated without careful review",
      "Health data covered by medical confidentiality",
      "No diagnostic or therapeutic suggestion outside the framework applicable to medical devices",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "sante-lettres-liaison-sortie",
    titre: "Preparing hospital discharge letters",
    secteur: "sante",
    fonction: "operations",
    probleme:
      "The discharge letter, due to the patient on the day they leave, is often handed over late or incomplete, which weakens continuity of care with community practitioners.",
    description:
      "As discharge approaches, the solution gathers the elements of the stay from the patient record: reason for admission, procedures, significant results, modified treatments, follow-up. It drafts a structured letter following the hospital's template. The ward doctor checks, completes and signs; the letter is only handed over and sent after their validation.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "qualite", "risque"],
    kpis: [
      "Share of discharge letters handed over on the day of discharge",
      "Medical time spent on discharge letters",
      "Letter completeness against the mandatory sections",
      "Early readmission rate",
    ],
    prerequis: [
      "A structured electronic patient record accessible via API",
      "A discharge letter template approved by the medical community",
      "Certified hosting for health data",
    ],
    risques: [
      "An error in the discharge medication, with direct consequences for the patient",
      "Perfunctory medical validation at the end of the day",
      "Information scattered across unstructured documents in the record",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "sante-aide-codage-pmsi",
    titre: "Assisted PMSI coding of hospital stays (French hospital activity coding)",
    secteur: "sante",
    fonction: "finance",
    probleme:
      "Incomplete or late coding of stays deprives the hospital of revenue and exposes it to clawbacks during health insurance audits.",
    description:
      "The solution reads discharge summaries, operative notes and test reports, then proposes the diagnoses and procedures to code, each with the extract from the record that justifies it. It flags stays where a documented comorbidity has not been coded. The coders and the medical information physician validate every code; no stay is billed without their check.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["revenu", "qualite", "delai"],
    kpis: [
      "Time between patient discharge and coding of the stay",
      "Average value of stays with comparable activity",
      "Rate of anomalies found during external audits",
      "Number of stays coded per coder",
    ],
    prerequis: [
      "Reports available in digital form in the patient record",
      "A set of stays coded and checked by the medical information department",
      "Integration with the coding and grouping tool",
      "Certified hosting for health data",
    ],
    risques: [
      "Systematic upcoding, financially penalised during audits",
      "Annual updates to classifications and coding rules to keep up with",
      "Codes proposed without traceable justification in the record",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "sante-gestion-lits-sorties",
    titre: "Anticipating discharges and allocating beds",
    secteur: "sante",
    fonction: "operations",
    probleme:
      "Patients wait on trolleys in A&E while beds are freed up too late in the day, for lack of visibility on discharges.",
    description:
      "An agent continuously consolidates bed occupancy, expected discharges from the patient record, scheduled admissions and the flow from A&E. It suggests allocations to the bed manager and flags discharges held up by a test, transport or a downstream placement. The bed manager and the nurse managers decide; discharges remain medical decisions.",
    solution: "agent",
    autonomie: 1,
    leviers: ["delai", "qualite", "experience"],
    kpis: [
      "Waiting time for a bed in A&E",
      "Occupancy rate and average length of stay",
      "Share of discharges completed before noon",
      "Number of cancellations for lack of a bed",
    ],
    prerequis: [
      "Reliable real-time occupancy and patient movement data",
      "An expected discharge date recorded in the patient record",
      "A bed management unit with authority recognised by the wards",
    ],
    risques: [
      "Pressure for premature discharge of patients if the tool is misused",
      "Movements recorded late, distorting the overall picture",
      "Resistance from wards to centralised bed management",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "sante-rendez-vous-rappels-patients",
    titre: "Managing appointments, reminders and visit preparation",
    secteur: "sante",
    fonction: "service-client",
    probleme:
      "Medical secretariats are swamped with calls to book or move appointments, and missed appointments disrupt clinics and technical facilities.",
    description:
      "An agent answers patients by phone or messaging to book, move or cancel an appointment in the diaries, sends reminders and preparation instructions (documents to bring, fasting) and reallocates freed-up slots. It acts alone on these administrative tasks. Any medical question or sign of an emergency triggers an immediate transfer to the secretariat or the ward.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "experience", "revenu"],
    kpis: [
      "Missed appointment rate",
      "Call answer rate",
      "Clinic slot fill rate",
      "Secretarial time freed up",
    ],
    prerequis: [
      "Diaries accessible via API, with booking rules by type of procedure",
      "Preparation instructions approved by the wards",
      "A transfer procedure for medical questions or emergencies",
    ],
    risques: [
      "A medical emergency not recognised during an administrative exchange",
      "A reply that amounts to medical advice, outside the authorised scope",
      "Elderly patients or those who struggle with automated channels",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "sante-preselection-patients-essais-cliniques",
    titre: "Pre-screening patients eligible for clinical trials",
    secteur: "sante",
    fonction: "produit-rd",
    probleme:
      "Clinical trials recruit too slowly because eligible patients are identified in the records by hand.",
    description:
      "The solution translates the protocol's inclusion and exclusion criteria, checks them against the records of the ward's patients and draws up a list of potential candidates, justifying each criterion with an extract from the record. The investigator and the clinical research associate check eligibility and offer the trial to the patient; enrolment remains a medical decision, taken with the patient's consent.",
    solution: "workflow",
    autonomie: 1,
    leviers: ["delai", "revenu", "qualite"],
    kpis: [
      "Number of patients enrolled per month and per trial",
      "Recruitment time against plan",
      "Share of pre-screened patients confirmed eligible",
      "Pre-screening time per clinical research associate",
    ],
    prerequis: [
      "A health data warehouse or structured access to patient records",
      "A framework for reusing health data for research, established with the data protection officer",
      "Protocols available in a usable form",
    ],
    risques: [
      "Reuse of health data: informing patients and complying with the framework applicable to research",
      "Eligible patients wrongly excluded, biasing recruitment",
      "Complex criteria misinterpreted in free-text records",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "sante-traitement-cas-pharmacovigilance",
    titre: "Processing pharmacovigilance cases",
    secteur: "sante",
    fonction: "juridique-conformite",
    probleme:
      "The volume of adverse event reports is rising, and each case must be entered, coded and assessed within strict regulatory deadlines.",
    description:
      "The solution reads the report (email, transcribed call, literature), extracts the patient, product, event and reporter, proposes coding in the regulatory medical terminology and a seriousness level, spots duplicates and drafts the case narrative. The pharmacovigilance officer checks every case; the medical causality assessment and the reporting decision are theirs.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["cout", "delai", "risque"],
    kpis: [
      "Case processing time",
      "Compliance with regulatory reporting deadlines",
      "Error rate found in case quality control",
      "Number of cases processed per pharmacovigilance officer",
    ],
    prerequis: [
      "A pharmacovigilance database open to integration",
      "A history of cases entered, coded and checked",
      "System validation in line with the requirements for computerised systems in the sector",
    ],
    risques: [
      "A serious case misqualified or reported late: regulatory sanction and risk to patients",
      "A system to be validated and documented for inspections",
      "Ambiguous or incomplete reports over-interpreted",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "sante-remplacement-absences-soignants",
    titre: "Managing cover for absent nursing staff",
    secteur: "sante",
    fonction: "rh",
    probleme:
      "Every unplanned absence forces the nurse manager to spend hours on the phone finding cover, at the expense of supervising care.",
    description:
      "As soon as an absence is reported, an agent identifies available, qualified staff (relief team, volunteers for overtime, bank staff) while respecting statutory rest periods and the skills the ward requires. It submits a ranked list to the manager and then, with their agreement, contacts the people by message and tracks their replies. The nurse manager chooses the replacement and approves the change to the rota.",
    solution: "agent",
    autonomie: 2,
    leviers: ["delai", "cout", "qualite"],
    kpis: [
      "Time to fill an absence",
      "Time managers spend on arranging cover",
      "Use of agency staff",
      "Unfilled shift rate",
    ],
    prerequis: [
      "A time and rota management tool accessible via API",
      "A skills register by staff member and by ward",
      "Working time and rest rules translated into constraints",
      "Agreement of staff representative bodies on the set-up",
    ],
    risques: [
      "Repeated requests felt as pressure by already exhausted staff",
      "Statutory rest periods breached if rota data is wrong",
      "Fairness in the distribution of cover shifts between staff",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "sante-coordination-parcours-patients-chroniques",
    titre: "Coordinating chronic patient pathways between community and hospital care",
    secteur: "sante",
    fonction: "operations",
    probleme:
      "Follow-up of chronic patients gets lost between hospital, GP, nurses and pharmacist: tests not done, alerts ignored, avoidable readmissions.",
    description:
      "A system of agents follows each patient's care plan: one agent checks that planned tests and appointments take place, another collects remote monitoring data and questionnaires, a third prepares summaries for each professional. Deviations are flagged to the care coordination nurse, who decides what happens next. The system makes no diagnosis and no treatment adjustment.",
    solution: "multi-agents",
    autonomie: 1,
    leviers: ["qualite", "risque", "experience"],
    kpis: [
      "Avoidable readmission rate",
      "Share of follow-up tests carried out on time",
      "Number of patients followed per coordination nurse",
      "Satisfaction of patients and community professionals",
    ],
    prerequis: [
      "Interoperability between the hospital patient record and community professionals' software",
      "Care plans formalised by condition",
      "An identified funding model for coordination",
      "Patient consent to sharing their data between professionals",
    ],
    risques: [
      "A clinical alert missed or wrongly prioritised: all medical interpretation remains human",
      "Possible classification as a medical device depending on the functions offered",
      "Very partial interoperability between community and hospital systems",
    ],
    valeur: 5,
    faisabilite: 1,
    horizon: "pari",
  },

  /* ---------------------------------------------------------------- */
  /* Cross-sector: support functions                                   */
  /* ---------------------------------------------------------------- */
  {
    id: "transverse-traitement-factures-fournisseurs",
    titre: "Processing supplier invoices and resolving discrepancies",
    secteur: "transverse",
    fonction: "finance",
    probleme:
      "A large share of supplier invoices escape automatic matching and wait for manual processing, leading to late payments.",
    description:
      "An agent reads the invoice, matches it against the order and the goods receipt, proposes the accounting allocation and, in the event of a discrepancy, investigates its source with the requester or the supplier. It posts compliant invoices below a value threshold on its own and prepares the others for approval. Payment follows the existing approval workflow, with no exceptions.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "delai", "qualite"],
    kpis: [
      "Share of invoices processed without human intervention",
      "Invoice processing time",
      "Processing cost per invoice",
      "Late payment rate",
    ],
    prerequis: [
      "Read and write access to the ERP: orders, receipts, accounts payable",
      "A reliable supplier master file",
      "Autonomous action thresholds and segregation of duties defined with internal control",
    ],
    risques: [
      "Fake invoice or bank detail change fraud",
      "Repeated allocation errors at scale",
      "Weakened segregation of duties",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-cloture-comptable-continue",
    titre: "Continuous accounting close orchestrated by agents",
    secteur: "transverse",
    fonction: "finance",
    probleme:
      "The monthly close ties up the whole finance function for several days of reconciliations, chasing and corrections, for figures that arrive too late.",
    description:
      "Specialised agents handle, on an ongoing basis, bank and intercompany reconciliations, the calculation of provisions and accrual entries, account reviews and variance analysis, coordinated by an orchestrator that follows the close calendar. Accountants validate the proposed entries and deal with anomalies; the financial controller closes the accounts.",
    solution: "multi-agents",
    autonomie: 2,
    leviers: ["delai", "cout", "qualite"],
    kpis: [
      "Monthly close duration in days",
      "Number of manual correcting entries",
      "Number of adjustments requested by the auditors",
      "Share of team time spent on analysis rather than production",
    ],
    prerequis: [
      "ERP and consolidation tools open via API",
      "Documented close procedures and accounting rules",
      "Quality of master data (reference data, intercompany flows)",
      "An internal control framework adapted to the set-up and accepted by the statutory auditors",
    ],
    risques: [
      "A material accounting error undetected in the financial statements",
      "An audit trail insufficient for the statutory auditors",
      "Heterogeneous accounting systems across subsidiaries",
    ],
    valeur: 5,
    faisabilite: 2,
    horizon: "pari",
  },
  {
    id: "transverse-questions-rh-collaborateurs",
    titre: "Answering employees' HR questions",
    secteur: "transverse",
    fonction: "rh",
    probleme:
      "HR teams constantly answer the same questions on leave, pay, health insurance or remote working, and employees wait several days for an answer.",
    description:
      "An agent answers employees' questions based on company agreements, HR policies and the individual situation read from the HR system (balances, contract, applicable collective agreement). It carries out simple tasks: certificates, booking leave, updating personal data. Sensitive situations (health, conflict, discipline, termination) are passed without delay to an HR contact.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "delai", "experience"],
    kpis: [
      "Share of requests resolved without HR intervention",
      "Response time to employees",
      "Employee satisfaction",
      "HR time reallocated to employee support",
    ],
    prerequis: [
      "Up-to-date HR agreements and policies, by entity and population",
      "API for the HR information system",
      "Rules for transfer to a human contact and informing staff representatives",
    ],
    risques: [
      "A wrong answer on an individual entitlement (pay, leave, notice period)",
      "Confidentiality of employees' personal data",
      "A perceived dehumanisation of the HR relationship on sensitive topics",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-preparation-recrutements",
    titre: "Writing job ads and preparing recruitment interviews",
    secteur: "transverse",
    fonction: "rh",
    probleme:
      "Managers write unattractive job ads and conduct unstructured interviews, which lengthens recruitment and undermines fairness between candidates.",
    description:
      "From the need expressed by the manager, the assistant writes the job ad, proposes a structured interview grid by competency and prepares the interview notes outline. It does not screen, score or rank any candidate: assessment and the decision belong to the recruiter and the manager.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["delai", "qualite"],
    kpis: [
      "Time to publish a job ad",
      "Time to hire",
      "Share of interviews conducted with a structured grid",
      "Candidate satisfaction",
    ],
    prerequis: [
      "A job and competency framework",
      "A recruitment charter and non-discrimination rules built into the instructions",
      "Training managers in structured interviewing",
    ],
    risques: [
      "Any automated screening or ranking of candidates would be a high-risk use under the AI Act",
      "Discriminatory wording in job ads or interview questions",
      "A gradual slide towards automated pre-screening with no framework",
    ],
    valeur: 3,
    faisabilite: 5,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-support-informatique-niveau-1",
    titre: "Autonomous resolution of tier-1 IT support requests",
    secteur: "transverse",
    fonction: "it",
    probleme:
      "Passwords, access, software installs: simple requests clog the service desk and cost employees working time.",
    description:
      "An agent receives the request in the company's messaging tool, qualifies it, consults the knowledge base and carries out the actions in an authorised catalogue: password reset after identity verification, granting standard access, installing approved software. Requests outside the catalogue are passed to the technician with the diagnosis already done.",
    solution: "agent",
    autonomie: 3,
    leviers: ["cout", "delai", "experience"],
    kpis: [
      "Share of requests resolved without a technician",
      "Mean time to resolution",
      "User satisfaction",
      "Cost per ticket",
    ],
    prerequis: [
      "API for the IT service management tool and the directory",
      "A catalogue of authorised actions, with its approval rules",
      "An up-to-date support knowledge base",
    ],
    risques: [
      "Social engineering aimed at obtaining undue access or a reset",
      "Access rights granted beyond need",
      "An agent with overly broad technical privileges",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-maintenance-applicative-agents",
    titre: "Bug fixing and application maintenance by coding agents",
    secteur: "transverse",
    fonction: "it",
    probleme:
      "The backlog of bugs and technical debt absorbs development teams' capacity and delays the changes the business is waiting for.",
    description:
      "A coding agent takes a bug or maintenance ticket, explores the code, reproduces the problem, writes the fix and the tests, then opens a documented merge request. A developer reviews and approves every change; continuous integration and security checks apply without exception. The agent has no access to production.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "delai", "qualite"],
    kpis: [
      "Time to fix a bug",
      "Maintenance ticket backlog",
      "Share of merge requests accepted without major rework",
      "Regression rate in production",
    ],
    prerequis: [
      "Code repositories with continuous integration and sufficient test coverage",
      "Isolated development environments for the agents",
      "Tickets written with verifiable acceptance criteria",
      "Adapted code review and security rules",
    ],
    risques: [
      "Plausible but incorrect code, accepted by an overly quick review",
      "Introduction of vulnerabilities or uncontrolled dependencies",
      "Source code or secrets leaking outside",
    ],
    valeur: 5,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "transverse-revue-contrats-courants",
    titre: "Reviewing routine contracts against company standards",
    secteur: "transverse",
    fonction: "juridique-conformite",
    probleme:
      "Lawyers spend most of their time on standard contracts (confidentiality, services, supplier terms), and operational teams wait weeks for their feedback.",
    description:
      "The solution compares the contract received with the company's standard clauses and fallback positions, flags deviations ranked by risk level and proposes rewordings. The lawyer validates the analysis before it goes back to the operational team and remains responsible for any departure from standard. Once reliability has been demonstrated, contracts with no significant deviation may be returned directly, with sample checks.",
    solution: "workflow",
    autonomie: 2,
    leviers: ["delai", "cout", "risque"],
    kpis: [
      "Time to review a routine contract",
      "Lawyer time spent on routine contracts",
      "Rate of deviations missed, found in sample checks",
    ],
    prerequis: [
      "A clause library and fallback positions formalised by contract type",
      "A set of contracts already reviewed and annotated by lawyers",
      "A tooled request and approval workflow",
    ],
    risques: [
      "An unfavourable clause missed (liability, intellectual property, termination)",
      "Operational teams signing on the strength of the summary without reading the contract",
      "Contract confidentiality and legal privilege",
    ],
    valeur: 4,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-analyse-impact-reglementaire",
    titre: "Regulatory watch and impact analysis on internal policies",
    secteur: "transverse",
    fonction: "juridique-conformite",
    probleme:
      "New regulations keep piling up, and compliance struggles to determine in time which policies, processes and internal controls need to change.",
    description:
      "The assistant reads the texts published by the authorities, summarises the new obligations and matches them against the internal body of policies, procedures and controls to identify those affected. It produces an impact note setting out the likely gaps. Lawyers and compliance qualify the impact, decide on the action plan and follow it through.",
    solution: "assistant",
    autonomie: 1,
    leviers: ["risque", "delai"],
    kpis: [
      "Time between publication of a text and the impact note",
      "Share of relevant texts analysed",
      "Number of compliance gaps discovered late",
    ],
    prerequis: [
      "Identified, accessible regulatory sources",
      "A centralised, up-to-date internal body of policies and procedures",
      "An existing map of obligations and controls",
    ],
    risques: [
      "A new obligation missed or misinterpreted",
      "A false impression that the watch is exhaustive",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
  {
    id: "transverse-achats-faible-montant",
    titre: "Running competitive quotes for low-value purchases",
    secteur: "transverse",
    fonction: "achats-supply",
    probleme:
      "Low-value purchases, too numerous for buyers to follow, are made without competitive quotes or compliance with framework agreements.",
    description:
      "An agent helps the requester express their need and checks whether it is covered by a framework agreement; if not, with the requester's agreement, it consults approved suppliers, compares the offers and recommends a reasoned award. It prepares the purchase requisition in the tool. The requester and, above a threshold, the buyer approve before any commitment; the agent signs no order.",
    solution: "agent",
    autonomie: 2,
    leviers: ["cout", "delai", "qualite"],
    kpis: [
      "Savings achieved on low-value purchases",
      "Share of spend going through framework agreements",
      "Time between expressing the need and placing the order",
      "Number of active suppliers",
    ],
    prerequis: [
      "An up-to-date supplier and framework agreement repository",
      "API for the purchasing tool",
      "A purchasing policy setting the thresholds for competitive quotes and approval",
    ],
    risques: [
      "Spending committed outside delegated authority",
      "Exchanges with suppliers committing the company without control",
      "Workarounds by requesters who find the process slower",
    ],
    valeur: 4,
    faisabilite: 3,
    horizon: "coeur",
  },
  {
    id: "transverse-suivi-engagements-contrats-fournisseurs",
    titre: "Tracking supplier contract deadlines and commitments",
    secteur: "transverse",
    fonction: "achats-supply",
    probleme:
      "Contracts renew automatically, year-end rebates go unclaimed and penalties are never applied, for lack of follow-up after signature.",
    description:
      "The solution reads supplier contracts, extracts deadlines, notice periods, volume commitments, service levels, rebates and penalties, then matches them against spend and performance data. It alerts the buyer before each deadline and quantifies the amounts to claim. The buyer decides whether to renegotiate, terminate or claim.",
    solution: "workflow",
    autonomie: 1,
    leviers: ["cout", "risque"],
    kpis: [
      "Value of rebates and penalties recovered",
      "Number of unwanted automatic renewals",
      "Share of contracts whose commitments are tracked",
    ],
    prerequis: [
      "Contracts centralised in a contract repository",
      "Spend and performance data by supplier",
      "A named responsible buyer for each contract",
    ],
    risques: [
      "A wrongly extracted clause, leading to an unfounded claim",
      "Alerts ignored if they are too numerous or poorly targeted",
    ],
    valeur: 3,
    faisabilite: 4,
    horizon: "gain-rapide",
  },
];
