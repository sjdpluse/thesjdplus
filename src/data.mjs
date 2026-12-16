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
    slug: "pakat", title: "Pakat", role: "Founder & Developer", tag: "Design & Development", platform: "Web + App", cats: "design development interaction", ratio: 1,
    lead: "A commerce platform that gives online shops and everyday sellers the tools to sell online.",
    body: [
      "Pakat (پاکت) is a web and mobile application for online shops and ordinary sellers — a hybrid between a Shopify-style storefront builder and a Divar-style marketplace.",
      "I came up with the idea and I'm building the whole product myself: the concept, the architecture and the code.",
    ],
    links: [{ label: "Visit website", href: "https://pakataf.pages.dev" }],
  },
  {
    slug: "saraf", title: "Saraf", role: "Founder & Developer", tag: "Development", platform: "Telegram + Web", cats: "development interaction", ratio: 0.584,
    lead: "A financial system for Afghanistan’s currency and crypto market, used by hundreds of people every day.",
    body: [
      "Saraf is a financial system that I designed, built and developed myself. Through a Telegram bot (@sarafiaf_bot) it delivers live exchange rates — USD, gold, silver, USDT and local market rates — to hundreds of active users every day.",
      "Behind the bot sits a Supabase backend, a worker that publishes to Facebook, and an admin dashboard, all deployed on Railway.",
    ],
    links: [
      { label: "Open the bot", href: "https://t.me/sarafiaf_bot" },
      { label: "GitHub", href: "https://github.com/sjdpluse/saraf" },
    ],
  },
  {
    slug: "savor", title: "Savor", role: "Manager & Developer", tag: "Design & Development", platform: "Restaurant", cats: "design development", ratio: 0.322,
    lead: "General management and a custom online-ordering system for a fast-food restaurant.",
    body: [
      "I led Savor as its general manager, overseeing the restaurant from daily operations to direction.",
      "On top of that I developed its online-ordering database system — a tool that contributed to the restaurant’s success and a 50% growth in net profit.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/SavorFastFoodOfficial" }],
  },
  {
    slug: "vic", title: "VIC", role: "Developer", tag: "Development", platform: "Web", cats: "development interaction", ratio: 1.25,
    lead: "A web project for a client in Australia, currently under development.",
    body: [
      "VIC is a web project I’m developing for a client in Australia. It is still in active development, and the code lives in a repository on my GitHub.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/sjdpluse/vic" }],
  },
  {
    slug: "rava", title: "Rava", role: "Brand & Digital", tag: "Design", platform: "Brand", cats: "design interaction", ratio: 1,
    lead: "Brand identity and digital direction.",
    body: [
      "Rava is a brand I worked on, covering its identity and digital direction. Get in touch if you’d like to know more about the project.",
    ],
    links: [{ label: "Get in touch", href: "/contact/", internal: true }],
  },
  {
    slug: "fsa", title: "Future Scholars Academy", role: "Head of IT & Instructor", tag: "Design & Development", platform: "Education", cats: "design development", ratio: 0.347,
    lead: "Running the computer department and teaching programming and AI.",
    body: [
      "At Future Scholars Academy I ran the computer department and taught several classes — CIT, DID, Programming and AI.",
      "I was also the academy’s general designer: banners, stickers and posters, plus photography and video coverage of its activities.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Future-Scholars-Academy-اکادمی-دانشمندان-آینده/61574216770688" }],
  },
  {
    slug: "muslimy", title: "Muslimy English Academy", role: "Designer & Admin Manager", tag: "Design & Development", platform: "Education", cats: "design development", ratio: 0.365,
    lead: "Design, media and day-to-day management for an English academy.",
    body: [
      "At Muslimy English Academy I worked as a developer and general designer — banners, stickers and posters, plus photography and video of the academy’s activities.",
      "I also served as an administrative manager, organising and controlling the daily running of the centre.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Muslimy-English-Academy/100094936970834" }],
  },
  {
    slug: "belal", title: "Bilal Dental Care", role: "Designer & Videographer", tag: "Design", platform: "Healthcare", cats: "design interaction", ratio: 0.344,
    lead: "Visual design, photography and video for a dental care centre.",
    body: [
      "At Bilal Dental Care I worked as a developer and general designer. My role covered banners, stickers and posters, plus filming and photography of the centre’s activities.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/Bilal.dental.care/?rdid=6JywdBcqrqYC2hiP" }],
  },
  {
    slug: "sepedaar", title: "Sepedaar Foundation", role: "Instructor", tag: "Development", platform: "Education", cats: "development interaction", ratio: 0.456,
    lead: "Instructor for the Generative AI Bootcamp.",
    body: [
      "For the Sepedaar Foundation I taught the Generative AI Bootcamp as an instructor. The programme was announced on the foundation’s Instagram page.",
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
