# Marvin Multi-CV Portfolio

Marvin Baesa's React portfolio for professional profiles, CV content, and proof-of-work project showcases.

## Technology

- React 18
- TypeScript
- Vite 5
- React Router
- Tailwind CSS
- shadcn/ui and Radix UI

## Requirements

- Node.js 20 or newer
- npm

npm is the only supported package manager for this project.
Node.js 20 LTS or newer is required by the current React Router release and recommended for Vercel builds.

## Local Development

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

The Vite development server runs on `http://localhost:8080` by default.

## Validation

Run the production build:

```sh
npm run build
```

Run ESLint:

```sh
npm run lint
```

Preview the production build locally:

```sh
npm run preview
```

## Deployment

The project is compatible with Vercel static deployment. No environment variables or backend services are required.

Recommended Vercel settings:

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` rewrites application routes to `index.html` so React Router can handle direct navigation within the single-page application. It also applies long-lived caching to Vite's hashed assets and baseline security headers.

After deployment, verify direct refreshes for `/projects`, a valid `/projects/:slug` route, each specialization route, and `/cv/complete`. See `docs/vercel-deployment-checklist.md` for the complete release checklist.
