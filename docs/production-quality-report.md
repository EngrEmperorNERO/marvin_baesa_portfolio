# Production Quality Report

Reviewed: 2026-08-04

## Deployment readiness

**Decision: `ready-with-known-limitations`**

The application builds successfully, has no TypeScript or lint errors, uses an explicit Vercel SPA rewrite, requires no secrets or environment variables, and has route-aware metadata, robots, and sitemap coverage. Deployment should proceed only after the intended custom domain is configured or the canonical origin is changed, and after a manual owner review of project-media permissions. The remaining npm advisories affect development-server or React Server Components paths that this static BrowserRouter application does not use; they remain visible in `npm audit` and are documented below.

## Performance findings

- Source assets before Stage 4H: 69 files, 72.91 MB. Source assets after Stage 4H: 70 files, 72.95 MB because the rollback source was retained alongside one optimized derivative.
- Production output before blocked-media removal: 75 files, 68.37 MB. Final production output: 71 files, 66.53 MB after excluding 1.83 MB of explicitly blocked HireTrack media. Most remaining output weight is project media emitted from the canonical project module; media is not downloaded merely because it exists in `dist`.
- GIFs account for 57.11 MB of source assets. Project cards no longer request GIFs automatically. Project-detail GIFs use a deliberate play control, and homepage/specialization dialogs load a GIF only after the visitor requests a quick preview.
- The homepage portrait changed from a 4,883.9 KB, 2048x2048 PNG to a 41.6 KB, 512x512 JPEG derivative: a 99.1% transfer-size reduction for that image. The original remains in the repository but is not emitted by the active production build.
- The portrait now declares intrinsic dimensions, eager loading, asynchronous decoding, and high fetch priority to reduce above-fold layout shift and improve perceived loading.
- Static project cards remain lazy-loaded. The first safe static image on a detail page may load eagerly; gallery images below it remain lazy.
- SHA-256 review found no duplicate files. `Landing_Page_1.png` and `hris/01-landing.png` are each referenced as both primary and screenshot media in their record, but there is only one physical file for each.
- No project screenshot was converted because every project media item still has unknown permission and review-required confidentiality. WebP/AVIF conversion should follow, not precede, factual and publication review.

## Asset audit legend

- **Load:** `hero` = meaningful above-fold asset; `lazy/detail` = lazy on library and eager only when first safe detail media; `play` = GIF bytes deferred until explicit playback; `gallery` = detail/quick-preview gallery; `legacy` = not imported by current public routes; `source` = rollback source only.
- **Optimize:** `done` = optimized derivative active; `webp-review` = static WebP/AVIF candidate after permission review; `motion-review` = poster/video candidate after frame and permission review; `retain` = retain as source/low-priority asset.
- **Risk:** `owner` = owner portrait; `review` = permission/confidentiality/data review required; `vendor` = named vendor/branding rights also need review; `credentials` = known credential/personal-data blocker; `logo` = client-logo publication permission unknown.

## Complete asset inventory

| File path | Type | Size | Dimensions | Where used / load | Duplicate | Optimize | Publication risk |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| `src/assets/marvin-profile.png` | PNG | 4,883.9 KB | 2048x2048 | Retained original / source | No | retain | owner |
| `src/assets/marvin-profile-512.jpg` | JPEG | 41.6 KB | 512x512 | Homepage portrait / hero | No | done | owner |
| `src/assets/dashboards/inventory-intelligence.png` | PNG | 162.7 KB | 1920x1023 | `inventory-intelligence-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/technician-operational-metrics.png` | PNG | 282.9 KB | 1920x1058 | `technician-operational-metrics-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/supply-chain-dashboard.png` | PNG | 148.3 KB | 1920x1032 | `supply-chain-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/asset-maintenance-dashboard.png` | PNG | 145.2 KB | 1920x920 | `asset-maintenance-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/construction-risk-analytics.png` | PNG | 198.7 KB | 1920x1141 | `construction-risk-analytics-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/geospatial-analysis.png` | PNG | 359.6 KB | 1392x846 | `geospatial-analysis-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/customer-lifetime-value.png` | PNG | 157.3 KB | 1030x794 | `customer-lifetime-value-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/freight-category.png` | PNG | 332.6 KB | 1417x987 | `freight-dashboard-category-summary` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/pnl-dashboard.png` | PNG | 154.1 KB | 1914x1338 | `p-and-l-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/construction-hvac-kpi.png` | PNG | 296.8 KB | 1860x978 | `construction-hvac-kpi-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/construction-hvac-revenue.png` | PNG | 305.0 KB | 1850x1226 | `construction-hvac-revenue-analysis` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/refunds-bar.png` | PNG | 111.6 KB | 1262x1266 | `refunds-analysis-bar-chart` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/refunds-treemap.png` | PNG | 252.8 KB | 1414x1020 | `refunds-analysis-treemap` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/operational-metrics.png` | PNG | 269.8 KB | 1920x1024 | `operational-metrics-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/sales-dashboard.png` | PNG | 611.3 KB | 1898x957 | `sales-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/aircall-metrics.png` | PNG | 133.5 KB | 1012x929 | `aircall-metrics-dashboard` / lazy/detail | No | webp-review | review, vendor |
| `src/assets/dashboards/operations-ranking.png` | PNG | 346.6 KB | 1914x934 | `operations-power-ranking` / lazy/detail | No | webp-review | review |
| `src/assets/dashboards/freight-dashboard.png` | PNG | 541.4 KB | 1780x1054 | `freight-dashboard` / lazy/detail | No | webp-review | review |
| `src/assets/acuity-sync.gif` | GIF | 3,669.5 KB | 1120x660 | `acuity-appointments-sync-live-updates` / play | No | motion-review | review, vendor |
| `src/assets/brightpearl-ship-to-customer.gif` | GIF | 2,829.5 KB | 1120x660 | `brightpearl-ship-to-customer` / play | No | motion-review | review, vendor |
| `src/assets/brightpearl-ship-to-store.gif` | GIF | 3,861.5 KB | 1120x660 | `brightpearl-ship-to-store` / play | No | motion-review | review, vendor |
| `src/assets/photo-dashboard.gif` | GIF | 1,735.7 KB | 1120x660 | `photo-dashboard-master-script` / play | No | motion-review | review |
| `src/assets/suit-consultations.gif` | GIF | 1,091.4 KB | 1024x768 | `suit-consultations-process-flow` / play | No | motion-review | review |
| `src/assets/item-update-automation.gif` | GIF | 1,718.4 KB | 1024x768 | `item-update-automation` / play | No | motion-review | review |
| `src/assets/replenishment-report.gif` | GIF | 1,758.2 KB | 1250x1500 | `replenishment-report` / play | No | motion-review | review |
| `src/assets/made-to-order-custom-sizing-report.gif` | GIF | 1,453.8 KB | 1250x1500 | `made-to-order-custom-sizing-report` / play | No | motion-review | review |
| `src/assets/worksmith-report.gif` | GIF | 947.2 KB | 1024x768 | `worksmith-report` / play | No | motion-review | review, vendor |
| `src/assets/open-ai-nlp-project.gif` | GIF | 773.5 KB | 1024x768 | `open-ai-nlp-project` / play | No | motion-review | review |
| `src/assets/warewolf-deliveries-automation.gif` | GIF | 1,787.9 KB | 2000x900 | `warewolf-deliveries-automation` / play | No | motion-review | review |
| `src/assets/stores-data-automation.gif` | GIF | 3,094.5 KB | 1040x1280 | `stores-data-automation` / play | No | motion-review | review |
| `src/assets/hiring-pipeline-dashboard.gif` | GIF | 2,078.1 KB | 920x660 | `hiring-pipeline-dashboard` / play | No | motion-review | review, possible personal data |
| `src/assets/repair-workflow.gif` | GIF | 2,773.1 KB | 980x660 | `property-repair-workflow` / play | No | motion-review | review |
| `src/assets/onboarding-automation.gif` | GIF | 2,685.4 KB | 1040x660 | `client-onboarding-automation` / play | No | motion-review | review |
| `src/assets/listflex-automation.gif` | GIF | 2,211.9 KB | 1180x760 | `listflex-lead-pipeline` / play | No | motion-review | review, vendor |
| `src/assets/mecklenburg-foreclosure-automation.gif` | GIF | 3,534.0 KB | 1200x560 | `mecklenburg-foreclosure-pipeline` / play | No | motion-review | review, possible personal data |
| `src/assets/parcel-automation.gif` | GIF | 2,910.7 KB | 1180x700 | `parcel-automation-lightbox-road-frontage` / play | No | motion-review | review, vendor |
| `src/assets/redspot-set-transfer.gif` | GIF | 2,641.0 KB | 1160x760 | `salesforce-redspot-set-transfer` / play | No | motion-review | review, vendor |
| `src/assets/shopify-orders-by-staff.gif` | GIF | 3,409.4 KB | 1120x660 | `shopify-orders-by-staff` / play | No | motion-review | review, vendor |
| `src/assets/tableau-automations.gif` | GIF | 3,188.9 KB | 1120x720 | `tableau-automation-reporting-pipeline` / play | No | motion-review | review, vendor |
| `src/assets/warehouse-cleanup-workflow.gif` | GIF | 3,274.7 KB | 1120x660 | `custom-order-warehouse-cleanup` / play | No | motion-review | review |
| `src/assets/low-stock-replenishment-flow.gif` | GIF | 2,157.2 KB | 900x532 | `low-stock-replenishment-system-flow` / play | No | motion-review | review |
| `src/assets/documentation-chatbot-app.gif` | GIF | 2,899.9 KB | 960x512 | `documentation-chatbot-app` / play | No | motion-review | review |
| `src/assets/driving-school/Landing_Page_1.png` | PNG | 1,626.8 KB | 1897x873 | `driving-school-student-portal` primary and gallery / lazy/detail | Reused, one file | webp-review | review, possible personal data |
| `src/assets/driving-school/Langing_Page_2.png` | PNG | 1,029.2 KB | 1900x865 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/driving-school/Login_Page.png` | PNG | 1,121.1 KB | 1918x867 | `driving-school-student-portal` / gallery | No | webp-review | review, possible credentials |
| `src/assets/driving-school/Student_Registration_Page.png` | PNG | 54.9 KB | 1900x865 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/driving-school/Student_Course.png` | PNG | 88.9 KB | 1918x871 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/driving-school/Student_Enrollment.png` | PNG | 91.0 KB | 1918x867 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/driving-school/Student_Announcements.png` | PNG | 72.4 KB | 1918x866 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/driving-school/Admin_Schedule_Requests.png` | PNG | 89.3 KB | 1918x868 | `driving-school-student-portal` / gallery | No | webp-review | review, possible personal data |
| `src/assets/hris/01-landing.png` | PNG | 943.7 KB | 1920x1291 | HireTrack; selector suppresses all public media | Reused, one file | retain blocked | credentials |
| `src/assets/hris/02-dashboard.png` | PNG | 327.4 KB | 1920x1299 | HireTrack; selector suppresses all public media | No | retain blocked | credentials, personal data |
| `src/assets/hris/03-job-requests.png` | PNG | 364.3 KB | 1920x1302 | HireTrack; selector suppresses all public media | No | retain blocked | credentials, personal data |
| `src/assets/hris/04-initial-interview.png` | PNG | 241.9 KB | 1920x1296 | HireTrack; selector suppresses all public media | No | retain blocked | credentials, personal data |
| `src/assets/clients/art-of-touch.png` | PNG | 4.3 KB | 225x225 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/atlas.png` | PNG | 2.0 KB | 233x216 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/bf-solutions.png` | PNG | 15.9 KB | 300x110 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/bmc.png` | PNG | 7.6 KB | 300x195 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/cabin-collective.png` | PNG | 6.8 KB | 225x225 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/gt-ecom.jpeg` | JPEG | 12.2 KB | 400x400 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/maison.png` | PNG | 297.3 KB | 1292x435 | Inactive client record / legacy | No | webp-review | logo |
| `src/assets/clients/martine-law.jpg` | JPEG | 5.7 KB | 300x300 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/mcr.png` | PNG | 23.1 KB | 300x230 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/media-brand-consulting.png` | PNG | 12.2 KB | 300x273 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/state-and-liberty.jpeg` | JPEG | 5.1 KB | 200x200 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/tauk-solutions.png` | PNG | 7.4 KB | 300x185 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/tbd.png` | PNG | 1.6 KB | 225x225 | Inactive client record / legacy | No | retain | logo |
| `src/assets/clients/upwellness.png` | PNG | 24.4 KB | 300x273 | Inactive client record / legacy | No | retain | logo |

## Metadata and search findings

- Unique title and description configuration exists for the homepage, four specialization routes, projects index, every project detail, complete profile, and not-found experience.
- Runtime metadata now sets canonical, Open Graph title/description/type/URL, Twitter card/title/description, and robots directives within the existing Vite SPA architecture.
- No social-preview image is declared because no reviewed, publication-safe general social asset exists.
- `public/sitemap.xml` contains 50 URLs: seven major routes plus 43 preview projects. HireTrack is excluded because its public presentation is blocked.
- Preview-only project descriptions remain neutral and do not imply outcomes, technologies, clients, or implementation facts.
- Internal project review notes are preserved in development but compiled to empty arrays in production; a final `dist` scan found none of the review-note phrases.
- The four explicitly blocked HireTrack assets remain in source for review but are removed from Vite's production bundle by filename. Runtime safe-media selectors still suppress them in development and production UI.
- `public/robots.txt` allows public crawling and points to the sitemap.
- `datawithmarvin.com` did not resolve during the audit. DNS/custom-domain setup is a release prerequisite unless the configured origin is changed.

## Link and route findings

- All 50 sitemap paths returned the Vite application shell from the development server.
- Homepage compatibility paths `/#projects`, `/#about`, and `/#contact`, plus current section anchors, remain present.
- Calendly and GitHub returned HTTP 200. Facebook returned HTTP 200 after redirecting to `www.facebook.com`.
- The production domain failed DNS resolution; this is recorded in the content review and deployment checklist.
- External links opened in a new tab retain `rel="noopener noreferrer"`. Internal navigation uses React Router links or root hash anchors.
- Invalid project slugs and unknown routes render the generic not-found component. Like most static SPA rewrites, the HTTP shell itself returns 200; the rendered page is `noindex`.

## Accessibility findings

| Issue | Severity | Route or component | Action taken | Remaining manual test |
| --- | --- | --- | --- | --- |
| Not-found page lacked the global header, skip link, main landmark, route metadata, and router-native return link. | High | `NotFound` | Rebuilt with `PageShell`, semantic heading, `Link`, and `noindex` metadata. | Screen-reader announcement and focus placement after client-side navigation. |
| Large GIFs animated automatically on project cards and detail pages for users without reduced-motion enabled. | Medium | Homepage, specialization projects, project index/detail | Cards now show a static motion-availability message; detail GIFs require explicit playback; reduced-motion users remain paused. | Keyboard/touch play behavior in Safari and mobile Firefox. |
| Homepage portrait had no intrinsic dimensions and transferred a 4.77 MB source. | Medium | Homepage hero | Added a 512x512 derivative, intrinsic dimensions, eager loading, async decoding, and fetch priority. | Confirm visual sharpness on high-density displays. |
| Mobile menu focus trap, Escape close, restoration, and scroll lock rely on Radix Sheet. | Medium | Global navigation | Existing Radix implementation retained; 44px trigger and link targets remain. | Manual keyboard test in production browsers. |
| Project filters require visible state and accessible control semantics. | Medium | `/projects` | Existing labeled buttons and `aria-pressed` state retained. | Screen-reader announcement with filter result count. |
| Dialog close targets historically risked being too small. | Low | Quick-preview dialogs | Existing close control is 44x44 with an accessible name. | Touch test at 320px. |
| Complete-profile navigation is long on mobile. | Medium | `/cv/complete` | Existing horizontal overflow pattern and 44px targets retained. | VoiceOver/TalkBack horizontal-navigation test. |
| Route metadata was incomplete beyond title/description. | Medium | All routes | Added canonical, OG, Twitter, robots, and not-found handling. | Verify crawler output after production deployment; SPA metadata is still client-rendered. |

No formal WCAG conformance claim is made. Automated compilation and source review cannot replace assistive-technology testing.

## Responsive findings

- Source-level review covered the required breakpoints and confirmed responsive grids, controlled page gutters, bounded reading widths, horizontal overflow for complete-profile navigation, 44px controls, and fixed-header scroll margins.
- No confirmed horizontal-overflow or sticky-overlap defect was found in the changed components.
- Automated headless screenshot capture was unavailable in the installed browser environment, so final visual verification at 320, 375, 430, 768, 1024, 1280, and 1440+ remains a manual deployment gate.
- Priority manual checks are long project titles, the complete-profile table of contents, dialog media height, mobile menu scroll, and email/link wrapping.

## Dependency findings

- Removed confirmed unused direct packages: `@hookform/resolvers`, `date-fns`, and `zod` had no source imports; `@tanstack/react-query` was used only by an otherwise unused provider and was removed with that wrapper.
- React Router was updated from 6.30.1 to 7.18.2 to address earlier direct-router advisories while retaining the BrowserRouter API used by the application.
- Compatible non-force audit updates refreshed 22 transitive packages, including Rollup, PostCSS, YAML parsers, glob/minimatch dependencies, and the router package graph.
- Packages imported only by retained shadcn components remain installed. Removing them would require the separate unused-component cleanup explicitly excluded from earlier stages.
- `tailwindcss-animate` is retained because `tailwind.config.ts` imports it.
- Final full `npm audit` reports four unresolved findings: one moderate esbuild issue through Vite 5 and three high React Router findings associated with React Server Components mode. The production-only audit reports two high React Router findings. This application binds Vite development to `127.0.0.1`, ships only static Vite output, uses BrowserRouter, and has no RSC server, actions, backend, or hydration protocol. No claim is made that the packages themselves are vulnerability-free.
- Resolving the esbuild finding requires a breaking Vite 8 upgrade. `npm audit fix --force` was not run.
- ESLint retains seven Fast Refresh warnings in generated shadcn files (`badge`, `button`, `form`, `navigation-menu`, `sidebar`, `sonner`, `toggle`). They do not affect production output; changing export APIs was not justified in this stage.

## Build and deployment findings

- npm is the only package manager; `package-lock.json` is current after `npm install` and compatible audit updates.
- Node.js `>=20.0.0` is declared because React Router 7 requires Node 20 or newer.
- `dist` is ignored and generated successfully by Vite.
- `vercel.json` preserves the SPA fallback and adds immutable caching for hashed assets plus baseline `nosniff`, referrer, permissions, and frame-denial headers.
- No application environment variable, secret, backend, database, authentication, CMS, or local filesystem path is required at runtime.
- Vite's development server now binds to localhost rather than all interfaces.
- No Windows-specific runtime path assumption was found; the Vite alias uses Node's cross-platform path resolver at build time.
- Historical Lovable references remain only in `CODEX_MIGRATION.md`; no runtime, package, metadata, or deployment file references Lovable.

## Remaining manual tests and known risks

1. Configure or replace the unresolved `datawithmarvin.com` production origin.
2. Complete a real-browser viewport pass at all required widths.
3. Test mobile-menu focus restoration and dialog/gallery controls with keyboard, touch, VoiceOver, and TalkBack.
4. Obtain project screenshot/GIF publication permission and review every animated frame.
5. Redact HireTrack credentials and recruitment data before considering any media publication.
6. Verify testimonials, certification names, current roles, public contact choices, and all legacy metrics with owner-held evidence.
7. Consider a planned Vite 8 upgrade separately; do not use `npm audit fix --force` without migration testing.
8. Client-side SPA metadata is complete for browsers but is not equivalent to server-rendered metadata for every crawler.
