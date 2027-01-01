import { site, projects, homeProjects, services, credentials } from "./data.mjs";
import {
  shell, navBar, arrow, hanger, poster, roundBtn, normalBtn, link, socialLinks,
  floatImages, workItems, workItemsFull, workTiles, projectDevice, footerBig, footerContact, footerCase, esc,
} from "./layout.mjs";

const globe = `<div class="digital-ball"><div class="overlay"></div><div class="globe"><div class="globe-wrap"><div class="circle"></div><div class="circle"></div><div class="circle"></div><div class="circle-hor"></div><div class="circle-hor-middle"></div></div></div></div>`;

const bg = (slug) => `style="background-position:center center;background-repeat:no-repeat;background-size:cover;" data-bg="/assets/images/projects/${slug}.webp"`;
const nextCaseCursor = () => `
<div class="mouse-pos-list-btn no-select" aria-hidden="true"></div>
<div class="mouse-pos-list-span no-select" aria-hidden="true"><p>Next case</p></div>`;
const imgTile = (slug) => `<div class="flex-col"><div class="horizontal-single-item"><div class="overlay lazy" ${bg(slug)}></div></div></div>`;
const vidTile = () => `<div class="flex-col"><div class="horizontal-single-item"><div class="overlay playpauze"><video class="overlay lazy" data-src="/assets/media/sajad-studio.mp4" poster="${poster}" loop muted playsinline></video></div></div></div>`;

/* ===================== HOME ===================== */
export function home() {
  const body = `
<header class="section home-header theme-dark" data-scroll-section>
  <div class="overlay personal-image no-select once-in" data-scroll data-scroll-speed="-3" data-scroll-position="top">
    <video class="hero-video" src="/assets/media/sajad-studio.mp4" poster="${poster}" autoplay muted loop playsinline preload="auto"></video>
  </div>
  <div class="overlay get-height once-in once-in-secondary">
    <div class="hanger">
      <p><span>Project </span><span>Leadership & </span><span>Engineering</span></p>
      ${hanger}
      ${globe}
    </div>
  </div>
  ${navBar()}
  <div class="container once-in once-in-secondary">
    <div class="row"><div class="flex-col">
      <div class="header-above-h4" data-scroll data-scroll-speed="1"><div class="arrow big">${arrow}</div></div>
      <h4><span>Technical Project Manager</span></h4>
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
    <div class="flex-col"><h4 class="span-lines animate">I turn business needs into well-managed projects and practical digital systems.</h4></div>
    <div class="flex-col">
      <div class="text-wrap fade-in animate"><p>I combine project leadership, operational experience and hands-on software development to plan, coordinate and deliver digital solutions that solve real business problems.</p></div>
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

<section class="section horizontal-items" data-scroll-section>
  <div class="container">
    <div class="row row-1" data-scroll data-scroll-speed="-1" data-scroll-direction="horizontal">
      ${imgTile("pakat")}${vidTile()}${imgTile("saraf")}${imgTile("vic")}
    </div>
    <div class="row row-2" data-scroll data-scroll-speed="1" data-scroll-direction="horizontal">
      ${imgTile("fsa")}${imgTile("rava")}${vidTile()}${imgTile("savor")}
    </div>
  </div>
</section>

${footerBig()}`;

  return shell({
    ns: "home", id: "home", path: "/", body, cursor: floatImages(homeProjects),
    title: `${site.name} • Project Manager & Software Developer`,
  });
}

/* ===================== WORK ===================== */
export function work() {
  const btn = (cls, label, active) =>
    `<div class="btn btn-normal ${cls} ${active ? "active" : "not-active"}"><div class="btn-click magnetic" role="button" tabindex="0" data-strength="25" data-strength-text="15"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner change">${label}</span></span></div></div>`;
  const count = (category) => projects.filter((p) => p.cats.split(/\s+/).includes(category)).length;

  const body = `
<header class="section archive-header work-header" data-scroll-section>
  ${navBar()}
  <div class="container">
    <div class="row">
      <div class="flex-col">
        <div class="work-header-layout">
          <div class="work-header-main">
            <p class="work-eyebrow once-in">Portfolio / Selected projects</p>
            <h1 class="once-in"><span>Creating next level</span><span>digital products</span></h1>
          </div>
          <div class="work-header-aside once-in">
            <p class="work-header-intro">Independent products, business transformation and technical leadership — presented separately so the role and contribution behind each can be understood.</p>
            <p class="work-project-count"><strong>${String(projects.length).padStart(2, "0")}</strong><span>Selected projects<br>Based in Kabul, Afghanistan</span></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>

<section class="section work-filters" data-scroll-section>
  <div class="filter-row">
    <div class="toggle-row" role="group" aria-label="Filter projects">
      ${btn("all-btn", `All <span class="filter-count">${projects.length}</span>`, true)}
      ${btn("management-btn", `Management <span class="filter-count">${count("management")}</span>`)}
      ${btn("development-btn", `Development <span class="filter-count">${count("development")}</span>`)}
      ${btn("design-btn", `Design <span class="filter-count">${count("design")}</span>`)}
      ${btn("education-btn", `Education <span class="filter-count">${count("education")}</span>`)}
    </div>
  </div>
</section>

<section class="section work-grid work-archive-grid" data-scroll-section>
  <div class="container">
    <div class="grid-sub-title">
      <div class="flex-col"><h5>Project</h5></div>
      <div class="flex-col"><h5>Role</h5></div>
      <div class="flex-col"><h5>Services</h5></div>
      <div class="flex-col"><h5>Platform</h5></div>
    </div>
    <div class="portfolio-group"><p class="work-eyebrow">01 / Independent projects</p><h3>Products I initiated and built</h3>${workItemsFull(projects.filter((p) => ["saraf", "pakat"].includes(p.slug)))}</div>
    <div class="portfolio-group"><p class="work-eyebrow">02 / Professional experience</p><h3>Business operations & digital transformation</h3>${workItemsFull(projects.filter((p) => ["muslimy", "belal", "savor"].includes(p.slug)))}</div>
    <div class="portfolio-group"><p class="work-eyebrow">03 / Technical education & leadership</p><h3>Teaching, department management & mentorship</h3>${workItemsFull(projects.filter((p) => ["fsa", "sepedaar"].includes(p.slug)))}</div>
    <div class="portfolio-group"><p class="work-eyebrow">Additional work</p>${workItemsFull(projects.filter((p) => ["vic", "rava"].includes(p.slug)))}</div>
  </div>
</section>

${footerBig()}`;

  return shell({
    ns: "work", id: "work", path: "/work/", body, cursor: floatImages(projects, { workCovers: true }),
    title: "Work", desc: `Selected work by ${site.name}: independent digital products, business transformation and technical education.`,
  });
}

/* ===================== PROJECT PAGE ===================== */
export function caseStudy(p, i) {
  const next = projects[(i + 1) % projects.length];
  const links = p.links ?? [];
  const main = links[0] ?? null;
  const linkItems = links.map((l) => link(l.href, esc(l.label), { external: !l.internal, arrow: true })).join("");
  const linksColumn = links.length
    ? `<div class="flex-col"><h5>Links</h5><div class="stripe"></div><ul class="links-wrap">${linkItems}</ul></div>`
    : "";

  const body = `
<div class="case-top-wrap theme-dark" data-scroll-section>
  <header class="section case-header theme-dark">
    ${navBar()}
    <div class="container"><div class="row"><div class="flex-col">
      <h1 class="once-in">${esc(p.title)}</h1>
      <p class="once-in">${esc(p.role)}</p>
    </div></div></div>
  </header>
</div>

<section class="section case-intro" data-scroll-section>
  <div class="container"><div class="row">
    <div class="flex-col"><h5>Role</h5><div class="stripe"></div><p>${esc(p.role)}</p></div>
    <div class="flex-col"><h5>Focus / Platform</h5><div class="stripe"></div><p>${esc(p.tag)} · ${esc(p.platform)}</p></div>
    ${linksColumn}
  </div></div>
</section>

<section class="section case-intro-image project-device-stage block-padding-bottom" data-scroll-section>
  <div class="container">
    <div class="case-visual-label"><h5>Project preview</h5><div class="stripe"></div></div>
    ${projectDevice(p, "case")}
    ${main ? `<div class="btn-wrap">${roundBtn(main.href, esc(main.label), { external: !main.internal, s: 100, t: 50 })}</div>` : ""}
  </div>
</section>

<section class="section home-intro case-text" data-scroll-section>
  <div class="container medium"><div class="row">
    <div class="flex-col"><h4 class="span-lines animate">${esc(p.lead)}</h4></div>
    <div class="flex-col">
      <div class="text-wrap fade-in animate">${p.body.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      ${p.outcome ? `<div class="case-outcome"><h5>Outcome</h5><p>${esc(p.outcome)}</p></div>` : ""}
    </div>
  </div></div>
</section>

${footerCase(next)}`;

  return shell({
    ns: "case", id: "case", path: `/work/${p.slug}/`, body, cursor: nextCaseCursor(), label: p.title, navActive: "work",
    title: p.title, desc: `${p.title} — ${p.lead} ${p.role}, by ${site.name}.`,
  });
}

/* ===================== ABOUT ===================== */
const cvPreviewModal = `<div class="cv-preview-modal" id="cv-preview-modal" aria-hidden="true" inert>
  <button class="cv-preview-backdrop" type="button" data-cv-close aria-label="Close CV preview"></button>
  <section class="cv-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="cv-preview-title" tabindex="-1">
    <header class="cv-preview-toolbar">
      <div class="cv-preview-heading">
        <span class="cv-preview-kicker">DOCUMENT / 01</span>
        <h3 id="cv-preview-title">Curriculum Vitae</h3>
      </div>
      <div class="cv-preview-controls">
        <a href="/assets/documents/SJDplus-CV.pdf" download="SJDplus-CV.pdf" class="cv-preview-download">Download PDF <span aria-hidden="true">↓</span></a>
        <button type="button" class="cv-preview-close" data-cv-close aria-label="Close preview">×</button>
      </div>
    </header>
    <div class="cv-preview-stage">
      <div class="cv-preview-loading" aria-hidden="true"><span></span></div>
      <img class="cv-preview-image" src="/assets/images/cv-preview.webp" alt="Preview of Sajad Ali Mohammadi's CV" loading="eager" decoding="async">
    </div>
  </section>
</div>`;

export function about() {
  const body = `
<header class="section about-header" data-scroll-section>
  ${navBar()}
  <div class="container"><div class="row"><div class="flex-col">
    <h1 class="once-in"><span>Project-minded.</span> <span>Engineering-led.</span></h1>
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
      <p>I’m ${site.name}, a Technical Project Manager with hands-on software development experience. I bring projects from idea to delivery by clarifying goals, organising priorities, coordinating execution and staying close to the technology behind the solution.</p>
      <p style="margin-top:1.2em">My experience spans business operations, digital transformation and technical education. I have managed operations at Savor and Muslimy English Academy, led the computer classes department at Future Scholars Academy, taught practical Generative AI and full-stack development at Sepedaar Foundation, and initiated independent products including Saraf and Pakat.</p>
      <p style="margin-top:1.2em">That combination helps me connect business needs with practical plans and dependable software. I value clear communication, thoughtful decisions and accountable delivery — making sure the right things get built, and built well.</p>
      <p style="margin-top:1.2em;opacity:.55">Clear direction. Practical execution. Thoughtful engineering.</p>
      <div class="cv-actions">
        <div class="btn btn-round cv-download">
          <a href="/assets/documents/SJDplus-CV.pdf" download="SJDplus-CV.pdf" class="btn-click magnetic" data-strength="70" data-strength-text="35">
            <div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner">Download CV <span aria-hidden="true">↓</span></span></span>
          </a>
        </div>
        <button type="button" class="cv-preview-button" aria-haspopup="dialog" aria-controls="cv-preview-modal">
          <span class="cv-preview-button-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.5"/></svg>
          </span>
          <span>Preview CV</span><span class="cv-preview-button-arrow" aria-hidden="true">↗</span>
        </button>
      </div>

    </div>
    <div class="flex-col">
      <div class="single-about-image">
        <div class="overlay about-photo" role="img" aria-label="Portrait of ${site.name}"></div>
        <div class="overlay"></div>
      </div>
    </div>
  </div></div>
</section>

<section class="section about-services" data-scroll-section>
  <div class="container">
    <div class="row"><div class="flex-col" style="width:100%"><h4 class="span-lines animate">From project direction to hands-on development.</h4></div></div>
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
    title: "About", desc: `About ${site.name} — Technical Project Manager combining project delivery, operational leadership and hands-on software development.`,
    pageOverlay: cvPreviewModal,
  });
}

/* ===================== CONTACT ===================== */
const serviceOptions = ["Project management & delivery", "Software development", "Operations & process improvement", "AI & automation", "Something else"];

export function contact() {
  const field = (n, id, label, ph, { type = "text", name, area = false, auto = "", optional = false } = {}) => `
<div class="form-col"><h5>${n}</h5><label class="label" for="${id}">${label}</label>${
    area
      ? `<textarea class="field" id="${id}" name="${name}" placeholder="${ph}" rows="1" required></textarea>`
      : `<input class="field" id="${id}" name="${name}" type="${type}" placeholder="${ph}"${optional ? "" : " required"}${auto ? ` autocomplete="${auto}"` : ""}>`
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
            ${field("03", "f-org", "What’s the name of your organisation?", "Company or project (optional)", { name: "organization", auto: "organization", optional: true })}
            <div class="form-col services-col"><h5>04</h5><span class="label">What are you looking for?</span>
              <div class="service-options" role="group" aria-label="Services">${serviceOptions.map((s) => `<button type="button" class="service-chip" aria-pressed="false" data-value="${esc(s)}">${esc(s)}</button>`).join("")}</div>
            </div>
            ${field("05", "f-message", "What’s your message about?", "Tell me about your project *", { name: "message", area: true })}
            <input type="text" name="website" class="website-field" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="alert" id="form-alert" hidden><p></p></div>
            <div class="btn btn-round btn-contact-send"><div class="btn-click magnetic" data-strength="100" data-strength-text="50"><div class="btn-fill"></div><span class="btn-text"><span class="btn-text-inner">Send it!</span></span><button type="submit" class="form-btn" aria-label="Send message"></button></div></div>
          </form>
        </div>
      </div>
      <div class="flex-col once-in">
        <h5>Contact details</h5>
        <ul class="links-wrap">
          ${link("mailto:" + site.email, site.email, { arrow: true })}
          ${link(site.whatsapp, site.whatsappLabel, { external: true })}
          ${link(site.telegram, site.telegramLabel, { external: true })}
        </ul>
        <h5>Based in</h5>
        <p class="contact-place">Working across locations<br><span class="contact-time"><span class="js-time">--:-- --</span></span></p>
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

/* ===================== SUCCESS / 404 ===================== */
const messagePage = ({ ns, id, path, title, h1a, h1b, text, btn, robots }) => {
  const body = `
<section class="section full-height error-header theme-dark" data-scroll-section>
  ${navBar()}
  <div class="overlay overlay-video"><video class="overlay hero-video" src="/assets/media/sajad-studio.mp4" poster="${poster}" autoplay muted loop playsinline preload="auto"></video></div>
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
  ...projects.map((p, i) => [`work/${p.slug}/index.html`, () => caseStudy(p, i)]),
  ["about/index.html", about],
  ["contact/index.html", contact],
  ["contact/success/index.html", success],
  ["404.html", notFound],
];
