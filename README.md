# Wainyard Moving & Storage — portfolio demo (Grok Sites)

Static, mobile-first sample website for **Wainyard Moving & Storage**, a *fictional* local moving company and self-storage facility in **Brinley Crossing** (a fictional town). Built as a portfolio demo for [Grok Sites](https://gs-groksites.pages.dev).

This is a classic movers-plus-drive-up-storage-yard concept — not a vault-crate or portable-container product.

Plain HTML/CSS/JS. No build step. **Demo only** — every page is `noindex, nofollow`. A slim banner and footer line state that this is a demo and that the business is fictional.

Live: https://gs-demo-storage.pages.dev  
Cloudflare Pages project: `gs-demo-storage`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-storage

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, moving and storage, process, sample rates, unit teaser, sample testimonial, CTA |
| `moving.html` | Local, long-distance, and packing, with a sample rate table |
| `storage.html` | Drive-up unit size guide, proportional footprints, “what fits,” sample monthly prices |
| `quote.html` | Quote form (move date, from/to, home size, packing, storage). Static; sends nothing |
| `faq.html` | Common questions about moves and storage |
| `contact.html` | Visit the Relay Road yard, sample hours, map placeholder, message form |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, unit-size filter, sample forms, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/` | Generated sample photographs (optimized WebP). Source JPEGs live in `images/src/` and are not deployed |

Preview locally:

```bash
python3 -m http.server 8995
```

Then open http://127.0.0.1:8995/

## How to edit

**Colors and typography.** Change the CSS variables at the top of `styles.css` (`--ink`, `--teal`, `--red`, `--gold`, `--bg`, and the font stacks `--sans` / `--display`). The site uses Syne and IBM Plex Sans from Google Fonts, with Trebuchet MS and system-ui fallbacks.

**Copy.** Edit the HTML files directly. Header, nav, and footer are repeated on every page — if you change a nav label, phone number, or email, update all seven HTML files.

**Quote and contact forms.** `#quote-form` and `#contact-form` are front-end only. In `script.js`, the submit handler prevents the default action and shows a sample confirmation. Nothing is sent. To wire them later, replace that handler with a form service or backend.

**Sample content.** Testimonials are labeled “Sample testimonial.” Prices and hours are marked as samples. Phone `(555) 555-0158`, email `hello@wainyard.example.com`, and 220 Relay Road, Brinley Crossing are placeholders. Photographs are generated imagery for this demo, not a real company’s fleet or yard.

**Photographs.** Replace files in `images/` with real, approved photos (keep the same filenames, or update the `src` attributes). Prefer compressed WebP. Originals can be stored in `images/src/` (gitignored).

**Map.** The Visit page uses a stylized SVG placeholder, not a live map embed. Replace `.map-ph` on `contact.html` with a real map only when a real address is approved.

## Fictional business details

- **Name:** Wainyard Moving & Storage
- **Location:** 220 Relay Road, Brinley Crossing (fictional town)
- **Phone:** (555) 555-0158
- **Email:** hello@wainyard.example.com
- **Palette:** teal ink `#0F2F2C`, paper `#F3F6F4`, teal `#0B7A6E`, signal red `#D61F3A`, gold `#E8B31A`
- **Type:** Syne (headings), IBM Plex Sans (body)

**Photographs on GitHub.** `images/*.webp` and `og-image.jpg` are committed in this repo and deployed to Cloudflare Pages.

## Deploy notes

This repo is static and can be published from the repo root (no output directory). Do not deploy `_preview/` or `images/src/`. A custom 404 should point at `404.html`.

```bash
tmp=$(mktemp -d)
cp *.html *.css *.js favicon.svg og-image.jpg robots.txt "$tmp"
cp -R images "$tmp/images"
rm -rf "$tmp/images/src"
cd "$tmp" && mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-storage --branch main --commit-dirty=true
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment.
