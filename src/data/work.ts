import { Smartphone, Gamepad2, Sparkles, type LucideIcon } from "lucide-react";
import type { ExternalLink } from "./types";

export interface Service {
  icon: LucideIcon;
  title: string;
  text: string;
  points: string[];
}

export const services: Service[] = [
  {
    icon: Smartphone,
    title: "Android & Flutter Apps",
    text: "From the first screen to the stores: new apps, rewrites, or a senior pair of hands inside your team.",
    points: ["Kotlin & Android", "Flutter, mobile to desktop", "Architecture, tests, releases"],
  },
  {
    icon: Sparkles,
    title: "Creative Frontend / UI",
    text: "Interfaces that feel good under the finger: motion, particles, gestures and the last 10% most teams skip.",
    points: ["Motion & micro-interactions", "Rive & shaders", "Performance budgets"],
  },
  {
    icon: Gamepad2,
    title: "Interactive Game Prototypes",
    text: "A playable idea quickly, so you can judge the fun before you pay for the polish.",
    points: ["Godot & Flutter", "Real-time multiplayer", "Web playable demos"],
  },
];

export interface Project {
  title: string;
  kind: string;
  year: string;
  text: string;
  stack: string[];
  links: ExternalLink[];
}

export const projects: Project[] = [
  {
    title: "Betclic Poker",
    kind: "Client",
    year: "2023 — 2025",
    text: "A poker app built from the ground up for four platforms, from one codebase.",
    stack: ["Flutter", "Rive", "WebSocket", "iOS / Android / macOS / Windows"],
    links: [{ label: "Read Case Study", href: "/devlogs/mowgli/" }],
  },
  {
    title: "Newton Particles",
    kind: "Open source",
    year: "2023 — now",
    text: "A particle engine for Flutter, with a visual configurator that exports your code.",
    stack: ["Dart", "Flutter", "Shaders", "pub.dev"],
    links: [
      { label: "Open Demo", href: "https://newton.7omtech.fr" },
      { label: "Read Post", href: "/devlogs/newton-evolution/" },
    ],
  },
  {
    title: "Rive ViewModel Generator",
    kind: "Open source",
    year: "2026",
    text: "Type-safe Dart classes generated from Rive files. No more string lookups.",
    stack: ["Dart", "Rive", "CLI", "Code generation"],
    links: [
      { label: "Open Demo", href: "https://tguerin.github.io/rive-viewmodel-generator/" },
      { label: "Read Post", href: "/devlogs/rive-viewmodel-generator/" },
    ],
  },
  {
    title: "Factify Facts",
    kind: "Product",
    year: "2023",
    text: "Daily curiosities on both stores, built and released in two weeks from a backpack.",
    stack: ["Flutter", "In-app purchases", "iOS / Android"],
    links: [
      { label: "Visit Site", href: "https://factify.7omtech.fr" },
      { label: "Get It on Google Play", href: "https://play.google.com/store/apps/details?id=com.factify.app" },
    ],
  },
  {
    title: "Alchemy SDK Kotlin",
    kind: "Open source",
    year: "Library",
    text: "A Kotlin Multiplatform SDK to talk to the Alchemy API.",
    stack: ["Kotlin", "Multiplatform", "Web3"],
    links: [{ label: "View Source", href: "https://github.com/tguerin/alchemy-sdk-kotlin" }],
  },
];
