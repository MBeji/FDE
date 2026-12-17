---
id: "diagnostic-maturite"
titre: "Maturity diagnosis summary"
resume: "The read-out of the AI-Native maturity diagnosis: an evidence-based score per dimension, the gap to the ambition, prioritised recommendations and what they mean for the roadmap."
effort: "2 days of synthesis, once the interviews are done"
---

<!-- section: mode-emploi -->
## What it is for

A maturity score is worthless on its own. This deliverable turns it into decisions: what the client already knows how to do, what will stop it reaching its ambition, and what must be dealt with before building. The steering committee uses it to validate the diagnosis; the team uses it to calibrate what comes next: starting autonomy level, governance effort, prerequisites to fund.

## When to use it

At the end of the [Diagnose](/methode/diagnostiquer) phase, for gate G1. The scores come from the [AI-Native maturity](/frameworks/maturite-ai-native) grid, filled in with the [Maturity](/outils/maturite) tool; the evidence comes from the interviews, the observation and the [data and IT systems review](/templates/revue-donnees-si).

## How to fill it in

1. Score each dimension from 1 to 5, in half points, on facts. At least two pieces of evidence per score.
2. For each dimension, write what is missing to move up a level.
3. Set the level the ambition requires, on the target domain, and measure the gap.
4. Limit recommendations to seven, each with an owner and a deadline.
5. Translate the diagnosis into consequences, phase by phase.
6. Write the executive summary last, conclusion first, following [the pyramid principle](/frameworks/pyramide-scqa).

## Quality criteria

- [ ] Every score rests on at least two verifiable pieces of evidence, quantified where possible.
- [ ] The summary fits on one page and opens with the verdict.
- [ ] The gap is measured against the level the ambition requires, not against level 5.
- [ ] Every recommendation has a named owner and a deadline.
- [ ] Strengths are as well evidenced as weaknesses.
- [ ] No director discovers their score in the meeting.

<!-- section: template -->
# Maturity diagnosis summary — {{client}}

| | |
| --- | --- |
| **Mission** | {{mission}} |
| **Domain** | {{domaine}} |
| **Sponsor** | {{sponsor}} |
| **Scope assessed** | _[Company, division or domain]_ |
| **Version** | _[1.0]_ of {{date}} |
| **Author** | {{auteur}} |

## 1. Executive summary

**Verdict**: _[Average score, level, and what it means in one sentence.]_

**Three messages**

1. _[The main strength, quantified.]_
2. _[The main obstacle, quantified.]_
3. _[What this implies for the ambition.]_

**Decisions requested**: _[Three at most, phrased as closed questions.]_

## 2. Method and sources

| Source | Detail |
| --- | --- |
| Interviews | _[Number, split by type of interviewee]_ |
| Observation | _[Place, duration]_ |
| Data | _[Datasets analysed, period]_ |
| Documents | _[List]_ |

**Scale**: 1 Initial, 2 Experimenter, 3 Practitioner, 4 Industrial, 5 AI-Native. Scored in half points.

**Scoring rule**: _[How the scores were set and tested with the people concerned.]_

## 3. Score by dimension

| Dimension | Score | Level | Evidence | What is missing to move up a level |
| --- | --- | --- | --- | --- |
| Vision & strategy | | | _[At least two pieces of evidence]_ | |
| Use cases & value | | | | |
| Data & knowledge | | | | |
| Technology & platform | | | | |
| Talent & culture | | | | |
| Operating model & governance | | | | |
| Agentic maturity | | | | |
| **Average** | | | | |

## 4. Strengths

1. _[A strength, the evidence, what it makes possible.]_
2.
3.

## 5. Weaknesses

1. _[A weakness, the evidence, what it prevents.]_
2.
3.

## 6. Gap to the ambition

**Ambition**: _[The charter's ambition, in one sentence.]_

| Dimension | Current score | Required level | Gap | Criticality | Why this level is required |
| --- | --- | --- | --- | --- | --- |
| | | _[On the target domain, by the end of the mission]_ | | _[Low / Medium / High]_ | |

**Reading**: _[Where the gap is concentrated, and what can wait.]_

## 7. Prioritised recommendations

| Priority | Recommendation | Dimension | Expected effect | Owner | Deadline |
| --- | --- | --- | --- | --- | --- |
| 1 | _[An action verb, an object, a scope]_ | | | | |

## 8. Implications for the roadmap

| Phase | What the diagnosis requires |
| --- | --- |
| Target | |
| Reinvent | |
| Design | |
| Build | |
| Industrialise and Sustain | |

## Appendix: interviews and sources

| Category | Number | Detail |
| --- | --- | --- |
| | | |

<!-- section: exemple -->
# Maturity diagnosis summary — Voxalis

| | |
| --- | --- |
| **Mission** | Reinvention of Business Support & After-Sales |
| **Domain** | Business Support & After-Sales |
| **Sponsor** | Claire Besson, Deputy CEO, Business Market |
| **Scope assessed** | Voxalis, seen from the Business Market and the Support & After-Sales domain |
| **Version** | 1.0 of 19 February 2026, presented at the diagnosis steering committee |
| **Author** | Yasmine and Hugo, FDEs |

## 1. Executive summary

**Verdict**: Voxalis scores 2.1 out of 5, “Experimenter” level. The company knows how to launch AI experiments. It does not yet know how to measure them, govern them or take them to scale.

**Three messages**

1. **The obstacle is not technical.** The highest-scoring dimension is Technology & platform (3.0): four applications out of six expose APIs, and twelve months of timestamped tickets were enough to break down the resolution time.
2. **The two lowest dimensions are organisational.** Operating model & governance and Agentic maturity stand at 1.5. Seven POCs in two years, only one in production, none measured: none had a business owner, and no body arbitrated between them.
3. **The ambition is achievable on one domain, not everywhere at once.** Halving resolution time means bringing Support & After-Sales to at least level 3 within nine months. The gap is concentrated on three dimensions, and four prerequisites must be cleared before building (recommendations 2, 4, 5 and 6).

**Decisions requested at the 19 February steering committee**

1. Do you validate the diagnosis and the indicator baseline?
2. Do you agree to suspend any new AI POC in the Business Market until gate G2, to concentrate resources on Support & After-Sales?
3. Do you confirm the owners of the seven recommendations?

## 2. Method and sources

| Source | Detail |
| --- | --- |
| Interviews | 22, including 12 with front-line staff and their direct managers (detail in the appendix) |
| Observation | 3 days on the Nantes site, 3 to 5 February |
| Data | 12 months of tickets, i.e. 420,000 tickets; the 2,300 articles of the knowledge base |
| Documents | Files of the 7 POCs, domain dashboards, application map, security policy |

**Scale**: 1 Initial, 2 Experimenter, 3 Practitioner, 4 Industrial, 5 AI-Native. Scored in half points.

**Scoring rule**: every score rests on at least two verifiable facts. The scores were presented to each director concerned on 16 and 17 February. Two were debated (Technology & platform, Talent & culture); none was changed, but the wording of two pieces of evidence was.

## 3. Score by dimension

| Dimension | Score | Level | Evidence | What is missing to move up a level |
| --- | --- | --- | --- | --- |
| Vision & strategy | 2.5 | Between Experimenter and Practitioner | A sponsor at deputy CEO level owns the topic and chairs the steering committee. Before the mission, no quantified objective was attached to AI and no domain was designated as a priority. The initial request was framed as a solution: “a chatbot” | A roadmap by domain, quantified and decided by the executive committee |
| Use cases & value | 2.0 | Experimenter | 7 POCs in two years, only one in production (a consumer FAQ), none measured. No financial baseline before the mission's. Topics were chosen from an available technology, not from a quantified problem | A baseline signed off by finance; written criteria for moving from POC to production |
| Data & knowledge | 2.5 | Between Experimenter and Practitioner | Tickets are usable: timestamped statuses, 58% of incidents on 12 issue types with a documented resolution. On the other hand, 35% of the 2,300 knowledge base articles are out of date, with no owner and no review cycle; the issue type is wrong on 9% of tickets; line test results are not kept | An owner and a review cycle for knowledge; diagnostic data that is kept |
| Technology & platform | 3.0 | Practitioner | 4 of the 6 applications on the advisor's desktop expose APIs. The Data & AI team has controlled access to language models, in production for the consumer FAQ. On the other hand: no event bus; neither the line test nor the knowledge base has an API; no evaluation tooling and no per-case tracing | API access to the two missing applications, a notification mechanism, an evaluation and observability foundation |
| Talent & culture | 2.0 | Experimenter | AI skills are concentrated in the Data & AI team; no product profile on the business side. No advisor or expert has been trained. On the Nantes site, two experiments stopped without any feedback to staff have left distrust. On the other hand, tier-2 experts are recognised and ready to formalise their know-how | A business product owner, pairs with the Data & AI team, systematic feedback to the teams |
| Operating model & governance | 1.5 | Between Initial and Experimenter | No body arbitrates or tracks AI initiatives. No inventory of AI systems in service. The CISO and the DPO say they were brought in at the end of the POC projects. None of the 7 POCs had a business owner | A business owner per system, a governance body, a security and compliance review from the design stage |
| Agentic maturity | 1.5 | Between Initial and Experimenter | No agent in production or in testing. The only system in service answers questions from documents, without acting in the information system. No IT tool is exposed to a model. No evaluation set. No written rule on autonomy or human oversight | A first read-only agent, evaluated on a test set, with written autonomy rules |
| **Average** | **2.1** | **Experimenter** | | |

## 4. Strengths

1. **A technical foundation usable without prior groundwork.** Four applications out of six expose APIs, including ticketing, network monitoring and inventory: most of what an incident diagnosis consults is accessible.
2. **Reliable ticket data.** It made it possible to break the 31 h resolution time down into four components. It will provide the material for an evaluation set built on real cases.
3. **A concentrated flow and available know-how.** 58% of incidents fall under 12 issue types with a documented resolution, and 85 tier-2 experts know how to handle them.
4. **A committed sponsor and a problem now quantified.** The question is no longer “which tool?” but “how do we halve resolution time?”.

## 5. Weaknesses

1. **No measured value.** Seven POCs, no quantified result: the company cannot say what AI has delivered for it.
2. **No governance.** No business owner, no governance body, security and compliance consulted at the very end. A system acting in the information system would today have no one accountable for it.
3. **Degraded knowledge.** A third of the knowledge base is out of date. Handed as it stands to an automated system, it would produce errors at scale.
4. **An information system with no events.** Each application is unaware of what happens in the others: ticketing does not know that a mass incident is under way.
5. **Damaged trust on the ground.** Teams have seen experiments come and go with no follow-up, and are waiting for proof.

## 6. Gap to the ambition

**Ambition**: halve resolution time for SME incidents and cut cost per ticket by a third, which means running an AI system in production on Support & After-Sales by the end of the mission (W39).

| Dimension | Current score | Required level | Gap | Criticality | Why this level is required |
| --- | --- | --- | --- | --- | --- |
| Vision & strategy | 2.5 | 3.0 | 0.5 | Low | A priority domain and a quantified objective are enough; the charter has set them |
| Use cases & value | 2.0 | 3.5 | 1.5 | High | Without a baseline or measurement, the roll-out will not be approved |
| Data & knowledge | 2.5 | 3.5 | 1.0 | High | An automated system applies knowledge exactly as it is written |
| Technology & platform | 3.0 | 3.5 | 0.5 | Medium | Two access points are missing; evaluation and tracing capabilities are needed |
| Talent & culture | 2.0 | 3.0 | 1.0 | High | 190 advisors change the way they work |
| Operating model & governance | 1.5 | 3.0 | 1.5 | High | Someone must be accountable for a system that acts, run it and stop it |
| Agentic maturity | 1.5 | 3.5 | 2.0 | High | Evaluating, bounding autonomy, supervising: none of this exists |

**Reading**: the cumulative gap is 8 points, 5 of them on three dimensions: Use cases & value, Operating model & governance, Agentic maturity. None is technological. The required level applies to the Support & After-Sales domain; the aim is not to raise the whole company in nine months.

## 7. Prioritised recommendations

| Priority | Recommendation | Dimension | Expected effect | Owner | Deadline |
| --- | --- | --- | --- | --- | --- |
| 1 | Suspend any new AI POC in the Business Market until gate G2 and concentrate resources on Support & After-Sales | Vision & strategy | An end to scattered efforts; one domain seen through to the end | Claire Besson | Steering committee of 19 February |
| 2 | Sign off the indicator baseline, then write the go-live criteria before any development | Use cases & value | Measurable value that can stand up in the roll-out decision | Julien Faure, Sophie Lambert | Baseline: 19 February. Criteria: gate G2 |
| 3 | Appoint a business owner and a product owner for the future system; set up a security and compliance review from the design stage | Operating model & governance | One person accountable for the system; no late veto | Sophie Lambert, Marc Dubois, Élise Martin | W7 |
| 4 | Bring the knowledge base up to date, starting with the articles for the 12 recurring issue types; give it an owner and a review cycle | Data & knowledge | Reliable knowledge where the volume is concentrated | Sophie Lambert, with the tier-2 experts | Articles for the 12 issue types: before the prototype (W18) |
| 5 | Open API access to the line test and give ticketing a way to notify its status changes | Technology & platform | The two information system gaps closed before the build | Karim Haddad, with the Network Department | Before the prototype (W18) |
| 6 | Build the evaluation set with the tier-2 experts before the first development; write the autonomy rules | Agentic maturity | Every change is judged on real cases | Thomas Nguyen, Sophie Lambert | Design phase (W14 to W17) |
| 7 | Settle management's position on jobs and roles before any announcement; involve the sites in the design | Talent & culture | Teams that contribute instead of waiting | Isabelle Moreau, Sophie Lambert | Before gate G3 |

## 8. Implications for the roadmap

| Phase | What the diagnosis requires |
| --- | --- |
| Target (W7 to W9) | Select use cases that build on the strengths: ticket data, existing APIs, recurring issue types. Score feasibility from the data and IT systems review. Include in the business case the knowledge base clean-up, the missing access points, training and operations |
| Reinvent (W10 to W13) | Describe in the target operating model who owns, who operates, who arbitrates. Address advisors' individual objectives, which today encourage quick transfers |
| Design (W14 to W17) | Start low on autonomy: read-only and human approval first, extended on evidence. Design without depending on an event bus. No development before the evaluation set |
| Build (W18 to W29) | Start with one issue type handled end to end. Run the system with no real action before letting it act. Report back to the teams at every step |
| Industrialise and Sustain (from W30) | Plan from gate G2 the operations team, the system inventory and the governance body. Make takeover by the Data & AI team the mission's exit criterion |

The 10-20-70 rule is proved here by contradiction: past POCs stopped at the algorithm and the technology. The three dimensions where the gap is concentrated call for work on people, processes and governance. That is where the mission's effort must go.

## Appendix: interviews and sources

| Category | Number | Detail |
| --- | --- | --- |
| Executives and directors | 6 | Sponsor, Customer Relations, CIO, finance, human resources, network |
| Front-line staff and direct managers | 12 | Nantes site manager, 5 tier-1 advisors, 4 tier-2 experts, 1 trainer, 1 back-office administrator |
| IT, data, security, compliance | 4 | Head of Data & AI, CISO, DPO, CRM application manager |
| **Total** | **22** | Conducted from 26 January to 13 February |
