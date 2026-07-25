# CrateFlow

Marketing site for CrateFlow — multi-channel inventory and warehouse
management for D2C and retail brands. Fictional product, built to show a
production-grade marketing site: no page builder, no framework, just
Node.js assembling static HTML at build time.

## Structure

```
src/content/   plain data — copy, prices, FAQ, nav links. Nothing but data.
src/partials/  the shared shell (layout, header, footer) every page uses.
src/pages/     wires content + partials together into full HTML per page.
build.js       renders every page, writes static HTML into /dist.
dist/          the deployable output. Plain HTML/CSS/JS, no runtime deps.
```

Content and layout are deliberately kept apart. Editing copy means opening
one file in `src/content/` — no HTML, no risk of breaking a component.
Adding a page means adding a content file, a page file, and one line in
`build.js`; the shared header, footer, and nav pick it up automatically.

## Build

```
node build.js
```

No install step — zero dependencies, just Node's built-in `fs`/`path`.

## Notes on the build

- Semantic HTML throughout: one `h1` per page, no skipped heading levels,
  proper landmark regions.
- Keyboard accessibility: skip-to-content link, visible focus states,
  mobile nav closes on Escape and returns focus to the toggle.
- JSON-LD on every page — Organization + SoftwareApplication on home,
  Service on product, FAQPage on pricing, Organization/ContactPoint on
  contact.
- Unique meta description, canonical URL, and OG/Twitter tags per page.
- No web fonts, no raster images, no JS framework — the performance
  strategy here is mostly "there isn't much to be slow."

## Deploy

```
on vercel
```

Or connect the repo to Vercel directly with root directory set to `dist`.

Update the `domain` value in `src/content/site.js` to the real deployed
URL after the first deploy, then rebuild — canonical and OG tags read
from that value.

## Assumptions

CrateFlow, its pricing, and its stats are invented for this project. The
contact form posts via `mailto:` rather than a backend, since there's no
server here — a real deployment would point it at a form endpoint.
