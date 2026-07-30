# Nour Eldeen Professional Portfolio

A conventional, bilingual professional portfolio for Nour Eldeen Mahmoud. This app presents verified backend and full-stack work without the cinematic room, Three.js, or game and summaries collections.

## Included Work

- BuildSense
- CinemaVerse
- Bookify Hotel Reservation System
- Frontend Mini Projects
- Blood Bank Management System
- Driving License Department System
- Blood Bank Mobile Application

The three web products lead the homepage. Every project opens a local detail route that reuses the existing Explore project-story experience.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/ar`.

## Environment

Create `.env.local` from `.env.example`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://portfolio.example.com
NEXT_PUBLIC_ASSET_ORIGIN=https://www.noureldeendev.me
```

`NEXT_PUBLIC_SITE_URL` controls canonical metadata and the sitemap. `NEXT_PUBLIC_ASSET_ORIGIN` supplies the verified project media, portrait, and CV already published by the cinematic portfolio. The app keeps this dependency centralized in `lib/assets.ts` and `next.config.ts` so the assets can move to another host without changing components.

## Project Source

The repository owns its verified project facts and the reused Explore detail implementation:

- `content/portfolio.ts`
- `content/project-media.ts`
- `components/projects/project-experience.tsx`
- `components/projects/project-experience.module.css`

The professional portfolio is an independent application and repository. Verified content changes must be synchronized deliberately when the two portfolios evolve.

## Validation

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build -- --webpack
```
