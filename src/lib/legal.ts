import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { LegalDoc } from "@/data/games";
import type { GameSlug } from "@/data/types";

export type Lang = "en" | "fr";

export interface LegalText {
  title: string;
  updated: string;
  /** Drafts show a banner and are not indexed. */
  draft: boolean;
  body: string;
}

export function getLegalText(game: GameSlug, doc: LegalDoc, lang: Lang): LegalText {
  const file = path.join(process.cwd(), "content/legal", game, `${doc}.${lang}.md`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  // YAML reads an unquoted day as a Date.
  const updated = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : String(data.updated);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(updated)) throw new Error(`"updated" must be YYYY-MM-DD in ${file}`);
  return { title: String(data.title), updated, draft: data.draft === true, body: content };
}
