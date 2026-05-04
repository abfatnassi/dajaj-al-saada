# 🐓 DAJAJ AL-SA'ADA — دجاج السعادة

> **Chicken & Joy** — Free-range poultry & supplies platform for Morocco.
> Trilingual web app (FR / AR / EN) — fully client-side, deployable on GitHub Pages.

![Status](https://img.shields.io/badge/status-v1.0%20web--preview-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![Stack](https://img.shields.io/badge/stack-vanilla%20JS-yellow)

---

## ✨ Features

- 🌍 **Trilingual** — French · Arabic (RTL) · English with one-click switching
- 🛒 **Working cart** — Add/remove, qty controls, persistent via `localStorage`
- 🎨 **Pro design system** — Custom palette derived from the brand logo, Fraunces × Manrope × Tajawal typography
- 📱 **Responsive** — Mobile-first, hero adapts gracefully down to 360px
- ⚡ **Zero dependencies** — Pure HTML/CSS/JS, loads in milliseconds
- 🖼 **Custom SVG illustrations** — No stock photos, no licensing issues
- 🔍 **Filters** — By breed and category
- 🔗 **GitHub Pages ready** — Workflow included, push and you're live

---

## 📁 Project structure

```
dajaj-al-saada/
├── index.html               # Single-page app shell
├── assets/
│   ├── logo.jpeg            # Brand logo (rooster + Arabic name)
│   ├── favicon.svg          # SVG favicon
│   └── reference-mockup.jpeg
├── css/
│   └── style.css            # Full design system + components
├── js/
│   ├── products.js          # Product catalog (prices in MAD)
│   ├── svg-art.js           # Inline SVG illustrations
│   ├── i18n.js              # Translation engine
│   └── app.js               # Cart logic, rendering, events
├── locales/
│   ├── fr.json              # 🇫🇷 French
│   ├── ar.json              # 🇲🇦 Arabic (RTL)
│   └── en.json              # 🇬🇧 English
└── .github/workflows/
    └── deploy.yml           # Auto-deploy to GitHub Pages
```

---

## 🚀 Quick start

### Local preview

No build step needed. Just open `index.html`, **but** because the app fetches JSON locale files, you need a local server:

```bash
# Python (already installed everywhere)
python3 -m http.server 8000

# OR Node
npx serve .
```

Then open <http://localhost:8000>.

### Deploy on GitHub Pages

1. Create a new public repo on GitHub (e.g. `dajaj-al-saada`).
2. Push this folder:

   ```bash
   git init
   git add .
   git commit -m "feat: initial DAJAJ AL-SA'ADA web preview"
   git branch -M main
   git remote add origin https://github.com/<your-user>/dajaj-al-saada.git
   git push -u origin main
   ```

3. In your repo, go to **Settings → Pages → Source → "GitHub Actions"**.
4. The included workflow (`.github/workflows/deploy.yml`) will run automatically and publish your site at:

   ```
   https://<your-user>.github.io/dajaj-al-saada/
   ```

That URL is what you share with your camarade for design discussion.

---

## 🌐 Switching languages

Three buttons in the top-right (FR · عربي · EN). The app automatically:
- Loads the locale JSON
- Switches text direction (RTL for Arabic)
- Swaps font family for Arabic (Tajawal)
- Reformats prices in the right locale

User preference is remembered via `localStorage`.

---

## 🛒 Cart logic

- Click **Add to Cart** on any product → it goes into the basket
- Click the cart icon (top-right) to open the side drawer
- Adjust quantities with `+` / `−`, remove individual items, or clear all
- Subtotal, shipping (free in Marrakesh), and total update live
- Persists across page reloads

The "Checkout" button is currently a stub — it'll be wired to a real backend in v2.

---

## 🎨 Design tokens

The whole palette lives in CSS variables at the top of `css/style.css`:

- `--c-orange-500: #F26A35` — primary accent (from the rooster's body)
- `--c-teal-500: #2A9DB8` — secondary (from the rooster's tail)
- `--c-cream: #FFF8EE` — page background (from the logo card)
- `--c-ink-900: #1B1B1B` — main text
- Fonts: **Fraunces** (display), **Manrope** (body), **Tajawal** (Arabic)

Change them in one place to retheme the whole site.

---

## 🛣 Roadmap

| Phase | Status | Description |
|-------|--------|-------------|
| **v1.0 — Web preview (this)** | ✅ Done | Static site on GitHub Pages, design discussion ready |
| **v1.1 — Backend** | ⏳ Next | Real checkout (Stripe / CMI), order management, admin panel |
| **v1.2 — PWA** | ⏳ | Installable web app, offline catalog, push notifications |
| **v2.0 — App Store / Play Store** | ⏳ | Native wrap (Capacitor or React Native rewrite) |

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

## 🇲🇦 Made in Morocco

Built with care in Marrakesh.
