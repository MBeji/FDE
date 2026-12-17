---
id: "reussir-le-pilote"
titre: "Running a successful pilot in real conditions"
resume: "Run a pilot as an experiment that ends with a decision: site and population, baseline and control group, shadow mode, ramp-up in stages, rituals with the front line, incidents, then roll out, adjust or stop."
duree: "9 min"
---

## The goal

A pilot is not a long demo. It is an experiment in real conditions, limited in time, that ends with a decision (roll out, adjust or stop) made on measurements that finance accepts and on usage observed among real users. The criteria for that decision are written before day one, in the [pilot plan](/templates/plan-pilote). Without them, the pilot slides into [POC purgatory](/savoir/poc-purgatoire). On what separates POC, pilot and production, see [this framework](/frameworks/poc-pilote-production).

## 1. Choose the site and the population

| Criterion | What you are looking for | Voxalis: Nantes site |
| --- | --- | --- |
| Representativeness | A mix of cases close to the whole | Western SME segment, recurring issue types present |
| Volume | Enough to draw conclusions within the planned duration | 9,400 tickets in 8 weeks |
| Management | A manager available every day | Nadia Cherif |
| Knowledge of the floor | A site already observed | Three days of observation during the diagnosis |
| Baseline | A measured history on the same scope | 12 months of tickets analysed |

Take an entire team (the site's 18 advisors), not volunteers: volunteers lead you to overestimate adoption. Avoid both the best site and the one in most difficulty: neither predicts the roll-out.

## 2. Set the baseline and the control group

Before the start, freeze the list of indicators, their definition and their baseline value on the pilot scope, and have them validated by finance ([impact measurement](/frameworks/mesure-impact)). At Voxalis: MTTR, FCR, reopen rate, CSAT, qualification error, share of tickets resolved without human intervention, inference cost per ticket, and daily use of the supervision console, the only [adoption](/frameworks/pilotage-adoption) indicator that cannot simply be declared.

Add a control group: a comparable population, without the system, measured over the same period. It neutralises seasonality, a major network incident, a sales campaign. Failing that, compare with the same period the previous year and say so in the review: a before-and-after comparison without a control group is open to debate, so you may as well say it yourself.

## 3. Start in shadow mode

In [shadow mode](/savoir/mode-fantome), the agents handle real tickets, but nothing is executed or sent: their outputs are logged and compared with what the advisors did. Voxalis devoted two weeks to it before any real action. This is where you discover what the golden set did not contain: new phrasings, latency of the source systems, gaps between the annotated procedure and the site's practice. The experts review the discrepancies every day; every justified discrepancy becomes a test case.

Exit criteria: [evaluation plan](/templates/plan-evaluation) thresholds met on the live flow, no inappropriate action proposed, shutdown procedure tested.

## 4. Ramp up in stages

| Stage | What is opened | Condition to move to the next |
| --- | --- | --- |
| Shadow | Nothing is executed | Thresholds met on the live flow |
| Assisted | Qualification, diagnosis and proposals submitted to the advisor, who decides | Diagnoses accepted without correction in at least 85% of cases, no major incident |
| Restricted autonomous | Resolution without intervention on a reduced catalogue of low-risk actions | No inappropriate action, reopens below the baseline |
| Widening | Issue types and actions added one by one | Evidence per issue type, validated with the business |

Each stage is reversible, and the rollback has been dry-run. Never move up a stage to keep to a calendar: [progressive autonomy](/savoir/autonomie-progressive) is earned on evidence, tool by tool ([autonomy levels](/frameworks/niveaux-autonomie)).

## 5. Run the rituals with the front line

- **Daily check-in, 15 minutes, on the site floor**, with the manager and two or three advisors. Three questions: “Where did the agent save you time yesterday? Where did it cost you time? Which case would you not have handled the way it did?”
- **One-click reporting** from the workstation, with an answer within 24 hours. A report left unanswered is the last one.
- **Weekly error review** with the experts, on a sample of cases and on all reports.
- **[Weekly value review](/savoir/revue-de-valeur-hebdo)**: indicators against baseline and control group, shared with the process owner and carried over into the [value register](/frameworks/registre-de-valeur).

A FDE is present on the site floor, at least for the first two weeks of real actions. What you see by watching an advisor work never shows up in any dashboard.

## 6. Handle incidents

| Severity | Definition | Response |
| --- | --- | --- |
| Major | Inappropriate action executed, data exposed, customer harmed | Immediate shutdown of the lane concerned, sponsor informed within the hour, restart after analysis |
| Minor | Defect with no lasting damage | Quick fix, case added to the test set |
| Irritant | Usability annoyance | Reply to the report, prioritised in the backlog |

Voxalis had two minor incidents: messages sent twice to the customer, after `client.envoyer_message` was retried on a timeout. Fixed in W24: an idempotency key on the tool, and a case added to the test set. Every incident follows the same path: blameless analysis, entry in the [RAID log](/templates/registre-raid), new evaluation case.

## 7. Decide

| Decision | Conditions |
| --- | --- |
| Roll out | Indicators at target or on track, no major incident, usage established, unit cost within the business case envelope |
| Adjust | Value proven on part of the scope, causes of the gap identified; a time-boxed extension, with a precise objective |
| Stop | Charter stop criterion reached, no value, or unmanageable risk |

The Voxalis [pilot review](/templates/bilan-pilote): MTTR from 31 h to 14.5 h, FCR from 54% to 71%, reopens from 14% to 8%, CSAT from 3.6 to 4.3, 31% of tickets resolved without human intervention, €0.38 of inference per ticket, no inappropriate action, 16 advisors out of 18 using it daily. Decision: roll out in three waves from W30 (see [Going to production](/guides/passer-en-production)).

## Common mistakes

- **No signed-off baseline.** The gains will be challenged, and rightly so ([Declared value](/savoir/valeur-declarative)).
- **Skipping shadow mode to save two weeks.** The first incident will cost more.
- **Measuring the agent instead of the process.** Diagnostic accuracy does not interest the steering committee; MTTR does.
- **Letting the FDEs run the pilot.** If the client's team does not operate it, the result will not scale ([FDE dependency](/savoir/dependance-fde)).
- **Extending without deciding.** An extension with no objective and no date is a stop that does not speak its name.

## Checklist

- [ ] The decision and stop criteria are written down and validated by the sponsor before the start.
- [ ] The site is representative and well managed, and the whole team takes part.
- [ ] The baseline is measured on the pilot scope and validated by finance.
- [ ] A control group is defined, or its absence is acknowledged in the review.
- [ ] Shadow mode has met its exit criteria.
- [ ] Each stage has an entry condition and a tested rollback.
- [ ] The daily check-in, reporting and weekly reviews are in place.
- [ ] Every incident is classified, analysed and turned into a test case.
- [ ] The review presents the measurements against baseline and control group, and proposes a decision.
