# English content

This folder holds the English version of `content/`. Same tree, same file names, same identifiers:
`content-en/frameworks/mece.md` is the translation of `content/frameworks/mece.md`.

A page that is missing here is served in French on the English site, with a banner. Translating a page
means creating its file here; nothing else changes.

## What a translated file contains

Only what is translated. Structural fields (phases, category, level, tags, cross-references, template
type and format) always come from the French page, so the two versions cannot drift apart.

| Library | Front matter of the English file |
| --- | --- |
| Frameworks | `id`, `titre`, `resume`, `origine` |
| Templates | `id`, `titre`, `resume`, `effort` |
| Guides | `id`, `titre`, `resume`, `duree` |
| Field knowledge | `id`, `titre`, `resume`, `secteur` (empty string if empty in French) |

Skills and workflows live in `skills/` in French. Their English versions go here, flat:
`content-en/skills/<name>.md` and `content-en/workflows/<id>.md`.

| Library | Front matter of the English file |
| --- | --- |
| Skills | `id` (the skill's `name`), `titre`, `description`, `entrees`, `sorties` (lists with the same number of items, in the same order as the French `metadata`) |
| Workflows | `id`, `titre`, `resume`, `declencheur`, `resultat`, `etapes` (same number and order; each step has `intention`, and `controle` when the French step has one; no `skill` field) |

The keys stay in French (`titre`, `resume`…): they are field names, not text. Quote every value with
double quotes; never put a double quote inside a value (use “ ” instead).

The body keeps the exact structure of the French page: same sections in the same order, same tables
(same columns and rows), same lists, same diagrams, same callouts, same links. Templates keep their three
markers on their own lines, unchanged: `<!-- section: mode-emploi -->`, `<!-- section: template -->`,
`<!-- section: exemple -->`.

`npm run content` validates both languages: required fields, template sections, internal links.

## Rules

- **Links**: internal links stay exactly as in French (`/frameworks/mece`, `/methode/cadrer`,
  `/standards#SEC-01`). The site adds the `/en` prefix itself. Never translate an identifier.
- **Template variables** stay as they are: `{{client}}`, `{{mission}}`, `{{sponsor}}`, `{{domaine}}`,
  `{{date}}`, `{{auteur}}`. Fill-in hints are translated: `_[Describe the scope in one sentence]_`.
- **Mermaid**: keep the diagram type and node identifiers; translate the labels. Labels stay in double
  quotes, without double quotes, brackets or semicolons inside.
- **Callouts** keep their syntax: `> [!TIP]`, `> [!NOTE]`, `> [!WARNING]`, `> [!IMPORTANT]`.
- **Code, tool names and identifiers** in backticks stay unchanged (`crm.lire_ticket`, `reseau.executer_action`).
- **Numbers**: same values. English format: `54%`, `€41`, `€5.4M`, `€17.2M a year`, `0.38`, `1,500`.
  Dates: `12 January 2026`. Weeks: `S18 to S29` becomes `W18 to W29`.
- **The running case** (Voxalis) keeps its names, figures and calendar.
- **Style**: British English. Professional, direct, dense; short sentences, action verbs. Translate the
  meaning, not the words: an English-speaking practitioner must not feel they are reading a translation.
  No added content, nothing removed.

## Terminology

Use these terms everywhere. They are also those of the English interface.

| French | English |
| --- | --- |
| Parcours AI-Native | AI-Native Journey |
| Cadrer, Diagnostiquer, Cibler, Réinventer, Concevoir, Construire, Industrialiser, Pérenniser | Frame, Diagnose, Target, Reinvent, Design, Build, Industrialise, Sustain |
| Stratégie, Conception, Réalisation, Valeur (les quatre temps) | Strategy, Design, Delivery, Value |
| jalon ; critère de passage ; signal d'arrêt | gate ; gate criterion ; stop signal |
| G0 Mandat clair, G1 Diagnostic partagé, G2 Paris arbitrés, G3 Cible validée par le métier, G4 Conception approuvée, G5 Preuve de valeur, G6 Prêt pour l'échelle, G7 Client autonome | G0 Clear mandate, G1 Shared diagnosis, G2 Bets decided, G3 Target validated by the business, G4 Design approved, G5 Proof of value, G6 Ready to scale, G7 Client self-sufficient |
| fils transverses : valeur, confiance, adoption | cross-cutting threads: value, trust, adoption |
| livrable ; template ; canevas ; trame | deliverable ; template ; canvas ; outline |
| cas fil rouge | running case |
| échelle des solutions ; barreau | solution ladder ; rung |
| niveau d'autonomie (L0 à L5) | autonomy level (L0 to L5) |
| voie autonome, assistée, experte | autonomous, assisted, expert lane |
| superviseur de cas | case supervisor |
| mode fantôme | shadow mode |
| golden set ; jeu adverse ; evals | golden set ; adversarial set ; evals |
| registre de valeur ; référence | value register ; baseline |
| propriétaire du processus ; propriétaire d'agent | process owner ; agent owner |
| registre des agents ; fiche agent | agent registry ; agent sheet |
| fiche de conception de processus agentique | Agentic Process Design Card |
| plan de contrôle | control plan |
| garde-fou | guardrail |
| passage de relais | handoff |
| tranche verticale | vertical slice |
| binôme FDE Design · FDE Build | FDE Design · FDE Build pair |
| pool de FDE | FDE pool |
| atelier (outil interactif du portail, /outils) | tool (« workshop » désigne seulement un atelier avec des personnes) |
| copilote | copilot |
| savoir terrain ; retour d'expérience (REX) | field knowledge ; lessons learned |
| charte | charter |
| COPIL | steering committee |
| sponsor ; DSI ; RSSI ; DPO ; DRH ; directeur financier | sponsor ; CIO (or IT department) ; CISO ; DPO ; HR director ; CFO |
| ETP | FTE |
| conseiller (centre de contact) | advisor (never “agent”, which means an AI agent here) |
| niveau N1, N2 ; expert N2 | tier 1, tier 2 ; tier-2 expert |
| plateau (centre de contact) | site |
| MTTR, FCR, NPS, CSAT, churn | unchanged |
| cas d'usage | use case |
| processus cible ; modèle opérationnel cible | target process ; target operating model |
| réinvention à base zéro | zero-based reinvention |
| conduite du changement | change management |
| mise en production | go-live |
| exploitation | operations |
| mission (d'un FDE chez un client) ; responsable de mission | mission ; mission lead |
| SAV Augmenté (le système du cas Voxalis) | Augmented Support |
| Assistance & SAV Entreprises (le domaine du cas) | Business Support & After-Sales |
| Orchestrateur de cas ; Agent Qualification, Diagnostic, Résolution, Communication, Qualité | Case Orchestrator ; Qualification, Diagnostic, Resolution, Communication, Quality Agent |
| obligatoire, recommandé, contextuel (standards) | mandatory, recommended, contextual |
| recette ; astreinte ; coupe-circuit ; disjoncteur | staging ; on-call ; kill switch ; circuit breaker |
| registre RAID | RAID log |
| SI | information system (IT systems) |
| recette (validation) | acceptance testing ; recette signée : signed-off acceptance |
| fiche processus existant | as-is process sheet |
| Marché Entreprises ; Directrice Relation Client Entreprises ; Responsable Data & IA ; responsable du plateau pilote | Business Market ; Director of Business Customer Relations ; Head of Data & AI ; pilot site manager |
| PME ; NPS Entreprises ; taux de réouverture ; coût complet | SME ; Business NPS ; reopen rate ; fully loaded cost |
| motifs récurrents ; catalogue de remédiation ; poste de supervision | recurring issue types ; remediation catalogue ; supervision console |
| perte de synchronisation de l'accès | access line loss of sync |
| hypothèse de réponse initiale ; critères d'arrêt | initial hypothesis ; stop criteria |
| gain rapide ; cœur ; pari structurant | quick win ; core ; structural bet |
| comité de gouvernance IA ; support de COPIL ; point hebdomadaire | AI governance committee ; steering committee deck ; weekly update |
| supprimer, réingénierer, automatiser, agentifier | eliminate, re-engineer, automate, agentify |
| fil numérique ; arbre de valeur ; BPMN augmenté ; RACI augmenté | digital thread ; value tree ; augmented BPMN ; augmented RACI |
| J1, J-3 (jours) | D1, D-3 |
| parade | countermeasure |
| fiche réflexe ; situations délicates | playbook card ; tricky situations |

Titres des fiches de savoir terrain, à reprendre tels quels quand on les cite : The ghost sponsor ; FDE dependency ;
The forgotten human ; The misleading demo ; Declared value ; Technology first ; Agents everywhere ;
POC purgatory ; Premature multi-agent ; A lighthouse first ; Automating the as-is.

## Section headings

| French | English |
| --- | --- |
| En bref ; Quand l'utiliser ; Comment l'appliquer ; Exemple ; Pièges à éviter ; Pour aller plus loin | In short ; When to use it ; How to apply it ; Example ; Pitfalls to avoid ; Going further |
| À quoi ça sert ; Quand l'utiliser ; Comment le remplir ; Critères de qualité | What it is for ; When to use it ; How to fill it in ; Quality criteria |
| Le résultat visé ; Erreurs fréquentes ; Checklist | The goal ; Common mistakes ; Checklist |
| Contexte ; Le pattern ; Pourquoi ça marche ; Mise en œuvre ; Limites | Context ; The pattern ; Why it works ; How to implement it ; Limits |
| Symptômes ; Pourquoi ça arrive ; Conséquences ; Comment en sortir ; Comment l'éviter | Symptoms ; Why it happens ; Consequences ; How to get out of it ; How to avoid it |
| Contexte ; Ce que nous avons fait ; Résultats ; Ce qui a marché ; Ce que nous ferions autrement ; À retenir | Context ; What we did ; Results ; What worked ; What we would do differently ; Key takeaways |
