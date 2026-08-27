# AFROZEH — E-commerce Landing Page

A pixel-faithful, fully responsive landing page inspired by the AFROZEH storefront,
built with **Next.js (App Router)** and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Features

- Rotating top **announcement bar**
- Sticky **header** with slide-in mobile navigation drawer
- Full-bleed **hero** with editorial overlay + scroll indicator
- **Category grid** (Ready to Wear / Lawn / Formals / Bridals)
- Horizontal **product carousel** with snap scrolling + arrow controls
- **ARABELLA** featured-collection split section
- Reusable **product sections** (Bridals, Formals, New In) with wishlist toggles
- **Newsletter** signup + full **footer** (links, socials, payments, WhatsApp button)
- Fully **responsive** (mobile → tablet → desktop) and self-hosted fonts (works offline)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## 📁 Project Structure

```
.
├── app/
│   ├── layout.js          # Root layout, fonts, <html>/<body>, metadata
│   ├── page.js            # Landing page — composes all sections
│   └── globals.css        # Tailwind layers + base styles + utilities
├── components/
│   ├── AnnouncementBar.jsx
│   ├── Header.jsx         # Nav + mobile drawer (client)
│   ├── Hero.jsx
│   ├── CategoryGrid.jsx
│   ├── ProductCarousel.jsx (client)
│   ├── FeatureSection.jsx  # ARABELLA
│   ├── ProductSection.jsx  # Reusable titled grid
│   ├── ProductCard.jsx     # Card + wishlist (client)
│   ├── Newsletter.jsx      # (client)
│   ├── Footer.jsx
│   └── Icons.jsx           # Inline SVG icon set (no icon dependency)
├── data/
│   └── siteData.js        # ALL content: nav, categories, products, footer
├── tailwind.config.js     # Colors, fonts, letter-spacing, animations
├── next.config.js
└── postcss.config.js
```

## 🖼️ Using real product images

All content lives in [`data/siteData.js`](data/siteData.js). Demo images use
`picsum.photos` so the page always renders. To use real photos:

1. Drop image files into `public/images/`.
2. In `data/siteData.js`, replace the `image` values, e.g.
   `image: '/images/gora.jpg'`.

That's the only file you need to edit to swap all imagery, prices and copy.

## 🎨 Customizing

- **Colors / fonts / spacing** → `tailwind.config.js`
- **Reusable button + title styles** → `.btn-ink`, `.section-title` in `app/globals.css`
- **Fonts** are self-hosted via `@fontsource` (Cormorant Garamond + Jost) and
  imported in `app/layout.js` — no network fetch required.

---

> Built for educational/demo purposes. AFROZEH branding belongs to its owners;
> replace the wordmark and imagery before any real use.
