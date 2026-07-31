import { TimelineStep } from "@/data/types";

export default function StepList({
  title,
  steps,
}: {
  title: string;
  steps: TimelineStep[];
}) {
  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">{title}</h2>
      <div className="relative space-y-6 border-l border-line pl-8">
        {steps.map((step, i) => (
          <div key={step.label} className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full bg-signal" />
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              {String(i + 1).padStart(2, "0")} · {step.label}
            </span>
            <p className="mt-1 text-sm text-ghost-dim">{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
