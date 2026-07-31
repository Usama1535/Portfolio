import Image from "next/image";
import { Project } from "@/data/types";

export default function PlatformsShowcase({ project }: { project: Project }) {
  if (!project.platformsImage) return null;

  return (
    <section className="section">
      <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight text-ghost sm:text-3xl">
        Platforms Managed
      </h2>
      <div className="panel overflow-hidden p-6 sm:p-10">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
          <Image
            src={project.platformsImage}
            alt="E-commerce platforms managed: Shopify, Best Buy, Walmart, Back Market, eBay, Amazon"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
