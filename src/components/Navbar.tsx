"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { WorkPlaySwitch } from "./WorkPlaySwitch";

const LINKS = [
  { href: "/#projects", label: "Projects" },
  { href: "/resume/", label: "Resume" },
  { href: "/devlogs/", label: "Devlogs" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = LINKS.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={href !== "/" && pathname.startsWith(href) ? "page" : undefined}
      className="flex min-h-11 items-center px-3 font-display text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink aria-[current=page]:text-ink"
    >
      {label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="page flex min-h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-h-11 items-center font-display text-lg font-bold tracking-tight">Thomas Guerin</Link>
        <nav aria-label="Main" className="hidden md:flex">{links}</nav>
        <div className="flex items-center gap-1">
          <WorkPlaySwitch side="work" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && <nav id="mobile-menu" aria-label="Main" className="page grid border-t border-line py-2 md:hidden">{links}</nav>}
    </header>
  );
}
