// Content for the inner pages. Edit freely; keep claims to things you can back up.
import { projects } from "./profile";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.abids.tech";

export function pageMeta(path, title, description) {
  return {
    title: `${title} — Abid Shaikh`,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { type: "website", locale: "en_IN", siteName: "Abid Shaikh", url: `${SITE_URL}${path}`, title, description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", creator: "@shkabid40", title, description, images: ["/opengraph-image"] },
  };
}

const extra = {
  "eduprompt-ai": {
    industry: "Education",
    tagline: "An AI study platform that turns PDFs into questions and live viva exams.",
    services: ["Full stack web app", "AI integration", "Auth and payments", "Deployment"],
    gallery: ["/projects/eduprompt-ai.png"],
    challenge: [
      ["Reading is passive", "Students had notes and PDFs but no quick way to test whether they understood them."],
      ["Questions need context", "Generic quizzes miss the point. Questions had to come from the student's own material."],
      ["Vivas are hard to practise", "An oral exam needs someone on the other side, plus feedback afterwards."],
    ],
  },
  quickbite: {
    industry: "Food ordering",
    tagline: "A food ordering platform with seller onboarding and real-time order updates.",
    services: ["Full stack web app", "Real-time features", "Payments", "Admin dashboard"],
    gallery: ["/projects/quickbite.png"],
    challenge: [
      ["Sellers need vetting", "Restaurants join through a multi-step flow with email OTP, documents and admin approval."],
      ["Orders change fast", "Customers and sellers need status updates the moment they happen."],
      ["Money must be right", "Payments and the order state have to stay in step."],
    ],
  },
};

export const cases = projects.map((p) => ({ ...p, ...extra[p.id], slug: p.id, year: "2026" }));

export const services = {
  "web-apps": {
    meta: "Full stack web app development for founders: data model, API, interface, accounts, payments and deployment, built with React, Next.js and Node.js.",
    nav: "Web apps",
    title: "Full stack web apps for founders who want to ship.",
    intro: "I design the data model, build the API and the interface, and get it deployed.",
    statement: ["A demo isn't a product.", "Shipping is the work."],
    columns: [
      "A product has to handle sign-in, bad input, slow networks and payments that fail halfway.",
      "I build those parts alongside the features, so what you launch holds up when real people use it.",
    ],
    blocks: [
      ["Data and API design", "MongoDB, MySQL or PostgreSQL models with clear REST endpoints."],
      ["Interfaces", "Responsive React and Next.js screens."],
      ["Accounts and payments", "Authentication, subscriptions and one-time payments."],
      ["Deployment", "Vercel, Render, Railway or your own VPS."],
    ],
    faq: [
      ["Which stack do you use?", "Mostly React or Next.js with Node.js, Express and MongoDB."],
      ["Do I own the code?", "Agree this in writing before we start. My default is that you get the full repository."],
    ],
  },
  "ai-features": {
    meta: "Add AI features to your product: chat, question generation and search over your own documents, built by Abid Shaikh with Gemini and vector search.",
    nav: "AI features",
    title: "AI features that fit inside your product.",
    intro: "Gemini and Claude integrations, document ingestion and vector search.",
    statement: ["A chat box isn't a strategy.", "Useful answers are."],
    columns: [
      "The model is one part. The rest is getting the right context to it and handling what comes back.",
      "In EduPrompt AI I used Gemini with Pinecone to generate questions from a student's own PDFs.",
    ],
    blocks: [
      ["Document ingestion", "Upload, parse and index PDFs."],
      ["Retrieval", "Vector search so answers come from your content."],
      ["Generation", "Prompts and structured output you can rely on."],
      ["Product fit", "Loading states, limits and cost kept in view."],
    ],
    faq: [
      ["Which models?", "I have worked with Gemini and Claude."],
      ["Can you add AI to an existing app?", "Yes, if I can work with your API and data."],
    ],
  },
  "real-time": {
    meta: "REST APIs and real-time features such as live order updates and notifications, built with Node.js, Express, Socket.IO and Firebase Cloud Messaging.",
    nav: "APIs and real-time",
    title: "APIs and real-time updates that stay quick.",
    intro: "REST APIs, WebSockets, push notifications and payment flows.",
    statement: ["Refreshing the page", "isn't real-time."],
    columns: [
      "Orders, messages and dashboards feel broken when they lag behind what actually happened.",
      "QuickBite uses Socket.IO and Firebase Cloud Messaging for live order notifications.",
    ],
    blocks: [
      ["REST APIs", "Predictable endpoints with authentication."],
      ["WebSockets", "Live updates with Socket.IO."],
      ["Push", "Firebase Cloud Messaging."],
      ["Payments", "Razorpay one-time payments."],
    ],
    faq: [["Can you work with our frontend team?", "Yes. I have built APIs alongside a frontend team using Git and GitHub."]],
  },
  deployment: {
    meta: "Deployment and technical SEO for web apps: Vercel or your own VPS with Nginx, PM2 and SSL, plus metadata, sitemaps and structured data.",
    nav: "Deployment and SEO",
    title: "Deployment and technical SEO, done properly.",
    intro: "Nginx, PM2, SSL, server hardening, structured data and sitemaps.",
    statement: ["Working on localhost", "is only halfway."],
    columns: [
      "A live app needs a process manager, HTTPS, a firewall and a way to find out when something breaks.",
      "I have written up how I deploy and secure a VPS on my blog.",
    ],
    blocks: [
      ["VPS setup", "Nginx reverse proxy, PM2 and SSL."],
      ["Hardening", "SSH keys, firewall and Fail2Ban."],
      ["Technical SEO", "Metadata, JSON-LD and sitemaps."],
      ["Handover", "Notes so you can run it without me."],
    ],
    faq: [["Do you only deploy your own code?", "No. I can deploy an existing Node.js or Next.js app."]],
  },
};

export const industries = {
  education: {
    meta: "Web development for education products: study platforms, AI question generation from PDFs and live viva exams, as built in EduPrompt AI.",
    nav: "Education",
    title: "Education products that help people practise.",
    intro: "Study tools, assessments and progress reports, built on the MERN stack.",
    statement: ["More content isn't the fix.", "Better practice is."],
    columns: [
      "Learners usually have enough material. What they lack is feedback on whether they understood it.",
      "EduPrompt AI generates questions from PDFs, runs viva exams and reports on performance.",
    ],
    blocks: services["ai-features"].blocks,
    faq: services["ai-features"].faq,
    slug: "eduprompt-ai",
  },
  "food-ordering": {
    meta: "Web development for food ordering: seller onboarding, menus, online payments, live order updates and an admin dashboard, as built in QuickBite.",
    nav: "Food ordering",
    title: "Ordering platforms for restaurants and sellers.",
    intro: "Menus, carts, payments, seller onboarding and live order tracking.",
    statement: ["The menu is the easy part.", "The order flow isn't."],
    columns: [
      "Every order moves through states that the customer, the seller and the admin all need to agree on.",
      "QuickBite covers seller onboarding, menu management, payments and live notifications.",
    ],
    blocks: services["real-time"].blocks,
    faq: services["real-time"].faq,
    slug: "quickbite",
  },
};

export const principles = [
  ["Ship, then polish.", "A working version in front of users beats a perfect one on my laptop."],
  ["Boring where it counts.", "Auth, payments and data deserve proven tools."],
  ["Write it down.", "Setup notes and decisions so the next person can follow."],
  ["Secure by default.", "A server isn't finished until it's locked down."],
  ["Say what I don't know.", "A clear answer early is cheaper than a surprise late."],
];
