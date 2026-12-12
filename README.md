# Sajad Ali — Personal Portfolio

A cinematic, single-page portfolio for Sajad Ali. The experience opens with a multilingual greeting preloader and a full-viewport studio-video hero, followed by project-led storytelling.

## Run locally

No build step is required. Serve the repository root with any static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

```text
.
├── index.html
├── styles.css
├── main.js
├── favicon.svg
├── assets/
│   └── sajad-studio-poster.webp
└── media/
    └── sajad-studio.mp4
```

## Motion and accessibility

- GSAP + ScrollTrigger power the section reveals when their CDN scripts are available.
- Lenis provides enhanced wheel smoothing; native scrolling remains the fallback.
- Reduced-motion preferences disable non-essential motion and video autoplay.
- The project details use a native accessible `<dialog>` element.
- The custom cursor is only enabled for fine pointers and is disabled for reduced-motion users.

The page is static and has no server-side dependencies. Google Fonts and the animation libraries are loaded from CDNs; the page's core layout and content work without them.

## Deploy

The repository root is a static site. It can be deployed with Cloudflare Pages (root directory `/`, no build command, output directory `/`) or any static hosting provider. Connect the repository to the chosen provider and use its standard static-site settings.

## Updating content

- Update project descriptions in `main.js` under the `projects` object.
- Update links and contact details in `index.html`.
- Replace the portrait files in `assets/` and `media/` while keeping the current filenames, or update the `<video>` poster/source paths.

The hero expects the original silent 800 × 800 studio clip at `media/sajad-studio.mp4` (24 fps, 6 seconds). Keep the original dimensions and visual quality when replacing the existing thumbnail-sized web copy; the filename can remain unchanged.
