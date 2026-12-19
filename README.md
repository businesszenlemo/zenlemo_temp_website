# Zenlemo website

Static marketing site for Zenlemo, built with **Gatsby 5**. Frontend only: there
is no backend, no database and no server-side code. `gatsby build` produces a
folder of plain HTML, CSS and JS that can be dropped on any static host.

45 routes: home, services, pricing, contact, five service pages, a blog index
and 35 blog articles.

## Requirements

- Node.js 18 or newer (developed on Node 25)
- npm

## Getting started

```bash
npm install
npm run develop     # http://localhost:8000
```

| Script            | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `npm run develop` | Dev server with hot reload at `http://localhost:8000`     |
| `npm run build`   | Production build into `public/`                           |
| `npm run serve`   | Serves the built `public/` at `http://localhost:9000`     |
| `npm run clean`   | Clears the `.cache/` and `public/` folders                |

## How pages are built

The design was handed over as a single HTML file with a hash router. Each of
its routes is stored here as one JSON file in `src/data/pages/`:

```json
{ "route": "pricing", "path": "/pricing/", "title": "...", "html": "..." }
```

`gatsby-node.js` reads that folder and builds one page per file through
`src/templates/Page.js`, which injects the markup and wraps it in the shared
chrome. **Adding a route means adding a JSON file** - no other change needed.
Blog articles flatten their slash, so `blog/qr-menu-for-restaurants` is stored
as `blog--qr-menu-for-restaurants.json`.

## Editing the site

**Contact details** - `gatsby-config.js`, under `siteMetadata`. These feed the
document head; the address shown in the header, footer and contact page lives
in `src/components/Header.js`, `Footer.js` and the contact page's JSON.

**Copy** - the relevant file in `src/data/pages/`. The `html` field is the page
body, so wording can be changed there directly.

**Styling** - `src/styles/global.css` is lifted from the design reference
as-is. Put local corrections in **`src/styles/overrides.css`** instead, which
loads after it; anything added to `global.css` would be lost if that file is
regenerated from the reference. The palette is the `:root` block at the top of
`global.css` (`--paper`, `--ink`, `--teal`, `--peach`, `--yellow`, ...).

**Images** - `static/images/`, copied to the site root verbatim and referenced
as `/images/<name>.webp`.

## Project structure

```
gatsby-node.js     Builds one page per JSON file in src/data/pages
src/
  components/      Layout, Header, Footer, Seo
  data/pages/      One JSON file per route: path, title and page markup
  hooks/           useZenMotion (animation and interaction, ported from the
                   reference), useEnquiryForm (Netlify Forms), useSiteMetadata
  pages/           404.js only; every other route comes from gatsby-node.js
  styles/          global.css (lifted from the reference) + overrides.css
  templates/       Page.js, the template every route is built with
static/            Copied verbatim to the site root: favicon.png, images/
```

## How the enquiry form works

The contact page's form posts to **Netlify Forms**. It carries `data-netlify`,
a `form-name` hidden input and a honeypot, so Netlify registers the form at
deploy time and records submissions under the name `enquiry`. The POST itself
is in `src/hooks/useEnquiryForm.js`.

Submissions appear in the Netlify dashboard under **Forms**. Nothing is stored
by the site itself.

Links such as "Choose this plan" pass `?plan=` and `?message=` to
`/contact/`, which pre-fills the matching fields.

## Deploying

`npm run build` writes everything to `public/`. Upload that folder to any static
host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or plain shared hosting).
No Node runtime is needed in production.

Pushing to `main` triggers a Netlify deploy, which spends build credits, so
batch changes rather than pushing one at a time.

## A note on dependencies

`ajv` is pinned as a devDependency purely to settle a version clash in Gatsby's
build toolchain: `ajv-keywords@5` needs ajv 8, while the `eslint@7` bundled
deeper in the tree pulls in ajv 6. Declaring ajv 8 at the root keeps both happy.
Removing it will break `gatsby build`.
