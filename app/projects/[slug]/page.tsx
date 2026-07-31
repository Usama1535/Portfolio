import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import ProjectHero from "@/components/project-detail/ProjectHero";
import Overview from "@/components/project-detail/Overview";
import Features from "@/components/project-detail/Features";
import StepList from "@/components/project-detail/StepList";
import TechStack from "@/components/project-detail/TechStack";
import ChallengesAndQuality from "@/components/project-detail/ChallengesAndQuality";
import UIWalkthrough from "@/components/project-detail/UIWalkthrough";
import CommerceFeatures from "@/components/project-detail/CommerceFeatures";
import PlatformsShowcase from "@/components/project-detail/PlatformsShowcase";
import Gallery from "@/components/project-detail/Gallery";
import FutureAndRelated from "@/components/project-detail/FutureAndRelated";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Case Study`,
    description: project.shortDescription,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  return (
    <main>
      <ProjectHero project={project} />
      <Overview project={project} />
      <Features project={project} />
      <StepList title="How It Works" steps={project.workflow} />
      <TechStack project={project} />
      {project.category === "software" && <UIWalkthrough project={project} />}
      {project.category === "ecommerce" && <CommerceFeatures project={project} />}
      {project.category === "ecommerce" && <PlatformsShowcase project={project} />}
      <ChallengesAndQuality project={project} />
      <StepList title="Development Timeline" steps={project.timeline} />
      <Gallery project={project} />
      <FutureAndRelated project={project} />
    </main>
  );
}
