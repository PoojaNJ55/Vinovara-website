# Vinovara — Website

A Next.js 14 project. The homepage lives in `components/VinovaraHome.jsx`
and is rendered by `app/page.jsx`.

## Structure
```
vinovara/
├─ app/
│  ├─ layout.jsx      (site-wide wrapper + SEO metadata)
│  ├─ page.jsx         (renders the homepage)
│  └─ globals.css      (Tailwind)
├─ components/
│  └─ VinovaraHome.jsx (the homepage — hero, story, product, etc.)
├─ package.json
├─ tailwind.config.js
└─ postcss.config.js
```

## Deploying
This project is built to be uploaded to GitHub and deployed on Vercel —
no local installation required. See the step-by-step guide provided
alongside this file.

## Adding more pages later
Each new page (About, Shop, FAQs, etc.) becomes a new folder under `app/`,
e.g. `app/about/page.jsx`, and will automatically be reachable at
`vinovara.in/about`.
