"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="section">
      <p className="eyebrow mb-4">04. Services</p>
      <h2 className="mb-12 font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
        What I can build for you
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="panel p-6 transition-colors hover:border-signal/60"
          >
            <h3 className="mb-2 font-display text-lg text-ghost">{s.title}</h3>
            <p className="text-sm text-ghost-dim">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
