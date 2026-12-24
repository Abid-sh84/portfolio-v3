// All home page content. Edit here; the components only handle layout and motion.
// Entries marked "placeholder" are waiting for your real content.
import { personalInfo, projects, socialLinks } from "./profile";

const [edu, quick] = ["eduprompt-ai", "quickbite"].map((id) => projects.find((p) => p.id === id));

export const contact = {
  email: socialLinks.email,
  call: `${socialLinks.email}?subject=Intro%20call`, // swap for a Cal.com / Calendly link
  avatar: personalInfo.profileImage,
  city: "Thane, India",
  timeZone: "Asia/Kolkata",
};

export const hero = {
  portrait: "/team/abid-hero.png", // transparent background
  portraitAlt: "Abid Shaikh",
  lines: ["I combine engineering", "thinking with AI to", "build real products."],
  logos: ["React", "Next.js", "Node.js", "MongoDB", "Express", "Socket.IO", "Gemini", "Pinecone"],
  text: "I help founders and teams ship fast web apps, real-time features and AI tools.",
};

// Add `video: "/reel.mp4"` to play a real showreel instead of the slides.
export const reel = {
  video: "/abid-shaikh-cinematic.mp4", // 16:9, no sound; set to null to show the slides instead
  mobileVideo: "/abid-shaikh-cinematic-mobile.mp4", // 720p copy for phones
  poster: "/abid-cinematic-poster.jpg",
  slides: [edu.image, quick.image, "/mern-vps-deployment.webp", "/vps-security-checklist.webp", "/ai-indexing.jpg", "/vibe-coding.jpg"],
};

// Order matters: it fills the grid left to right, top to bottom.
// Add `video: "/name.mp4"` to any card to play a clip in it.
export const work = [
  { name: edu.title, meta: "2026 · AI learning", image: edu.image, href: "/work/eduprompt-ai" },
  { name: quick.title, meta: "2026 · Food ordering", image: quick.image, href: "/work/quickbite" },
  { name: "Project 03", meta: "placeholder", color: "#141414" },
  { name: "Project 04", meta: "placeholder", color: "#57402c" },
  { name: "Project 05", meta: "placeholder", color: "#1a2b38" },
  { name: "Project 06", meta: "placeholder", color: "#0b1a33" },
  { name: "Project 07", meta: "placeholder", color: "#1b1b1b" },
];

// "My toolkit" section. Logos are mapped in components/home/Toolkit.jsx.
export const toolkit = {
  Languages: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
  "Frameworks & Libraries": ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Node.js", "Express", "Socket.IO"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  AI: ["Anthropic", "Gemini", "Meta", "ChatGPT"],
  "Tools & Platforms": ["Postman", "Git", "GitHub", "Vercel", "Firebase"],
};

export const quote = {
  text: "Placeholder: add a short quote from a real client, lead or teammate here.",
  name: "Name",
  role: "Role · Company",
};

export const ring = [
  { image: edu.image }, { label: "Project", color: "#4a2d8f" }, { image: quick.image },
  { label: "Project", color: "#e8467c" }, { image: "/mern-vps-deployment.webp" },
  { label: "Project", color: "#6b4a2f" }, { image: "/vibe-coding.jpg" },
  { label: "Project", color: "#1f3f5c" }, { image: "/ai-indexing.jpg" },
  { label: "Project", color: "#e98a3a" }, { image: "/vps-security-checklist.webp" },
];

// Project showcase inside "What I ship". Add a project in lib/profile.js, then list it under a service.
const show = (p) => ({ name: p.title, image: p.image, href: `/work/${p.id}` });

// The stacked cards under "What I ship": one per project. Replace a `soon` card
// with { title, text, note, color, project: show(yourProject) } when it's ready.
export const projectCards = [
  {
    title: ["QuickBite", "food ordering, live."],
    text: quick.summary,
    note: `${quick.stack}. ${quick.status}.`,
    color: "#3b2ea8",
    project: show(quick),
  },
  {
    title: ["EduPrompt AI", "study from any PDF."],
    text: edu.summary,
    note: `${edu.stack}. ${edu.status}.`,
    color: "#ff7a29",
    project: show(edu),
  },
  { title: ["Coming", "soon."], color: "#ff3d38", soon: true },
  { title: ["Coming", "soon."], color: "#755f4b", soon: true },
];

// Reels in the spinning ring: a 9:16 cover in public/reels and the link it opens.
// Add new ones here. Keep the card count a multiple of the number of reels, so the
// same cover never sits next to itself.
const reels = [
  { image: "/reels/reel-1.jpg", title: "Cache stampede", href: "https://www.instagram.com/reel/DhQtVisIadq/" },
  { image: "/reels/reel-2.jpg", title: "Microservices architecture", href: "https://www.instagram.com/reel/DgraEyjgmWK/" },
  { image: "/reels/reel-3.jpg", title: "Why does my website fail only on office WiFi?", href: "https://www.instagram.com/reel/DgzLP7WoIyb/" },
];
export const reelCovers = Array.from({ length: 9 }, (_, i) => reels[i % reels.length]);

export const footer = {
  columns: {
    "Abid Shaikh": [["Home", "/"], ["Work", "/works"], ["About me", "/about"], ["Journal", "/blog"], ["Contact", "/contact"]],
    Industries: [["Education", "/industries/education"], ["Food ordering", "/industries/food-ordering"]],
    Services: [["Web apps", "/services/web-apps"], ["AI features", "/services/ai-features"], ["APIs", "/services/real-time"], ["Deployment", "/services/deployment"]],
    "Featured projects": [[edu.title, "/work/eduprompt-ai"], [quick.title, "/work/quickbite"]],
    "Explore more": [["Pricing", "/pricing"], ["Start a project", "/start-a-project"], ["Collaborate", "/join-us"], ["Site map", "/site-map"]],
  },
  socials: [["GitHub", socialLinks.github], ["LinkedIn", socialLinks.linkedin], ["X", socialLinks.twitter]],
  wordmark: "AbidShaikh",
};

// "Engineering Focus" 3D spiral on the home page. status: SHIPPED, OPTIMIZING, LEVELLING UP or GOING DEEPER.
export const exploring = [
  { title: "AI Engineering", text: "LLMs, AI Agents & AI-powered applications.", status: "SHIPPED", color: "#ff7722", tools: ["LLMs", "Agents", "Vector search"] },
  { title: "System Design", text: "Scalable architecture & distributed systems.", status: "GOING DEEPER", color: "#7c6cff", tools: ["Load balancing", "Sharding", "CAP"] },
  { title: "Backend Performance", text: "Caching, API optimization & database performance.", status: "OPTIMIZING", color: "#ff4d4d", tools: ["Redis", "Indexing", "Profiling"] },
  { title: "Cloud & DevOps", text: "Docker, CI/CD & cloud infrastructure.", status: "LEVELLING UP", color: "#38bdf8", tools: ["Nginx", "PM2", "Docker", "CI/CD"] },
  { title: "Advanced Backend", text: "Microservices, message queues & event-driven architecture.", status: "GOING DEEPER", color: "#34d399", tools: ["Kafka", "RabbitMQ", "Events"] },
  { title: "Web Technologies", text: "Next.js, modern React & advanced web development.", status: "SHIPPED", color: "#f472b6", tools: ["Next.js", "React 19", "Three.js"] },
];
