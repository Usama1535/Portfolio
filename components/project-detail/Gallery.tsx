"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "@/data/types";

export default function Gallery({ project }: { project: Project }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = () => setOpenIndex(null);
  const prev = () =>
    setOpenIndex((i) => (i === null ? null : (i - 1 + project.gallery.length) % project.gallery.length));
  const next = () =>
    setOpenIndex((i) => (i === null ? null : (i + 1) % project.gallery.length));

  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
        Gallery
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {project.gallery.map((img, i) => (
          <figure key={img.src} className="panel overflow-hidden">
            {project.hasRealScreenshots ? (
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="relative block aspect-[4/3] w-full cursor-zoom-in"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover object-top" />
              </button>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center bg-surface-2 font-mono text-[10px] text-ghost-dim">
                {img.alt}
              </div>
            )}
            {img.caption && (
              <figcaption className="p-3 text-xs text-ghost-dim">{img.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
      {!project.hasRealScreenshots && (
        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-ghost-dim">
          Drop real screenshots into /public/images/projects/{project.slug}/ and update paths in data/projects.ts
        </p>
      )}

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-6 top-6 rounded-full border border-line bg-surface/80 p-2 text-ghost hover:border-signal hover:text-signal"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-line bg-surface/80 p-2 text-ghost hover:border-signal hover:text-signal sm:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-line bg-surface/80 p-2 text-ghost hover:border-signal hover:text-signal sm:right-8"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div
            className="relative h-full max-h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.gallery[openIndex].src}
              alt={project.gallery[openIndex].alt}
              fill
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-ghost-dim">
            {project.gallery[openIndex].alt} · {openIndex + 1} / {project.gallery.length}
          </p>
        </div>
      )}
    </section>
  );
}
