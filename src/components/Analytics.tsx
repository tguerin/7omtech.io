"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

type Choice = "yes" | "no" | null;
const KEY = "analytics-consent";
const listeners = new Set<() => void>();

const read = (): Choice => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "yes" || value === "no" ? value : null;
  } catch {
    return "no";
  }
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const save = (choice: Choice) => {
  try {
    if (choice) localStorage.setItem(KEY, choice);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: read() already answers "no".
  }
  listeners.forEach((listener) => listener());
};

/** Google Analytics, loaded only once the visitor has agreed (GDPR / CNIL). */
export function Analytics() {
  const choice = useSyncExternalStore<Choice>(subscribe, read, () => "no");
  const french = usePathname().startsWith("/fr/");
  const id = site.googleAnalyticsId;

  if (choice === "yes") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
        <Script id="gtag" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
        </Script>
      </>
    );
  }
  if (choice === "no") return null;
  return (
    <aside
      aria-label="Analytics"
      className="glass fixed inset-x-3 bottom-3 z-40 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-tile bg-surface-low/95! px-4 py-2 sm:right-auto sm:left-4"
    >
      <p className="text-sm">{french ? "Puis-je compter votre visite avec Google Analytics ?" : "May I count your visit with Google Analytics?"}</p>
      <div className="flex gap-1">
        <button type="button" onClick={() => save("no")} className="min-h-10 px-3 font-display text-sm font-semibold hover:text-accent">{french ? "Refuser" : "Decline"}</button>
        <button type="button" onClick={() => save("yes")} className="min-h-10 px-3 font-display text-sm font-semibold hover:text-accent">{french ? "Accepter" : "Accept"}</button>
      </div>
    </aside>
  );
}

export function ResetAnalyticsChoice() {
  const reset = () => {
    save(null);
    // Unloads the script if it was running.
    window.location.reload();
  };
  return <button type="button" onClick={reset} className="btn btn-ghost">Change My Analytics Choice</button>;
}
