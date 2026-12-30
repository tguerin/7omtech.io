import { gameIn, games } from "@/data/games";
import type { GameSlug, Lang, PostCategory } from "@/data/types";

const names = Object.fromEntries(Object.entries(games).map(([slug, { name }]) => [slug, name])) as Record<GameSlug, string>;
export const categoryLabels: Record<PostCategory, string> = { tech: "Tech", ...names };
export const categoryLabel = (category: PostCategory, lang: Lang) => (category === "tech" ? categoryLabels.tech : gameIn(category, lang).name);
