# Natalie Wong — "Stage light" design system

Natalie Wong is a cellist from Edmonton, Alberta. She is in the fourth year of a Bachelor of Music at the University of Ottawa, where she studies with Paul Marleyn. This system powers her professional website. The site is for presenters, conductors, festival juries and people booking events: they should learn quickly who she is, see her play, and get in touch.

**Product surfaces:** one marketing/portfolio website (Landing, Home, Performances, Photos, About, Contact, 404) built as plain static HTML, CSS and JS in `site/`. Content lives in `site/data.json`.

**Sources:** a written brief from the owner (pasted into chat: palette with measured contrast ratios, type choices, identity, page list, component list, effect-hook map, biography facts). There was no codebase, Figma file or existing logo. The photos named in the brief (hero `agassiz-festival-profile.jpg`, 7 portraits and 9 performance photos) have **not been uploaded yet**. Every image slot shows a marked placeholder until the files are added to `site/photos/web/`. Fonts were downloaded from the google/fonts repository (OFL). The brief mentions `assets/fonts/roboto-flex.woff2` in the owner's library. It was not provided, so the full variable TTF is used instead.

## Index

- `styles.css`: entry point (imports only)
- `tokens/`: `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `motion.css`, `base.css`
- `components/components.css`: all component classes (`nw-*`)
- `components/core|navigation|content|media|forms/`: React components (`.jsx` + `.d.ts` + `.prompt.md`) and one card per folder
- `guidelines/`: foundation specimen cards (colours, type, spacing, motion, brand, effect hooks)
- `Design System.html`: the design-system page, with every card on one scrollable page
- `site/`: the website: `index.html` (landing), `home.html`, `performances.html`, `photos.html`, `about.html`, `contact.html`, `404.html`, `site.css`, `site.js`, `data.json`, `assets/`. `site/_src/` holds the site-only layout CSS and notes on regenerating `site.css`.
- `assets/`: `monogram.svg` (+ `-grey`, `-ink`), `favicon.svg`, `favicon-32/48/180/512.png`, `fonts/`, `icons/` (Lucide)
- `thumbnail.html`, `SKILL.md`

## Components

Core: **Button**, **Icon**, **Monogram**, **Wordmark**, **StringDivider**, **DraftMarker**
Navigation: **SiteNav**, **MobileMenu**, **SiteFooter**
Content: **SectionHeader**, **HighlightCard**, **PerformanceRow**, **BioBlock**, **Accordion**
Media: **PhotoFrame**, **VideoCard**, **AudioCard**, **GalleryTile**, **Lightbox**, **PressPhotoTile**
Forms: **TextField**, **Segmented**

Every React component renders the same `nw-*` class markup used by the static site, so the two never drift. The 404 page is a screen (`site/404.html`), not a component.

**Intentional additions** (not in the brief's list): **Icon** wraps the Lucide masks. **DraftMarker** flags unconfirmed facts and placeholders. **PhotoFrame** shows the missing-file placeholder. **Segmented** is used for gallery filters and the bio length. **Accordion** is used for repertoire.

## UI kit

`site/` is the UI kit and the real build, so there is no separate React recreation. The brief asks for static HTML with one `site.css` and one `site.js`. Every page carries a `@dsCard group="Website"` tag.

---

## CONTENT FUNDAMENTALS

- **Voice:** plain and confident, an artist stating facts. Biography in the third person. The Home statement is in the first person ("I grew up playing in Edmonton…"), and is marked as a draft for Natalie to rewrite.
- **No** filler taglines, decorative Latin, invented praise or superlatives ("breathtaking", "virtuoso").
- **No** item counts ("3 videos") and **no** instructions to visitors ("click a photo to enlarge"). Word counts on biographies are allowed because presenters need them.
- **Labels hold real information:** organisation, venue, city, composer, year. Examples: `OTTAWA POPS ORCHESTRA`, `VENUE · OTTAWA, ONTARIO`, `FEB 2027`.
- **Titles** are short and in sentence case: "Earlier performances", "Teachers and mentors", "Press photos". Section numerals are roman (I, II, III).
- **Musical works** go in `<cite>` italics with the composer after a comma: *Cello Concerto in E minor, Op. 85*, Elgar.
- **Buttons** use verbs or destinations: "Booking enquiries", "Add to calendar", "Copy biography", "Send message", "Enter".
- **Unconfirmed facts** (everything in the festival bio) carry a dashed `TO CONFIRM` tag. Placeholders carry `PLACEHOLDER`. Turn all of them off with `"showDraftMarkers": false` in `data.json`.
- No emoji. Canadian spelling where it differs (programme, organisation).

## VISUAL FOUNDATIONS

- **Colour:** dark first. The split is 60% `--stage-black` #141115, 30% `--backdrop-grey` #E4E2E8 (light bands: next performance, earlier performances, biography, press photos, the contact form panel) and 10% `--stage-coral` #EC7A82 / `--champagne` #D9C49C. Coral is only used on dark and `--coral-deep` #A33842 only on grey. The owner is colourblind, so state is never shown by colour alone.
- **Band remapping:** `.band-light` swaps the semantic tokens (`--text`, `--accent`, `--label`, `--rule`…). Elements that are always dark (nav, menu, footer, lightbox, landing, photo frames) declare literal hex values, so a remap never leaks into them.
- **Type:** Instrument Serif for display, with titles in italic and the name in roman + italic. Roboto Flex (variable) for text and UI. Body is 17px/1.65 and never smaller. Labels are 12.5px caps tracked at .22em in champagne (dark) or coral-deep (light).
- **Backgrounds:** flat black and flat grey. There are no gradients, patterns or textures in the interface. Film grain (effect 106) arrives later at very low opacity. Photos carry all the colour.
- **Imagery:** natural colour, with no tints, duotones, overlays or desaturation. Text over a photo sits on a plain black scrim at an edge (bottom of the mobile hero, feature-photo caption bar, press-photo action bar). The monogram and text are never placed over her face.
- **Ornaments:** four parallel 1px lines, 3px apart (the cello's strings), in champagne. They appear in section headers, page heads, footer and the Menu button. A thin spotlight cone (clip-path trapezoid) is used for bullets, the selected-state marker and timeline markers.
- **Corners:** square (0) for cards, photos and panels. Buttons use 2px. Nothing is pill-shaped.
- **Borders:** 1px hairlines in `--rule-dark` carry meaning (inputs, row dividers). A champagne top hairline marks cards. A 2px line means current, next or focused.
- **Shadows:** none. Elevation is the step from black to `--stage-raised` #201B22 plus a hairline.
- **Transparency and blur:** only on the nav (raised at 94% with a 12px backdrop blur) and the lightbox (black at 97%).
- **Layout:** 12-column grid, 1280px max content width, fluid margins (20–72px) and gaps (16–32px), section padding of 72–160px. The nav is fixed at 64px, hides on scroll down and returns on scroll up. Breakpoints are 600, 860 (phone nav and stacked layouts) and 1100.
- **Hover:** underline appears or thickens, arrow icons shift 4px, linked cards lift 3px, gallery images zoom 3% and show a plus marker. Opacity changes are never the only cue.
- **Focus-visible:** 2px solid ring (grey on dark, ink on light) offset 3px.
- **Active/press:** the element drops 1px and gains a 2px inset ring.
- **Current/selected:** bold weight plus a 2px underline or champagne bar, plus a cone marker in the menu and toggles.
- **Error:** a dashed 2px line plus an alert icon and message.
- **Motion:** things come into the light: opacity, brightness and a 12px rise on `--ease-light`. There is no bounce or overshoot. Durations are 180 / 320 / 700 / 1400 ms. `prefers-reduced-motion` sets every duration to 0 and leaves states static. There is no motion toggle and no custom cursor.

## ICONOGRAPHY

- **Lucide** (lucide-static 0.460, ISC licence), copied as SVGs into `assets/icons/`. They render through CSS masks (`.nw-icon.nw-i-<name>`), so they inherit `currentColor` at 18px with a 2px stroke. Set: arrow-right, arrow-up-right, arrow-up, calendar-plus, copy, download, check, x, chevron-left/right, plus, minus, circle-alert, loader-circle, mail, instagram, youtube.
- Icons always come with a text label. No emoji, and no unicode glyphs used as icons (except the "→" in prose labels like "Edmonton → uOttawa").
- **Brand marks:** the NW monogram (`assets/monogram.svg`) is outlined from the Instrument Serif Italic glyph paths. N and W share the meeting stroke at an 18% overlap. The favicon puts the monogram at 56% width, centred on stage black, so a round crop never clips it. No other logo exists.

## Effect hooks (webassets library)

Every slot has `data-fx="<number>-<name>"` and already looks finished without its effect. See `guidelines/brand-fx.html` for the full map: 115 light beams (`.nw-landing__fx`), 106 grain (`body`), 049 title blur-in, 001 reveal, 007 word fill (statement), 008 clip expand (feature photo), 023 timeline (About › Training), 136 curtain (`.nw-ph`, `data-fx-color="#EC7A82"`), 126 masonry FLIP + 130 lightbox (Photos), 153 smart header, 144 overlay menu, 141 view transitions (`<html>`), 088 floating labels + 076 state button (Contact), 082 copy (Biographies), 239 accordion (Repertoire), 025 progress ring (Back to top), 248 empty state (404).

## Placeholders to replace

Email and FormSubmit address (`site.email`, `site.formEndpoint`), social URLs, YouTube id, audio files, all performance dates, photo credits, shoot names and years, repertoire, the Home statement. Photos go in `site/photos/web/` under the file names listed in `data.json`.
