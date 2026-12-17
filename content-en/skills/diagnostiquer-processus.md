---
id: "diagnostiquer-processus"
titre: "Diagnose the existing process"
description: "Establishes the process as it actually runs and the mission's quantified baseline: interviews, observation at the workstation, analysis of application logs, lead time breakdown, value classification of each step, pain points and causes. Use once the charter is signed, during the Diagnose phase, to prepare gate G1, and before any ideation workshop or any target design."
entrees: ["Mission charter and hypothesis tree", "Access to the front line and to the people to interview", "Timestamped case history over 6 to 12 months"]
sorties: ["As-is process sheet reviewed by the front line", "Trace-based flow diagnosis", "Signed quantified baseline"]
---

## Mission

Establish how the work is really done, where the lead time and the cost go, and set the baseline against which all value will be measured. The skill produces, for the FDE Design, the as-is process sheet, the flow diagnosis when logs exist, and the signed baseline without which neither prioritisation nor the business case can start.

## When to use it

- The charter is signed and the domain is set: before any ideation workshop.
- The client says they know their process but cannot say where the lead time goes.

Qualifying the data and the information system belongs to [Review the data and the information system](/skills/evaluer-donnees-si), run in parallel by the FDE Build.

## Inputs

| Input | Required | If missing |
| --- | --- | --- |
| The signed charter and the hypothesis tree | Yes | Refer back to [Frame the mission](/skills/cadrer-mission). |
| Access to the front line: one-to-one interviews, observation at the workstation | Yes | Stop and alert the FDE Design: a closed front line is a reason to stop at gate G1. |
| Six to twelve months of timestamped events | No | Stick to the sheet and the observation, and say so. |

## Procedure

1. **Bound the process** with its owner, using a SIPOC: the event that starts the clock, the one that stops it, the unit of work, five to seven macro-steps.
2. **Run the interviews.** Fifteen to twenty-five, at least half with the people who do the work; 45 minutes, two interviewers, at the workstation, without the line manager. One hypothesis to test and five questions per interview, starting from the most recent real case: “walk me through it”, “show me”. No mention of any solution. Summary within the hour; any declared figure stays “to be verified”.
3. **Observe the real work.** Two to three days at the workstation, at least twenty cases, a variety of profiles. Note the gaps between procedure and practice: workarounds, side tools, re-keying, tacit knowledge. Beforehand: agreement from the site manager, teams informed, access approved by the DPO.
4. **Make the logs talk.** Write the decision question before extracting. The FDE Build extracts the log (case, activity, timestamp, team) and reconstructs paths, waits and rework loops. Read the median and the 90th percentile, segment by issue type before concluding, document the log's defects.
5. **Break down the lead time** into four items: actual processing, information gathering, internal waiting, external waiting. The sum of the steps must give back the end-to-end lead time; if not, a step or a wait is missing.
6. **Classify the value of each step**, by family of cases, with two people from the front line. Value-adding: the client would pay for the step and it moves the case forward. Necessary non-value-adding: imposed by a regulation, a contract, security or a real limit of the information system; ask for the text. Waste: everything else, to be named (waiting, rework, transport, over-processing). Calculate flow efficiency: value-adding time ÷ total lead time.
7. **Trace back to the causes** of the two or three major losses: quantified symptom, five whys run with the front line, cause verified by the data. A root cause never points at a person.
8. **Triangulate.** A finding enters the diagnosis if it rests on two sources out of three: interviews, observation, data. A gap between sources is dug into.
9. **Play it back and get it signed.** To the front line first, who correct it. Then three quantified messages at most, saying what confirms or contradicts the framing hypotheses. Get every baseline indicator signed: value, period, source, formula.

## Deliverable

- The [As-is process sheet](/templates/fiche-processus-existant), one per process: identity, SIPOC, steps, handoffs, lead time breakdown, pain points, exceptions, data, indicators, limits of the measurement.
- The [Trace-based flow diagnosis](/templates/diagnostic-flux-traces), sections 1 to 6; the verdicts per segment are delivered in the Target phase.
- The interview summaries, following the [Interview guide](/templates/guide-entretien).

The maturity profile, played back at the same gate, follows the [Maturity diagnosis summary](/templates/diagnostic-maturite).

## Quality criteria

- The clock has a start, an end and a source; the sum of step times equals the end-to-end lead time.
- Every figure carries its source: logs, observation or declaration.
- Every step is classified, every waste named, every handoff says what gets lost.
- Every finding rests on two sources out of three.
- Exceptions are listed with their frequency; operational staff have reviewed the sheet.

## Guardrails

- The analysis looks at the flow, never at people: aggregated results, unattributed quotes, pseudonymisation from extraction onwards, processing approved by the client's DPO.
- The FDE Design runs the interviews and the observation; the agent prepares the outlines, summarises and calculates.
- Never invent a duration, a volume or a frequency: write “not measured” or `[TO BE CONFIRMED]`, with the planned check.
- The baseline exists only once signed by the process owner and finance; the FDE Design presents the diagnosis to the committee, and it falls to them to raise the alarm if the measured value is far below the framing ambition.

## Connections

- **Upstream**: [Frame the mission](/skills/cadrer-mission).
- **Downstream**: [Prioritise the use cases](/skills/prioriser-cas-usage), [Design the target process](/skills/concevoir-processus-cible).
- **Workflow**: [From mandate to a decided portfolio](/skills/workflows/cadrer-et-cibler).
- **Resources**: [Running diagnosis interviews](/guides/mener-entretiens), [Mapping and measuring the existing process](/frameworks/cartographie-processus), [Value stream mapping (VSM)](/frameworks/value-stream-mapping), [Process mining and augmented DMAIC](/frameworks/process-mining-dmaic), [Field observation (Gemba)](/frameworks/observation-terrain), [Root cause analysis](/frameworks/analyse-causes-racines), [Process redesign](/outils/redesign-processus).
