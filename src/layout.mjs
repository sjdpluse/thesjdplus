import { site, description, greetings, projects } from "./data.mjs";
import { arrow, hanger } from "./svg.mjs";

export { arrow, hanger };
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const pageNames = { home: "Home", work: "Work", about: "About", contact: "Contact", success: "Thanks", error: "Error" };

/* ---------- buttons ---------- */
export const magnet = (s = 20, t = 10) => `data-strength="${s}" data-strength-text="${t}"`;

export const link = (href, label, { external = false, arrow = external, s = 20, t = 10 } = {}) => `
<li class="btn btn-link${arrow ? " btn-link-external" : ""}"><a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn-click magnetic" ${magnet(s, t)}><span class="btn-text"><span class="btn-text-inner">${label}</span></span></a></li>`;

export const roundBtn = (href, label, { extra = "", attrs = "", s = 100, t = 50, external = false } = {}) => `
<div class="btn btn-round"${attrs ? " " + attrs : ""}><a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn-click magnetic ${extra}" ${magnet(s, t)}><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner">${label}</span></span></a></div>`;

export const normalBtn = (href, label, { external = false } = {}) => `
<div class="btn btn-normal"><a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn-click magnetic" ${magnet(25, 15)}><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">${label}</span></span></a></div>`;

const socials = [
  ["Instagram", site.instagram],
  ["LinkedIn", site.linkedin],
  ["GitHub", site.github],
  ["Telegram", site.telegram],
];
export const socialLinks = (s = 20, t = 10) => socials.map(([l, h]) => link(h, l, { external: true, s, t })).join("");

/* ---------- loader ---------- */
const loader = (ns) => `
<div class="loading-container" aria-hidden="true"><div class="loading-screen">
<div class="rounded-div-wrap top"><div class="rounded-div"></div></div>
<div class="loading-words">${loadingWords(ns)}</div>
<div class="rounded-div-wrap bottom"><div class="rounded-div"></div></div>
</div></div>`;

export const loadingWords = (ns) => {
  const g = greetings.map((w, i) => `<h2 class="home-active${i === 0 ? " home-active-first" : ""}">${w}<div class="dot"></div></h2>`).join("");
  return `${g}<h2 class="home-active-last">${site.first}<div class="dot"></div></h2><h2 class="active">${pageNames[ns]}<div class="dot"></div></h2>`;
};

/* ---------- navigation ---------- */
const mainLinks = [
  ["home", "/", "Home"],
  ["work", "/work/", "Work"],
  ["about", "/about/", "About"],
  ["contact", "/contact/", "Contact"],
];

const hamburger = () => `
<div class="btn btn-hamburger"><div class="btn-click magnetic" data-strength="50" data-strength-text="25"><div class="btn-fill"></div><div class="btn-text"><div class="btn-bars"></div><span class="btn-text-inner">Menu</span></div></div></div>`;

const fixedNav = (ns) => `
<div class="overlay fixed-nav-back"></div>
<div class="fixed-nav theme-dark">
<div class="fixed-nav-rounded-div"><div class="rounded-div-wrap"><div class="rounded-div"></div></div></div>
<div class="fixed-nav-inner">
<div class="row nav-row"><h5>Navigation</h5><div class="stripe"></div><ul class="links-wrap">
${mainLinks.map(([k, h, l]) => `<li class="btn btn-link${k === ns ? " active" : ""}"><a href="${h}" class="btn-click magnetic" data-strength="24" data-strength-text="12"><span class="btn-text"><span class="btn-text-inner">${l}</span></span></a></li>`).join("")}
</ul></div>
<div class="row social-row"><div class="stripe"></div><div class="socials"><h5>Socials</h5><ul>${socialLinks()}</ul></div></div>
</div></div>`;

export const navBar = () => `
<div class="nav-bar">
<div class="credits-top"><div class="btn btn-link btn-left-top"><a href="/" class="btn-click magnetic" data-strength="20" data-strength-text="10"><span class="btn-text"><div class="credit"><span>©</span></div><div class="cbd"><span class="code-by">Portfolio of </span><span class="dennis"><span class="dennis-span">${site.first}</span> <span class="snellenberg">${site.rest}</span></span></div></span></a></div></div>
<ul class="links-wrap">
<li class="btn btn-link"><a href="/work/" class="btn-click magnetic" data-strength="20" data-strength-text="10"><span class="btn-text"><span class="btn-text-inner">Work</span></span></a></li>
<li class="btn btn-link"><a href="/about/" class="btn-click magnetic" data-strength="20" data-strength-text="10"><span class="btn-text"><span class="btn-text-inner">About</span></span></a></li>
<li class="btn btn-link"><a href="/contact/" class="btn-click magnetic" data-strength="20" data-strength-text="10"><span class="btn-text"><span class="btn-text-inner">Contact</span></span></a></li>
<li class="btn btn-link btn-menu"><div class="btn-click magnetic" data-strength="20" data-strength-text="10"><div class="btn-text"><span class="btn-text-inner">Menu</span></div></div></li>
</ul></div>`;

/* ---------- work lists ---------- */
const projLink = (p) => (p.internal ? `href="${p.href}"` : `href="${esc(p.href)}" target="_blank" rel="noopener noreferrer"`);

export const floatImages = (list) => `
<div class="mouse-pos-list-image no-select" aria-hidden="true"><div class="mouse-pos-list-image-bounce overlay"><div class="float-image-wrap">
${list.map((p) => `<li class="mouse-pos-list-image-inner ${p.cats} visible"><div class="overlay overlay-image lazy" style="background-color:#1c1d20;background-position:center center;background-repeat:no-repeat;background-size:cover;" data-bg="/assets/images/projects/${p.slug}.webp"></div></li>`).join("")}
</div></div></div>
<div class="mouse-pos-list-btn no-select" aria-hidden="true"></div>
<div class="mouse-pos-list-span no-select" aria-hidden="true"><p>View</p></div>`;

export const workItems = (list) => `
<ul class="work-items mouse-pos-list-image-wrap">
${list.map((p) => `<li class="${p.cats} visible"><div class="stripe animate"></div><a ${projLink(p)} class="row"><div class="flex-col"><h4><span>${esc(p.title)}</span></h4></div><div class="flex-col animate"><p>${esc(p.tag)}</p></div></a></li>`).join("")}
<div class="stripe last animate"></div>
</ul>`;

export const workTiles = (list, cls = "work-tiles-home") => `
<section class="section work-tiles ${cls}" data-scroll-section><div class="container"><ul>
${list.map((p) => `<li class="${p.cats} visible"><div class="single-tile-wrap"><a ${projLink(p)} class="row"><div class="flex-col"><div class="tile-image"><div class="overlay overlay-image lazy" style="background-color:#1c1d20;background-position:center center;background-repeat:no-repeat;background-size:cover;" data-bg="/assets/images/projects/${p.slug}.webp" role="img" aria-label="${esc(p.title)} preview"></div></div></div><div class="flex-col"><h4><span>${esc(p.title)}</span></h4><div class="stripe"></div></div><div class="flex-col"><p>${esc(p.role)}</p></div><div class="flex-col"><p>${esc(p.tag)}</p></div></a></div></li>`).join("")}
</ul></div></section>`;

/* ---------- footers ---------- */
export const footerBig = () => `
<div class="footer-rounded-div" data-scroll-section><div class="rounded-div-wrap"><div class="rounded-div"></div></div></div>
<div class="footer-wrap footer-footer-wrap theme-dark" data-scroll-section>
<footer class="section footer" data-scroll data-scroll-speed="-4" data-scroll-position="bottom">
<div class="container medium">
<div class="row"><div class="flex-col"><div class="arrow">${arrow}</div><h2><span><img class="profile-picture" src="/assets/images/profile.webp" alt="" width="120" height="120" loading="lazy" decoding="async"> Let’s make </span><span>something great</span></h2></div></div>
<div class="row"><div class="flex-col"><div class="stripe"></div><div class="btn-fixed">${roundBtn("/contact/", "Get in touch", { attrs: 'data-scroll data-scroll-speed="-1" data-scroll-direction="horizontal" data-scroll-position="bottom" data-scroll-offset="-50%, 0"' })}</div></div></div>
<div class="row contact-links"><div class="flex-col">
${normalBtn("mailto:" + site.email, site.email)}
${normalBtn(site.whatsapp, "WhatsApp · " + site.whatsappLabel, { external: true })}
${normalBtn(site.telegram, "Telegram · " + site.telegramLabel, { external: true })}
</div></div>
</div>
${bottomFooter()}
</footer>
<div class="overlay overlay-gradient"></div>
</div>`;

const bottomFooter = () => `
<div class="container no-padding"><div class="row bottom-footer">
<div class="flex-col"><div class="credits"><h5>Version</h5><p><span class="js-year">2026</span> © Edition</p></div><div class="time"><h5>Local time</h5><p><span id="timeSpan">--:-- --</span></p></div></div>
<div class="flex-col"><div class="socials"><h5>Socials</h5><ul>${socialLinks()}</ul><div class="stripe"></div></div></div>
</div></div>`;

// Compact dark footer used by the contact / success / 404 pages
export const footerContact = () => `
<div class="footer-wrap theme-dark" data-scroll-section>
<footer class="section footer footer-contact theme-dark">${bottomFooter()}</footer>
</div>`;

/* ---------- page shell ---------- */
export function shell({ ns, id, title, desc = description, path, body, cursor = false, robots = "" }) {
  const url = site.url + path;
  const fullTitle = ns === "home" ? title : `${title} • ${site.name}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#1c1d20">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${site.url}/assets/images/profile.webp"><meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image"><meta name="google" content="notranslate">${robots ? `\n<meta name="robots" content="${robots}">` : ""}
<link rel="canonical" href="${url}"><link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preload" as="font" href="/assets/fonts/NeueMontreal-Regular.otf" type="font/otf" crossorigin>
<link href="/assets/css/normalize.css" rel="stylesheet"><link href="/assets/css/locomotive-scroll.css" rel="stylesheet">
<link href="/assets/css/styleguide.css" rel="stylesheet"><link href="/assets/css/components.css" rel="stylesheet">
<link href="/assets/css/style-new.css" rel="stylesheet"><link href="/assets/css/portfolio.css" rel="stylesheet">
</head>
<body data-barba="wrapper">
<div class="no-scroll-overlay"></div>
${loader(ns)}
<main class="main" id="${id}" data-barba="container" data-barba-namespace="${ns}">
${cursor ? cursor : ""}
${hamburger()}
${fixedNav(ns)}
<div class="main-wrap" data-scroll-container>
${body}
</div>
</main>
<script src="/assets/js/vendor/jquery.min.js"></script>
<script src="/assets/js/vendor/js.cookie.min.js"></script>
<script src="/assets/js/vendor/gsap.min.js"></script>
<script src="/assets/js/vendor/ScrollTrigger.min.js"></script>
<script src="/assets/js/vendor/barba.min.js"></script>
<script src="/assets/js/vendor/lazyload.min.js"></script>
<script src="/assets/js/vendor/locomotive-scroll.min.js"></script>
<script>window.SITE=${JSON.stringify({ timeZone: site.timeZone, email: site.email, web3formsKey: site.web3formsKey })};</script>
<script defer src="/assets/js/site.js"></script>
</body>
</html>
`;
}
