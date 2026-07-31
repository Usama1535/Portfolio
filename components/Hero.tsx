"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

// Full project titles are too long for the compact quick-link grid below
// (e.g. "E-Commerce Platform Management" would overflow a small box), so
// each project gets a short label here specifically for that grid.
const SHORT_LABELS: Record<string, string> = {
  merabill: "MeraBill",
  "pakistan-law-assistant": "Law Assistant",
  "resumeforge-pro": "ResumeForge",
  "zombie-dash": "Zombie Dash",
  "ecommerce-platform-management": "E-Commerce Ops",
};

const LINES = PROJECTS.map(
  (p) => `> ${p.title.toUpperCase()} · ${p.tagline} · STATUS: ${p.status.toUpperCase()}`
);

function useTypedLines(lines: string[]) {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const current = lines[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 22);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1400);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 200);
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 10);
      } else {
        setLineIndex((lineIndex + 1) % lines.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [text, phase, lineIndex, lines]);

  return text;
}

export default function Hero() {
  const typed = useTypedLines(LINES);

  return (
    <section className="relative flex overflow-hidden bg-glow-radial pt-24 pb-12">
      <ParticleField />
      <div className="section grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="eyebrow mb-6">{SITE.role} · {SITE.location}</p>
          <h1 className="font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-ghost sm:text-6xl">
            I build complete,
            <br />
            <span className="display-glow text-signal">production-ready products.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ghost-dim">{SITE.heroStatement}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">View projects</a>
            <a href="#contact" className="btn-ghost">Get in touch</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="bracket panel p-5 font-mono text-xs sm:text-sm"
        >
          <div className="mb-4 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-violet/70" />
            <span className="ml-3 text-ghost-dim">build-console · live</span>
          </div>
          <div className="min-h-[7rem] text-signal">
            {typed}
            <span className="animate-blink">▌</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {PROJECTS.map((p) => (
              <a
                key={p.slug}
                href={`#projects`}
                className="flex min-h-[3.25rem] items-center justify-center break-words rounded-lg border border-line bg-surface-2/60 px-2 py-2 text-center text-[10px] font-medium leading-snug uppercase tracking-wide text-ghost-dim transition-colors hover:border-signal hover:text-signal"
              >
                {SHORT_LABELS[p.slug] ?? p.title}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
