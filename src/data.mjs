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
  timeZone: "Asia/Kabul",
  // Contact form delivery. Leave empty to use the mailto fallback.
  // To receive real emails: create a free key at https://web3forms.com and paste it here.
  web3formsKey: "",
};

export const description =
  "Sajad Ali Mohammadi — Technical Project Manager focused on software development, digital transformation, operational improvement and delivery of practical digital products.";

// First 4 appear on the home page, all of them on /work/ and each one has its own page at /work/<slug>/.
// Roles and descriptions come from "for me/project thumnails/info's.txt" in sjdpluse/res-design.
export const projects = [
  {
    slug: "saraf", title: "Saraf", role: "Founder · Product & Software Development", tag: "Independent Digital Product", platform: "Telegram + Web", cats: "management development interaction", ratio: 0.584,
    mediaFit: "cover", mediaBackground: "#F4F6FA", mediaAlt: "Saraf financial information and Telegram service interface",
    workCover: {
      src: "https://images.unsplash.com/photo-1761850167081-473019536383?auto=format&fit=crop&w=1200&q=82",
      alt: "A person reviewing financial market data on a smartphone",
      credit: "Jakub Żerdzicki",
      source: "https://unsplash.com/photos/trader-analyzing-stock-market-data-on-smartphone-and-phone-494uYRfqWDc",
    },
    lead: "A financial information platform for Afghanistan’s currency and digital-asset market.",
    body: [
      "I designed and developed Saraf as a financial information system for Afghan users. Its Telegram bot shares currency and market information, including USD, gold, silver, USDT and local exchange rates.",
      "I designed and developed the product and its supporting software. The technical scope, system architecture and implementation are documented in the project repository.",
    ],
    links: [
      { label: "Open the bot", href: "https://t.me/sarafiaf_bot" },
    ],
  },
  {
    slug: "muslimy", title: "Muslimy English Academy", role: "Graphic Designer → Administrative Manager", tag: "Marketing & Operations", platform: "Education", cats: "management development design", ratio: 0.365,
    mediaFit: "cover", mediaPosition: "center 40%", mediaBackground: "#EAE9E8", mediaAlt: "Muslimy English Academy promotional cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1776278705079-b2090290994e?auto=format&fit=crop&w=1200&q=82",
      alt: "A stack of books used for study and learning",
      credit: "Compagnons",
      source: "https://unsplash.com/photos/stack-of-books-on-a-table-U3NvR6JJuiw",
    },
    lead: "Visual communication and later administrative management for an English academy.",
    body: [
      "I spent two years as a graphic designer, creating promotional posters, banners and social content and supporting the academy’s advertising activities. Some published campaigns reached several thousand likes and contributed to stronger student recruitment.",
      "In the latter part of my tenure, I took on administrative oversight: coordinating classes and instructors, checking attendance, and building and implementing the academy’s central database to replace fragmented paper-based records.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Muslimy-English-Academy/100094936970834" }],
  },
  {
    slug: "belal", title: "Bilal Dental Care", role: "Graphic Designer & Videographer", tag: "Visual Communication", platform: "Healthcare", cats: "design interaction", ratio: 0.344,
    mediaFit: "cover", mediaBackground: "#E9EDF3", mediaAlt: "Bilal Dental Care visual identity and promotional cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1657470179447-0f5aa16daa91?auto=format&fit=crop&w=1200&q=82",
      alt: "A dentist treating a patient in a dental clinic",
      credit: "Ozkan Guner",
      source: "https://unsplash.com/photos/a-dentist-working-on-a-patient-AWqHc49SU-c",
    },
    lead: "Visual communication, design and media production for a dental care centre.",
    body: [
      "At Bilal Dental Care, I was responsible for graphic design and video production, including promotional banners, signage, posters for social media and interior clinic visuals. I delivered the planned creative materials and video content on schedule.",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/Bilal.dental.care/?rdid=6JywdBcqrqYC2hiP" }],
  },
  {
    slug: "savor", title: "Savor", role: "General Manager · Digital Systems Developer", tag: "Business Operations & Digital Transformation", platform: "Restaurant", cats: "management development", ratio: 0.322,
    mediaFit: "cover", mediaPosition: "center 42%", mediaBackground: "#29211B", mediaAlt: "Savor Fast Food restaurant brand and Facebook cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1639604269286-eed01134fc01?auto=format&fit=crop&w=1200&q=82",
      alt: "A table of restaurant dishes including a burger",
      credit: "Omar Maldonado",
      source: "https://unsplash.com/photos/a-table-topped-with-plates-of-food-and-a-burger-H8pi3-YcF8k",
    },
    lead: "Business management, digital ordering and AI-assisted operational reporting for a fast-food business.",
    body: [
      "I was first hired to develop the brand’s visual identity and marketing materials. Regular advertising and promotional publishing contributed to a 15% increase in orders, based on figures recorded by the previous manager. I was later appointed General Manager and took responsibility for day-to-day business operations.",
      "I designed and developed online ordering channels through a Telegram bot and website, together with databases supporting internal and customer-facing operations. I also built an AI-assisted reporting workflow using historical business data and GPT-4 API, comparing daily revenue and expenses with previous periods, identifying cost changes and surfacing potentially unnecessary spending. Voice messages could be transcribed and used to request management reports.",
    ],
    outcome: "The combined work in management and digital operations helped the business move from operating at a loss to positive net income. This outcome is attributed to the broader operational improvements, not to one isolated tool.",
    links: [{ label: "Facebook page", href: "https://www.facebook.com/SavorFastFoodOfficial" }],
  },
  {
    slug: "sepedaar", title: "Sepedaar Foundation", role: "Generative AI Instructor", tag: "Technical Education & Mentorship", platform: "Education", cats: "education interaction", ratio: 0.456,
    mediaFit: "contain", mediaBackground: "#FFFFFF", mediaAlt: "Sepedaar Foundation brand mark",
    workCover: {
      src: "https://images.unsplash.com/photo-1782088545589-46e4ece8190e?auto=format&fit=crop&w=1200&q=82",
      alt: "A glowing circuit board representing artificial intelligence and computing",
      credit: "Brecht Corbeel",
      source: "https://unsplash.com/photos/a-glowing-circuit-board-with-a-central-processing-unit-K2CxiP8UfSI",
    },
    lead: "Practical Generative AI education and full-stack project mentorship.",
    body: [
      "I was invited to teach dozens of learners how to use generative-AI models professionally and build practical full-stack systems. The training covered application development, databases, integrations, and taking real websites and applications from concept through deployment.",
    ],
    links: [{ label: "Instagram post", href: "https://www.instagram.com/p/DTzcSflDkmX/" }],
  },
  {
    slug: "pakat", title: "Pakat", role: "Founder · Product & Software Development", tag: "Independent Digital Product", platform: "Web + App", cats: "management development interaction", ratio: 1,
    mediaFit: "contain", mediaBackground: "#EA3815", mediaAlt: "Pakat brand mark on its orange background",
    workCover: {
      src: "https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1200&q=82",
      alt: "A customer receiving a cardboard package at home",
      credit: "Vitaly Gariev",
      source: "https://unsplash.com/photos/couple-signing-for-a-package-delivery-at-the-door-Kd27X69pYyo",
    },
    lead: "A digital marketplace designed to help Afghan businesses and individual sellers establish an online presence.",
    body: [
      "Pakat (پاکت) is an independent marketplace project. Its product scope, architecture, implementation and technical decisions are documented in the project repository.",
      "I initiated the product and lead its development, shaping its product direction and building the application.",
    ],
    links: [{ label: "Visit website", href: "https://pakataf.pages.dev" }],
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
      "VIC is a web project I am developing for a client in Australia. The work is ongoing, with development focused on building and refining the web experience.",
    ],
    links: [],
  },
  {
    slug: "rava", title: "Rava", role: "Brand & Digital", tag: "Brand Identity", platform: "Brand", cats: "design interaction", ratio: 1,
    mediaFit: "contain", mediaBackground: "#1231C5", mediaAlt: "Rava brand mark on a blue background",
    workCover: {
      src: "https://images.unsplash.com/photo-1744049559733-b4b61c7bbcc7?auto=format&fit=crop&w=1200&q=82",
      alt: "An artist's workspace with paint, brushes and a color palette",
      credit: "Ashe Walker",
      source: "https://unsplash.com/photos/an-artists-workspace-with-brushes-paint-and-coffee-l26h-Dny520",
    },
    lead: "Brand identity and digital direction.",
    body: [
      "Rava is a brand identity and digital-direction project. The work focused on giving the brand a clear visual presence and a consistent digital direction.",
    ],
    links: [{ label: "Get in touch", href: "/contact/", internal: true }],
  },
  {
    slug: "fsa", title: "Future Scholars Academy", role: "General Manager · Computer Classes Department", tag: "Technical Leadership & Education", platform: "Education", cats: "management development design", ratio: 0.347,
    mediaFit: "cover", mediaBackground: "#F2F1EC", mediaAlt: "Future Scholars Academy brand and campaign cover",
    workCover: {
      src: "https://images.unsplash.com/photo-1778489769184-45868633c527?auto=format&fit=crop&w=1200&q=82",
      alt: "An instructor helping students work at computers in a classroom",
      credit: "Poddar Group of Institutions",
      source: "https://unsplash.com/photos/teacher-guiding-students-on-computer-in-classroom-ereEoYDIl20",
    },
    lead: "Managing a computer education department and delivering practical technology training.",
    body: [
      "I was invited to manage the Computer Classes Department and introduced a more practical teaching approach in place of the academy’s traditional CIT and DIT formats. I taught dozens of students, progressing from computer fundamentals to Photoshop, Illustrator, Adobe Premiere Pro, Excel and financial tools, and Generative AI.",
      "",
    ],
    links: [{ label: "Facebook page", href: "https://www.facebook.com/people/Future-Scholars-Academy-اکادمی-دانشمندان-آینده/61574216770688" }],
  },
];

export const homeProjects = [projects.find((p) => p.slug === "savor"), projects.find((p) => p.slug === "muslimy"), projects.find((p) => p.slug === "belal")].filter(Boolean);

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
