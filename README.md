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
assets/            # logo, favicon, wechat-qr
```

## 1. Replace logo, favicon and QR images
Real logo/favicon files are already in place at `assets/logo.png`, `assets/logo-white.png`,
`assets/favicon.ico`, `assets/apple-touch-icon.png` (copies of the brand kit files also live in
`assets/brand-assets/`). To swap them, just overwrite the files at those exact paths — the
navbar/footer reference them directly, with a text fallback ("AFNAN GLOBAL") if a file is missing
or fails to load.

**WeChat QR:** drop your real QR code image at `assets/wechat-qr.png`. Until it exists, the
contact section shows a placeholder box automatically (no code changes needed).

There is no photo gallery section on the site — it was dropped since there were no real
operations photos to show (placeholder/stock images would have misrepresented the business).
If you'd like to add one later once you have real photos, it can be reintroduced as a new section
following the same pattern as the other sections (Bootstrap grid + `data-i18n` copy).

## 2. Set your Web3Forms access key (contact form)
1. Go to https://web3forms.com and get a free access key (just enter your email, no signup).
2. Open `index.html`, find the contact form (`id="contactForm"`), and replace:
   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY_HERE">
   ```
   with your real key.
3. Prefer Form.io instead? Change the form's `action` attribute to your Form.io endpoint and
   adjust the fetch handler in `js/main.js` (`initContactForm`) if the response shape differs.

Until a real key is set, the form will show the translated error message instead of submitting
(this is intentional — it prevents silent failures).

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

## 5. Deploy to Vercel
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
