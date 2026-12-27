export const site = {
  name: "7omtech.fr",
  url: "https://7omtech.fr",
  owner: "Thomas Guerin",
  studio: "7omTech Studio",
  title: "7omtech.fr — Android & Flutter freelancer, indie game maker",
  description:
    "Thomas Guerin, freelance Android and Flutter developer in Bordeaux. Over 10 years of mobile apps, delivered faster with AI, and two indie games: Solitaire and Itchy Trigger.",
  email: "contact@7omtech.fr",
  location: "Bordeaux, France",
  available: true,
  googleAnalyticsId: "G-7JSH88SKE0",
  social: {
    github: "https://github.com/tguerin",
    x: "https://x.com/tom404_",
    linkedin: "https://www.linkedin.com/in/thomas-guerin-6233a76b",
    /** Fill in once the itch.io page exists: the footer icon appears by itself. */
    itch: null as string | null,
  },
  /** Shown on /legal. French law requires these for a professional site. */
  legal: {
    siret: null as string | null,
    address: null as string | null,
  },
};

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
