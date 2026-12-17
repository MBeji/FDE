import type { Metadata } from "next";
import { ParcoursOnboarding } from "@/components/onboarding/ParcoursOnboarding";
import { EnTetePage } from "@/components/ui";
import { tr } from "@/i18n/langues";
import { langue } from "@/i18n/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const l = await langue();
  return {
    title: "Onboarding",
    description: tr(
      l,
      "Le parcours d'intégration des FDE : cinq étapes, exercices pratiques sur le cas Voxalis, plan 30 / 60 / 90 jours et mentorat.",
      "The FDE onboarding path: five steps, practical exercises on the Voxalis case, a 30 / 60 / 90-day plan and mentoring.",
    ),
  };
}

export default async function PageOnboarding() {
  const l = await langue();
  return (
    <>
      <EnTetePage
        surtitre={tr(l, "Intégration", "Onboarding")}
        titre={tr(l, "Devenir FDE autonome en 90 jours", "Become a self-sufficient FDE in 90 days")}
        chapo={tr(
          l,
          "Comprendre le métier, acquérir les fondamentaux, pratiquer sur le cas Voxalis, observer une mission réelle, puis tenir un périmètre seul. Le parcours, les durées et les rituels sont un cadre proposé, à ajuster par la direction du pool ; votre avancement reste dans ce navigateur et se valide avec votre mentor.",
          "Understand the role, learn the fundamentals, practise on the Voxalis case, observe a real mission, then own a scope alone. The path, durations and rituals are a proposed framework, to be adjusted by the pool's leadership; your progress stays in this browser and is validated with your mentor.",
        )}
      />
      <ParcoursOnboarding />
    </>
  );
}
