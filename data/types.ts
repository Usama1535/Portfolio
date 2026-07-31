// Shared types for the reusable project-config system.
// To add a new project: append one object to PROJECTS in data/projects.ts.
// Every page (card, detail page, related-projects) reads from this file alone.

export type ProjectCategory = "ecommerce" | "software";

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface TimelineStep {
  label: string;
  detail: string;
}

export interface TechGroup {
  group: "Frontend" | "Backend" | "Database" | "APIs" | "Auth" | "Hosting" | "Other";
  items: string[];
}

export interface Challenge {
  problem: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: "Live" | "In Progress" | "Archived" | "Prototype";
  year: string;
  role: string;
  coverImage: string;
  thumbnail: string;
  logo?: string;
  platformsImage?: string;
  hasRealScreenshots?: boolean;
  thumbnailFit?: "cover" | "contain";
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;

  shortDescription: string;
  overview: string;
  problem: string;
  targetUsers: string;
  keyFeatures: string[];
  workflow: TimelineStep[];
  techStack: TechGroup[];
  architecture: string;
  challenges: Challenge[];
  performance: string[];
  security: string[];
  responsive: string;
  timeline: TimelineStep[];
  futureImprovements: string[];
  gallery: GalleryImage[];
  // Only meaningful for category "ecommerce" — rendered as an extra section
  commerceFeatures?: string[];
  // Only meaningful for category "software" — a screen-by-screen walkthrough
  uiWalkthrough?: { screen: string; purpose: string; interaction: string; behindTheScenes: string }[];
}
