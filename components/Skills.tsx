"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow mb-4">02. Skills</p>
      <h2 className="mb-12 font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
        Technologies
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((group, i) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="panel p-6"
          >
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-signal">
              {group.group}
            </h3>
            <ul className="space-y-2 text-sm text-ghost-dim">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-ghost-dim" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
