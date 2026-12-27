import type { LegalDoc } from "@/data/games";
import type { Lang } from "@/lib/legal";

export const legalLabels: Record<Lang, Record<LegalDoc, string>> = {
  en: { terms: "Terms of Use", privacy: "Privacy Policy", "delete-account": "Delete Your Account" },
  fr: { terms: "CGU", privacy: "Confidentialité", "delete-account": "Supprimer votre compte" },
};

export const legalPath = (lang: Lang, game: string, doc: LegalDoc) => `${lang === "fr" ? "/fr" : ""}/games/${game}/${doc}/`;
