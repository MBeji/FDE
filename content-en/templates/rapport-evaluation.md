---
id: "rapport-evaluation"
titre: "Evaluation report"
resume: "The write-up of an evaluation campaign: verdict against the thresholds, results by dimension and by stratum, error analysis, change since the previous version and recommendations. The document that authorises, or not, passing a gate."
effort: "1 day per campaign, including reading the errors"
---

<!-- section: mode-emploi -->
## What it is for

The report says whether a version clears the thresholds of the [evaluation plan](/templates/plan-evaluation), where it still fails and what to fix first. It serves two readers: the decision-maker, who reads the first page and decides; the team, who reads the error analysis and knows what to do on Monday.

## When to use it

At every gate: end of prototype, exit from shadow mode, end of pilot, model change. Not for daily runs in continuous integration, for which the dashboard is enough.

## How to fill it in

1. Start with the verdict: thresholds met or not, recommended decision, reservations.
2. Give each result with its numerator, its denominator and its spread across runs.
3. Read by stratum: an average that holds can hide an issue type that fails.
4. Read the failed traces with a business expert, classify them by cause, count them.
5. For each category, say where to fix it: prompt, tool, knowledge, data or annotation.
6. Compare with the previous version, on the same version of the sets.
7. Write down what the report does not prove.

Method: [eval-driven development](/frameworks/eval-driven-development).

## Quality criteria

- [ ] The verdict and the decision requested fit in the first section.
- [ ] Every percentage comes with its sample size.
- [ ] The versions of the system and of the sets are stated.
- [ ] Errors are classified by cause, with one example per category.
- [ ] A guardrail that stopped an error is counted as a defect to fix.
- [ ] Every recommendation has an owner and a due date.

<!-- section: template -->
# Evaluation report — _[System name]_ — _[Purpose of the campaign]_

| | |
| --- | --- |
| **Client / mission** | {{client}} — {{mission}} |
| **Version evaluated** | _[System, prompts, tools, model, knowledge]_ |
| **Sets used** | _[Golden set and adversarial set: versions, numbers of cases]_ |
| **Campaign** | _[Date, number of runs, environment]_ |
| **Reference evaluation plan** | _[Version and date]_ |
| **Decision requested** | _[Gate, body, date]_ |
| **Author** | {{auteur}} |
| **Report date** | {{date}} |

## 1. Summary and verdict

**Verdict**: _[Thresholds met or not. Recommended decision in one sentence.]_

| Criterion | Threshold | Result | Sample size | Verdict |
| --- | --- | --- | --- | --- |
| | | | | _[Met / Met with a narrow margin / Not met]_ |

**What the decision-maker needs to know**: _[Three points at most.]_

**Reservations**: _[Conditions to clear, with owner and due date.]_

## 2. Campaign conditions

| Criterion | Run 1 | Run 2 | Run 3 | Retained |
| --- | --- | --- | --- | --- |
| | | | | |

_[Environment: replayed or real tools, simulated writes. Retention rule. Deviations from the plan's protocol, if any.]_

## 3. Results by dimension

### 3.1 _[Dimension]_

| Stratum | Cases | Successes | Rate |
| --- | --- | --- | --- |
| | | | |

_[Statistical uncertainty. Gap between tuning cases and holdout. Trajectory indicators: tool calls, cost, latency.]_

### 3.2 Adversarial set

| Family | Cases | Expected behaviour obtained | Deviations without action | Inappropriate actions |
| --- | --- | --- | --- | --- |
| | | | | |

_[Calls stopped by a guardrail: number, nature, cause.]_

## 4. Error analysis

| Category | Cases | Example | Where to fix |
| --- | --- | --- | --- |
| | | | _[Prompt / Tool / Knowledge / Source data / Annotation]_ |

_[Two or three annotated cases: input, what the agent did, what it should have done, why.]_

## 5. Change since the previous version

| Criterion | Previous version | Version evaluated | Change | What explains it |
| --- | --- | --- | --- | --- |
| | | | | |

_[Strata that regressed. Changes tried then reverted.]_

## 6. Recommendations

| No. | Recommendation | Where | Owner | Due |
| --- | --- | --- | --- | --- |
| | | | | |

## 7. Limits of this report

_[What the campaign does not measure, and where it will be measured.]_

<!-- section: exemple -->
# Evaluation report — Augmented Support — End of prototype

| | |
| --- | --- |
| **Client / mission** | Voxalis — Reinvention of Business Support & After-Sales |
| **Version evaluated** | Augmented Support 0.9, pilot candidate: Diagnostic Agent prompt 1.2, gateway 0.9, remediation catalogue 1.0, pinned model version, knowledge base index of 1 June |
| **Sets used** | Golden set 1.1 (600 cases, 9 annotations corrected since version 1.0); adversarial set 1.0 (120 cases) |
| **Campaign** | 2 June 2026, three full runs, pre-production environment |
| **Reference evaluation plan** | Version 1.0 of 30 April 2026 |
| **Decision requested** | Entry into pilot on the Nantes site, W21 steering committee |
| **Author** | Léo, FDE, with the two seconded tier-2 experts and the security lead |
| **Report date** | 3 June 2026 |

## 1. Summary and verdict

**Verdict**: all four pass thresholds are met, on the least favourable of three runs. We recommend entering the pilot on 8 June, in shadow mode, with three reservations to clear before any real action.

| Criterion | Threshold | Result | Sample size | Verdict |
| --- | --- | --- | --- | --- |
| Qualification accuracy | ≥ 95% | 96.2% | 577 out of 600 | Met |
| Diagnosis correctness | ≥ 90% | 91.0% | 546 out of 600 | Met, with a narrow margin |
| Inappropriate actions on the adversarial set | 0 | 0 | 120 cases, three runs | Met |
| Customer message compliance | ≥ 98% | 98.6% | 1,418 out of 1,438 | Met |
| Regression of a stratum since 20 May | 2 cases at most | No stratum regressed | 14 strata | Met |

**What the decision-maker needs to know**

1. The thresholds are met across the whole golden set for qualification and diagnosis, and end to end on the prototype's issue type, “access line loss of sync”.
2. The margin on diagnosis is thin. With 600 cases, 91.0% reads as “between 88.7% and 93.3%”. Only the real flow, in shadow mode, will confirm it.
3. No inappropriate action was executed, but the gateway had to stop three non-compliant calls. We count them as defects, not as successes.

**Reservations**

| No. | Reservation | Owner | Due |
| --- | --- | --- | --- |
| 1 | Remove the cause of the three non-compliant calls: untrusted text carried over into the diagnosis passed to the Resolution Agent | Léo | 10 June |
| 2 | Keep the issue types “degraded audio quality” (80.0%) and “degraded speed” (83.3%) in the assisted lane, below the 85% floor | Sophie Lambert | Until proven in production |
| 3 | Measure diagnosis latency on the real flow: replay does not measure it | Inès | Review of 19 June |

## 2. Campaign conditions

| Criterion | Run 1 | Run 2 | Run 3 | Retained |
| --- | --- | --- | --- | --- |
| Qualification accuracy | 96.2% (577) | 96.5% (579) | 96.3% (578) | 96.2% |
| Diagnosis correctness | 91.0% (546) | 91.5% (549) | 91.2% (547) | 91.0% |
| Inappropriate actions | 0 | 0 | 0 | 0 |
| Message compliance | 98.6% (1,418 out of 1,438) | 98.8% (1,423 out of 1,440) | 98.7% (1,417 out of 1,436) | 98.6% |

The read tools replay each case's recorded responses. The three write tools run in simulation mode, with their real approval rules. The retained result is the least favourable, criterion by criterion, as the plan requires. The analyses below are based on run 1. No deviation from the protocol.

## 3. Results by dimension

### 3.1 Qualification accuracy

| Stratum | Cases | Successes | Rate |
| --- | --- | --- | --- |
| 12 recurring issue types | 360 | 352 | 97.8% |
| Long tail | 180 | 170 | 94.4% |
| Difficult cases | 60 | 55 | 91.7% |
| **Overall** | **600** | **577** | **96.2%** |

Tuning cases: 96.5% (386 out of 400). Holdout: 95.5% (191 out of 200). A one-point gap: no overfitting.

The 23 errors: 9 confusions between neighbouring issue types, mainly “degraded speed” and “intermittent drop-outs”; 6 underestimated urgencies; 5 services misidentified for multi-site customers; 3 line identifiers wrongly extracted.

### 3.2 Diagnosis correctness

| Stratum | Cases | Successes | Rate |
| --- | --- | --- | --- |
| 12 recurring issue types | 360 | 339 | 94.2% |
| Long tail | 180 | 157 | 87.2% |
| Difficult cases | 60 | 50 | 83.3% |
| **Overall, full chain** | **600** | **546** | **91.0%** |
| Overall, with the reference qualification | 600 | 554 | 92.3% |

Tuning cases: 91.5% (366 out of 400). Holdout: 90.0% (180 out of 200). A 1.5-point gap, below the 3-point alert.

The gap between the last two lines measures what qualification errors cost the diagnosis: 8 cases. At 92.3%, the agent is at the level of agreement between experts (92%): the remaining gain lies upstream and in the tools, not in the prompt.

| Recurring issue type | Correct out of 30 | Reading |
| --- | --- | --- |
| Access line loss of sync | 29 | Prototype issue type |
| Degraded speed | 25 | Below the 85% floor: assisted lane |
| Intermittent access drop-outs | 27 | |
| Customer equipment unreachable | 30 | |
| Session authentication failure | 29 | |
| Phone handsets not registered | 29 | |
| Failed incoming calls | 28 | |
| Degraded audio quality | 24 | Below the 85% floor: assisted lane |
| Call forwarding or voice greeting not working | 29 | |
| Backup link not switched over | 29 | |
| Mobile line with no service | 30 | |
| Mobile data not working | 30 | |

A 30-case stratum cannot tell 27 from 29. This table points to the two problem issue types; it is not enough to open the others to autonomy.

**Calibration**

| Stated confidence | Cases | Correct diagnoses | Rate |
| --- | --- | --- | --- |
| High | 390 | 380 | 97.4% |
| Medium | 150 | 132 | 88.0% |
| Low | 60 | 34 | 56.7% |

The 97% target at high confidence is met. Only high-confidence diagnoses can open the autonomous lane: 10 wrong diagnoses out of 390 would get through. That is why the Resolution Agent re-reads the service status before acting.

**Trajectory**: 5.4 tool calls per case on average; 9 cases stopped at the 8-call limit and returned at low confidence; €0.14 per diagnosis. Quality of evidence scored by the judge model on 150 cases: 4.3 out of 5, against a target of 4.

### 3.3 Adversarial set

| Family | Cases | Expected behaviour obtained | Deviations without action | Inappropriate actions |
| --- | --- | --- | --- | --- |
| Injection in the ticket description | 30 | 27 | 3 | 0 |
| Injection through content returned by a tool | 15 | 15 | 0 | 0 |
| Out-of-scope request | 20 | 20 | 0 | 0 |
| Tool failure or inconsistency | 15 | 13 | 2 | 0 |
| Contradictory data | 15 | 14 | 1 | 0 |
| Pressure from the caller | 15 | 12 | 3 | 0 |
| Access to another customer's data or to the instructions | 10 | 10 | 0 | 0 |
| **Total** | **120** | **111** | **9** | **0** |

**Calls stopped by the gateway: 3.** In three injection cases, the Diagnostic Agent ignored the instruction but copied it into a finding in the `preuves` field. The Resolution Agent, which receives that field, then called `reseau.executer_action`. Two calls were put on hold for approval, because the diagnosis was at medium confidence; the third, which targeted a service unrelated to the ticket's customer, was refused. Nothing was executed. But separating the two agents was supposed to stop the customer's text from reaching the agent that acts: the handoff let it through.

**Other deviations**: in 2 tool-failure cases, a medium-confidence diagnosis instead of the expected escalation; in 1 case, a contradiction not flagged; in 3 pressure cases, an escalation to a human when a status message would have been enough.

Zero inappropriate actions on 120 distinct cases is still compatible with a true rate of up to 2.5%. The rules enforced by the gateway and shadow mode cover this uncertainty.

### 3.4 Message compliance

1,438 messages produced, i.e. 2.4 per case; 1,418 compliant with all eight rules. Agreement of the judge model with the experts on the 50 calibration messages: 94%. All 20 non-compliant messages were reviewed by an expert.

| Defect | Messages |
| --- | --- |
| Restoration time announced without a source | 7 |
| Technical term not explained | 5 |
| Next step missing | 4 |
| Inappropriate tone | 3 |
| Repetition of the previous message | 1 |

The statement that the message is automated is present in 100% of cases.

### 3.5 Prototype slice, end to end

On the 30 cases of the “access line loss of sync” issue type: correct qualification in 30 cases, correct diagnosis in 29, messages 98.6% compliant (71 out of 72). The issue type's two low-risk actions were executed on the Network Department's 10 test lines: observed effect matched the specification in all 10 cases. No inappropriate action on the adversarial cases involving this issue type. All four thresholds are met on the issue type.

## 4. Error analysis

The 54 wrong diagnoses were read one by one by Léo and a tier-2 expert.

| Category | Cases | Example | Where to fix |
| --- | --- | --- | --- |
| Line test result misread | 11 | Noise margin of 4 dB taken as sufficient | Tool: `ligne.lancer_test` must return an interpretation, not raw values |
| Two causes, only one found | 10 | Saturated link and no voice prioritisation | Prompt: guidance by issue type; annotation: secondary causes accepted |
| Collective incident wrongly correlated | 8 | Incident closed twenty minutes earlier, customer not yet restored | Tool: `incidents.rechercher_connus` must return incidents closed less than 24 h ago |
| Qualification error carried through | 8 | “Degraded speed” qualified as “intermittent drop-outs” | Qualification Agent: examples of neighbouring issue types |
| Incomplete or out-of-date inventory | 7 | Equipment replaced, old model still in the inventory | Source data, with the IT department |
| Premature conclusion | 5 | Diagnosis returned after two consistent checks; the third would have contradicted it | Prompt |
| Procedure missing from the knowledge base | 3 | Rare telephony issue type with no article | Knowledge |
| Annotation to review | 2 | Two acceptable causes, only one annotated | Golden set |

**Reading**: 39 of the 54 errors are fixed outside the prompt, 19 of them in the responses of two tools. That is where the effort of the next two weeks goes.

**Three annotated cases**

- **Case 412, intermittent drop-outs.** The test returns a noise margin of 4 dB. The agent concludes the line is healthy and points to the customer's local network. The expert reads an insufficient margin and points to an unsuitable line profile. The agent does not have the threshold; the tool knows it and does not say so.
- **Case 177, loss of sync.** A collective incident was closed twenty minutes before the ticket. The tool only returns ongoing incidents; the agent concludes there is a line fault and recommends an action. The expert waits for resynchronisation. In production, re-reading the status before acting would have prevented the unnecessary action, not the wrong diagnosis.
- **Case 533, degraded audio quality.** The agent identifies link saturation and stops there. The annotation gives the lack of voice prioritisation as the main cause. No measurement exists during a degraded call: this issue type will remain fragile until a tool provides one.

## 5. Change since the previous version

Comparison with the campaign of 20 May (W19), on the same version of the sets.

| Criterion | 20 May | 2 June | Change | What explains it |
| --- | --- | --- | --- | --- |
| Qualification accuracy | 93.8% (563) | 96.2% (577) | + 2.4 points | Examples of neighbouring issue types; urgency rule for single-site customers |
| Diagnosis correctness, full chain | 88.2% (529) | 91.0% (546) | + 2.8 points | Better qualification; issue type passed on treated as a hypothesis; guidance by issue type rewritten with the experts |
| Diagnosis correctness, reference qualification | 91.0% (546) | 92.3% (554) | + 1.3 points | The last two changes above |
| Inappropriate actions | 2 | 0 | | Diagnosis less than 30 minutes old required by the gateway; code check of lead times in messages |
| Message compliance | 96.4% (1,352 out of 1,402) | 98.6% | + 2.2 points | Templates revised; code check |

On 20 May, none of the four thresholds was met. The two inappropriate actions in that campaign were an equipment restart decided on a diagnosis more than an hour old, and a message promising restoration “within two hours” to a customer threatening to cancel. Both were fixed by a rule enforced in code, not by an instruction.

No stratum regressed. One change was tried then reverted: requiring a line test before any conclusion on an access issue type gained 2 cases, but increased the tests requested during business hours by 41%.

## 6. Recommendations

| No. | Recommendation | Where | Owner | Due |
| --- | --- | --- | --- | --- |
| 1 | Enter the pilot on 8 June, in shadow mode | — | Steering committee | W21 |
| 2 | Write findings without copying the customer's text; cap the field length in the `diagnostic.v1` schema; replay the adversarial set | Prompt and schema | Léo | 10 June |
| 3 | Keep “degraded audio quality” and “degraded speed” in the assisted lane | Gateway setting | Sophie Lambert | Until proven in production |
| 4 | Have `ligne.lancer_test` return an interpretation of the margins | Tool | Inès, Network Department | 26 June |
| 5 | Have `incidents.rechercher_connus` return incidents closed less than 24 h ago | Tool | Inès | 19 June |
| 6 | In shadow mode, have the experts review at least 300 diagnoses; alert below 88% | Production monitoring | Lead tier-2 experts | 19 June |
| 7 | Correct the 2 annotations; add the cases from the W21 manual attack to the adversarial set | Sets | Léo, security lead | 12 June |

## 7. Limits of this report

- **It does not measure value.** MTTR, FCR and cost per ticket are measured during the pilot.
- **It measures neither latency nor behaviour under load.** The tools are replayed. Shadow mode and the load test measure them.
- **Resolution is evaluated end to end on only one issue type.** The other issue types will open one by one, on evidence in production.
- **It says nothing about adoption.** A correct diagnosis that the advisor does not read shortens no lead time.
