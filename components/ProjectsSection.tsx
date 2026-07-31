"use client";

import { useState } from "react";
import { getProjectsByCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "ecommerce" as const, label: "E-commerce Projects" },
  { key: "software" as const, label: "Software Development Projects" },
];

export default function ProjectsSection() {
  const [active, setActive] = useState<typeof TABS[number]["key"]>("ecommerce");
  const projects = getProjectsByCategory(active);

  return (
    <section id="projects" className="section">
      <p className="eyebrow mb-4">05. Projects</p>
      <h2 className="mb-8 font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
        Featured work
      </h2>

      <div className="mb-10 inline-flex rounded-full border border-line bg-surface/60 p-1 font-mono text-xs uppercase tracking-widest">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={cn(
              "rounded-full px-4 py-2 transition-colors",
              active === tab.key ? "bg-signal text-ink" : "text-ghost-dim hover:text-ghost"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
        {projects.length === 0 && (
          <p className="text-ghost-dim">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}
