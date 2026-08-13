# Transwest Mongolia — website

A bilingual (Монгол / English), fully responsive marketing site for **Трансвест Монголиа ХХК**,
the exclusive Komatsu distributor in Mongolia.

Built with **React 19 + Vite + Tailwind CSS + React Router**. No backend required — it deploys
as a static site.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

---

## Project structure

```
src/
  main.jsx                  app entry, router + language provider
  App.jsx                   route table and scroll restoration
  index.css                 Tailwind layers, design tokens, component classes
  i18n/
    content.js              ← ALL site copy lives here, as { mn, en } pairs
    LanguageProvider.jsx    language state, persistence, the t() helper
  components/
    Header.jsx              sticky header, mega-menu, mobile drawer, language switch
    Footer.jsx
    PageHero.jsx            dark hero used by every inner page
    CTABand.jsx             shared bottom call-to-action
    MachineArt.jsx          original SVG equipment/service illustrations
    Logo.jsx
    ui.jsx                  Icon, Section, SectionHead, Stat, Reveal, Tag, ArrowLink
  lib/
    format.js               locale-aware date formatting
    usePageMeta.js          per-page <title> and meta description
  pages/                    one file per route
```

---

## Editing content

**Everything the visitor reads is in `src/i18n/content.js`.** Nothing is hard-coded in the
components. Each string is an object:

```js
title: { mn: 'Уул уурхайг хөдөлгөх хүч', en: 'Power that moves Mongolia' }
```

Components render it through `t()`:

```jsx
const { t } = useLang()
<h1>{t(home.hero.title)}</h1>
```

### Common edits

| Task | Where |
| --- | --- |
| Change phone, address, email, hours | `company` object, top of `content.js` |
| Add / rename a nav item | `nav` array (and add a `<Route>` in `App.jsx`) |
| Add an equipment class | push to `equipment.categories` — the listing page, detail page and mega-menu all pick it up automatically |
| Add a news article | push to `news.items` (set `cat` to one of `news.categories`) |
| Add a job posting | push to `careers.openings.list` |
| Add a third language | add a code to `LANGS`, then add that key to each string |

### Illustrations

The site ships with **original line-art SVGs** instead of stock photography, so nothing depends on
an external image host. They live in `src/components/MachineArt.jsx` and inherit `currentColor`,
so a Tailwind text colour class recolours them.

To use real photography instead, drop images in `public/` and replace the `<MachineArt />` calls
with `<img>` — the layouts already reserve the space.

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0A1220` | dark surfaces, body text |
| `brand` | `#1C43BC` (600) | links, accents, deep-blue sections |
| `signal` | `#FFC629` | primary CTA, safety-stripe accents |
| `steel` | grey ramp | borders, muted text, tinted sections |

Type is **Inter** (loaded from Google Fonts, Cyrillic + Latin subsets). Headings are 800-weight
with tight tracking; square corners and hairline rules throughout for an industrial feel.

Reusable classes are defined in `src/index.css`: `.btn-primary`, `.btn-dark`, `.btn-ghost`,
`.eyebrow`, `.stripes`, `.link-arrow`.

---

## Accessibility & responsiveness

- Verified for zero horizontal overflow at 320 / 360 / 390 / 412 / 480 / 640 / 768 / 834 / 900 /
  1024 / 1100 / 1200 / 1280 / 1366 / 1440 / 1536 / 1728 / 1920 px, in both languages.
- Skip-to-content link, visible focus rings, `aria-expanded` on all disclosures, keyboard-closable
  drawer (Esc), semantic landmarks.
- All animation is disabled under `prefers-reduced-motion`.
- Tap targets on mobile are ≥ 44 px.

---

## Deployment

The build output in `dist/` is a static SPA, so the host must rewrite unknown paths to
`index.html`. Config for the two most common hosts is included:

- **Netlify** — `public/_redirects`
- **Vercel** — `vercel.json`

For **Apache**, add to `.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

For **nginx**:

```nginx
location / { try_files $uri $uri/ /index.html; }
```

`public/robots.txt` and `public/sitemap.xml` are included — update the domain in both if the site
is deployed somewhere other than `www.transwest.mn`.

---

## Notes on content

Copy was written from the current transwest.mn site (company profile, service and product lines,
apprenticeship programme, contact details) and expanded where the existing pages were thin.
Items that are **illustrative and should be confirmed before launch**:

- the founding/milestone years in `about.timeline`
- the headline statistics on the home page (`home.stats`)
- the job listings in `careers.openings.list`
- department email addresses in `contact.departments` (only `careers@transwest.mn` is confirmed)
- the news articles other than the 2020 TOP-100 recognition

The contact form is client-side only — it validates and shows a success state, but does not send.
Wire `handleSubmit` in `src/pages/Contact.jsx` to your form endpoint (Formspree, an API route, or
your CRM) before going live.
