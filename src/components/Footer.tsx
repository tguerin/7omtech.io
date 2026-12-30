import { Mail, Rss } from "lucide-react";
import Link from "next/link";
import { mailto, site } from "@/data/site";
import type { Lang } from "@/data/types";
import { BrandIcon, type Brand } from "./BrandIcons";
import { CopyEmailButton } from "./CopyEmailButton";

const socials: { brand: Brand; label: string; href: string | null }[] = [
  { brand: "github", label: "GitHub", href: site.social.github },
  { brand: "x", label: "X", href: site.social.x },
  { brand: "linkedin", label: "LinkedIn", href: site.social.linkedin },
  { brand: "itch", label: "itch.io", href: site.social.itch },
];

const iconLink = "grid size-11 place-items-center text-muted transition-colors duration-150 hover:text-accent";
const textLink = "inline-flex min-h-11 items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink";

/** The devlogs and the legal notice of the site only exist in English. */
export function SmallFooter({ lang = "en" }: { lang?: Lang }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-3">
      <div className="flex flex-wrap gap-x-6">
        <span className="inline-flex min-h-11 items-center text-[15px]">© {new Date().getFullYear()} {site.studio}</span>
        <Link className={textLink} href="/devlogs/" hrefLang="en">{lang === "fr" ? "Devlogs (en anglais)" : "Devlogs"}</Link>
        <Link className={textLink} href="/legal/" hrefLang="en">{lang === "fr" ? "Mentions légales (en anglais)" : "Legal Notice"}</Link>
      </div>
      <div className="-mx-3 flex">
        {socials.map(({ brand, label, href }) =>
          href ? (
            <a key={brand} href={href} aria-label={label} target="_blank" rel="me noopener" className={iconLink}><BrandIcon brand={brand} /></a>
          ) : null,
        )}
        <a href="/feed.xml" aria-label={lang === "fr" ? "Flux RSS" : "RSS feed"} className={iconLink}><Rss size={18} /></a>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="page mt-24 scroll-mt-10">
      <div className="border-t-2 border-ink pt-10 pb-16">
        <h2 className="text-[32px] leading-[1.1] font-bold tracking-tight sm:text-5xl">Got something to build?</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-muted">
          Tell me what it is, who it is for and when you need it. A few lines are enough to start.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={mailto("A project for you")} className="btn btn-primary"><Mail size={16} /> Write to Me</a>
          <CopyEmailButton />
        </div>
      </div>
      <SmallFooter />
    </footer>
  );
}
