# Vercel Deployment Checklist

## Repository preparation

1. Create or select the GitHub repository that will host this project.
2. Confirm the intended source files are committed and `dist`, `node_modules`, `.npm-cache`, and local QA artifacts are not committed.
3. Push the reviewed main branch to GitHub.
4. Confirm the repository does not contain secrets, private exports, or unapproved media.

## Vercel project setup

1. Import the GitHub repository into Vercel.
2. Select the **Vite** framework preset.
3. Set the install command to `npm install`.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Use Node.js 20 or newer; the project declares `node >=20.0.0`.
7. Do not add environment variables unless the architecture changes; the current application requires none.
8. Confirm `vercel.json` is detected and the `/(.*)` rewrite points to `/index.html`.

## Domain and SEO

1. Add and verify the intended custom domain.
2. Configure DNS for `datawithmarvin.com`, or update `src/data/site.ts`, `index.html`, `public/robots.txt`, and `public/sitemap.xml` to the final domain before launch.
3. Confirm HTTPS is active and the preferred hostname redirects consistently.
4. Request `https://<domain>/robots.txt` and `https://<domain>/sitemap.xml` directly.
5. Confirm canonical and Open Graph URLs use the final production origin.

## Production verification

1. Open `/`, all four specialization routes, `/projects`, a static-image project, a GIF project, and `/cv/complete`.
2. Refresh each nested route directly; verify React Router loads through the SPA rewrite.
3. Open an invalid project slug and an unknown route; verify the generic not-found experience and `noindex` metadata.
4. Verify the HireTrack route exposes no image and is excluded from the sitemap.
5. Verify homepage compatibility anchors: `/#projects`, `/#about`, and `/#contact`.
6. Verify navigation and mobile-menu focus behavior with keyboard and touch.
7. Verify project filters, quick-preview dialogs, click-to-play GIF controls, and reduced-motion behavior.
8. Smoke test at 320, 375, 430, 768, 1024, 1280, and 1440+ CSS pixels.
9. Confirm email, Calendly, GitHub, and approved social links.
10. Inspect browser developer tools for failed requests, mixed content, console errors, overflow, and layout shifts.
11. Verify no reference email, unsupported metric, internal review note, credential, or unsafe media is visible.

## Rollback

1. Keep the previous successful Vercel deployment available.
2. If verification fails, use Vercel's deployment history to promote the previous production deployment.
3. Revert the responsible source change in Git, rebuild locally, and deploy only after the validation checklist passes.
4. Do not attempt to repair production by editing generated `dist` files.
