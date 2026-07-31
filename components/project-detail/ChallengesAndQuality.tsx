import { Project } from "@/data/types";

export default function ChallengesAndQuality({ project }: { project: Project }) {
  const isOps = project.category === "ecommerce";
  const performanceLabel = isOps ? "Results" : "Performance";
  const securityLabel = isOps ? "Account Health & Compliance" : "Security";
  const responsiveLabel = isOps ? "Platform & Access" : "Responsive Design";

  return (
    <section className="section space-y-12">
      <div>
        <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
          Challenges & Solutions
        </h2>
        <div className="space-y-4">
          {project.challenges.map((c, i) => (
            <div key={i} className="panel grid gap-4 p-6 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-2">Challenge</h3>
                <p className="text-sm text-ghost-dim">{c.problem}</p>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-amber">
                  Solution
                </h3>
                <p className="text-sm text-ghost-dim">{c.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="panel p-6">
          <h3 className="eyebrow mb-3">{performanceLabel}</h3>
          <ul className="space-y-2 text-sm text-ghost-dim">
            {project.performance.map((p) => (
              <li key={p}>· {p}</li>
            ))}
          </ul>
        </div>
        <div className="panel p-6">
          <h3 className="eyebrow mb-3">{securityLabel}</h3>
          <ul className="space-y-2 text-sm text-ghost-dim">
            {project.security.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
        </div>
        <div className="panel p-6">
          <h3 className="eyebrow mb-3">{responsiveLabel}</h3>
          <p className="text-sm text-ghost-dim">{project.responsive}</p>
        </div>
      </div>
    </section>
  );
}
