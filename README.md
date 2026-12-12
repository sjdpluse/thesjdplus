# Sajad Mohammadi — Personal Portfolio

Static portfolio inspired by the Dennis Snellenberg source project supplied in `sjdpluse/res-design`.

- Cloudflare Pages
- GSAP, ScrollTrigger and Locomotive Scroll
- Build-time PNG → WebP compression with Sharp, using quality/size fallbacks inspired by the Pakat photo pipeline
- Original studio MP4 is copied byte-for-byte, without transcoding

## Build
`npm install` then `npm run build`.

Cloudflare Pages settings: build command `npm install --no-audit --no-fund && npm run build`, output directory `dist`, root directory `/`.

Images are downloaded from the `for me` folder in `sjdpluse/res-design` during the build and emitted as optimized WebP assets. The video is kept in its original MP4 format.
