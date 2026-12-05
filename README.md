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
