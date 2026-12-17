import {
  Award,
  Blocks,
  BookA,
  BookMarked,
  Bot,
  BriefcaseBusiness,
  Calculator,
  Compass,
  FileText,
  Gauge,
  GitFork,
  GraduationCap,
  IdCard,
  Landmark,
  LayoutDashboard,
  Lightbulb,
  Library,
  Network,
  PenLine,
  Route,
  ScatterChart,
  Shapes,
  ShieldCheck,
  Signpost,
  Sparkles,
  Waypoints,
  Workflow,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface LienNav {
  href: string;
  nom: string;
  nomEn: string;
  icone: LucideIcon;
}

export const NAVIGATION: { titre: string; titreEn: string; liens: LienNav[] }[] = [
  {
    titre: "Piloter",
    titreEn: "Steer",
    liens: [
      { href: "/", nom: "Cockpit", nomEn: "Cockpit", icone: LayoutDashboard },
      { href: "/situations", nom: "Par situation", nomEn: "By situation", icone: Signpost },
      { href: "/missions", nom: "Mes missions", nomEn: "My missions", icone: BriefcaseBusiness },
      { href: "/copilote", nom: "Copilote", nomEn: "Copilot", icone: Sparkles },
    ],
  },
  {
    titre: "Le métier",
    titreEn: "The role",
    liens: [
      { href: "/metier", nom: "Rôle & charte FDE", nomEn: "FDE role & charter", icone: IdCard },
      { href: "/raci", nom: "RACI Design · Build", nomEn: "RACI Design · Build", icone: Users },
      { href: "/onboarding", nom: "Onboarding", nomEn: "Onboarding", icone: GraduationCap },
      { href: "/competences", nom: "Compétences", nomEn: "Skills matrix", icone: Award },
    ],
  },
  {
    titre: "Méthode",
    titreEn: "Method",
    liens: [
      { href: "/methode", nom: "Parcours AI-Native", nomEn: "AI-Native Journey", icone: Route },
      { href: "/guides/socle-transformation-metier", nom: "Socle métier & processus", nomEn: "Business & process foundation", icone: Network },
      { href: "/guides/cas-fil-rouge", nom: "Cas fil rouge", nomEn: "Running case", icone: BookMarked },
      { href: "/outils", nom: "Ateliers", nomEn: "Workshops", icone: Wrench },
    ],
  },
  {
    titre: "Référentiels",
    titreEn: "Reference library",
    liens: [
      { href: "/frameworks", nom: "Frameworks", nomEn: "Frameworks", icone: Shapes },
      { href: "/templates", nom: "Templates & livrables", nomEn: "Templates & deliverables", icone: FileText },
      { href: "/guides", nom: "Guides pratiques", nomEn: "Practical guides", icone: Compass },
      { href: "/standards", nom: "Standards d'ingénierie", nomEn: "Engineering standards", icone: ShieldCheck },
      { href: "/cas-usage", nom: "Cas d'usage", nomEn: "Use cases", icone: Lightbulb },
    ],
  },
  {
    titre: "Assets IA",
    titreEn: "AI assets",
    liens: [
      { href: "/skills", nom: "Skills IA", nomEn: "AI skills", icone: Blocks },
      { href: "/skills/workflows", nom: "Workflows agentiques", nomEn: "Agentic workflows", icone: Waypoints },
      { href: "/skills/gouvernance", nom: "Gouvernance des skills", nomEn: "Skills governance", icone: Landmark },
    ],
  },
  {
    titre: "Savoir",
    titreEn: "Knowledge",
    liens: [
      { href: "/savoir", nom: "Savoir terrain", nomEn: "Field knowledge", icone: Library },
      { href: "/savoir/contribuer", nom: "Contribuer", nomEn: "Contribute", icone: PenLine },
      { href: "/glossaire", nom: "Glossaire", nomEn: "Glossary", icone: BookA },
    ],
  },
];

export const ICONES_OUTILS: Record<string, LucideIcon> = {
  maturite: Gauge,
  "agent-ou-pas": GitFork,
  priorisation: ScatterChart,
  "business-case": Calculator,
  "redesign-processus": Workflow,
  "agent-designer": Bot,
};

/** Guides qui ont leur propre entrée de menu : ils n'activent pas « Guides pratiques ». */
const GUIDES_AU_MENU = ["/guides/cas-fil-rouge", "/guides/socle-transformation-metier"];

/** Un lien est actif s'il correspond à la page, ou à l'une de ses sous-pages. */
export function estActif(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/guides") return pathname.startsWith("/guides") && !GUIDES_AU_MENU.includes(pathname);
  if (href === "/savoir") return pathname.startsWith("/savoir") && pathname !== "/savoir/contribuer";
  // Les workflows et la gouvernance ont leur propre entrée : ils n'activent pas « Skills IA ».
  if (href === "/skills") {
    return pathname.startsWith("/skills") && !/^\/skills\/(workflows|gouvernance)(\/|$)/.test(pathname);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
