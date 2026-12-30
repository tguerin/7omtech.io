"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/data/types";

const LANGS: { id: Lang; name: string }[] = [{ id: "en", name: "English" }, { id: "fr", name: "Français" }];

/**
 * EN / FR, on the pages of the studio. Netlify sends French browsers to /fr (netlify/edge-functions/language.js); the nf_lang
 * cookie is how it knows that the visitor chose otherwise. Plain links: the page has to be asked for again.
 */
export function LangSwitch({ lang, className = "" }: { lang: Lang; className?: string }) {
  const english = usePathname().replace(/^\/fr(?=\/)/, "");
  return (
    <nav aria-label={lang === "fr" ? "Langue" : "Language"} className={`flex rounded-full border border-line-strong bg-surface-low p-1 ${className}`}>
      {LANGS.map(({ id, name }) => (
        <a
          key={id}
          href={id === "fr" ? `/fr${english}` : english}
          lang={id}
          hrefLang={id}
          aria-label={name}
          aria-current={lang === id ? "true" : undefined}
          onClick={() => { document.cookie = `nf_lang=${id}; path=/; max-age=31536000; samesite=lax`; }}
          className={`flex min-h-9 items-center rounded-full px-3 font-display text-sm font-semibold transition-colors duration-150 ${lang === id ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}
        >
          {id.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
