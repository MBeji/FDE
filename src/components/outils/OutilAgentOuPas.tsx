"use client";

import Link from "@/components/Lien";
import { ActionsResultat } from "@/components/outils/commun";
import { CLASSES_SAISIE, Carte, Champ, Pastille, Vide } from "@/components/ui";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { creerStock, useStock } from "@/lib/stockage";

type Reponse = "oui" | "non" | "";

interface Etat {
  besoin: string;
  reponses: Record<string, Reponse>;
}

const INITIAL: Etat = { besoin: "", reponses: {} };
const stock = creerStock<Etat>("fde-atlas:outil:agent-ou-pas:v1", INITIAL);

type Tr = ReturnType<typeof useT>;

const questions = (t: Tr): { id: string; question: string; aide: string }[] => [
  {
    id: "regles",
    question: t(
      "La logique s'écrit-elle entièrement en règles stables, sur des entrées structurées ?",
      "Can the logic be written entirely as stable rules, on structured inputs?",
    ),
    aide: t(
      "Si un développeur peut tout spécifier sans ambiguïté, aucun modèle n'est nécessaire.",
      "If a developer can specify everything without ambiguity, no model is needed.",
    ),
  },
  {
    id: "etapes",
    question: t("La tâche comporte-t-elle plusieurs étapes distinctes ?", "Does the task involve several distinct steps?"),
    aide: t(
      "Par exemple : lire, décider, rédiger, contrôler. Une seule classification ou une seule rédaction compte pour une étape.",
      "For example: read, decide, write, check. A single classification or a single piece of writing counts as one step.",
    ),
  },
  {
    id: "chemin",
    question: t(
      "Le chemin varie-t-il d'un cas à l'autre au point qu'on ne peut pas l'écrire en moins de dix branches ?",
      "Does the path vary from case to case so much that it cannot be written in fewer than ten branches?",
    ),
    aide: t(
      "Le nombre et l'ordre des étapes dépendent de ce que l'on découvre en route.",
      "The number and order of steps depend on what is discovered along the way.",
    ),
  },
  {
    id: "systemes",
    question: t(
      "Faut-il interroger plusieurs systèmes dans un ordre qui dépend de ce qu'on y trouve ?",
      "Must several systems be queried in an order that depends on what is found in them?",
    ),
    aide: t("Si l'ordre des appels est toujours le même, c'est un workflow.", "If the order of calls is always the same, it is a workflow."),
  },
  {
    id: "reversible",
    question: t(
      "Une erreur est-elle détectable et réversible avant de causer un dommage ?",
      "Can an error be detected and reversed before it causes harm?",
    ),
    aide: t(
      "Tests, revue, annulation possible, action sans effet irréversible.",
      "Tests, review, possible rollback, actions without irreversible effects.",
    ),
  },
  {
    id: "valeur",
    question: t(
      "La valeur d'un cas traité justifie-t-elle quelques dizaines de centimes et plusieurs dizaines de secondes ?",
      "Does the value of a handled case justify a few tens of cents and several tens of seconds?",
    ),
    aide: t("Un agent coûte et attend plus qu'un appel unique.", "An agent costs more and takes longer than a single call."),
  },
  {
    id: "verifiable",
    question: t("Sait-on vérifier objectivement que le résultat est bon ?", "Can we check objectively that the result is right?"),
    aide: t(
      "Sans critère de succès, pas d'évaluation ; sans évaluation, pas d'agent.",
      "No success criterion, no evaluation; no evaluation, no agent.",
    ),
  },
  {
    id: "sature",
    question: t(
      "Un agent unique a-t-il montré ses limites, mesure à l'appui ?",
      "Has a single agent shown its limits, backed by measurement?",
    ),
    aide: t(
      "Trop d'outils, contexte saturé, droits d'accès distincts, traitements à paralléliser. Répondez non si vous ne l'avez pas mesuré.",
      "Too many tools, saturated context, separate access rights, work to parallelise. Answer no if you have not measured it.",
    ),
  },
];

interface Verdict {
  barreau: number;
  nom: string;
  resume: string;
  raisons: string[];
  conditions: string[];
  suite: string[];
}

function verdict(r: Record<string, Reponse>, t: Tr): Verdict | null {
  const oui = (id: string) => r[id] === "oui";
  const non = (id: string) => r[id] === "non";
  const repondu = (ids: string[]) => ids.every((id) => r[id]);

  if (!r.regles) return null;
  if (oui("regles")) {
    return {
      barreau: 1,
      nom: t("Règle ou automatisation déterministe", "Rule or deterministic automation"),
      resume: t(
        "Aucun modèle n'est nécessaire. Un script, un moteur de règles ou une automatisation classique fera mieux, moins cher et de façon prévisible.",
        "No model is needed. A script, a rules engine or conventional automation will do better, more cheaply and predictably.",
      ),
      raisons: [t("La logique est entièrement spécifiable et les entrées sont structurées.", "The logic can be fully specified and the inputs are structured.")],
      conditions: [],
      suite: t(
        ["Spécifier les règles avec le métier et les tester sur l'historique.", "Garder un modèle en réserve pour les seules entrées non structurées, s'il en apparaît."],
        ["Specify the rules with the business and test them on historical data.", "Keep a model in reserve for unstructured inputs only, should any appear."],
      ),
    };
  }
  if (!repondu(["etapes", "chemin", "systemes"])) return null;

  if (non("chemin") && non("systemes")) {
    return oui("etapes")
      ? {
          barreau: 3,
          nom: "Workflow",
          resume: t(
            "Les étapes sont connues à l'avance : le code tient le plan, le modèle exécute chaque étape. Plus prévisible, moins cher et plus simple à évaluer qu'un agent.",
            "The steps are known in advance: the code holds the plan, the model executes each step. More predictable, cheaper and simpler to evaluate than an agent.",
          ),
          raisons: t(
            ["Plusieurs étapes, mais un chemin stable.", "L'ordre des appels aux systèmes ne dépend pas de ce qu'on y trouve."],
            ["Several steps, but a stable path.", "The order of system calls does not depend on what is found in them."],
          ),
          conditions: [],
          suite: t(
            ["Choisir le pattern : enchaînement, routage ou parallélisation.", "Évaluer chaque étape séparément, puis l'ensemble.", "Ajouter une étape de contrôle si la sortie part vers un client."],
            ["Choose the pattern: chaining, routing or parallelisation.", "Evaluate each step separately, then the whole.", "Add a checking step if the output goes to a customer."],
          ),
        }
      : {
          barreau: 2,
          nom: t("Appel de modèle unique", "Single model call"),
          resume: t(
            "Une tâche de langage isolée : classer, extraire, résumer ou rédiger. Un appel bien conçu, avec le bon contexte, suffit.",
            "An isolated language task: classify, extract, summarise or write. A well-designed call, with the right context, is enough.",
          ),
          raisons: t(["Une seule étape.", "Pas de chemin variable ni d'exploration de systèmes."], ["A single step.", "No variable path and no exploration of systems."]),
          conditions: [],
          suite: t(
            ["Soigner le contexte fourni et le format de sortie.", "Constituer un jeu de test et mesurer avant d'aller plus loin.", "Ajouter une recherche documentaire si la tâche exige des connaissances internes."],
            ["Take care over the context provided and the output format.", "Build a test set and measure before going further.", "Add document retrieval if the task requires internal knowledge."],
          ),
        };
  }

  if (!repondu(["reversible", "valeur", "verifiable"])) return null;
  const raisons = [
    oui("chemin") && t("Le chemin varie d'un cas à l'autre.", "The path varies from case to case."),
    oui("systemes") && t("L'ordre des appels aux systèmes dépend de ce qu'on y trouve.", "The order of system calls depends on what is found in them."),
  ].filter(Boolean) as string[];

  const conditions = [
    non("reversible") &&
      t(
        "Erreur non réversible : démarrer en L2 (approbation humaine de chaque action) et poser des garde-fous sur les outils qui écrivent.",
        "Irreversible errors: start at L2 (human approval of every action) and put guardrails on the tools that write.",
      ),
    non("valeur") &&
      t(
        "Valeur unitaire insuffisante : revenir à un workflow, ou réserver l'agent aux cas complexes par un routage en amont.",
        "Insufficient value per case: fall back to a workflow, or keep the agent for complex cases through upstream routing.",
      ),
    non("verifiable") &&
      t(
        "Résultat non vérifiable : définir le succès avec le métier et construire le golden set avant toute construction.",
        "Result not verifiable: define success with the business and build the golden set before building anything.",
      ),
  ].filter(Boolean) as string[];

  if (conditions.length) {
    return {
      barreau: 4,
      nom: t("Agent, sous conditions", "Agent, under conditions"),
      resume: t(
        "Le besoin relève bien d'un agent, mais une ou plusieurs conditions ne sont pas réunies. Les traiter d'abord, ou rester un barreau plus bas en attendant.",
        "The need does call for an agent, but one or more conditions are not met. Address them first, or stay one rung lower in the meantime.",
      ),
      raisons,
      conditions,
      suite: t(
        ["En attendant : un workflow qui couvre les cas simples, l'humain sur le reste.", "Lever les conditions, puis prototyper l'agent sur une tranche verticale."],
        ["In the meantime: a workflow covering the simple cases, a human on the rest.", "Meet the conditions, then prototype the agent on a vertical slice."],
      ),
    };
  }

  if (!r.sature) return null;
  if (oui("sature")) {
    return {
      barreau: 5,
      nom: t("Système multi-agents", "Multi-agent system"),
      resume: t(
        "Un agent unique ne suffit plus, et vous l'avez mesuré. Découper selon les contextes, les outils et les droits d'accès, pas selon l'organigramme.",
        "A single agent is no longer enough, and you have measured it. Split along contexts, tools and access rights, not along the org chart.",
      ),
      raisons: [...raisons, t("Un agent unique a montré ses limites, mesure à l'appui.", "A single agent has shown its limits, backed by measurement.")],
      conditions: [],
      suite: t(
        ["Choisir la topologie la plus simple : un superviseur et des agents spécialisés.", "Écrire une fiche par agent et consigner la décision de découpage dans un ADR.", "Évaluer chaque agent, puis le système de bout en bout."],
        ["Choose the simplest topology: a supervisor and specialised agents.", "Write one sheet per agent and record the split decision in an ADR.", "Evaluate each agent, then the system end to end."],
      ),
    };
  }
  return {
    barreau: 4,
    nom: "Agent",
    resume: t(
      "Le chemin est imprévisible, l'erreur rattrapable, la valeur suffisante et le résultat vérifiable : un agent est justifié. Un seul, tant que rien ne prouve qu'il en faut plusieurs.",
      "The path is unpredictable, errors can be caught, the value is sufficient and the result verifiable: an agent is justified. Just one, until something proves you need several.",
    ),
    raisons,
    conditions: [],
    suite: t(
      ["Constituer le golden set, puis concevoir les outils avant le prompt.", "Démarrer en L2 ou L3 et écrire les conditions d'élargissement de l'autonomie.", "Fixer une limite dure d'étapes, de coût et de durée par cas."],
      ["Build the golden set, then design the tools before the prompt.", "Start at L2 or L3 and write down the conditions for widening autonomy.", "Set a hard limit on steps, cost and duration per case."],
    ),
  };
}

const BARREAUX = {
  fr: ["Règle", "Appel unique", "Workflow", "Agent", "Multi-agents"],
  en: ["Rule", "Single call", "Workflow", "Agent", "Multi-agent"],
};

export function OutilAgentOuPas() {
  const t = useT();
  const QUESTIONS = questions(t);
  const [etat, setEtat] = useStock(stock);
  const v = verdict(etat.reponses, t);
  const r = etat.reponses;

  // N'affiche que les questions utiles compte tenu des réponses déjà données.
  const visibles = QUESTIONS.filter((q) => {
    if (q.id === "regles") return true;
    if (r.regles !== "non") return false;
    if (["etapes", "chemin", "systemes"].includes(q.id)) return true;
    const candidatAgent = r.chemin === "oui" || r.systemes === "oui";
    if (!candidatAgent || !r.etapes || !r.chemin || !r.systemes) return false;
    if (["reversible", "valeur", "verifiable"].includes(q.id)) return true;
    return r.reversible === "oui" && r.valeur === "oui" && r.verifiable === "oui";
  });

  const markdown = v
    ? [
        t("# Choix du niveau de solution", "# Choice of solution level"),
        "",
        etat.besoin && t(`**Besoin** : ${etat.besoin}`, `**Need**: ${etat.besoin}`),
        "",
        t(`**Recommandation : barreau ${v.barreau} — ${v.nom}**`, `**Recommendation: rung ${v.barreau} — ${v.nom}**`),
        "",
        v.resume,
        "",
        t("## Justification", "## Rationale"),
        "",
        ...v.raisons.map((x) => `- ${x}`),
        ...(v.conditions.length ? ["", t("## Conditions à lever", "## Conditions to meet"), "", ...v.conditions.map((x) => `- ${x}`)] : []),
        "",
        t("## Prochaines étapes", "## Next steps"),
        "",
        ...v.suite.map((x) => `- ${x}`),
        "",
        t("## Réponses", "## Answers"),
        "",
        ...visibles.filter((q) => r[q.id]).map((q) => `- ${q.question} **${r[q.id] === "oui" ? t("Oui", "Yes") : t("Non", "No")}**`),
      ]
        .filter((l): l is string => typeof l === "string")
        .join("\n")
    : "";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-3">
        <Carte className="p-4">
          <Champ
            libelle={t("Le besoin, en une phrase", "The need, in one sentence")}
            aide={t("Ce que la solution doit accomplir, pour qui. Sert d'intitulé au résultat.", "What the solution must achieve, and for whom. Used as the title of the result.")}
          >
            <input
              className={CLASSES_SAISIE}
              value={etat.besoin}
              placeholder={t("Établir le diagnostic technique d'un incident PME", "Establish the technical diagnosis of an SME incident")}
              onChange={(e) => setEtat({ ...etat, besoin: e.target.value })}
            />
          </Champ>
        </Carte>
        {visibles.map((q, i) => (
          <Carte key={q.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
            <span className="titre-editorial w-5 flex-none text-[1.3rem] leading-none text-ink-3">{i + 1}</span>
            <div className="min-w-[14rem] flex-1">
              <p className="text-[0.92rem] font-medium text-ink">{q.question}</p>
              <p className="mt-0.5 text-[0.8rem] leading-snug text-ink-3">{q.aide}</p>
            </div>
            <div role="radiogroup" aria-label={q.question} className="flex gap-1">
              {(["oui", "non"] as const).map((choix) => (
                <button
                  key={choix}
                  type="button"
                  role="radio"
                  aria-checked={r[q.id] === choix}
                  onClick={() => setEtat({ ...etat, reponses: { ...r, [q.id]: choix } })}
                  className={cn(
                    "h-8 w-14 rounded-lg border text-[0.82rem] font-medium transition-colors",
                    r[q.id] === choix ? "border-ink bg-ink text-bg" : "border-line text-ink-2 hover:border-line-strong",
                  )}
                >
                  {choix === "oui" ? t("Oui", "Yes") : t("Non", "No")}
                </button>
              ))}
            </div>
          </Carte>
        ))}
      </div>

      <div className="xl:sticky xl:top-20 xl:self-start">
        {!v ? (
          <Vide titre={t("Répondez aux questions", "Answer the questions")}>
            {t(
              "La recommandation apparaît dès que les réponses suffisent à trancher. Les questions s'adaptent à vos réponses.",
              "The recommendation appears as soon as the answers are enough to decide. The questions adapt to your answers.",
            )}
          </Vide>
        ) : (
          <Carte className="overflow-hidden">
            <div className="border-b border-line bg-surface-2 p-5">
              <ol className="mb-4 flex gap-1" aria-label={t(`Barreau ${v.barreau} sur 5`, `Rung ${v.barreau} of 5`)}>
                {t(BARREAUX.fr, BARREAUX.en).map((b, i) => (
                  <li key={b} className="flex-1">
                    <span className={cn("block h-1.5 rounded-full", i + 1 === v.barreau ? "bg-series-1" : i + 1 < v.barreau ? "bg-[var(--seq-2)]" : "bg-surface-3")} />
                    <span className={cn("mt-1.5 block text-[0.66rem]", i + 1 === v.barreau ? "font-semibold text-ink" : "text-ink-3")}>{b}</span>
                  </li>
                ))}
              </ol>
              <p className="surtitre">
                {t("Recommandation · barreau", "Recommendation · rung")} {v.barreau}
              </p>
              <p className="titre-editorial mt-1 text-[1.5rem] leading-tight text-ink">{v.nom}</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{v.resume}</p>
            </div>
            <div className="flex flex-col gap-4 p-5">
              <div>
                <p className="surtitre mb-1.5">{t("Pourquoi", "Why")}</p>
                <ul className="flex flex-col gap-1">
                  {v.raisons.map((x) => (
                    <li key={x} className="flex gap-2 text-[0.87rem] leading-snug text-ink">
                      <span className="mt-[0.45rem] size-1 flex-none rounded-full bg-ink-3" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              {v.conditions.length > 0 && (
                <div className="rounded-lg border border-warning/50 bg-warning-soft p-3">
                  <p className="mb-1.5 text-[0.8rem] font-semibold text-warning-ink">{t("Conditions à lever d'abord", "Conditions to meet first")}</p>
                  <ul className="flex flex-col gap-1.5">
                    {v.conditions.map((x) => (
                      <li key={x} className="text-[0.85rem] leading-snug text-ink">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="surtitre mb-1.5">{t("Prochaines étapes", "Next steps")}</p>
                <ol className="flex list-decimal flex-col gap-1 pl-4 marker:text-ink-3">
                  {v.suite.map((x) => (
                    <li key={x} className="pl-1 text-[0.87rem] leading-snug text-ink">
                      {x}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-wrap gap-1.5 border-t border-line pt-4">
                <Link href="/frameworks/faut-il-un-agent">
                  <Pastille ton="accent">{t("Framework : l'échelle des solutions", "Framework: the solution ladder")}</Pastille>
                </Link>
                {v.barreau >= 3 && (
                  <Link href="/frameworks/patterns-agentiques">
                    <Pastille>{t("Patterns agentiques", "Agentic patterns")}</Pastille>
                  </Link>
                )}
                {v.barreau >= 4 && (
                  <Link href="/outils/agent-designer">
                    <Pastille>Agent Designer</Pastille>
                  </Link>
                )}
              </div>
              <ActionsResultat
                outil="agent-ou-pas"
                titre={etat.besoin || t("Choix du niveau de solution", "Choice of solution level")}
                resume={t(`Barreau ${v.barreau} — ${v.nom}`, `Rung ${v.barreau} — ${v.nom}`)}
                markdown={markdown}
                donnees={etat}
                onReinitialiser={() => setEtat(INITIAL)}
              />
            </div>
          </Carte>
        )}
      </div>
    </div>
  );
}
