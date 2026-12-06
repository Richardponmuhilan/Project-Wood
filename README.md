# Yahweh Kitchens & Interiors — Website POC

Independent proof-of-concept website for Yahweh Kitchens & Interiors, Tiruchirappalli.
React + TypeScript + Vite + Tailwind CSS.

```bash
npm install
npm run dev        # local development
npm run typecheck  # tsc --noEmit
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

## Where to plug in real studio details

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, Google Maps embed, Instagram, logo, POC disclaimer | `src/config/siteConfig.ts` |
| All photography (swap Unsplash references for studio photos in `/public/projects/`) | `src/config/mediaAssets.ts` |
| Portfolio entries (currently illustrative concepts — set `isIllustrative: false` for real projects) | `src/data/projects.ts` |
| Service copy | `src/data/services.ts` |
| Principles, process, philosophy copy | `src/data/about.ts` |

- **WhatsApp:** `contact.whatsappNumber` is set to `917373215306`. Clear it to switch every WhatsApp button back to an informational (non-link) state.
- **Logo:** vector wordmarks live in `/public/brand/` (`yahweh-logo-dark.svg` for the ivory header, `yahweh-logo-light.svg` for dark surfaces). Replace them with the studio's master artwork when available; clear `brand.logoSrc` to fall back to the text lockup.
- **Contact form:** currently a POC demo — it validates and previews the enquiry but sends nothing. Connect `onSubmit` in `src/pages/Contact.tsx` to Formspree, an API route or a CRM.

## Deployment

**GitHub Pages (Dev preview):** every push to the `Dev` branch runs
`.github/workflows/deploy-pages.yml`, which builds with `BASE_PATH=/<repo-name>/`,
adds a `404.html` SPA fallback and publishes `dist/` to the `gh-pages` branch.
One-time setup: Settings → Pages → Build and deployment → Source: *Deploy from a branch* →
Branch: `gh-pages` / `(root)`.

**Own domain:** build with the default base (`npm run build`) and have the host rewrite
unknown paths to `/index.html` (e.g. Netlify `_redirects`: `/* /index.html 200`).
