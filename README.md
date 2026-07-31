# Portfolio — Next.js / TypeScript / Tailwind

A dark, "live-systems-console" themed portfolio built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, Framer Motion, and a lightweight Three.js particle field
in the hero. Includes full case-study pages for 4 real projects: **MeraBill**,
**Pakistan Law Assistant**, **ResumeForge Pro**, and **Zombie Dash: Neon Apocalypse**.

## Running it locally

Requires Node.js 18.18+ and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For a production build:

```bash
npm run build
npm start
```

> Note: the build fetches Space Grotesk / Inter / JetBrains Mono from Google Fonts
> at build time, so you'll need an internet connection the first time you build.

## What to edit

Everything content-related lives in two files — you should never need to touch
component code just to update copy or add a project.

- **`data/site.ts`** — your name, email, socials, about text, skills, services,
  experience, testimonials. Several fields are marked `// TODO` with placeholder
  values — replace those first.
- **`data/projects.ts`** — one object per project. This single array drives the
  homepage cards, the `/projects/[slug]` detail page, and the "related projects"
  suggestions on each case study. To add a new project, copy an existing object
  and change the values; a new detail page appears automatically at
  `/projects/your-slug`.

## Adding real screenshots

The 4 project cards and detail pages currently show placeholder "IMAGE PENDING"
blocks instead of screenshots — the images you attached turned out to be from an
unrelated seller dashboard, not screenshots of MeraBill / Law Assistant /
ResumeForge / Zombie Dash, so I didn't want to mislabel them.

To add real ones:

1. Drop screenshots into `public/images/projects/<slug>/` (folders already exist
   for all 4 projects).
2. Update the `coverImage`, `thumbnail`, and `gallery` paths for that project in
   `data/projects.ts`.
3. Swap the placeholder `<div>` blocks in `components/ProjectCard.tsx`,
   `components/project-detail/ProjectHero.tsx`, and
   `components/project-detail/Gallery.tsx` for a Next.js `<Image>` component,
   e.g.:

   ```tsx
   import Image from "next/image";
   <Image src={project.thumbnail} alt={project.title} fill className="object-cover" />
   ```

## Structure

```
app/
  layout.tsx            Root layout, fonts, nav/footer
  page.tsx              Homepage (assembles all sections below)
  projects/[slug]/       Dynamic project case-study page
components/
  Hero.tsx, About.tsx, Skills.tsx, Experience.tsx, Services.tsx,
  ProjectsSection.tsx, ProjectCard.tsx, Testimonials.tsx, Contact.tsx,
  Navbar.tsx, Footer.tsx, CustomCursor.tsx, ParticleField.tsx (Three.js)
  project-detail/        Reusable sections for the case-study pages
data/
  site.ts               Your personal info, skills, services, experience
  projects.ts           Project config — the single source of truth
  types.ts              Shared TypeScript types
```

## Notes on the 4 projects included

Each project's content (features, workflow, tech stack, challenges) was written
from the actual code in the HTML files you uploaded, not generic filler:

- **MeraBill** — categorized as the "E-commerce Project" (POS/billing tool)
- **Pakistan Law Assistant**, **ResumeForge Pro**, **Zombie Dash** — categorized
  as "Software Development Projects"

If that split doesn't match how you want to present them, it's a one-line change:
edit the `category` field (`"ecommerce"` or `"software"`) on each project object
in `data/projects.ts`.

## Deploying

Works out of the box on Vercel (`vercel deploy`) or any Node hosting that
supports Next.js. No environment variables are required.
