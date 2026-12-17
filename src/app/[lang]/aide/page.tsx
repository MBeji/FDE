import type { Metadata } from "next";
import Link from "@/components/Lien";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Copy,
  FlagTriangleRight,
  Lock,
  Moon,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Carte, EnTetePage, Pastille, TitreSection } from "@/components/ui";
import { aide } from "@/data/i18n/aide";
import { referentiels } from "@/data/i18n/referentiels";
import { tr, type Langue } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";
import { NAVIGATION } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: tr(l, "Aide", "Help"),
    description: tr(
      l,
      "Toutes les fonctionnalités du portail FDE Atlas, par où commencer selon votre situation, les fonctions transverses, les raccourcis clavier et les questions fréquentes.",
      "Every feature of the FDE Atlas portal, where to start depending on your situation, the cross-cutting features, keyboard shortcuts and frequently asked questions.",
    ),
  };
}

function sommaire(l: Langue) {
  return [
    { id: "commencer", titre: tr(l, "Par où commencer", "Where to start") },
    { id: "catalogue", titre: tr(l, "Catalogue des fonctionnalités", "Feature catalogue") },
    { id: "transverses", titre: tr(l, "Fonctions transverses", "Cross-cutting features") },
    { id: "raccourcis", titre: tr(l, "Raccourcis clavier", "Keyboard shortcuts") },
    { id: "faq", titre: tr(l, "Questions fréquentes", "Frequently asked questions") },
  ];
}

const lien = "font-medium text-accent hover:underline";

function transverses(l: Langue): { icone: LucideIcon; titre: string; contenu: ReactNode }[] {
  const { MODES_COPILOTE } = referentiels(l);
  const modes = Object.values(MODES_COPILOTE)
    .map((m) => m.nom.toLowerCase())
    .join(", ");
  return [
    {
      icone: Search,
      titre: tr(l, "Recherche", "Search"),
      contenu: tr(
        l,
        <>
          Le champ de recherche de la barre du haut (ou <Touche>⌘ K</Touche>) ouvre une palette qui cherche dans
          tout le portail : phases, frameworks, templates, guides, standards, cas d&apos;usage, glossaire,
          situations. Sans résultat, un bouton transmet la question au copilote.
        </>,
        <>
          The search field in the top bar (or <Touche>⌘ K</Touche>) opens a palette that searches the whole
          portal: phases, frameworks, templates, guides, standards, use cases, glossary, situations. When nothing
          matches, a button passes the question to the copilot.
        </>,
      ),
    },
    {
      icone: Moon,
      titre: tr(l, "Thème clair ou sombre", "Light or dark theme"),
      contenu: tr(
        l,
        <>
          Le bouton soleil / lune de la barre du haut bascule le thème. Le choix est mémorisé dans le navigateur ;
          tant que vous n&apos;avez rien choisi, le portail suit le réglage de votre système.
        </>,
        <>
          The sun / moon button in the top bar switches the theme. Your choice is remembered in the browser; until
          you choose, the portal follows your system setting.
        </>,
      ),
    },
    {
      icone: Sparkles,
      titre: tr(l, "Copilote", "Copilot"),
      contenu: tr(
        l,
        <>
          Bouton « Copilote » en haut à droite (ou <Touche>⌘ J</Touche>), disponible sur toutes les pages. Quatre
          modes : {modes}. Il reçoit la page
          consultée et, tant que vous laissez l&apos;étiquette de mission activée, un résumé de la mission active.
          Sans clé d&apos;API sur le déploiement, il passe en <strong className="font-semibold text-ink">mode hors
          ligne</strong> : il propose les ressources du portail les plus proches de votre question et une invite à
          copier dans un autre assistant.
        </>,
        <>
          The “Copilot” button at the top right (or <Touche>⌘ J</Touche>), available on every page. Four modes:{" "}
          {modes}. It receives the page you are viewing and, as long as you leave the mission tag on, a summary of
          the active mission. With no API key on the deployment, it switches to{" "}
          <strong className="font-semibold text-ink">offline mode</strong>: it suggests the portal resources
          closest to your question and a prompt to copy into another assistant.
        </>,
      ),
    },
    {
      icone: BriefcaseBusiness,
      titre: tr(l, "Missions dans le navigateur", "Missions in the browser"),
      contenu: tr(
        l,
        <>
          Les missions, la progression d&apos;onboarding, l&apos;auto-évaluation et la saisie des ateliers sont
          conservées dans le stockage local de ce navigateur. Depuis{" "}
          <Link href="/missions" className={lien}>Mes missions</Link>, importez une mission en JSON ou chargez la
          mission d&apos;exemple ; depuis la mission active, onglet Exports, exportez-la en JSON pour la sauvegarder
          ou la transmettre.
        </>,
        <>
          Missions, onboarding progress, the self-assessment and what you enter in the tools are kept in this
          browser&apos;s local storage. From{" "}
          <Link href="/missions" className={lien}>My missions</Link>, import a mission as JSON or load the sample
          mission; from the active mission, Exports tab, export it as JSON to back it up or pass it on.
        </>,
      ),
    },
    {
      icone: Copy,
      titre: tr(l, "Copier, télécharger, imprimer", "Copy, download, print"),
      contenu: tr(
        l,
        <>
          Templates, résultats d&apos;ateliers, exports de mission et charte se copient en Markdown ou se
          téléchargent en fichier <code className="text-[0.85em]">.md</code>. Les templates et la charte ont aussi
          un bouton « Imprimer » ; l&apos;impression masque le menu et les barres.
        </>,
        <>
          Templates, tool results, mission exports and the charter can be copied as Markdown or downloaded as a{" "}
          <code className="text-[0.85em]">.md</code> file. Templates and the charter also have a “Print” button;
          printing hides the menu and the bars.
        </>,
      ),
    },
    {
      icone: Lock,
      titre: tr(l, "Protection par mot de passe", "Password protection"),
      contenu: tr(
        l,
        <>
          Si le déploiement définit la variable <code className="text-[0.85em]">PORTAIL_MOT_DE_PASSE</code>, tout
          le portail demande une authentification du navigateur : seul le mot de passe compte, l&apos;identifiant
          est libre. Sans cette variable, le portail est ouvert et doit être protégé autrement (SSO, réseau privé).
        </>,
        <>
          If the deployment sets the <code className="text-[0.85em]">PORTAIL_MOT_DE_PASSE</code> variable, the
          whole portal asks for browser authentication: only the password matters, the username can be anything.
          Without this variable, the portal is open and must be protected some other way (SSO, private network).
        </>,
      ),
    },
  ];
}

function raccourcis(l: Langue): { touches: string[]; effet: string; ou: string }[] {
  const partout = tr(l, "Partout", "Everywhere");
  const recherche = tr(l, "Recherche", "Search");
  const copilote = tr(l, "Copilote", "Copilot");
  return [
    { touches: ["⌘ K", "Ctrl K"], effet: tr(l, "Ouvrir ou fermer la recherche", "Open or close search"), ou: partout },
    { touches: ["⌘ J", "Ctrl J"], effet: tr(l, "Ouvrir ou fermer le copilote", "Open or close the copilot"), ou: partout },
    {
      touches: [tr(l, "Échap", "Esc")],
      effet: tr(l, "Fermer la recherche, puis le menu, puis le copilote", "Close search, then the menu, then the copilot"),
      ou: partout,
    },
    { touches: ["↑", "↓"], effet: tr(l, "Parcourir les résultats", "Move through results"), ou: recherche },
    { touches: [tr(l, "Entrée", "Enter")], effet: tr(l, "Ouvrir le résultat sélectionné", "Open the selected result"), ou: recherche },
    { touches: [tr(l, "Entrée", "Enter")], effet: tr(l, "Envoyer la question", "Send the question"), ou: copilote },
    { touches: [tr(l, "Maj Entrée", "Shift Enter")], effet: tr(l, "Aller à la ligne", "New line"), ou: copilote },
    {
      touches: ["←", "→", tr(l, "Début", "Home"), tr(l, "Fin", "End")],
      effet: tr(l, "Passer d'un onglet à l'autre", "Move between tabs"),
      ou: tr(l, "Onglets (mission, onboarding, diagnostic de maturité)", "Tabs (mission, onboarding, maturity diagnostic)"),
    },
  ];
}

function faq(l: Langue): { question: string; reponse: ReactNode }[] {
  return [
    {
      question: tr(l, "Où sont mes données ?", "Where is my data?"),
      reponse: tr(
        l,
        <>
          Dans le stockage local de votre navigateur, sur ce poste uniquement : aucun compte, aucune base de
          données. Elles ne suivent donc pas d&apos;un navigateur à l&apos;autre et disparaissent si vous videz les
          données du site. Exportez régulièrement vos missions en JSON. Seul le copilote envoie des données hors du
          navigateur : la conversation, la page consultée et, si vous le laissez activé, le résumé de la mission.
        </>,
        <>
          In your browser&apos;s local storage, on this computer only: no account, no database. So it does not
          follow you from one browser to another, and it disappears if you clear the site&apos;s data. Export your
          missions as JSON regularly. Only the copilot sends data outside the browser: the conversation, the page
          you are viewing and, if you leave it on, the mission summary.
        </>,
      ),
    },
    {
      question: tr(l, "Le copilote ne répond pas.", "The copilot does not answer."),
      reponse: tr(
        l,
        <>
          Si l&apos;étiquette « Mode hors ligne » s&apos;affiche, aucune clé d&apos;API n&apos;est configurée sur ce
          déploiement : le copilote renvoie vers les ressources du portail et vous donne une invite à coller dans un
          autre assistant. Sinon, un message vous indique la cause : connexion interrompue (réessayez), trop de
          demandes en peu de temps (patientez quelques minutes) ou conversation trop longue (démarrez une nouvelle
          conversation avec le bouton de la barre du copilote).
        </>,
        <>
          If the “Offline mode” tag is shown, no API key is configured on this deployment: the copilot points you
          to portal resources and gives you a prompt to paste into another assistant. Otherwise, a message tells
          you the cause: connection lost (try again), too many requests in a short time (wait a few minutes) or a
          conversation that is too long (start a new conversation with the button in the copilot bar).
        </>,
      ),
    },
    {
      question: tr(l, "Comment contribuer ?", "How do I contribute?"),
      reponse: tr(
        l,
        <>
          Le savoir vit en Markdown dans le dépôt du portail. L&apos;
          <Link href="/savoir/contribuer" className={lien}>assistant de contribution</Link> produit une fiche
          conforme et anonymisée ; vous la proposez ensuite par pull request, où elle est relue comme du code avant
          d&apos;être publiée au déploiement suivant. Le format attendu est décrit dans{" "}
          <code className="text-[0.85em]">content/README.md</code>.
        </>,
        <>
          Knowledge lives as Markdown in the portal repository. The{" "}
          <Link href="/savoir/contribuer" className={lien}>contribution assistant</Link> produces a compliant,
          anonymised card; you then propose it through a pull request, where it is reviewed like code before being
          published at the next deployment. The expected format is described in{" "}
          <code className="text-[0.85em]">content/README.md</code>.
        </>,
      ),
    },
    {
      question: tr(l, "Comment signaler une erreur ?", "How do I report a mistake?"),
      reponse: tr(
        l,
        <>
          Le portail n&apos;a pas de formulaire de signalement. Proposez la correction par pull request sur le dépôt
          du portail : le contenu éditorial est dans <code className="text-[0.85em]">content/</code>, les données
          structurées (phases, cas d&apos;usage, glossaire, standards…) dans{" "}
          <code className="text-[0.85em]">src/data/</code>. Si vous ne pouvez pas la corriger vous-même, décrivez-la
          par le canal habituel du dépôt, en indiquant l&apos;adresse de la page.
        </>,
        <>
          The portal has no reporting form. Propose the fix through a pull request on the portal repository:
          editorial content is in <code className="text-[0.85em]">content/</code>, structured data (phases, use cases, glossary,
          standards…) in <code className="text-[0.85em]">src/data/</code>. If you cannot fix it yourself, describe
          it through the repository&apos;s usual channel, giving the page address.
        </>,
      ),
    },
  ];
}

function Touche({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-block rounded border border-line bg-surface-2 px-1.5 py-px font-sans text-[0.75rem] font-medium whitespace-nowrap text-ink-2">
      {children}
    </kbd>
  );
}

function Section({ id, titre, description, children }: { id: string; titre: string; description?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-20">
      <TitreSection id={id} titre={titre} description={description} />
      {children}
    </section>
  );
}

export default async function PageAide() {
  const l = await langue();
  const { AIDE_PAGES, POINTS_ENTREE } = aide(l);
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Aide", "Help")}
        titre={tr(l, "Aide", "Help")}
        chapo={tr(
          l,
          "Tout ce que fait le portail, et où le trouver : par quelle page commencer selon votre situation, à quoi sert chaque espace, les fonctions disponibles partout, les raccourcis clavier et les réponses aux questions fréquentes.",
          "Everything the portal does, and where to find it: which page to start with depending on your situation, what each space is for, the features available everywhere, keyboard shortcuts and answers to frequently asked questions.",
        )}
      />

      <nav aria-label={tr(l, "Sommaire de la page", "Page contents")} className="hors-impression mb-10 flex flex-wrap gap-2">
        {sommaire(l).map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[0.85rem] font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
          >
            {s.titre}
          </a>
        ))}
      </nav>

      <div className="space-y-12">
        <Section
          id="commencer"
          titre={tr(l, "Par où commencer", "Where to start")}
          description={tr(
            l,
            "Quatre points d'entrée selon ce que vous faites en ce moment.",
            "Four entry points depending on what you are doing right now.",
          )}
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {POINTS_ENTREE.map((p) => (
              <Carte key={p.titre} className="flex flex-col p-5">
                <h3 className="flex items-center gap-2 text-[0.98rem] font-semibold text-ink">
                  <FlagTriangleRight className="size-4 flex-none text-accent" aria-hidden />
                  {p.titre}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">{p.texte}</p>
                <div className="mt-auto pt-4">
                  <Link
                    href={p.principal.href}
                    className="flex items-center gap-1 text-[0.88rem] font-semibold text-accent hover:underline"
                  >
                    {p.principal.nom}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem]">
                    {p.autres.map((a) => (
                      <Link key={a.href} href={a.href} className="text-ink-2 hover:text-accent hover:underline">
                        {a.nom}
                      </Link>
                    ))}
                  </p>
                </div>
              </Carte>
            ))}
          </div>
        </Section>

        <Section
          id="catalogue"
          titre={tr(l, "Catalogue des fonctionnalités", "Feature catalogue")}
          description={tr(
            l,
            "Toutes les pages du menu, dans le même ordre, avec leur usage.",
            "Every page in the menu, in the same order, with what it is for.",
          )}
        >
          <div className="space-y-8">
            {NAVIGATION.map((groupe) => (
              <div key={groupe.titre}>
                <p className="surtitre mb-3">{tr(l, groupe.titre, groupe.titreEn)}</p>
                <ul className="grid gap-3 md:grid-cols-2">
                  {groupe.liens.map((lienNav) => {
                    const Icone = lienNav.icone;
                    const texte = AIDE_PAGES[lienNav.href];
                    const nom = tr(l, lienNav.nom, lienNav.nomEn);
                    return (
                      <li key={lienNav.href}>
                        <Carte className="flex h-full flex-col p-4">
                          <div className="flex items-start gap-3">
                            <span className="flex size-8 flex-none items-center justify-center rounded-lg bg-accent-soft text-accent">
                              <Icone className="size-4" aria-hidden />
                            </span>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-[0.95rem] leading-snug font-semibold">
                                <Link href={lienNav.href} className="text-ink hover:text-accent">
                                  {nom}
                                </Link>
                              </h3>
                              {texte && (
                                <>
                                  <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-2">{texte.resume}</p>
                                  <p className="mt-2 text-[0.84rem] leading-relaxed text-ink">
                                    <span className="font-medium">{tr(l, "À utiliser quand ", "Use it when ")}</span>
                                    {texte.quand}
                                  </p>
                                </>
                              )}
                            </div>
                          </div>
                          {texte?.sousLiens && texte.sousLiens.length > 0 && (
                            <ul className="mt-3 flex flex-wrap gap-1.5 pl-11">
                              {texte.sousLiens.map((s) => (
                                <li key={s.href}>
                                  <Link href={s.href} className="inline-flex rounded-md transition-opacity hover:opacity-80">
                                    <Pastille>{s.nom}</Pastille>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="mt-auto pt-3 pl-11">
                            <Link
                              href={lienNav.href}
                              className="inline-flex items-center gap-1 text-[0.82rem] font-medium text-accent hover:underline"
                              aria-label={tr(l, `Ouvrir ${nom}`, `Open ${nom}`)}
                            >
                              {tr(l, "Ouvrir", "Open")}
                              <ArrowRight className="size-3.5" aria-hidden />
                            </Link>
                          </div>
                        </Carte>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="transverses"
          titre={tr(l, "Fonctions transverses", "Cross-cutting features")}
          description={tr(l, "Disponibles depuis n'importe quelle page.", "Available from any page.")}
        >
          <ul className="grid gap-3 md:grid-cols-2">
            {transverses(l).map((t) => {
              const Icone = t.icone;
              return (
                <li key={t.titre}>
                  <Carte className="h-full p-4">
                    <h3 className="flex items-center gap-2 text-[0.95rem] font-semibold text-ink">
                      <Icone className="size-4 flex-none text-accent" aria-hidden />
                      {t.titre}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-2">{t.contenu}</p>
                  </Carte>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section
          id="raccourcis"
          titre={tr(l, "Raccourcis clavier", "Keyboard shortcuts")}
          description={tr(l, "⌘ sur Mac, Ctrl sur Windows et Linux.", "⌘ on Mac, Ctrl on Windows and Linux.")}
        >
          <Carte className="overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-[0.86rem]">
              <thead>
                <tr className="border-b border-line text-[0.75rem] tracking-wide text-ink-3 uppercase">
                  <th scope="col" className="px-4 py-2.5 font-medium">{tr(l, "Touches", "Keys")}</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">{tr(l, "Effet", "Effect")}</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">{tr(l, "Où", "Where")}</th>
                </tr>
              </thead>
              <tbody>
                {raccourcis(l).map((r) => (
                  <tr key={`${r.ou}-${r.effet}`} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5">
                      <span className="flex flex-wrap items-center gap-1">
                        {r.touches.map((t, i) => (
                          <span key={t} className="flex items-center gap-1">
                            {i > 0 && <span className="text-ink-3">{r.touches[0].startsWith("⌘") ? tr(l, "ou", "or") : "/"}</span>}
                            <Touche>{t}</Touche>
                          </span>
                        ))}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-ink">{r.effet}</td>
                    <td className="px-4 py-2.5 text-ink-2">{r.ou}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Carte>
        </Section>

        <Section id="faq" titre={tr(l, "Questions fréquentes", "Frequently asked questions")}>
          <div className="space-y-2">
            {faq(l).map((f) => (
              <details key={f.question} className="group rounded-xl border border-line bg-surface shadow-card">
                <summary className="cursor-pointer list-none px-4 py-3 text-[0.95rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {f.question}
                    <ArrowRight className="size-4 flex-none text-ink-3 transition-transform group-open:rotate-90" aria-hidden />
                  </span>
                </summary>
                <p className="border-t border-line px-4 py-3 text-[0.88rem] leading-relaxed text-ink-2">{f.reponse}</p>
              </details>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
