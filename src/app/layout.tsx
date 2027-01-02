import type { Metadata, Viewport } from "next";
import { Archivo, Commissioner, JetBrains_Mono, Permanent_Marker, Rye } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { ArcadeHost } from "@/components/arcade/ArcadeHost";
import { Motion } from "@/components/Motion";
import { site } from "@/data/site";
import "./globals.css";

// The width axis turns the plain voice of the site into the marquee letters of the arcade.
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const body = Commissioner({ subsets: ["latin"], variable: "--font-commissioner" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });
// Fonts of the games, only downloaded where they are used.
const rye = Rye({ weight: "400", subsets: ["latin"], variable: "--font-rye", preload: false });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.studio, url: site.url }],
  icons: { icon: [{ url: "/images/favicons/favicon.svg", type: "image/svg+xml" }, { url: "/images/favicons/favicon.png" }] },
  openGraph: { siteName: site.name, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", creator: "@tom404_" },
};

export const viewport: Viewport = { themeColor: "#f7f7fb" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${rye.variable} ${marker.variable}`}>
      <body>
        <Motion>
          {children}
          <ArcadeHost />
          <Analytics />
        </Motion>
      </body>
    </html>
  );
}
