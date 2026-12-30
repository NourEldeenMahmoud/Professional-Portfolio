# Nour Eldeen Mahmoud, portfolio

A small bilingual (English and Arabic) portfolio built with Next.js. There is no animation library: the motion is one canvas, one scroll handler and CSS.

## The idea

Nour (نور) means light. The dot of the ن in the hero is a light source, and the letters cast real projected shadows from it. After the hero that light becomes the sun in the corner: every title and picture throws its shadow away from it, and pressing it opens the menu.

The home page has three kinds of work, each with its own layout: web projects slide over one another, games stand on a wall of colour and turn to look at the pointer, and desktop apps sit side by side. The project still being built is dark until the light passes over it. Every project page explains the project, walks through its screens and ends with a small working piece of it.

## Where things are

| Path                        | What it holds                                                   |
| --------------------------- | --------------------------------------------------------------- |
| `content/projects.ts`       | Every project, in both languages, with its colours and pictures |
| `content/copy.ts`           | All other text, plus email and profile links                    |
| `components/hero-light.tsx` | The lit word in the hero                                        |
| `components/sun.tsx`        | The shadows, and everything tied to scrolling                   |
| `components/menu.tsx`       | The sun button and the full-screen menu                         |
| `components/demos.tsx`      | One interactive piece per project                               |
| `components/wall.tsx`       | The games wall                                                  |
| `components/soon.tsx`       | The coming-soon project                                         |
| `components/clip.tsx`       | Silent gameplay loops                                           |
| `components/word.ts`        | The outlines of نور, taken from Alexandria Black                |
| `public/work/`              | Project pictures                                                |
| `public/NourEldeen_CV.pdf`  | The CV behind the download buttons                              |

To add a project, add an entry to `allProjects` in `content/projects.ts` with its `kind`, put its pictures in `public/work/` and give it a piece in `components/demos.tsx`. The home page, project page, navigation and sitemap pick it up.

## Run it

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the public address in production. Canonical links, the sitemap and social previews use it.

## Check it

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
```
