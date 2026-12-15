# Dustin Perry — Engineering Portfolio

An interactive portfolio for software engineering and cybersecurity work. The project keeps résumé content as typed data and pairs it with an accessible Three.js systems visualization.

## Stack

- React and TypeScript
- Vite
- Three.js with React Three Fiber and Drei
- GSAP for a single reduced-motion-aware entrance
- Vitest and Testing Library

## Local development

```sh
npm ci
npm run dev
```

Run the competency interaction test and production build with:

```sh
npm test
npm run build
```

## Content and assets

| Path | Purpose |
| --- | --- |
| `src/data.ts` | Résumé skills, experience, education, credentials, and project details |
| `src/App.tsx` | Page structure, navigation, themes, and interactions |
| `src/SystemScene.tsx` | Lazy-loaded Three.js scene and its controls |
| `src/CompetencyExplorer.tsx` | Accessible, interactive competency visualization |
| `public/` | Static files served and copied into the production build |
| `Dustin_Perry_Resume.pdf` | Source résumé PDF |

Keep dates, role titles, employers, education, and credential links aligned with the résumé source when updating content. The site currently lists the University of Phoenix degree as expected in 2029; the source PDF currently says 2027, so reconcile that discrepancy with the résumé owner before changing either value.

The architecture summaries describe the available project material. They intentionally avoid unsupported benchmark, customer, or deployment claims.

## GitHub Pages

The included Actions workflow runs tests, creates a production build, and deploys `dist/` to GitHub Pages when changes reach `main` or are manually dispatched. In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The Vite base path is configured for `dperry713.github.io/resume/`.

The résumé PDF, favicon, and `.nojekyll` file live in `public/` so they are included in the Pages artifact.
