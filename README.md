# Afnan Global Imports LLC — Website

A static, multilingual (EN/DE/中文) single-page site. Plain HTML5 + Bootstrap 5 (CDN) + vanilla JS — no build step.

## Project structure
```
index.html
css/style.css      # brand colors, layout, animations
js/i18n.js         # language engine (reads /lang/*.json)
js/main.js         # navbar, scroll-spy, scroll-reveal, contact form
lang/en.json       # English strings
lang/de.json       # German strings
lang/zh.json       # Simplified Chinese strings
assets/
  hero/            # 3 hero slider background photos
  about/           # 3 photos, one per About card
  products/        # product category photos (2 per category where available, for hover crossfade)
  brand/           # logo.png (navy), logo-white.png, logo-mark.png
  icons/           # favicon.ico, favicon-16/32.png, apple-touch-icon.png, icon-512-pwa.png
  contact/         # wechat-qr.png
  brand-assets/    # unused duplicate brand-kit exports kept for reference, not linked by the site
```

## 1. Replace logo, favicon, QR and content images
Real logo/favicon files are in `assets/brand/` and `assets/icons/`. To swap them, overwrite the
files at those exact paths — the navbar/footer reference them directly, with a text fallback
("AFNAN GLOBAL") if a file is missing or fails to load.

**WeChat QR:** the real QR code is in place at `assets/contact/wechat-qr.png` (cropped to remove
the "scan to add me" caption baked into the original export, keeping the full scannable pattern
with its quiet-zone margin intact). Replace this file to update the QR; if it's ever removed, the
contact section falls back to a placeholder box automatically.

**Hero slider / About / Product photos:** each lives in its matching `assets/hero/`, `assets/about/`,
`assets/products/` folder. Filenames are self-descriptive (e.g. `product-electronics-1.jpg`).
Product cards use two images per category where available — the second (`-2`) crossfades in on
hover — so keep both filenames if you replace them, or drop the `product-img-hover` `<img>` in
`index.html` for a category that only has one photo (see "Other Products" for that pattern).

These photos are saved as JPEG (not PNG) — the source exports were flat, photographic PNGs at
2–2.5MB each; converting to JPEG at quality 82 cut total asset weight from ~19MB to ~3.6MB with
no visible quality loss. Keep new replacements as JPEG for the same reason, and reuse the existing
resolution (hero: 1920×1080, about/products: 800×600) rather than uploading much larger originals.

There is no separate photo gallery section on the site — operations photos are woven directly into
the Hero, About and Products sections instead.

## 2. Contact form (Formspree)
The form posts to Formspree at `https://formspree.io/f/xgogwbql` (set as the form's `action` in
`index.html`) — submissions land in the inbox connected to that Formspree form. No access key is
needed in the page itself; the endpoint URL *is* the credential, so treat it the same as you would
an email address (don't reuse it for an unrelated site).

To point the site at a different Formspree form (new project, different inbox, etc.):
1. Create a form at https://formspree.io and copy its endpoint URL.
2. In `index.html`, update the contact `<form>`'s `action` attribute to the new URL.
3. No other changes needed — field names (`_subject`, `_gotcha`, `email`, etc.) are Formspree
   conventions and stay the same.

A few Formspree-specific details baked into the markup:
- `_subject` is a hidden field whose value gets rewritten by `js/main.js` (`initContactForm`)
  right before submit, based on the selected Inquiry Type — so a "Consultation" inquiry arrives
  with a different subject line than a "Request a Quote" one, letting the team triage by subject
  alone without opening every email.
- `_gotcha` is Formspree's conventional honeypot field name — real users never see or fill it
  (hidden via CSS), so any submission with it filled is spam and gets silently dropped, both by
  our own client-side check and by Formspree's server-side filter.
- Formspree auto-detects the field named `email` as the reply-to address — no extra config needed.
- The JS submit handler checks `response.ok && data.ok` (Formspree's success shape) rather than
  the `data.success` shape used by some other form backends — if you ever swap providers again,
  re-check this in `initContactForm`.

Free Formspree plans cap monthly submissions — check the dashboard at formspree.io if the form
ever appears to silently stop delivering.

## 3. Edit translations
All copy lives in `lang/en.json`, `lang/de.json`, `lang/zh.json`. Each HTML element that should
be translated carries `data-i18n="section.key"` (text) or `data-i18n-placeholder="section.key"`
(input placeholders). To change wording, edit the matching key in each JSON file — no HTML edits
needed unless you're adding a new translatable element (in which case add the `data-i18n` attribute
in `index.html` *and* the key in all three JSON files).

Language is auto-detected from the browser on first visit, then remembered via `localStorage`.
Users can switch anytime with the EN | DE | 中文 buttons in the navbar or footer.

## 4. Brand colors
CSS variables are defined at the top of `css/style.css` under `:root` — currently placeholder
hex values (deep navy `#0A2540`, gold `#C9A227`, etc.) with an inline comment. Replace them with
final values from the brand kit; every component references these variables, so the whole site
updates automatically.

## 5. SEO — confirm the domain once deployed
The `<title>` and meta description were tightened to fit within Google's ~60/~160 character
display limits (the originals were being truncated in search results), and an `Organization`
JSON-LD block was added in `<head>` for richer search/Knowledge Graph eligibility. The JSON-LD
`url` and `logo` fields currently assume `https://www.afnanglobalimport.com/` (inferred from the
contact email domain) — update those two fields once the real production domain is confirmed, and
consider adding a `<link rel="canonical">` tag at that point too (skipped for now since guessing
wrong would be worse than omitting it).

## 6. Deploy to Vercel
No build step required — this is a static site.

**Via CLI:**
```bash
npm i -g vercel   # if not already installed
cd afnan-global
vercel            # follow prompts, choose "Other" framework preset
vercel --prod     # promote to production
```

**Via dashboard:** push this folder to a GitHub repo, then import it at vercel.com/new. Framework
preset: "Other". No build command, no output directory override needed (root is served as-is).

The same folder deploys just as easily to Netlify (drag-and-drop the folder, or `netlify deploy`)
or any cPanel/static host — just upload the contents of this directory to the web root.
