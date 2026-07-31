import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/types";
import { getRelatedProjects } from "@/data/projects";

export default function FutureAndRelated({ project }: { project: Project }) {
  const related = getRelatedProjects(project.slug);

  return (
    <>
      <section className="section">
        <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
          Future Improvements
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {project.futureImprovements.map((f) => (
            <li key={f} className="panel p-5 text-sm text-ghost-dim">
              {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
          Related Projects
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group panel flex items-center justify-between p-6 transition-colors hover:border-signal/60"
            >
              <div>
                <h3 className="font-display text-lg text-ghost">{p.title}</h3>
                <p className="text-sm text-ghost-dim">{p.tagline}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ghost-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="bracket panel flex flex-col items-start gap-6 p-10 sm:p-14">
          <p className="eyebrow">Interested in something like this?</p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
            Let&apos;s build your version of it.
          </h2>
          <Link href="/#contact" className="btn-primary">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  );
}
