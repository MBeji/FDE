import type { Metadata } from "next";
import { BibliothequePrompts } from "@/components/copilote/BibliothequePrompts";
import { BoutonCopilote } from "@/components/copilote/BoutonCopilote";
import { Carte, EnTetePage, TitreSection } from "@/components/ui";
import { promptsDe } from "@/data/i18n/prompts";
import { referentiels } from "@/data/i18n/referentiels";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await langue(), "Copilote", "Copilot") };
}

export default async function PageCopilote() {
  const l = await langue();
  const { prompts } = promptsDe(l);
  const { MODES_COPILOTE } = referentiels(l);
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Piloter", "Steer")}
        titre={tr(l, "Le copilote méthodologique", "The methodology copilot")}
        chapo={tr(
          l,
          "Un assistant qui connaît la méthode, les frameworks, les templates et les guides du portail, la page que vous consultez et, si vous l'autorisez, le contexte de votre mission. Disponible partout avec ⌘J.",
          "An assistant that knows the portal's method, frameworks, templates and guides, the page you are viewing and, if you allow it, your mission's context. Available everywhere with ⌘J.",
        )}
      >
        <BoutonCopilote variante="primaire">{tr(l, "Ouvrir le copilote", "Open the copilot")}</BoutonCopilote>
      </EnTetePage>

      <section className="mb-12">
        <TitreSection titre={tr(l, "Quatre façons de travailler avec lui", "Four ways to work with it")} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(MODES_COPILOTE).map((m) => (
            <Carte key={m.nom} className="p-4">
              <h3 className="text-[0.95rem] font-semibold text-ink">{m.nom}</h3>
              <p className="mt-1 text-[0.85rem] leading-relaxed text-ink-2">{m.description}</p>
            </Carte>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-[0.84rem] leading-relaxed text-ink-3">
          {tr(
            l,
            "Le copilote propose, le FDE décide. Vérifiez toute réponse avant de l'utiliser, et ne transmettez pas de données que le client n'autorise pas à sortir de son système d'information.",
            "The copilot proposes, the FDE decides. Check every answer before using it, and do not pass on any data the client does not allow out of its information system.",
          )}
        </p>
      </section>

      <section>
        <TitreSection
          titre={tr(l, "Bibliothèque de prompts", "Prompt library")}
          description={tr(
            l,
            `${prompts.length} prompts éprouvés, par phase et par mode. Renseignez les variables, puis lancez-les dans le copilote ou copiez-les dans votre assistant habituel.`,
            `${prompts.length} proven prompts, by phase and by mode. Fill in the variables, then run them in the copilot or copy them into your usual assistant.`,
          )}
        />
        <BibliothequePrompts prompts={prompts} />
      </section>
    </>
  );
}
