"use client";

import Link from "next/link";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-line bg-surface/70 px-5 py-3 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2 font-display text-sm font-medium tracking-wide">
          <span className="status-dot" />
          {SITE.name.toUpperCase()}
        </Link>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-ghost-dim md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-signal">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-ghost !py-2 !px-4 text-xs">
          Let&apos;s talk
        </a>
      </div>
    </header>
  );
}
