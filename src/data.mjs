// All personal content lives here, so pages stay pure markup.

export const site = {
  name: "Sajad Ali Mohammadi",
  first: "Sajad",
  rest: "Ali Mohammadi",
  url: "https://sjdplus.pages.dev",
  email: "sajadalimohammadi394@gmail.com",
  whatsapp: "https://wa.me/93775146747",
  whatsappLabel: "+93 775 146 747",
  telegram: "https://t.me/SJDPLUS",
  telegramLabel: "@SJDPLUS",
  instagram: "https://www.instagram.com/seejaai/",
  linkedin: "https://www.linkedin.com/in/sajad-ali-mohammadi-659028380/",
  github: "https://github.com/sjdpluse",
  timeZone: "Asia/Kabul",
  // Contact form delivery. Leave empty to use the mailto fallback.
  // To receive real emails: create a free key at https://web3forms.com and paste it here.
  web3formsKey: "",
};

export const description =
  "Sajad Ali Mohammadi — Project Manager and Software Developer based in Kabul, Afghanistan. Project planning and delivery, operational leadership, full-stack development, digital products and AI-powered workflows.";

// First 4 appear on the home page, all of them on /work/ and each one has its own page at /work/<slug>/.
// Roles and descriptions come from "for me/project thumnails/info's.txt" in sjdpluse/res-design.
export const projects = [
  {
    slug: "pakat", title: "Pakat", role: "Founder & Software Developer", tag: "Product & Development", platform: "Web + App", cats: "management development interaction", ratio: 1,
    mediaFit: "contain", mediaBackground: "#EA3815", mediaAlt: "Pakat brand mark on its orange background",
    workCover: {
      src: "https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1200&q=82",
      alt: "A customer receiving a cardboard package at home",
      credit: "Vitaly Gariev",
      source: "https://unsplash.com/photos/couple-signing-for-a-package-delivery-at-the-door-Kd27X69pYyo",
    },
    lead: "A digital marketplace designed to help Afghan businesses and everyday sellers build their presence online.",
    body: [
      "Pakat (پاکت) is a web and mobile marketplace that brings online shops and individual sellers together in one digital showcase.",
      "I initiated the product and lead its development — shaping the concept, product direction and technical architecture while building the application.",
    ],
    links: [{ label: "Visit website", href: "https://pakataf.pages.dev" }],
  },
  {
    slug: "saraf", title: "Saraf", role: "Founder & Software Developer", tag: "Product & Automation", platform: "Telegram + Web", cats: "management development interaction", ratio: 0.584,
    mediaFit: "cover", mediaBackground: "#F4F6FA", mediaAlt: "Saraf financial information and Telegram service interface",
    workCover: {
      src: "https://images.unsplash.com/photo-1761850167081-473019536383?auto=format&fit=crop&w=1200&q=82",
      alt: "A person reviewing financial market data on a smartphone",
      credit: "Jakub Żerdzicki",
      source: "https://unsplash.com/photos/trader-analyzing-stock-market-data-on-smartphone-and-phone-494uYRfqWDc",
    },
    lead: "A financial information service built for Afghanistan’s currency and digital-asset market.",
    body: [
      "I designed and developed Saraf as a financial information system for Afghan users. Its Telegram bot shares currency and market information, including USD, gold, silver, USDT and local exchange rates.",
      "The service grew to hundreds of active users each day. I built the bot and its supporting systems, including the backend, automated publishing workflow and administration tools.",
    ],
    links: [
      { label: "Open the bot", href: "https://t.me/sarafiaf_bot" },
      { label: "GitHub", href: "https://github.com/sjdpluse/saraf" },
    ],
  },
  {
    slug: "savor", title: "Savor", role: "General Manager & Developer", tag: "Operations & Development", platform: "Restaurant", cats: "management development", ratio: 0.322,
    mediaFit: "cover", mediaPosition: "center 42%", mediaBackground: "#29211B", mediaAlt: "Savor Fast Food restaurant brand and Facebook cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1639604269286-eed01134fc01?auto=format&fit=crop&w=1200&q=82",
      alt: "A table of restaurant dishes including a burger",
      credit: "Omar Maldonado",
      source: "https://unsplash.com/photos/a-table-topped-with-plates-of-food-and-a-burger-H8pi3-YcF8k",
    },
    lead: "General management paired with a custom online-ordering database system for a fast-food restaurant.",
    body: [
      "I led Savor’s general management and day-to-day operations, taking responsibility for the overall direction and running of the restaurant.",
      "Alongside the management role, I designed and developed the restaurant’s online-ordering database system to support a more organised ordering process.",
    ],
    outcome: "The online-ordering system contributed to the restaurant’s success and a reported 50% increase in net profit.",
    links: [{ label: "Facebook page", href: "https://www.facebook.com/SavorFastFoodOfficial" }],
  },
  {
    slug: "vic", title: "VIC", role: "Software Developer", tag: "Web Development", platform: "Web", cats: "development interaction", ratio: 1.25,
    mediaFit: "cover", mediaPosition: "center 42%", mediaBackground: "#252525", mediaAlt: "Visual asset for the VIC web project",
    workCover: {
      src: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1200&q=82",
      alt: "A developer working on code on a laptop",
      credit: "Nubelson Fernandes",
      source: "https://unsplash.com/photos/person-coding-on-laptop-workspace-UcYBL5V0xWQ",
    },
    lead: "A web project for an Australian client, currently in development.",
    body: [
      "VIC is a web project I am developing for a client in Australia. The work is ongoing, with the source code maintained in its GitHub repository.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/sjdpluse/vic" }],
  },
  {
    slug: "rava", title: "Rava", role: "Brand & Digital", tag: "Brand Identity", platform: "Brand", cats: "design interaction", ratio: 1,
    mediaFit: "contain", mediaBackground: "#1231C5", mediaAlt: "Rava brand mark on a blue background",
    workCover: {
      src: "https://images.unsplash.com/photo-1781444428955-cd212e0ab129?auto=format&fit=crop&w=1200&q=82",
      alt: "Abstract digital artwork with geometric shapes and gradients",
      credit: "Brecht Corbeel",
      source: "https://unsplash.com/photos/abstract-digital-art-with-claude-text-and-geometric-shapes-NxWxK1jFaho",
    },
    lead: "Brand identity and digital direction.",
    body: [
      "Rava is a brand identity and digital-direction project. The work focused on giving the brand a clear visual presence and a consistent digital direction.",
    ],
    links: [{ label: "Get in touch", href: "/contact/", internal: true }],
  },
  {
    slug: "fsa", title: "Future Scholars Academy", role: "Head of IT & Instructor", tag: "IT Leadership & Education", platform: "Education", cats: "management development design", ratio: 0.347,
    mediaFit: "cover", mediaBackground: "#F2F1EC", mediaAlt: "Future Scholars Academy brand and campaign cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1778489769184-45868633c527?auto=format&fit=crop&w=1200&q=82",
      alt: "An instructor helping students work at computers in a classroom",
      credit: "Poddar Group of Institutions",
      source: "https://unsplash.com/photos/teacher-guiding-students-on-computer-in-classroom-ereEoYDIl20",
    },
    lead: "Leading the computer department while teaching technology, programming and AI.",
    body: [
      "At Future Scholars Academy, I led the computer department and taught several subjects, including CIT, DID, Programming and AI.",
      "I also handled the academy’s general design and media work — producing banners, stickers and posters, and photographing and filming its activities.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Future-Scholars-Academy-اکادمی-دانشمندان-آینده/61574216770688" }],
  },
  {
    slug: "muslimy", title: "Muslimy English Academy", role: "Administrative Manager & Developer", tag: "Operations, Design & Media", platform: "Education", cats: "management development design", ratio: 0.365,
    mediaFit: "cover", mediaPosition: "center 40%", mediaBackground: "#EAE9E8", mediaAlt: "Muslimy English Academy promotional cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1776278705079-b2090290994e?auto=format&fit=crop&w=1200&q=82",
      alt: "A stack of books used for study and learning",
      credit: "Compagnons",
      source: "https://unsplash.com/photos/stack-of-books-on-a-table-U3NvR6JJuiw",
    },
    lead: "Administrative management, development, design and media for an English academy.",
    body: [
      "At Muslimy English Academy, I worked as a developer and general designer, producing banners, stickers and posters and covering the academy’s activities through photography and video.",
      "I also served as administrative manager, organising and overseeing the centre’s day-to-day administrative work.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Muslimy-English-Academy/100094936970834" }],
  },
  {
    slug: "belal", title: "Bilal Dental Care", role: "Developer & General Designer", tag: "Design & Media", platform: "Healthcare", cats: "design interaction", ratio: 0.344,
    mediaFit: "cover", mediaBackground: "#E9EDF3", mediaAlt: "Bilal Dental Care visual identity and promotional cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1657470179447-0f5aa16daa91?auto=format&fit=crop&w=1200&q=82",
      alt: "A dentist treating a patient in a dental clinic",
      credit: "Ozkan Guner",
      source: "https://unsplash.com/photos/a-dentist-working-on-a-patient-AWqHc49SU-c",
    },
    lead: "Visual communication, design and media production for a dental care centre.",
    body: [
      "At Bilal Dental Care, I worked as a developer and general designer. My responsibilities included creating banners, stickers and posters, as well as filming and photographing the centre’s activities.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/Bilal.dental.care/?rdid=6JywdBcqrqYC2hiP" }],
  },
  {
    slug: "sepedaar", title: "Sepedaar Foundation", role: "Generative AI Instructor", tag: "AI Education", platform: "Education", cats: "education interaction", ratio: 0.456,
    mediaFit: "contain", mediaBackground: "#FFFFFF", mediaAlt: "Sepedaar Foundation brand mark",
    workCover: {
      src: "https://images.unsplash.com/photo-1782088545589-46e4ece8190e?auto=format&fit=crop&w=1200&q=82",
      alt: "A glowing circuit board representing artificial intelligence and computing",
      credit: "Brecht Corbeel",
      source: "https://unsplash.com/photos/a-glowing-circuit-board-with-a-central-processing-unit-K2CxiP8UfSI",
    },
    lead: "Instructor for the Generative AI Bootcamp.",
    body: [
      "I joined Sepedaar Foundation as an instructor for its Generative AI Bootcamp, helping participants learn about practical generative-AI tools and workflows.",
    ],
    links: [{ label: "Instagram post", href: "https://www.instagram.com/p/DTzcSflDkmX/" }],
  },
];

export const homeProjects = projects.slice(0, 4);

export const greetings = ["Hello", "سلام", "Salam", "Bonjour", "Hola", "Ciao", "Merhaba", "Hallo"];

export const services = [
  { n: "01", title: "Project management", text: "Planning scope, priorities and milestones; coordinating execution and keeping delivery aligned with goals." },
  { n: "02", title: "Software development", text: "Building reliable full-stack applications, APIs and data-driven systems from interface to backend." },
  { n: "03", title: "Operations & coordination", text: "Bringing structure to day-to-day work, aligning people and tasks, and improving how work gets done." },
  { n: "04", title: "Digital products & automation", text: "Turning business needs into useful digital products, streamlined workflows and practical AI-powered tools." },
];

export const credentials = [
  { img: "cs50-python", meta: "2024 · Harvard / CS50", title: "Introduction to Programming with Python", text: "Completed nine problem sets and a final project.", alt: "CS50 Introduction to Programming with Python certificate" },
  { img: "gemini-faculty", meta: "2025–2028 · Google", title: "Gemini Certified Faculty", text: "Certified in the use of Google AI in higher education.", alt: "Gemini Certified Faculty certificate" },
  { img: "school-graduation", meta: "2022 · Shahrak-e-Melli High School", title: "High School Graduation", text: "Graduated with a final average of 91.82%.", alt: "Grade 12 graduation certificate" },
];
