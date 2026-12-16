# Sajad Ali Mohammadi — Personal Portfolio

Multi-page portfolio built from the Dennis Snellenberg reference project supplied in `sjdpluse/res-design`
(loader, Barba page transitions, Locomotive smooth scroll, GSAP ScrollTrigger effects, magnetic buttons, floating work cursor).

## Pages
`/` Home · `/work/` (filters + rows/columns view) · `/about/` · `/contact/` · `/contact/success/` · `/404.html`

## Structure
- `src/data.mjs` — all personal content (name, links, projects, services, credentials)
- Work and project case studies use the MacBook frame sourced from `for me/project thumnails/device-mbp-16-lower-nonotch.png` in `sjdpluse/res-design`.
- `src/layout.mjs` — shared partials (shell, navigation, footers, project lists)
- `src/pages.mjs` — one template per page
- `public/assets/js/site.js` — all interactions
- `public/assets/css/portfolio.css` — overrides on top of the reference stylesheets
- `scripts/build.mjs` — image optimisation (Sharp → WebP) + page generation into `dist/`

## Build
`npm install` then `npm run build`. Cloudflare Pages: build command `npm install --no-audit --no-fund && npm run build`, output directory `dist`.

## Contact form
Without configuration the form opens the visitor's email app. To receive messages directly,
create a free access key at https://web3forms.com and put it in `web3formsKey` in `src/data.mjs`
— the form will then post to Web3Forms and redirect to `/contact/success/`.
