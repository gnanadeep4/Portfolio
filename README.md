# Portfolio

Personal portfolio built with Next.js 16 (App Router, static export), React 19, and Tailwind CSS v4.

## Prerequisites

- Node.js 22+ (see `.nvmrc`)
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Optionally copy `.env.example` to `.env.local` to configure site metadata and subpath hosting:

```bash
cp .env.example .env.local
```

| Variable                | Description                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Canonical site URL used for Open Graph, `robots.txt`, and `sitemap.xml`                               |
| `NEXT_PUBLIC_BASE_PATH` | Optional URL subpath (e.g. `/Portfolio` for GitHub Pages project sites; leave unset for root domains) |

Start the development server:

```bash
npm run dev
```

## Scripts

| Command                | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Run the local Next.js dev server                |
| `npm run build`        | Build and statically export the site to `./out` |
| `npm run lint`         | Run ESLint across the repository                |
| `npm run format`       | Format files with Prettier                      |
| `npm run format:check` | Verify formatting without modifying files       |

## Deployment

Pushes to `main` run linting, formatting checks, and a static production build in `.github/workflows/nextjs.yml`, then deploy `./out` to GitHub Pages with `NEXT_PUBLIC_BASE_PATH` set automatically to `/<repository-name>`.
