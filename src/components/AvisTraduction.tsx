import { Languages } from "lucide-react";

/** Bandeau des pages anglaises encore servies en français. */
export function AvisTraduction() {
  return (
    <p
      lang="en"
      className="mb-6 flex items-start gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-[0.85rem] text-ink-2"
    >
      <Languages className="mt-0.5 size-4 flex-none text-ink-3" aria-hidden />
      This page has not been translated yet. It is shown in French, the reference language of the portal.
    </p>
  );
}
