# DVLPRS

Static company site for DVLPRS, built with [Astro](https://astro.build).

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server at localhost:4321  |
| `npm run build`   | Build the static site to `./dist/`      |
| `npm run preview` | Preview the production build            |

## Editing content

All copy (services, process steps, founder links, contact email) lives in
`src/data/site.ts`. Theme colours are CSS tokens at the top of
`src/styles/global.css`, with separate light and dark values.

The site follows the visitor's system theme by default. The toggle in the
header overrides it and the choice is saved in `localStorage`.

## Search engines and AI agents

The FAQ, JSON-LD (`src/components/StructuredData.astro`), `/llms.txt`,
`/llms-full.txt`, `/index.md`, `/robots.txt` and `/sitemap.xml` are all
generated from `src/data/site.ts`, so they always match the page. When you
change the content, bump `site.updated` there. `public/og.png`, `logo.png` and
`apple-touch-icon.png` are static images; regenerate them if the branding changes.
