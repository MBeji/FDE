import { NextResponse, type NextRequest } from "next/server";

/**
 * Protection d'accès optionnelle du portail.
 * Si la variable PORTAIL_MOT_DE_PASSE est définie, tout le site (pages et API) exige
 * une authentification HTTP Basic avec ce mot de passe, quel que soit l'identifiant saisi.
 * Sans cette variable, le portail est ouvert : à réserver à un déploiement déjà protégé (SSO, réseau privé).
 *
 * Les agents IA n'ont pas à connaître ce mot de passe : si SKILLS_JETON_AGENTS est défini, ils présentent
 * ce jeton (Authorization: Bearer …), qui n'ouvre que les routes de la bibliothèque de skills servies aux
 * machines — le serveur MCP, le catalogue et les SKILL.md bruts. Ni les pages, ni le copilote.
 */
function egaux(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

/** Routes de la bibliothèque de skills ouvertes au jeton des agents. */
function routeAgents(chemin: string): boolean {
  return chemin === "/api/mcp" || chemin === "/skills/catalogue.json" || /^\/skills\/[a-z0-9-]+\/SKILL\.md$/.test(chemin);
}

/** Routes servies hors langue : API, fichiers pour les machines, ressources statiques. */
function horsLangue(chemin: string): boolean {
  return chemin.startsWith("/api/") || routeAgents(chemin) || (/\.[a-z0-9]+$/i.test(chemin) && !chemin.endsWith(".json"));
}

/**
 * Langue : les pages vivent sous app/[lang]. Les URL françaises n'ont pas de préfixe et sont
 * réécrites vers /fr/… sans changer l'adresse affichée ; /fr/… est redirigé vers l'URL sans préfixe ;
 * /en/… est servi tel quel.
 */
function routerLangue(request: NextRequest): NextResponse {
  const chemin = request.nextUrl.pathname;
  if (horsLangue(chemin) || chemin === "/en" || chemin.startsWith("/en/")) return NextResponse.next();
  if (chemin === "/fr" || chemin.startsWith("/fr/")) {
    const url = request.nextUrl.clone();
    url.pathname = chemin.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  const url = request.nextUrl.clone();
  url.pathname = chemin === "/" ? "/fr" : `/fr${chemin}`;
  return NextResponse.rewrite(url);
}

export function proxy(request: NextRequest) {
  const attendu = process.env.PORTAIL_MOT_DE_PASSE;
  if (!attendu) return routerLangue(request);

  const entete = request.headers.get("authorization");
  const jeton = process.env.SKILLS_JETON_AGENTS;
  if (jeton && entete?.startsWith("Bearer ") && routeAgents(request.nextUrl.pathname)) {
    if (egaux(entete.slice(7).trim(), jeton)) return routerLangue(request);
  }
  if (entete?.startsWith("Basic ")) {
    try {
      const decode = atob(entete.slice(6));
      const motDePasse = decode.slice(decode.indexOf(":") + 1);
      if (egaux(motDePasse, attendu)) return routerLangue(request);
    } catch {
      // En-tête mal formé : on redemande l'authentification.
    }
  }

  return new NextResponse("Authentification requise.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="FDE Atlas", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
