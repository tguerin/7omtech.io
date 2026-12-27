import type { ExternalLink } from "./types";

export type Track = "job" | "side" | "life" | "study";

export interface ResumeEntry {
  id: string;
  track: Track;
  title: string;
  place: string;
  /** "YYYY-MM"; `end: null` means still going. */
  start: string;
  end: string | null;
  summary: string;
  highlights: string[];
  skills: string[];
  links?: ExternalLink[];
}

export const trackLabels: Record<Track, string> = {
  job: "Work",
  side: "Side Projects",
  life: "Life",
  study: "Education",
};

/** Newest first. Add an entry here and the timeline, filters and skills follow. */
export const resume: ResumeEntry[] = [
  {
    id: "games",
    track: "side",
    title: "Indie Game Maker",
    place: "7omTech Studio",
    start: "2026-12",
    end: null,
    summary: "Building two games in the open: a calm Solitaire and a nervous western duel.",
    highlights: [
      "Solitaire: eight modes, offline, on phones, tablets and foldables",
      "Built with AI agents, behind automated tests and emulator runs",
      "Itchy Trigger: 1v1 reflex duels, solo or online, with a real-time game server",
    ],
    skills: ["Godot", "Rust", "Game Design", "AI Agents"],
    links: [{ label: "Visit the Arcade", href: "/games/" }],
  },
  {
    id: "rive-generator",
    track: "side",
    title: "Rive ViewModel Generator",
    place: "Open source",
    start: "2026-07",
    end: "2026-07",
    summary: "A generator that turns Rive files into type-safe Dart code, for humans and coding agents alike.",
    highlights: ["Command line and web versions", "Replaces hand-written string lookups with a typed contract"],
    skills: ["Flutter", "Dart", "Rive", "AI Agents"],
    links: [
      { label: "Read the Post", href: "/devlogs/rive-viewmodel-generator/" },
      { label: "View Source", href: "https://github.com/tguerin/rive-viewmodel-generator" },
    ],
  },
  {
    id: "betclic",
    track: "job",
    title: "Flutter Developer, Freelance",
    place: "Betclic, Bordeaux",
    start: "2023-09",
    end: "2025-12",
    summary: "Code name Mowgli: a poker app built from scratch and released on 9 December 2024.",
    highlights: [
      "One codebase for iOS, Android, macOS and Windows",
      "Real-time tables over WebSocket, animations with Rive",
      "Dark theme, sounds and animation fixes shipped within two weeks of launch feedback",
    ],
    skills: ["Flutter", "Dart", "Rive", "Real-time"],
    links: [{ label: "Read the Full Story", href: "/devlogs/mowgli/" }],
  },
  {
    id: "newton",
    track: "side",
    title: "Newton Particles",
    place: "Open source",
    start: "2023-08",
    end: null,
    summary: "A configurable particle emitter for Flutter, started while travelling.",
    highlights: ["Rain, smoke, explosions and more", "Particles that collide with your widgets since 0.3.0"],
    skills: ["Flutter", "Dart", "Open Source"],
    links: [
      { label: "Open the Configurator", href: "https://newton.7omtech.fr" },
      { label: "Read the Post", href: "/devlogs/introducing-newton-particles/" },
    ],
  },
  {
    id: "factify",
    track: "side",
    title: "Factify Facts",
    place: "Published app",
    start: "2023-05",
    end: "2023-05",
    summary: "First personal app on both stores, built in two weeks while on the road.",
    highlights: ["Released on the App Store and Google Play", "Ads and premium subscriptions included"],
    skills: ["Flutter", "Dart", "Product"],
    links: [{ label: "Visit Site", href: "https://factify.7omtech.fr" }],
  },
  {
    id: "world",
    track: "life",
    title: "World Traveler",
    place: "17 countries",
    start: "2022-06",
    end: "2023-06",
    summary: "One year around the world. Flutter was learned between two flights.",
    highlights: ["The Betclic interview happened in a small hotel room in South Korea"],
    skills: [],
  },
  {
    id: "zenly",
    track: "job",
    title: "Senior Android Developer",
    place: "Zenly, Paris",
    start: "2018-10",
    end: "2022-05",
    summary: "Performance and user experience on a social map app.",
    highlights: ["Led one major rewrite of the app", "Developed an in-house A/B testing technology"],
    skills: ["Android", "Kotlin", "Performance"],
  },
  {
    id: "deezer",
    track: "job",
    title: "Lead Developer",
    place: "Deezer, Paris",
    start: "2015-10",
    end: "2018-10",
    summary: "Led the Android team of the Open Platform division, extending Deezer through partnerships.",
    highlights: ["Scalable codebase shared across partner products", "Streamlined production process"],
    skills: ["Android", "Leadership"],
  },
  {
    id: "xebia",
    track: "job",
    title: "Android / Java Software Craftsman",
    place: "Xebia, Paris",
    start: "2011-12",
    end: "2015-10",
    summary: "Consulting on mobile quality and testing, with a taste for conferences.",
    highlights: [
      "Led three key Android projects, including PMU horse racing and sports betting apps",
      "Spoke at Devoxx 2015: “Firebase: Realtime Apps”",
      "Built the Devoxx Conference Companion app",
    ],
    skills: ["Android", "Java", "Real-time", "Leadership"],
    links: [{ label: "Read the Article", href: "https://www.programmez.com/magazine/article/firebase-realtime-apps" }],
  },
  {
    id: "steria",
    track: "job",
    title: "Java / Flex Developer",
    place: "Steria, Paris",
    start: "2009-09",
    end: "2011-12",
    summary: "First professional role, building Java and Flex applications.",
    highlights: [],
    skills: ["Java"],
  },
  {
    id: "madrid",
    track: "study",
    title: "Exchange Year, Software Engineering",
    place: "Universidad Politécnica de Madrid",
    start: "2007-09",
    end: "2008-06",
    summary: "A year of engineering studies in Spain.",
    highlights: [],
    skills: [],
  },
  {
    id: "mines",
    track: "study",
    title: "Software Engineering Degree",
    place: "École des Mines de Nantes",
    start: "2005-09",
    end: "2009-06",
    summary: "Engineering degree in software.",
    highlights: [],
    skills: [],
  },
];

export const languages = [
  { name: "French", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Spanish", level: "Intermediate" },
];
