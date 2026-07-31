import { Project } from "@/data/types";

export default function UIWalkthrough({ project }: { project: Project }) {
  if (!project.uiWalkthrough || project.uiWalkthrough.length === 0) return null;

  return (
    <section className="section">
      <h2 className="mb-2 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
        UI Walkthrough
      </h2>
      <p className="mb-8 max-w-2xl text-sm text-ghost-dim">
        A screen-by-screen look at what each part of the app does, how users interact with it, and
        what happens behind the scenes.
      </p>
      <div className="space-y-4">
        {project.uiWalkthrough.map((screen) => (
          <div key={screen.screen} className="panel grid gap-4 p-6 lg:grid-cols-[0.8fr_1fr_1fr]">
            <div>
              <h3 className="font-display text-lg text-ghost">{screen.screen}</h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-signal">
                Purpose
              </p>
              <p className="text-sm text-ghost-dim">{screen.purpose}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-signal">
                User interaction
              </p>
              <p className="text-sm text-ghost-dim">{screen.interaction}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-amber">
                Behind the scenes
              </p>
              <p className="text-sm text-ghost-dim">{screen.behindTheScenes}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
