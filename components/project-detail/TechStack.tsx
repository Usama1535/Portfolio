import { Project } from "@/data/types";

export default function TechStack({ project }: { project: Project }) {
  const isOps = project.category === "ecommerce";

  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
        {isOps ? "Platforms & Tools" : "Technologies & Architecture"}
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          {project.techStack.map((group) => (
            <div key={group.group} className="panel p-5">
              <h3 className="eyebrow mb-3">{group.group}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ghost-dim"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="panel p-6">
          <h3 className="eyebrow mb-3">{isOps ? "Operational Approach" : "Architecture Overview"}</h3>
          <p className="text-sm leading-relaxed text-ghost-dim">{project.architecture}</p>
        </div>
      </div>
    </section>
  );
}
