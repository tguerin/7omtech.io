import type { Metadata } from "next";
import { site } from "@/data/site";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

/** The name is for the personal pages only: the studio and the games are signed by the studio. */
export const metadata: Metadata = { authors: [{ name: site.owner, url: site.url }] };

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div data-world="day">
      <Navbar />
      <main className="overflow-x-clip">{children}</main>
      <Footer />
    </div>
  );
}
