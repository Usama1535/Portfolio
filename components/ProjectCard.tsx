"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/types";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group panel block overflow-hidden transition-colors hover:border-signal/60"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
          {project.hasRealScreenshots && project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`${project.title} screenshot`}
              fill
              className={
                project.thumbnailFit === "contain"
                  ? "object-contain p-6"
                  : "object-cover object-top"
              }
            />
          ) : project.logo ? (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <Image
                src={project.logo}
                alt={`${project.title} logo`}
                fill
                className="object-contain p-6"
              />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface-2 to-ink font-mono text-xs text-ghost-dim">
              ADD SCREENSHOT
            </div>
          )}
          <div className="absolute right-3 top-3 rounded-full border border-line bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal backdrop-blur">
            {project.status}
          </div>
        </div>
        <div className="p-6">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-display text-xl text-ghost">{project.title}</h3>
            <ArrowUpRight className="h-4 w-4 text-ghost-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
          </div>
          <p className="mb-4 text-sm text-ghost-dim">{project.shortDescription}</p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 2).flatMap((g) => g.items.slice(0, 2)).map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ghost-dim"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
