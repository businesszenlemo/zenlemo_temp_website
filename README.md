# Zenlemo website

Static marketing site for Zenlemo, built with **Gatsby 5**. Frontend only: there
is no backend, no database and no server-side code. `gatsby build` produces a
folder of plain HTML, CSS and JS that can be dropped on any static host.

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

## Editing the site

**Contact details** - `gatsby-config.js`, under `siteMetadata`:

```js
whatsapp: "910000000000",   // country code + number, digits only
email: "hello@example.com",
```

These drive the floating WhatsApp button, the "Chat on WhatsApp" links and both
enquiry-form submit buttons.

**All copy and imagery** - `src/data/content.js`. Headings, service lists,
packages, FAQs, gallery items and form options are plain arrays and objects, so
wording can be changed without touching any component.

**Styling** - `src/styles/global.css`. The palette lives in the `:root` block at
the top:

| Variable | Colour    | Used for              |
| -------- | --------- | --------------------- |
| `--o`    | `#F5F2ED` | page background       |
| `--t`    | `#82B4AA` | teal accents          |
| `--c`    | `#1A1A1A` | text and buttons      |
| `--p`    | `#F6B89E` | peach accents         |
| `--y`    | `#FFD166` | yellow highlights     |

## Project structure

```
src/
  components/    One component per page section, plus small shared pieces
  context/       Shares the enquiry form's service checkboxes with the page
  data/          All site copy and image URLs
  hooks/         useSiteMetadata - reads contact details from gatsby-config
  images/        Logo (imported, so webpack fingerprints it)
  pages/         index.js (the whole site) and 404.js
  styles/        global.css
static/          Files copied verbatim to the site root, e.g. favicon.png
```

## How the enquiry form works

With no backend, the form composes the enquiry in the browser and hands it over:

- **Send by email** opens the visitor's mail client with a pre-filled `mailto:`
- **Send on WhatsApp** opens `wa.me` with the enquiry as the message text

Nothing is stored or transmitted by the site itself. The "Choose <package>"
buttons tick the matching service checkbox before the page jumps to the form.

## Photography

Section imagery is loaded from Unsplash by URL. Any image that fails to load
falls back to a flat teal block, so the layout never breaks. Swap the photo IDs
in `src/data/content.js` for real client photography before launch.

## Deploying

`npm run build` writes everything to `public/`. Upload that folder to any static
host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or plain shared hosting).
No Node runtime is needed in production.

## A note on dependencies

`ajv` is pinned as a devDependency purely to settle a version clash in Gatsby's
build toolchain: `ajv-keywords@5` needs ajv 8, while the `eslint@7` bundled
deeper in the tree pulls in ajv 6. Declaring ajv 8 at the root keeps both happy.
Removing it will break `gatsby build`.
