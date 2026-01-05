# TK Design Website (EN + AR)

This package contains a bilingual static website:
- English (root): `/index.html`, `/services.html`, etc.
- Arabic (RTL) under `/ar/`: `/ar/index.html`, etc.

Brand:
- LLC TK Design (IFZA)
- Office: Business Bay, Citadel Tower, Dubai, UAE
- Color palette: black/white base with subtle pastel sage (green) and sand (brown) accents
- Logo included in `/assets/logo.webp` and `/assets/logo.png`

---

## 1) How to open locally (quick test)
Option A (double click):
- Open `index.html` in a browser.

Option B (recommended, local server):
- If you have Python 3:
  - Open Terminal in the folder
  - Run: `python3 -m http.server 8080`
  - Open: http://localhost:8080

---

## 2) Where to edit text
Each page is plain HTML.
- English pages are in the root folder:
  - `index.html`, `services.html`, `projects.html`, `process.html`, `about.html`, `contact.html`
- Arabic pages are mirrored in:
  - `/ar/index.html`, `/ar/services.html`, etc.

Tip: keep structure the same between EN and AR pages.

---

## 3) How to change colors (palette)
Open `style.css` and edit these CSS variables at the top:

- `--bg`, `--surface`, `--text` (black/white base)
- Accent (pastel):
  - `--sage`, `--sage2`  (green)
  - `--sand`, `--sand2`  (brown)

All accent usage is intentionally subtle to keep the premium black/white feel.

---

## 4) How to replace the logo
Replace:
- `/assets/logo.webp` (preferred for web)
- `/assets/logo.png`  (fallback)

Keep the same filenames, or update references in:
- Header/footer `<img src="assets/logo.webp">` (EN)
- Header/footer `<img src="../assets/logo.webp">` (AR)

---

## 5) How to add / replace images (projects, hero, team)
Currently there are placeholder blocks.
Recommended approach:
1) Put your images into `/assets/`, e.g.:
   - `hero.webp`, `villa-01.webp`, `masterplan-01.webp`, `team.webp`
2) Replace placeholder blocks in HTML with `<img>` tags, e.g.:

```html
<img src="assets/hero.webp" alt="Project rendering" style="width:100%;height:320px;object-fit:cover;display:block;">
```

For Arabic pages use `../assets/...`

---

## 6) How to connect the contact form
Right now the form is demo-only (`fakeSubmit()` in `script.js`).

Fast options:
- Formspree: set form `action="https://formspree.io/f/XXXXXXX"` and remove `onsubmit`.
- HubSpot / Zoho: embed their form scripts.

If you have a backend, post the form to your endpoint.

---

## 7) Language switching
- EN pages link to AR pages via `/ar/...`
- AR pages link back to EN via `../...`

This is SEO-friendly and ensures correct RTL rendering.

---

## 8) Deployment (simple)
Static hosting options:
- Netlify: drag-and-drop the folder (or connect Git)
- Vercel / Cloudflare Pages: connect repository
- Any web server: upload all files preserving folders

---

## 9) What to update before publishing
- Replace `info@tkdesign.ae` and `+971 XX XXX XXXX` with real contacts
- Add real project images and project names
- Optional: add Google Maps embed in `contact.html` and `/ar/contact.html`
- Add Privacy Policy page if you run analytics/cookies


---

## 10) Animated background (moving network)
The site includes a subtle animated network background:

- Canvas element: `<canvas id="bgCanvas"></canvas>` (added to all pages)
- Script: `initBackgroundNetwork()` in `script.js`

To disable animation:
- Remove the canvas line from pages, or
- Comment out `initBackgroundNetwork()` call in `script.js`.

The static backdrop image is:
- `/assets/bg.webp` (replace it to change the background image)

