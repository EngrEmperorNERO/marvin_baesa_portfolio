# Migration Brief

## Current project assessment

- Framework: React 18 + TypeScript + Vite 5.
- UI: Tailwind CSS + shadcn/Radix components.
- Routing: React Router, currently only `/` and catch-all 404.
- Backend dependencies: none found.
- Environment variables: none found.
- Lovable dependency: `lovable-tagger`, used only in development through `vite.config.ts`.
- Content model: most content is hard-coded inside section components.
- Largest refactor targets:
  - `src/components/sections/ProjectsSection.tsx`
  - `src/components/sections/ExperienceSection.tsx`
  - `src/components/sections/HeroSection.tsx`
- Assets: extensive existing project screenshots and GIFs are reusable.

## Recommended approach

Refactor in place rather than migrate to Next.js immediately. The current Vite app is lightweight, deployable on Vercel, and already has a useful design and asset library. A framework migration would add work without solving the main problem, which is content architecture.

## Stage 1: Baseline and cleanup

1. Install dependencies.
2. Run the current app and capture baseline screenshots.
3. Run build and lint.
4. Remove `lovable-tagger` only after confirming it is not needed.
5. Replace the Lovable README with project-specific setup instructions.
6. Add a Vercel SPA rewrite configuration if required for direct route navigation.

## Stage 2: Extract canonical data

Create:

```text
src/types/portfolio.ts
src/data/site.ts
src/data/experiences.ts
src/data/projects.ts
src/data/skills.ts
src/data/education.ts
src/data/certifications.ts
src/data/clients.ts
src/data/testimonials.ts
src/data/profiles.ts
```

Every canonical item should have a stable `id`. Profile records should reference IDs.

## Stage 3: Multi-CV routes

Build reusable components for:

- profile hero
- professional summary
- selected skills
- selected experience achievements
- featured projects
- education and certifications
- PDF/download call-to-action

Add the required `/cv/...` routes.

## Stage 4: Project case studies

Convert projects from title-and-image cards into structured records containing:

- slug
- title
- category
- summary
- problem
- solution
- contribution
- technologies
- outcomes
- media
- confidentiality note
- featured profile IDs

Do not invent missing details. Use visible TODO markers or a `needsReview` flag.

## Stage 5: Homepage and navigation

The homepage should explain that Marvin works across AI automation, data/BI, software systems, and technical consulting. It should route visitors to the relevant profile instead of displaying every CV detail in one long page.

## Stage 6: Production readiness

- responsive review
- accessibility review
- metadata and Open Graph tags
- sitemap and robots
- optimized loading for large GIFs
- broken-link review
- Vercel deployment configuration

## First Codex prompt

```text
Read AGENTS.md and CODEX_MIGRATION.md. Inspect the repository without editing files.

Return:
1. The actual architecture and route map.
2. A list of hard-coded content sources.
3. Dependencies that appear unused or Lovable-specific.
4. Risks in refactoring this project.
5. A staged implementation plan with the exact files for Stage 1.
6. Any factual claims in the portfolio that should be reviewed before publication.

Do not modify anything yet.
```

## Second Codex prompt

```text
Implement Stage 1 only from CODEX_MIGRATION.md.

Requirements:
- Preserve the current visual output.
- Do not change portfolio wording yet.
- Remove only confirmed Lovable-specific code.
- Add project-specific local setup documentation.
- Add Vercel SPA routing support if needed.
- Run build and lint and fix only confirmed errors.
- Summarize every changed file and the reason.
```
