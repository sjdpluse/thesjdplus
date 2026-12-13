import { site, projects, homeProjects, services, credentials } from "./data.mjs";
import {
  shell, navBar, arrow, hanger, roundBtn, normalBtn, link, socialLinks,
  floatImages, workItems, workTiles, footerBig, footerContact, esc,
} from "./layout.mjs";

const globe = `<div class="digital-ball"><div class="overlay"></div><div class="globe"><div class="globe-wrap"><div class="circle"></div><div class="circle"></div><div class="circle"></div><div class="circle-hor"></div><div class="circle-hor-middle"></div></div></div></div>`;

/* ===================== HOME ===================== */
export function home() {
  const body = `
<header class="section home-header theme-dark" data-scroll-section>
  <div class="overlay personal-image no-select once-in" data-scroll data-scroll-speed="-3" data-scroll-position="top">
    <video class="hero-video" src="/assets/media/sajad-studio.mp4" poster="/assets/images/profile.webp" autoplay muted loop playsinline preload="auto"></video>
  </div>
  <div class="overlay get-height once-in once-in-secondary">
    <div class="hanger">
      <p><span>Based </span><span>in </span><span>Kabul</span></p>
      ${hanger}
      ${globe}
    </div>
  </div>
  ${navBar()}
  <div class="container once-in once-in-secondary">
    <div class="row"><div class="flex-col">
      <div class="header-above-h4" data-scroll data-scroll-speed="1"><div class="arrow big">${arrow}</div></div>
      <h4><span>Software Engineer</span> & Digital Product Builder</h4>
    </div></div>
  </div>
  <div class="big-name">
    <div class="name-h1" data-scroll data-scroll-direction="horizontal" data-scroll-speed="4" data-scroll-position="top">
      <div class="name-wrap"><h1 class="no-select once-in once-in-secondary">${site.name}<span class="spacer">—</span></h1></div>
    </div>
  </div>
  <div class="white-block"></div>
</header>

<section class="section home-intro" data-scroll-section>
  <div class="container medium"><div class="row">
    <div class="flex-col"><h4 class="span-lines animate">I build digital products that turn ambitious ideas into useful, reliable experiences.</h4></div>
    <div class="flex-col">
      <div class="text-wrap fade-in animate"><p>My work sits where engineering, product design and problem-solving meet.</p></div>
      ${roundBtn("/about/", "About me", { attrs: 'data-scroll data-scroll-speed="2"' })}
    </div>
  </div></div>
</section>

<section class="section work-grid large-work-grid" data-scroll-section>
  <div class="container">
    <div class="grid-sub-title"><div class="flex-col"><h5>Recent work</h5></div></div>
    ${workItems(homeProjects)}
  </div>
</section>

${workTiles(homeProjects)}

<section class="section center-grid-btn center-grid-btn-home" data-scroll-section style="padding-bottom: calc(var(--section-padding) - 2.5vw);">
  <div class="container"><div class="grid-after-btn">
    <div class="btn btn-normal"><a href="/work/" class="btn-click magnetic" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">More work<div class="count-nr">${projects.length}</div></span></span></a></div>
  </div></div>
</section>

${footerBig()}`;

  return shell({
    ns: "home", id: "home", path: "/", body, cursor: floatImages(homeProjects),
    title: `${site.name} • Software Engineer & Digital Product Builder`,
  });
}

/* ===================== WORK ===================== */
export function work() {
  const body = `
<header class="section archive-header work-header" data-scroll-section>
  ${navBar()}
  <div class="container"><div class="row"><div class="flex-col">
    <div class="header-above-h4"><div class="arrow big">${arrow}</div></div>
    <h1 class="once-in">Work <span class="count-nr">${projects.length}</span></h1>
  </div></div></div>
</header>

<section class="section work-filters" data-scroll-section>
  <div class="filter-row">
    <div class="toggle-row">
      <div class="btn btn-normal all-btn active"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">All</span></span></div></div>
      <div class="btn btn-normal design-btn not-active"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">Design</span></span></div></div>
      <div class="btn btn-normal development-btn not-active"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">Development</span></span></div></div>
    </div>
    <div class="grid-row">
      <div class="btn btn-normal rows-btn active"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">Rows</span></span></div></div>
      <div class="btn btn-normal columns-btn not-active"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">Columns</span></span></div></div>
    </div>
  </div>
</section>

<section class="section work-grid large-work-grid grid-fade grid-rows-part visible" data-scroll-section>
  <div class="container">
    <div class="grid-sub-title"><div class="flex-col"><h5>All projects</h5></div></div>
    ${workItems(projects)}
  </div>
</section>

${workTiles(projects, "grid-fade grid-columns-part")}

${footerBig()}`;

  return shell({
    ns: "work", id: "work", path: "/work/", body, cursor: floatImages(projects),
    title: "Work", desc: `Selected projects by ${site.name}: products, platforms, brands and teaching.`,
  });
}

/* ===================== ABOUT ===================== */
export function about() {
  const body = `
<header class="section about-header" data-scroll-section>
  ${navBar()}
  <div class="container"><div class="row"><div class="flex-col">
    <h1 class="once-in"><span>Curious mind.</span> <span>Builder’s mindset.</span></h1>
  </div></div></div>
</header>

<section class="section line-globe" data-scroll-section>
  <div class="container"><div class="stripe"></div></div>
  ${globe}
</section>

<section class="section about-image" data-scroll-section>
  <div class="container"><div class="row">
    <div class="flex-col">
      <div class="arrow">${arrow}</div>
      <p>I’m ${site.name}, a software engineer and digital product builder based in Kabul, Afghanistan. I enjoy turning complex problems into clear, usable experiences — across the full stack, from interface and interaction to backend systems, automation and AI-powered workflows.</p>
      <p style="margin-top:1.2em">Beyond building products, I teach technology and help others get hands-on with programming and generative AI. I care about the details, but never lose sight of the bigger picture: making something that genuinely works.</p>
      <p style="margin-top:1.2em;opacity:.55">Independent by mindset. Product-minded by nature.</p>
    </div>
    <div class="flex-col">
      <div class="single-about-image">
        <div class="overlay" data-scroll data-scroll-speed="-1" role="img" aria-label="Portrait of ${site.name}"></div>
        <div class="overlay"></div>
      </div>
    </div>
  </div></div>
</section>

<section class="section about-services" data-scroll-section>
  <div class="container">
    <div class="row"><div class="flex-col" style="width:100%"><h4 class="span-lines animate">What I do, and what I care about while doing it.</h4></div></div>
    <div class="row">
      ${services.map((s) => `<div class="flex-col"><h5>${s.n}</h5><h4>${esc(s.title)}</h4><div class="stripe"></div><p>${esc(s.text)}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section credentials-section" data-scroll-section>
  <div class="container medium">
    <div class="grid-sub-title"><div class="flex-col"><h5>Learning & credentials</h5></div><div class="flex-col"><h5>Always building, always learning</h5></div></div>
    <div class="credentials-grid">
      ${credentials.map((c) => `<article class="credential-card"><div class="credential-image"><img class="lazy" data-src="/assets/images/certificates/${c.img}.webp" alt="${esc(c.alt)}" width="1600" height="1130" decoding="async"></div><div class="credential-meta"><span>${esc(c.meta)}</span><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div></article>`).join("")}
    </div>
  </div>
</section>

${footerBig()}`;

  return shell({
    ns: "about", id: "about", path: "/about/", body,
    title: "About", desc: `About ${site.name} — software engineer, product builder and instructor in Kabul, Afghanistan.`,
  });
}

/* ===================== CONTACT ===================== */
export function contact() {
  const field = (n, id, label, ph, { type = "text", name, area = false, auto = "" } = {}) => `
<div class="form-col"><h5>${n}</h5><label class="label" for="${id}">${label}</label>${
    area
      ? `<textarea class="field" id="${id}" name="${name}" placeholder="${ph}" rows="1" required></textarea>`
      : `<input class="field" id="${id}" name="${name}" type="${type}" placeholder="${ph}" required${auto ? ` autocomplete="${auto}"` : ""}>`
  }</div>`;

  const body = `
<header class="section contact-header theme-dark" data-scroll-section>
  ${navBar()}
  <div class="container">
    <div class="row">
      <div class="flex-col"><h1 class="once-in"><span><img class="profile-picture" src="/assets/images/profile.webp" alt="" width="120" height="120"> Let’s start a</span><span>project together</span></h1></div>
      <div class="flex-col"><div class="arrow once-in">${arrow}</div></div>
    </div>
    <div class="row">
      <div class="flex-col once-in">
        <div class="form">
          <form class="form-container" id="contact-form" novalidate>
            ${field("01", "f-name", "What’s your name?", "Your full name *", { name: "name", auto: "name" })}
            ${field("02", "f-email", "What’s your email?", "you@example.com *", { name: "email", type: "email", auto: "email" })}
            ${field("03", "f-message", "What’s your message about?", "Tell me about your project *", { name: "message", area: true })}
            <input type="text" name="website" class="website-field" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="alert" id="form-alert" hidden><p></p></div>
            <div class="btn btn-round btn-contact-send"><div class="btn-click magnetic" data-strength="100" data-strength-text="50"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner">Send it!</span></span><button type="submit" class="form-btn" aria-label="Send message"></button></div></div>
          </form>
        </div>
      </div>
      <div class="flex-col once-in">
        <h5>Contact details</h5>
        <ul class="links-wrap">
          ${link("mailto:" + site.email, "Email me", { arrow: true })}
          ${link(site.whatsapp, "WhatsApp", { external: true })}
          ${link(site.telegram, "Telegram", { external: true })}
        </ul>
        <h5>Socials</h5>
        <ul class="links-wrap">${socialLinks()}</ul>
      </div>
    </div>
  </div>
</header>

${footerContact()}`;

  return shell({
    ns: "contact", id: "contact", path: "/contact/", body,
    title: "Contact", desc: `Get in touch with ${site.name} — let’s build something great together.`,
  });
}

/* ===================== SUCCESS ===================== */
const messagePage = ({ ns, id, path, title, h1a, h1b, text, btn, robots }) => {
  const body = `
<section class="section full-height error-header theme-dark" data-scroll-section>
  ${navBar()}
  <div class="overlay overlay-video"><video class="overlay hero-video" src="/assets/media/sajad-studio.mp4" poster="/assets/images/profile.webp" autoplay muted loop playsinline preload="auto"></video></div>
  <div class="overlay overlay-dark"></div>
  <div class="container">
    <h1 class="once-in"><span>${h1a}</span><span>${h1b}</span></h1>
    <p class="once-in">${text}</p>
    <div class="stripe"></div>
    <div class="btn-row"><div class="btn btn-round"><a href="/" class="btn-click magnetic" data-strength="100" data-strength-text="50"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner">${btn}</span></span></a></div></div>
  </div>
</section>
${footerContact()}`;
  return shell({ ns, id, path, body, title, robots });
};

export const success = () =>
  messagePage({ ns: "success", id: "success", path: "/contact/success/", title: "Thank you", robots: "noindex",
    h1a: "Thank you,", h1b: "message sent.", text: "Your message is on its way. I read everything personally and will get back to you as soon as I can.", btn: "Back home" });

export const notFound = () =>
  messagePage({ ns: "error", id: "error", path: "/404.html", title: "Page not found", robots: "noindex",
    h1a: "Error 404,", h1b: "page not found.", text: "The page you’re looking for doesn’t exist or has moved.", btn: "Back home" });

export const pages = [
  ["index.html", home],
  ["work/index.html", work],
  ["about/index.html", about],
  ["contact/index.html", contact],
  ["contact/success/index.html", success],
  ["404.html", notFound],
];
