import type { MetadataRoute } from "next";
import { legalPath } from "@/components/games/legalLabels";
import { gameList, gamePath } from "@/data/games";
import { site } from "@/data/site";
import { getLegalText, type Lang } from "@/lib/legal";
import { getPostMetas } from "@/lib/posts";

export const dynamic = "force-static";

const LANGS: Lang[] = ["en", "fr"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/studio/", "/fr/studio/", "/devlogs/", "/resume/", "/legal/", ...gameList.flatMap((game) => LANGS.map((lang) => gamePath(lang, game.slug)))];
  return [
    ...pages.map((path) => ({ url: site.url + path })),
    ...getPostMetas().map((post) => ({ url: `${site.url}/devlogs/${post.slug}/`, lastModified: post.date })),
    // Drafts are not indexed, so they stay out.
    ...gameList.flatMap((game) =>
      game.legal.flatMap((doc) =>
        LANGS.map((lang) => ({ lang, text: getLegalText(game.slug, doc, lang) }))
          .filter(({ text }) => !text.draft)
          .map(({ lang, text }) => ({ url: site.url + legalPath(lang, game.slug, doc), lastModified: text.updated })),
      ),
    ),
  ];
}
