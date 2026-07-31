import { ShoppingCart } from "lucide-react";
import { Project } from "@/data/types";

export default function CommerceFeatures({ project }: { project: Project }) {
  if (!project.commerceFeatures || project.commerceFeatures.length === 0) return null;

  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
        Business & Commerce Features
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {project.commerceFeatures.map((f) => (
          <div key={f} className="panel flex items-start gap-3 p-5">
            <ShoppingCart className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
            <p className="text-sm text-ghost-dim">{f}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
