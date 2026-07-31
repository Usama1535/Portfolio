import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Project } from "@/data/types";

export default function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden pt-32">
      <div className="section pt-0">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ghost-dim transition-colors hover:text-signal"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All projects
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow">
            {project.category === "ecommerce" ? "E-commerce Project" : "Software Development Project"}
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal">
            {project.status}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ghost-dim">
            {project.year}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-ghost sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ghost-dim">{project.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github className="h-4 w-4" /> Source
            </a>
          )}
        </div>

        <div className="bracket panel mt-12 aspect-[16/10] w-full overflow-hidden bg-surface-2">
          {project.hasRealScreenshots && project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={`${project.title} cover screenshot`}
              width={1440}
              height={618}
              className="h-full w-full object-cover object-top"
            />
          ) : project.logo ? (
            <div className="relative flex h-full items-center justify-center p-10">
              <div className="relative h-full w-full max-w-xs">
                <Image
                  src={project.logo}
                  alt={`${project.title} logo`}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-widest text-ghost-dim">
                Screenshots coming soon
              </span>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs text-ghost-dim">
              COVER IMAGE: {project.coverImage}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
