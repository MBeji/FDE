"use client";

import Link from "@/components/Lien";
import { useCheminCourant, useT } from "@/i18n/client";
import { useEffect, useRef } from "react";
import { CircleHelp, X } from "lucide-react";
import { useShell } from "@/components/shell/ShellProvider";
import { cn } from "@/lib/cn";
import { NAVIGATION, estActif } from "@/lib/navigation";

export function Logo({ className }: { className?: string }) {
  const t = useT();
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label={t("FDE Atlas, accueil", "FDE Atlas, home")}>
      <svg viewBox="0 0 28 28" className="size-7 flex-none" aria-hidden>
        <rect width="28" height="28" rx="7" fill="var(--ink)" />
        <path
          d="M7 20 L14 7 L21 20"
          fill="none"
          stroke="var(--bg)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="16.5" r="1.9" fill="var(--series-1)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-tight text-ink">FDE Atlas</span>
        <span className="mt-1 text-[0.65rem] font-medium tracking-wide text-ink-3 uppercase">
          {t("Transformation AI-Native", "AI-Native Transformation")}
        </span>
      </span>
    </Link>
  );
}

function Liens({ onNaviguer }: { onNaviguer?: () => void }) {
  const pathname = useCheminCourant();
  const t = useT();
  return (
    <nav aria-label={t("Navigation principale", "Main navigation")} className="flex flex-col gap-6">
      {NAVIGATION.map((groupe) => (
        <div key={groupe.titre}>
          <p className="surtitre mb-1.5 px-3">{t(groupe.titre, groupe.titreEn)}</p>
          <ul className="flex flex-col gap-px">
            {groupe.liens.map((lien) => {
              const actif = estActif(pathname, lien.href);
              const Icone = lien.icone;
              return (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    onClick={onNaviguer}
                    aria-current={actif ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-[0.4rem] text-[0.875rem] transition-colors",
                      actif
                        ? "bg-surface-3 font-medium text-ink"
                        : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                    )}
                  >
                    <Icone className={cn("size-4 flex-none", actif ? "text-accent" : "text-ink-3")} aria-hidden />
                    <span className="truncate">{t(lien.nom, lien.nomEn)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function LienAide({ onNaviguer }: { onNaviguer?: () => void }) {
  const actif = useCheminCourant() === "/aide";
  const t = useT();
  return (
    <Link
      href="/aide"
      onClick={onNaviguer}
      aria-current={actif ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-[0.4rem] text-[0.85rem] transition-colors",
        actif ? "bg-surface-3 font-medium text-ink" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
      )}
    >
      <CircleHelp className={cn("size-4 flex-none", actif ? "text-accent" : "text-ink-3")} aria-hidden />
      {t("Aide", "Help")}
    </Link>
  );
}

export function Sidebar() {
  const { menuOuvert, setMenuOuvert } = useShell();
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const t = useT();

  // À l'ouverture, le focus entre dans le tiroir ; à la fermeture, il revient au déclencheur.
  useEffect(() => {
    if (!menuOuvert) return;
    const declencheur = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    boutonFermer.current?.focus();
    return () => declencheur?.focus();
  }, [menuOuvert]);

  return (
    <>
      {/* Bureau */}
      <aside className="hors-impression fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-bg lg:flex">
        <div className="flex h-14 flex-none items-center border-b border-line px-5">
          <Logo />
        </div>
        <div className="defilement-fin flex-1 overflow-y-auto px-3 py-5">
          <Liens />
        </div>
        <div className="flex-none border-t border-line px-3 pt-2">
          <LienAide />
        </div>
        <p className="flex-none px-5 pt-1 pb-3 text-[0.7rem] leading-relaxed text-ink-3">
          {t("Données de mission conservées sur ce poste uniquement.", "Mission data stays on this device only.")}
        </p>
      </aside>

      {/* Mobile */}
      {menuOuvert && (
        <div className="hors-impression fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label={t("Fermer le menu", "Close menu")}
            className="absolute inset-0 bg-scrim"
            onClick={() => setMenuOuvert(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col bg-bg shadow-modal">
            <div className="flex h-14 flex-none items-center justify-between border-b border-line px-5">
              <Logo />
              <button
                ref={boutonFermer}
                type="button"
                onClick={() => setMenuOuvert(false)}
                className="rounded-lg p-2 text-ink-2 hover:bg-surface-2"
                aria-label={t("Fermer le menu", "Close menu")}
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="defilement-fin flex-1 overflow-y-auto px-3 py-5">
              <Liens onNaviguer={() => setMenuOuvert(false)} />
            </div>
            <div className="flex-none border-t border-line px-3 py-2">
              <LienAide onNaviguer={() => setMenuOuvert(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
