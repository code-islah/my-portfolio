export const profile = {
  name: "Md Alamin",
  role: "Junior Full-Stack Developer",
  tagline:
    "Junior Full-Stack Developer building practical web applications with React, Next.js & Node.js.",
  summary:
    "I build full-stack projects end to end - interfaces, REST APIs, authentication, real-time features and databases - and deploy them so people can actually use them. I am currently looking for a junior or internship role where I can contribute and grow alongside experienced engineers.",
  email: "alamin.coder284@gmail.com",
  whatsapp: "https://wa.me/8801714994157",
  github: "https://github.com/code-islah",
  githubSecondary: "https://github.com/alamin-coder284",
  linkedin: "https://www.linkedin.com/in/alamin284/",
  fiverr: "https://www.fiverr.com/s/1qyLby6",
  resume: "/resume.pdf",
  location: "Bangladesh - open to remote"
};

export const profileFacts = [
  { label: "Role", value: "Junior Full-Stack Developer" },
  { label: "Primary stack", value: "React, Next.js, Node.js" },
  { label: "Location", value: "Bangladesh (remote friendly)" },
  { label: "Email", value: profile.email }
];

export const focusNotes = [
  "Building full-stack apps with React, Next.js, Node.js and Express.",
  "Working with MongoDB and PostgreSQL, and exploring Redis for caching and rate limiting.",
  "Studying Harvard CS50 (started July 2026, expected completion January 2027).",
  "Open to junior full-stack, frontend, backend and internship roles - remote included."
];

export const capabilityMap = [
  {
    stack: "Frontend",
    level: "Comfortable",
    signal: "Component-driven UIs",
    tools: ["React", "Next.js", "Tailwind CSS"]
  },
  {
    stack: "Backend",
    level: "Working knowledge",
    signal: "REST APIs and auth",
    tools: ["Node.js", "Express", "JWT"]
  },
  {
    stack: "Databases",
    level: "Working knowledge",
    signal: "Schema and queries",
    tools: ["MongoDB", "PostgreSQL", "Prisma"]
  },
  {
    stack: "Learning now",
    level: "In progress",
    signal: "Caching and CS fundamentals",
    tools: ["Redis", "CS50"]
  }
];

export const primaryStack = ["React", "Next.js", "Node.js", "PostgreSQL", "MongoDB"];

export const skillCategories = [
  {
    name: "Frontend",
    level: "Comfortable",
    note: "Where I spend most of my build time.",
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Vite" },
      { name: "React Router" },
      { name: "Tailwind CSS" },
      { name: "Responsive design" }
    ]
  },
  {
    name: "Backend",
    level: "Working knowledge",
    note: "APIs and server-side logic behind my own projects.",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Authentication / authorization" },
      { name: "JWT" },
      { name: "Socket.IO" },
      { name: "Third-party API integration" }
    ]
  },
  {
    name: "Databases",
    level: "Working knowledge",
    note: "Modelling data and wiring it to APIs.",
    items: [
      { name: "MongoDB" },
      { name: "MongoDB Atlas" },
      { name: "PostgreSQL" },
      { name: "Prisma ORM" },
      { name: "Redis", state: "Currently learning" }
    ]
  },
  {
    name: "AI and tools",
    level: "Practical use",
    note: "Used inside real projects and day-to-day workflow.",
    items: [
      { name: "Google Gemini API" },
      { name: "LLM-powered features" },
      { name: "AI-assisted development" },
      { name: "Hugging Face", state: "Exploring" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Termux" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "Netlify" },
      { name: "Android Studio" },
      { name: "REST API testing tools" }
    ]
  }
];

export const projects = [
  {
    title: "Tazkiya Store",
    tagline: "MERN e-commerce store",
    description:
      "A full-stack online store with product browsing, cart, order placement and an admin area for managing the catalogue.",
    why:
      "My largest full-stack build: it covers authentication, protected admin routes, data modelling and deployment across two services.",
    features: [
      "JWT authentication with hashed passwords (bcryptjs)",
      "Role-based admin middleware over product and order routes",
      "Product, Cart, Order and User models with Mongoose",
      "Product listing, detail view, search and filtering",
      "Cloudinary-hosted product imagery"
    ],
    tech: ["React", "Vite", "React Router", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    image: "/project-images/tazkiya-store.png",
    liveUrl: "https://tazkiya-store.vercel.app/",
    sourceUrl: "https://github.com/code-islah/tazkiya-store",
    tag: "Full-stack"
  },
  {
    title: "AI Resume Analyzer",
    tagline: "Next.js + Google Gemini",
    description:
      "Upload a resume, paste a target job description, and get an ATS-style breakdown generated by Google Gemini.",
    why:
      "Shows how I integrate an LLM API into a real product: file parsing, prompt design and rendering structured AI output in the UI.",
    features: [
      "PDF, DOCX and TXT uploads parsed with pdf-parse and mammoth",
      "Role-specific analysis against a pasted job description",
      "Structured output: ATS score, strengths, gaps and missing keywords",
      "Suggestions, recommended skills and a rewritten professional summary"
    ],
    tech: ["Next.js", "React", "Google Gemini API", "Tailwind CSS"],
    image: "/project-images/ai-res-anaz.png",
    liveUrl: "https://resume-analyzer284.vercel.app/",
    sourceUrl: "https://github.com/alamin-coder284/ai-resume-analyzer",
    tag: "AI"
  },
  {
    title: "Pulse9",
    tagline: "Real-time chat application",
    description:
      "A Socket.IO chat app with a public lobby, one-to-one messaging, live presence and typing indicators.",
    why:
      "Event-driven rather than plain CRUD: the client and server talk over persistent WebSocket connections and share live state.",
    features: [
      "Socket.IO events for join, broadcast, private message and disconnect",
      "Server-side presence list updated as users join and leave",
      "Recent message history replayed to new joiners",
      "Typing indicators broadcast to other participants",
      "React hooks driving live UI state"
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.IO"],
    image: "/project-images/pulse9.png",
    liveUrl: "https://pulse9.vercel.app",
    sourceUrl: "https://github.com/alamin-coder284/real-time-streaming",
    tag: "Real-time"
  },
  {
    title: "Arabic-9",
    tagline: "Quranic Arabic learning platform",
    description:
      "A structured learning platform built around the Madina Book series, with lessons, a learning desk and progress tracking.",
    why:
      "A purpose-driven education project where the hard part is curriculum structure and learner UX, not just pages.",
    features: [
      "Curriculum sections for Madina Books 1 to 3",
      "Video lesson and learning-desk components",
      "Stepper and progress indicators for lesson flow",
      "Assessment and certificate pathway sections",
      "Typed component architecture in TypeScript"
    ],
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    image: "/project-images/arabic9.png",
    liveUrl: "https://arabic9-psi.vercel.app",
    sourceUrl: "https://github.com/alamin-coder284/arabic9",
    tag: "EdTech"
  },
  {
    title: "Islamic Utility Apps",
    tagline: "Al Quran + Islam Daily",
    description:
      "Two lightweight utility apps: a Quran reader with audio and bookmarks, and a daily activity tracker for Quran, Hadith, Azkar and Dua.",
    why:
      "Small, focused tools that people actually use daily - built with plain JavaScript and browser storage, no framework required.",
    features: [
      "Al Quran: 114 chapters with verse navigation, audio and bookmarks",
      "Al Quran: last-read tracking so reading continues between sessions",
      "Islam Daily: Quran, Hadith, Azkar, Dua and good-deed tracking",
      "Islam Daily: prayer times, theme toggle and history by date",
      "Islam Daily: IndexedDB storage with reset and offline-friendly data"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "IndexedDB"],
    image: "/project-images/islamDaily.png",
    liveUrl: "https://islam-daily.vercel.app",
    sourceUrl: "https://github.com/alamin-coder284/Islam-Daily",
    extraLinks: [
      { label: "Al Quran live", url: "https://quranmajid.netlify.app/" },
      { label: "Al Quran source", url: "https://github.com/code-islah/Al-Quran" }
    ],
    tag: "Utilities"
  },
  {
    title: "zip9",
    tagline: "URL shortener with analytics",
    description:
      "A link shortener that generates short codes, tracks clicks and protects the API with Redis-backed rate limiting.",
    why:
      "The backend-heavy project in my portfolio: rate limiting, TTL expiry, analytics and duplicate handling rather than UI work.",
    features: [
      "Short codes generated with nanoid and stored in MongoDB via Mongoose",
      "Redis-backed rate limiting (express-rate-limit + rate-limit-redis)",
      "Click analytics with device and browser parsing (ua-parser-js)",
      "Password-protected links and auto-expiring links via MongoDB TTL",
      "React client with routing and local link history"
    ],
    tech: ["React", "React Router", "Node.js", "Express", "MongoDB", "Redis"],
    image: "/project-images/zip9.png",
    liveUrl: "https://link-trimmer.vercel.app",
    sourceUrl: "https://github.com/alamin-coder284/link-trimmer",
    tag: "Backend"
  }
];

export const moreProjects = [
  {
    title: "Bayan Connector",
    description: "Social app with React, Express, Socket.IO and MongoDB.",
    liveUrl: "https://bayan-connector.vercel.app/",
    sourceUrl: "https://github.com/code-islah/bayan-connector"
  },
  {
    title: "Agam Hisab",
    description: "Offline-first bookkeeping app for small businesses, storing data in IndexedDB.",
    liveUrl: "https://agamhisab.netlify.app/",
    sourceUrl: "https://github.com/code-islah/Agam-Hisab"
  },
  {
    title: "Code Islah",
    description: "Static learning site organising educational content into structured sections.",
    liveUrl: "https://codeislah.netlify.app/",
    sourceUrl: "https://github.com/code-islah/Code-Islah-Official-Website"
  }
];

export const aboutParagraphs = [
  "I am a self-taught developer from Bangladesh. I started with HTML, CSS and JavaScript, moved into React, and then kept following the questions I could not answer from the frontend alone - where does the data live, how do users stay logged in, how does the server keep two clients in sync. That pulled me into Node.js, Express and databases, and into full-stack work.",
  "Most of what I know comes from building and shipping projects: an e-commerce store with authentication and an admin area, a real-time chat app over Socket.IO, an AI resume analyzer built on Google Gemini, and a few smaller tools I use myself. I deploy them, break them, and fix them - that part has taught me the most.",
  "Right now my focus is React, Next.js, Node.js, PostgreSQL, MongoDB, REST APIs and AI-powered features, alongside Harvard's CS50 for the fundamentals. I am looking for a role where I can contribute real work, learn from experienced engineers, and grow into a strong professional software engineer."
];

export const experience = [
  {
    title: "Independent Full-Stack Development",
    org: "Self-directed",
    period: "Ongoing",
    kind: "Independent work",
    detail:
      "Designing, building and deploying full-stack web applications end to end: React and Next.js frontends, Express REST APIs, MongoDB and PostgreSQL data models, and deployments on Vercel, Render and Netlify."
  },
  {
    title: "AI and Data Annotation Work",
    org: "Annotation and linguistic AI workflows",
    period: "Recent",
    kind: "Applied experience",
    detail:
      "Hands-on experience with AI and data annotation workflows, including linguistic data quality tasks and following structured annotation guidelines."
  },
  {
    title: "Backend AI Engineering - Internship / Training Track",
    org: "FlyRank",
    period: "Approved",
    kind: "Training track",
    detail:
      "Approved for a backend AI engineering internship and training track focused on server-side development for AI-driven products."
  }
];

export const certifications = [
  {
    title: "Linguistic AI Certification",
    org: "RWS",
    status: "Completed",
    detail: "Completed the RWS Linguistic AI certification training."
  },
  {
    title: "CS50: Introduction to Computer Science",
    org: "Harvard University",
    status: "In progress",
    detail:
      "Started July 2026, expected completion January 2027. Certificate not yet earned - studying C, algorithms, data structures and computer science fundamentals."
  },
  {
    title: "Backend AI Engineering Track",
    org: "FlyRank",
    status: "Approved / upcoming",
    detail: "Approved for the backend AI engineering internship and training track."
  },
  {
    title: "Self-directed learning",
    org: "Ongoing",
    status: "Continuous",
    detail:
      "Currently learning Redis for caching and rate limiting, and going deeper into PostgreSQL with Prisma."
  }
];

export const openRoles = [
  "Junior Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Software Engineering internship",
  "Full-Stack internship",
  "Remote opportunities"
];

export const navItems = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Experience", target: "experience" },
  { label: "Contact", target: "contact" }
];
