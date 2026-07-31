import { Project } from "@/data/types";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="panel p-6">
      <h3 className="eyebrow mb-3">{label}</h3>
      <p className="text-sm leading-relaxed text-ghost-dim">{children}</p>
    </div>
  );
}

export default function Overview({ project }: { project: Project }) {
  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">Overview</h2>
      <p className="mb-8 max-w-3xl text-lg leading-relaxed text-ghost-dim">{project.overview}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Block label="The Problem">{project.problem}</Block>
        <Block label="Target Users">{project.targetUsers}</Block>
        <Block label="My Role">{project.role}</Block>
      </div>
    </section>
  );
}
