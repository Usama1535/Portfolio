"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <p className="eyebrow mb-4">03. Experience</p>
      <h2 className="mb-12 font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
        Where I&apos;ve worked
      </h2>
      <div className="space-y-4">
        {EXPERIENCE.map((job, i) => (
          <motion.div
            key={job.org + i}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-display text-lg text-ghost">{job.role}</h3>
              <p className="text-sm text-ghost-dim">{job.org}</p>
              <p className="mt-2 max-w-xl text-sm text-ghost-dim">{job.description}</p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              {job.period}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
