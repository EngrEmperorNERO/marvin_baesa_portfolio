# Codex Instructions: Marvin Multi-CV Portfolio

## Objective
Refactor this existing React/Vite portfolio into a maintainable multi-profile CV and proof-of-work portfolio.

## Preserve
- Existing visual language unless a change clearly improves usability.
- All project images and GIFs under `src/assets`.
- Existing factual portfolio content until reviewed.
- Responsive behavior and accessibility.

## Do not add
- A database, Supabase, authentication, CMS, or paid service.
- Unnecessary packages.
- Fabricated metrics, employers, projects, dates, testimonials, or outcomes.

## Target routes
- `/`
- `/cv`
- `/cv/ai-automation`
- `/cv/data-analytics`
- `/cv/software-systems`
- `/cv/technical-consulting`
- `/cv/complete`
- `/projects`
- `/projects/:slug`
- `/about`
- `/contact`

## Architecture
- Move hard-coded professional content out of section components and into typed files under `src/data`.
- Create shared types under `src/types`.
- Maintain one canonical record for each experience, project, skill, education item, certification, client, and testimonial.
- Profile configuration should select, order, and emphasize canonical records; it must not duplicate them.
- Build reusable profile and project-detail components.
- Keep the project compatible with Vercel static deployment.

## Working rules
1. Inspect before editing.
2. Make changes in small, reviewable stages.
3. Run `npm run build` and `npm run lint` after each major stage.
4. Do not delete assets until usage has been verified.
5. Clearly flag questionable or unverified claims for human review.
6. Preserve the original page until the new routes are working.
