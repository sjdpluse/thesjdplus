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
  "Sajad Ali Mohammadi — Software Engineer and digital product builder based in Kabul, Afghanistan. Full-stack development, product design, AI-powered workflows and teaching.";

// First 4 appear on the home page, all of them on /work/.
export const projects = [
  { slug: "pakat", title: "Pakat", role: "Digital marketplace · Product & engineering", tag: "Design & Development", cats: "design development interaction", href: "https://pakataf.pages.dev" },
  { slug: "saraf", title: "Saraf", role: "Financial platform · Full-stack development", tag: "Development", cats: "development interaction", href: "https://github.com/sjdpluse/saraf" },
  { slug: "savor", title: "Savor", role: "Online ordering · Operations & development", tag: "Design & Development", cats: "design development", href: "https://www.facebook.com/SavorFastFoodOfficial" },
  { slug: "vic", title: "VIC", role: "Digital product · Full-stack development", tag: "Development", cats: "development interaction", href: "https://github.com/sjdpluse/vic" },
  { slug: "rava", title: "Rava", role: "Brand identity · Digital direction", tag: "Design", cats: "design interaction", href: "/contact/", internal: true },
  { slug: "fsa", title: "Future Scholars Academy", role: "Computer department · Instructor & design", tag: "Design & Development", cats: "design development", href: "https://www.facebook.com/people/Future-Scholars-Academy-اکادمی-دانشمندان-آینده/61574216770688" },
  { slug: "muslimy", title: "Muslimy English Academy", role: "Brand, media & operations", tag: "Design & Development", cats: "design development", href: "https://www.facebook.com/people/Muslimy-English-Academy/100094936970834" },
  { slug: "belal", title: "Bilal Dental Care", role: "Visual design · Photography & video", tag: "Design", cats: "design interaction", href: "https://www.facebook.com/Bilal.dental.care/?rdid=6JywdBcqrqYC2hiP" },
  { slug: "sepedaar", title: "Sepedaar Foundation", role: "Generative AI Bootcamp · Instructor", tag: "Development", cats: "development interaction", href: "https://www.instagram.com/p/DTzcSflDkmX/" },
];

export const homeProjects = projects.slice(0, 4);

export const greetings = ["Hello", "سلام", "Salam", "Bonjour", "Hola", "Ciao", "Merhaba", "Hallo"];

export const services = [
  { n: "01", title: "Full-stack development", text: "Building dependable web products, APIs and data-driven applications." },
  { n: "02", title: "Product & interaction", text: "Turning complex workflows into focused, intuitive experiences." },
  { n: "03", title: "AI & automation", text: "Creating practical AI-enabled tools and intelligent workflows." },
  { n: "04", title: "Teaching & leadership", text: "Teaching programming and AI while helping teams move from ideas to delivery." },
];

export const credentials = [
  { img: "cs50-python", meta: "2024 · Harvard / CS50", title: "Introduction to Programming with Python", text: "Completed nine problem sets and a final project.", alt: "CS50 Introduction to Programming with Python certificate" },
  { img: "gemini-faculty", meta: "2025–2028 · Google", title: "Gemini Certified Faculty", text: "Certified in the use of Google AI in higher education.", alt: "Gemini Certified Faculty certificate" },
  { img: "school-graduation", meta: "2022 · Shahrak-e-Melli High School", title: "High School Graduation", text: "Graduated with a final average of 91.82%.", alt: "Grade 12 graduation certificate" },
];
