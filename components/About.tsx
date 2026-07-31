"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE, EDUCATION } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bracket panel mb-6 aspect-[4/5] max-w-xs overflow-hidden"
          >
            <Image
              src="/images/profile/headshot.jpg"
              alt={SITE.name}
              width={400}
              height={500}
              className="h-full w-full object-cover"
            />
          </motion.div>
          <p className="eyebrow mb-4">01. About</p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-4xl">
            Complete products, built end to end.
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="panel p-8 text-lg leading-relaxed text-ghost-dim">
            {SITE.about}
          </p>
          <div className="panel mt-6 flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow mb-1">Education</p>
              <h3 className="font-display text-lg text-ghost">{EDUCATION.degree}</h3>
              <p className="text-sm text-ghost-dim">{EDUCATION.institution}</p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              {EDUCATION.period}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
