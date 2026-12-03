# Natalie Wong, cellist

Static site, no build step. Deploy on Vercel with the framework preset set to **Other** and no build command; the repo root is the site root.

## Pages
`Landing.dc.html` landing (served at `/`, Enter goes to Home) · `Prelude.dc.html` home (`/home`) · `Biography.dc.html` (`/biography`) · `Programme.dc.html` performances (`/performances`; `/concerts` redirects there) · `Photos.dc.html` (`/photos`) · `Contact.dc.html` (`/contact`) · `404.html` (a copy of `404.dc.html` with `<base href="/">`, so it works at any depth).

`Chrome.dc.html` (header, menu, player) and `Footer.dc.html` are shared components pulled into every page. Pages are rendered in the browser by `support.js`, so they need to be served over http (for local preview run `python -m http.server 8766` here) rather than opened as files.

## Editing content
Performances, teachers, photos and bio text live in **`fs-data.js`** (`window.FS_DATA`). `data.json` is a reference copy and is not loaded by the pages.

- **Add a performance:** add an entry to `performances` with a date, time, venue and an optional `photo` from `photos/web/`. Past dates move to "Earlier performances" on their own.
- **Add a photo:** put a web-sized JPEG (about 1600px on the long side) in `photos/web/` and list it in `gallery`.

## Styles and scripts
- `_ds/…` holds the design-system tokens (colours, type, spacing), fonts and components.
- `fs-runtime.js` holds the page effects (reveals, parallax, Ken Burns, photo viewer, scroll cue).
- Logo: `logo.svg` (header), `favicon.svg`, `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png`.

## Before launch
Items marked "To confirm" or "Placeholder" on the site still need Natalie's facts: concert dates and venues, programmes, photo captions and credits, teachers and bio details.
