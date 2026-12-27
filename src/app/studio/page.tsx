import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { Arcade } from "@/components/arcade/Arcade";
import { SmallFooter } from "@/components/Footer";
import { PostRows } from "@/components/PostRows";
import { WorkPlaySwitch } from "@/components/WorkPlaySwitch";
import { gameCount, gameList } from "@/data/games";
import { site } from "@/data/site";
import { getPostMetas } from "@/lib/posts";

export const metadata: Metadata = {
  title: { absolute: `${site.studio}: the arcade` },
  description: `The arcade of ${site.studio}: ${gameList.map(({ name }) => name).join(", ")}. Each game runs on its own cabinet.`,
  alternates: { canonical: "/studio/" },
};
export const viewport: Viewport = { themeColor: "#08070a" };

export default function StudioPage() {
  // The first thing the loader draws. As a mask it is asked for with CORS.
  preload("/arcade/sign.webp", { as: "image", crossOrigin: "anonymous", fetchPriority: "high" });
  const posts = getPostMetas().filter((post) => post.category !== "tech").slice(0, 4);
  return (
    <div data-world="studio" className="relative">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="page flex min-h-20 items-center justify-end"><WorkPlaySwitch side="play" /></div>
      </header>
      <main className="overflow-x-clip">
        <Arcade words={`${gameCount}, made by one person in Bordeaux. What you see on the screens is the real thing. Step up to one.`} />
        <div className="page grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <section>
            <h2 className="wide mb-7 text-3xl">Notes from the back room</h2>
            <PostRows posts={posts} />
          </section>
          <section>
            <h2 className="wide mb-7 text-3xl">Who runs this place?</h2>
            <p className="text-lg text-muted">
              Thomas, a freelance Android and Flutter developer. The days go to client apps. The lights here come on
              afterwards.
            </p>
            <Link href="/" className="btn btn-ghost mt-6">See the Day Job</Link>
          </section>
        </div>
      </main>
      <footer className="page"><SmallFooter /></footer>
    </div>
  );
}
