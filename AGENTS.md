# AGENTS.md — Bean Boutique

A static specialty coffee storefront: HTML, CSS, vanilla JS. No build step, no framework, no package manager, no tests.

## Quick start

Open any `.html` file in a browser. That's it.

## Architecture

| Path | Purpose |
|---|---|
| `*.html` (6 files) | Pages: index, coffee-selection, brewing-equipment, shopping-cart, events, offers |
| `css/style.css` | Single stylesheet (~1580 lines) |
| `js/scripts.js` | Single script (~360 lines) — nav, slideshow, modal, search, cart, form validation |
| `images/` | 21 image assets + `image-log.txt` |
| `DESIGN.md` | **Design system authority** — colors, typography, components, do's/don'ts |
| `PRODUCT.md` | Brand/product strategy |

## Conventions that differ from defaults

- **Design system lives in `DESIGN.md`.** Read it before any style/component work. It enforces: terracotta-only accent, Bitter/Inter/JetBrains Mono typography trio, flat-by-default surfaces, no shadows at rest, no ghost buttons, no gradient text/glassmorphism, no numbered section markers.
- **Cart**: `localStorage` key `beanCart`. Items use `{ id, name, price, image, quantity }`. Add-to-cart buttons must have `data-id`, `data-name`, `data-price`, `data-image` attributes.
- **Newsletter modal**: `localStorage` key `beanModalShown`. Appears once after 2s delay on index page.
- **Prices**: GBP (£). `toFixed(2)`.
- **Checkout & subscriptions are placeholders** — clicking shows a notification, no real transaction.

## Post-edit hook

`.codex/hooks.json` runs the `impeccable` skill hook after CSS/JS edits. It audits design compliance — don't suppress it.

## `.gitignore` exclusions

`.agents/`, `.codex/`, `DESIGN.md`, `PRODUCT.md`, `skills-lock.json`, `*.pdf` — excluded from version control. These are tooling/design/docs, not source.
