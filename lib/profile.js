/**
 * Portfolio Data — Abid Shaikh
 */

export const personalInfo = {
  name: "Abid Shaikh",
  initials: "AS:",
  title: "Full Stack Developer",
  headline: "I build web products with real-time and AI features.",
  intro:
    "Full stack developer working with React, Node.js and MongoDB, from API design through to deployment.",
  subtitle: "Full Stack · AI Integration · Production-Ready Apps",
  description:
    "Full Stack Developer with hands-on experience across frontend, backend and databases, building and deploying production-ready web applications. Passionate about integrating AI into web solutions and creating scalable, user-friendly products. Skilled in REST APIs, real-time communication, and modern deployment platforms.",
  email: "muhammadabid9326@gmail.com",
  location: "Thane, India",
  profileImage: "/abid-img.png",
};

export const socialLinks = {
  github: "https://github.com/Abid-sh84",
  linkedin: "https://www.linkedin.com/in/shkabid40/",
  twitter: "https://x.com/shkabid40",
  email: "mailto:muhammadabid9326@gmail.com",
};

export const skills = {
  Languages: [
    { name: "JavaScript" },
    { name: "Python" },
  ],
  "Frameworks & Technologies": [
    { name: "React.js" },
    { name: "Next.js" },
    { name: "Node.js" },
    { name: "Express.js" },
  ],
  Databases: [
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "PostgreSQL" },
  ],
  "APIs & Communication": [
    { name: "REST APIs" },
    { name: "WebSockets" },
    { name: "FCM" },
  ],
  "AI & Tools": [
    { name: "Gemini AI" },
    { name: "Claude (Anthropic)" },
    { name: "Prompt Engineering" },
    { name: "VS Code" },
    { name: "Postman" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "Vercel" },
    { name: "Render" },
    { name: "Railway" },
  ],
};

export const projects = [
  {
    id: "eduprompt-ai",
    title: "EduPrompt AI",
    subtitle: "AI Learning & Assessment Platform",
    status: "Deployed",
    image: "/projects/eduprompt-ai.png",
    summary:
      "Turns PDFs into practice questions and live viva exams using Gemini and vector search.",
    stack: "MERN + Clerk + Vite",
    description:
      "An AI-powered study platform that ingests PDFs, generates contextual questions, and conducts live viva exams with eye/lip attention tracking. Integrates Gemini AI and Pinecone vector search for intelligent tutoring.",
    highlights: [
      "AI-driven study workspace ingesting PDFs, generating contextual questions with Gemini + Pinecone vector search",
      "Live viva exams with eye/lip attention tracking, scoring dashboards, automated performance reports",
      "Secure auth via Clerk, subscription/payments, responsive React UI",
      "Deployed backend/frontend on Vercel with production-ready configs",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Clerk", "Gemini AI", "Pinecone", "Vite"],
    liveUrl: "https://edprompt.vercel.app/",
    githubUrl: "#",
  },
  {
    id: "quickbite",
    title: "QuickBite",
    subtitle: "Food Ordering + Seller Dashboard",
    status: "In Development",
    image: "/projects/quickbite.png",
    summary:
      "Food ordering platform with seller onboarding, real-time order updates and an admin dashboard.",
    stack: "MERN + Socket.IO + Razorpay",
    description:
      "A full-stack food ordering platform with multi-step seller onboarding, real-time order notifications, and a comprehensive admin dashboard. Built to handle complex business workflows with scalable architecture.",
    highlights: [
      "Multi-step seller onboarding (registration, email OTP, restaurant/owner/docs) with admin approval flow, backed by Seller/SellerSettings models",
      "Online ordering with full order state machine, menu CRUD with image upload, Razorpay one-time payments",
      "Real-time order notifications via Socket.IO + FCM",
      "React dashboard with revenue/order charts, recent orders, and menu/order management",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Razorpay", "FCM"],
    liveUrl: "https://quickbite.abids.tech/",
    githubUrl: "#",
  },
];

export const experience = [
  {
    id: "dev-group",
    title: "Full Stack Developer",
    company: "Dev Group Companies",
    duration: "Sep 2026 – Present",
    type: "Full-time",
    current: true,
    description:
      "Working with modern technologies as a Full Stack Developer at Dev Group Companies.",
    highlights: [],
    technologies: [],
  },
  {
    id: "zidio-intern",
    title: "Backend Developer Intern",
    company: "Zidio Development",
    duration: "Mar 2025 – Apr 2025",
    type: "Internship",
    description:
      "Contributed to backend development of a production web application. Built and tested RESTful APIs, implemented user authentication flows, and collaborated with the frontend team to integrate APIs seamlessly.",
    highlights: [
      "Developed RESTful APIs using Node.js and Express",
      "Implemented authentication and core backend features",
      "Worked with MongoDB for database operations",
      "Collaborated with frontend team using Git & GitHub",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
  },
];

export const education = [
  {
    id: "mumbai-university",
    degree: "Bachelor of Science in Computer Science",
    institution: "Mumbai University",
    duration: "Jun 2023 – Apr 2026",
    cgpa: "8.63 / 10",
    status: "Graduated",
    description:
      "Completed BSc in Computer Science with a focus on software development, data structures, and algorithms. Graduated with a strong GPA of 8.63, consistently maintaining top academic performance while building real-world development projects.",
    coursework: [
      "Object Oriented Programming",
      "Data Structures & Algorithms",
      "Databases",
      "Discrete Mathematics",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
