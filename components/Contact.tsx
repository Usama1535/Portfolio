"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";
import { SITE } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="bracket panel flex flex-col items-start gap-6 p-10 sm:p-14"
      >
        <p className="eyebrow">06. Contact</p>
        <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-ghost sm:text-5xl">
          Have a project in mind?
        </h2>
        <p className="max-w-xl text-lg text-ghost-dim">
          I&apos;m open to freelance work and full-time roles. Tell me what you&apos;re building.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${SITE.email}`} className="btn-primary">
            <Mail className="h-4 w-4" /> {SITE.email}
          </a>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="btn-ghost">
            <Phone className="h-4 w-4" /> {SITE.phone}
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
