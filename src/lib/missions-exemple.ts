import { phases } from "@/data/phases";
import { PHASE_IDS } from "@/data/referentiels";
import type { PhaseId } from "@/data/types";
import { tr, type Langue } from "@/i18n/langues";
import { cleCritere, cleLivrable, type Mission } from "@/lib/missions-modele";

/**
 * Mission de démonstration : le cas fil rouge Voxalis (voir /guides/cas-fil-rouge),
 * tel qu'il se présente trois mois après la généralisation.
 * Ses textes sont écrits dans la langue de la page ; ses identifiants et ses clés ne changent pas.
 */
export function missionExemple(langue: Langue = "fr"): Mission {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const franchies: PhaseId[] = PHASE_IDS.filter((p) => p !== "perenniser");
  const datesJalons: Record<string, string> = {
    cadrer: "2026-01-23",
    diagnostiquer: "2026-02-20",
    cibler: "2026-03-13",
    reinventer: "2026-04-10",
    concevoir: "2026-05-08",
    construire: "2026-07-31",
    industrialiser: "2026-10-09",
  };

  const activites: Mission["activites"] = {};
  const livrables: Mission["livrables"] = {};
  const criteres: Mission["criteres"] = {};
  const jalons: Mission["jalons"] = {};

  for (const phase of phases) {
    if (franchies.includes(phase.id)) {
      for (const a of phase.activites) activites[a.id] = true;
      for (const l of phase.livrables) livrables[cleLivrable(phase.id, l)] = "valide";
      phase.jalon.criteres.forEach((_, i) => (criteres[cleCritere(phase.id, i)] = true));
      jalons[phase.id] = { franchi: true, date: datesJalons[phase.id] };
    }
  }
  // Phase 7 en cours : mesure à +3 mois faite, transfert achevé, REX en rédaction.
  activites["perenniser-1"] = true;
  activites["perenniser-2"] = true;
  livrables["perenniser:tableau-de-bord-valeur"] = "valide";
  livrables["perenniser:plan-transfert"] = "valide";
  livrables["perenniser:rex-mission"] = "en-cours";
  criteres[cleCritere("perenniser", 1)] = true;
  criteres[cleCritere("perenniser", 2)] = true;

  return {
    id: "exemple",
    version: 1,
    nom: t("Réinvention de l'Assistance & SAV Entreprises", "Reinvention of Business Support & After-Sales"),
    client: t("Voxalis (exemple)", "Voxalis (example)"),
    secteur: "telecoms",
    domaine: t("Assistance & SAV Entreprises", "Business Support & After-Sales"),
    sponsor: t("Claire Besson, DGA Marché Entreprises", "Claire Besson, Deputy CEO, Business Market"),
    auteur: t("Yasmine, lead FDE", "Yasmine, FDE lead"),
    format: "transformation",
    phases: [...PHASE_IDS],
    debut: "2026-01-12",
    probleme: t(
      "Diviser par deux le délai de résolution des incidents PME tout en réduisant le coût par ticket d'un tiers.",
      "Halve the resolution time of SME incidents while cutting the cost per ticket by a third.",
    ),
    ambition: t(
      "MTTR de 31 h à 12 h, coût par ticket de 41 € à 26 €, 35 % des tickets résolus sans intervention humaine, en 18 mois.",
      "MTTR from 31 h to 12 h, cost per ticket from €41 to €26, 35% of tickets resolved without human intervention, within 18 months.",
    ),
    phaseCourante: "perenniser",
    activites,
    livrables,
    criteres,
    jalons,
    valeur: [
      {
        id: "v1",
        indicateur: t("Délai moyen de résolution (MTTR)", "Mean time to resolution (MTTR)"),
        unite: "h",
        reference: 31,
        cible: 12,
        realise: 13.2,
        baisseFavorable: true,
        methode: t("Moyenne mensuelle sur les tickets clos, source CRM", "Monthly average over closed tickets, CRM source"),
        proprietaire: "Sophie Lambert",
        statut: "realisee",
      },
      {
        id: "v2",
        indicateur: t("Résolution au premier contact (FCR)", "First contact resolution (FCR)"),
        unite: "%",
        reference: 54,
        cible: 75,
        realise: 73,
        baisseFavorable: false,
        methode: t("Tickets clos sans réouverture ni transfert, source CRM", "Tickets closed with no reopening or transfer, CRM source"),
        proprietaire: "Sophie Lambert",
        statut: "realisee",
      },
      {
        id: "v3",
        indicateur: t("Coût par ticket", "Cost per ticket"),
        unite: "€",
        reference: 41,
        cible: 26,
        realise: 29,
        baisseFavorable: true,
        methode: t("Coût complet du domaine rapporté au volume, contrôle de gestion", "Fully loaded cost of the domain divided by volume, management control"),
        proprietaire: "Julien Faure",
        statut: "auditee",
      },
      {
        id: "v4",
        indicateur: t("Tickets résolus sans intervention humaine", "Tickets resolved without human intervention"),
        unite: "%",
        reference: 0,
        cible: 35,
        realise: 33,
        baisseFavorable: false,
        methode: t("Part des tickets clos en voie autonome", "Share of tickets closed in the autonomous lane"),
        proprietaire: "Sophie Lambert",
        statut: "realisee",
      },
      {
        id: "v5",
        indicateur: t("NPS Entreprises", "Business NPS"),
        unite: "points",
        reference: 8,
        cible: 30,
        realise: 22,
        baisseFavorable: false,
        methode: t("Enquête trimestrielle", "Quarterly survey"),
        proprietaire: "Claire Besson",
        statut: "realisee",
      },
      {
        id: "v6",
        indicateur: t("Churn annuel PME", "Annual SME churn"),
        unite: "%",
        reference: 11.5,
        cible: 10,
        realise: null,
        baisseFavorable: true,
        methode: t("Mesure à 12 mois, cohorte PME, direction financière", "Measured at 12 months, SME cohort, finance department"),
        proprietaire: "Julien Faure",
        statut: "engagee",
      },
    ],
    journal: [
      {
        id: "j1",
        type: "apprentissage",
        date: "2026-10-12",
        phase: "perenniser",
        titre: t(
          "La valeur était dans les files d'attente internes, pas dans le premier contact",
          "The value was in the internal queues, not in the first contact",
        ),
        detail: t(
          "41 % du délai venait de l'attente entre N1 et N2. La demande initiale (un chatbot) n'y aurait rien changé.",
          "41% of the lead time came from waiting between tier 1 and tier 2. The initial request (a chatbot) would have changed nothing.",
        ),
      },
      {
        id: "j2",
        type: "risque",
        date: "2026-10-05",
        phase: "perenniser",
        titre: t("Mesure du churn non concluante avant 12 mois", "Churn measurement inconclusive before 12 months"),
        detail: t(
          "Risque de voir le bénéfice de rétention contesté d'ici là. Suivi mensuel de la cohorte.",
          "Risk of the retention benefit being challenged until then. Monthly tracking of the cohort.",
        ),
      },
      {
        id: "j3",
        type: "decision",
        date: "2026-07-31",
        phase: "construire",
        titre: t("Généralisation décidée en COPIL, en trois vagues régionales", "Roll-out decided by the steering committee, in three regional waves"),
        detail: t(
          "Pilote de Nantes : MTTR 14,5 h, FCR 71 %, 31 % de résolution autonome, aucun incident grave.",
          "Nantes pilot: MTTR 14.5 h, FCR 71%, 31% autonomous resolution, no serious incident.",
        ),
      },
      {
        id: "j4",
        type: "apprentissage",
        date: "2026-06-12",
        phase: "construire",
        titre: t("Deux semaines de mode fantôme ont évité un incident réseau", "Two weeks of shadow mode prevented a network incident"),
        detail: t(
          "La comparaison agent contre humain a révélé un motif mal couvert par le catalogue d'actions, corrigé avant toute action réelle.",
          "Comparing agent against human revealed an issue type poorly covered by the action catalogue, fixed before any real action.",
        ),
      },
      {
        id: "j5",
        type: "risque",
        date: "2026-06-05",
        phase: "construire",
        titre: t("Messages client envoyés en double", "Customer messages sent twice"),
        detail: t(
          "Deux occurrences en S24. Cause : reprise sur erreur non idempotente. Corrigé.",
          "Two occurrences in W24. Cause: non-idempotent error retry. Fixed.",
        ),
        clos: true,
      },
      {
        id: "j6",
        type: "decision",
        date: "2026-04-28",
        phase: "concevoir",
        titre: t("Séparer l'Agent Diagnostic de l'Agent Résolution", "Separate the Diagnostic Agent from the Resolution Agent"),
        detail: t(
          "Avec un agent unique portant les neuf outils, la justesse du diagnostic passait de 91 % à 84 %.",
          "With a single agent carrying all nine tools, diagnosis correctness fell from 91% to 84%.",
        ),
      },
      {
        id: "j7",
        type: "decision",
        date: "2026-04-03",
        phase: "reinventer",
        titre: t("Engagement social : aucune suppression de poste", "Social commitment: no job cuts"),
        detail: t(
          "Gains captés par le non-remplacement des départs et la baisse de la sous-traitance de débordement.",
          "Gains captured by not replacing departures and by reducing overflow subcontracting.",
        ),
      },
      {
        id: "j8",
        type: "decision",
        date: "2026-01-15",
        phase: "cadrer",
        titre: t("Reformulation du mandat : du chatbot au délai de résolution", "Mandate reframed: from a chatbot to resolution time"),
        detail: t("Validée par Claire Besson au jour 3.", "Validated by Claire Besson on day 3."),
      },
    ],
    artefacts: [],
    creeLe: "2026-01-12T08:00:00.000Z",
    majLe: "2026-11-02T08:00:00.000Z",
  };
}
