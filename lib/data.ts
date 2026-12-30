// Every fact on the site comes from resume.md. Nothing here is invented.

export const profile = {
  name: "Aymane Fakihi",
  role: "Software & Cloud Engineering Student",
  city: "Rabat, Morocco",
  status: "Available for freelance projects and a PFA internship in 2027",
  email: "faymane12@gmail.com",
  github: "https://github.com/AYMANEFAKIHI",
  linkedin: "https://www.linkedin.com/in/aymane-fakihi/",
  instagram: null as string | null, // (none provided) -> hidden
  // Optional: set NEXT_PUBLIC_BOOKING_URL (Calendly, Cal.com…) to show a "Book a call" button. Unset -> hidden.
  booking: (process.env.NEXT_PUBLIC_BOOKING_URL || null) as string | null,
  resumePdf: "/aymane_fakihi.pdf",
  resumePdfFr: "/aymane_fakihi_fr.pdf",
  bio: [
    "I build scalable web, cloud and AI products at the intersection of performance and design.",
    "I ship real products used by 5,000+ students across EMSI, reached through campus and WhatsApp communities.",
  ],
};

export const seo = {
  title: "Aymane Fakihi | Software & Cloud Engineering Student, PFA 2027",
  description:
    "Software & Cloud Engineering student in Rabat, Morocco, seeking a PFA internship in 2027. Full-stack (Next.js, Node.js, PostgreSQL), cloud and AI projects, including platforms used by 5,000+ users.",
  keywords: [
    "Aymane Fakihi",
    "Aymane Fakihi Morocco",
    "Aymane Fakihi EMSI",
    "Aymane Fakihi developer",
    "Software engineering student Morocco",
    "Cloud engineering student Rabat",
    "PFA internship 2027",
    "Full Stack Developer Morocco",
    "Next.js developer",
    "React",
    "Node.js",
    "PostgreSQL",
    "Oracle Cloud Infrastructure",
    "AWS",
    "RAG",
    "EMSI Rabat",
    "Rabat",
  ],
};

export const stats = [
  { value: "5,000+", label: "students reached through campus and WhatsApp communities" },
  { value: "13", label: "shipped projects" },
  { value: "32", label: "certifications" },
];

export type Project = {
  n: string;
  slug: string;
  title: string;
  category: string;
  bullets: string[];
  tech: string[];
  maintenance?: boolean;
  private?: boolean; // no public case study
  live: string | null;
  code: string | null;
};

const projectsRaw: Project[] = [
  {
    n: "01",
    slug: "emsi-central-portal",
    title: "EMSI Central Portal",
    category: "Academic Platform",
    bullets: [
      "The central entry point to the student-built EMSI tools.",
      "Brings news, services and useful links together for students.",
    ],
    tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
    live: "https://aymanefakihi.github.io/info/",
    code: "https://github.com/AYMANEFAKIHI/info",
  },
  {
    n: "02",
    slug: "emsi-connect",
    title: "EMSI Connect",
    category: "Student Community",
    bullets: [
      "Notice boards where EMSI students swap campus or group and share housing offers.",
      "Search by city and campus, publish a listing and remove your own.",
    ],
    tech: ["HTML5", "Tailwind CSS", "Vanilla JavaScript", "Supabase"],
    live: "https://aymanefakihi.github.io/connect/",
    code: "https://github.com/AYMANEFAKIHI/connect",
  },
  {
    n: "03",
    slug: "emsi-studyhub",
    title: "EMSI StudyHub",
    category: "Course Resource Library",
    bullets: [
      "Course materials organised by programme, year and module.",
      "Includes a FAQ and a form for students to contribute.",
    ],
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "Google Drive"],
    live: "https://aymanefakihi.github.io/studyhub/",
    code: "https://github.com/AYMANEFAKIHI/studyhub",
  },
  {
    n: "04",
    slug: "emsi-delegation-system",
    title: "EMSI-Delegation System",
    category: "Student Representation Guide",
    bullets: [
      "A guide to the role of class representative (délégué) at EMSI.",
      "Explains each step, from candidacy to the nomination letter, with a form to join the council.",
    ],
    tech: ["HTML5", "CSS3", "Tailwind CSS"],
    live: "https://aymanefakihi.github.io/delgation/",
    code: "https://github.com/AYMANEFAKIHI/delgation",
  },
  {
    n: "05",
    slug: "solar-system-explorer",
    title: "Solar System Explorer",
    category: "3D Visualisation & Data",
    bullets: [
      "Interactive web app rendering a scaled model of the solar system.",
      "Built with CSS 3D transforms only, without a line of JavaScript.",
    ],
    tech: ["HTML5", "CSS3", "CSS 3D transforms"],
    live: "https://aymanefakihi.github.io/solar-system-explorar",
    code: "https://github.com/AYMANEFAKIHI/solar-system-explorar",
  },
  {
    n: "06",
    slug: "offline-chatbot-rule-editor",
    title: "Offline Chatbot & Rule Editor",
    category: "Front-end Fundamentals & Logic",
    bullets: [
      "Standalone, offline-capable chatbot with a custom rule editor.",
      "Demonstrates strong command of vanilla JavaScript logic and JSON data handling.",
    ],
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "JSON"],
    live: "https://aymanefakihi.github.io/chatbot-offline/",
    code: "https://github.com/AYMANEFAKIHI/chatbot-offline",
  },
  {
    n: "07",
    slug: "webslide-generator",
    title: "WebSlide Generator",
    category: "Declarative UI & Export Tooling",
    bullets: [
      "Developer-centric tool for creating responsive HTML/CSS presentations from declarative templates.",
      "Supports PDF and ZIP export.",
    ],
    tech: ["Next.js", "TypeScript", "HTML/CSS Generation", "Export Tooling"],
    live: "https://presentation-pied-nine.vercel.app/",
    code: null, // (repository is private) -> hidden
  },
  {
    n: "08",
    slug: "arduino-student-lab",
    title: "The Arduino Student Lab",
    category: "Technical Education / IoT",
    bullets: [
      "Educational platform with clear, project-based tutorials for mastering Arduino programming.",
      "Focus on electronics and physical computing.",
    ],
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "Technical Writing"],
    live: "https://aymanefakihi.github.io/ARDUINO/",
    code: "https://github.com/AYMANEFAKIHI/ARDUINO",
  },
  {
    n: "09",
    slug: "exambuilder",
    title: "ExamBuilder",
    category: "AI-Powered EdTech (PFA)",
    bullets: [
      "Drag-and-drop exam editor for teachers, in French, English and Arabic.",
      "AI assistant that writes questions, reviews an exam and drafts its answer key.",
      "PDF and Word export, share links and saved versions.",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL", "Groq AI"],
    live: "https://exam-builder-orpin.vercel.app/",
    code: "https://github.com/AYMANEFAKIHI/Exam-Builder",
  },
  {
    n: "10",
    slug: "interniq",
    title: "InternIQ",
    category: "AI-Powered JobTech / SaaS",
    bullets: [
      "Specialized AI platform for Moroccan students that automates internship hunting.",
      "Scrapes local job boards and scores CV matches.",
      "Generates tailored cover letters.",
    ],
    tech: ["React", "Vite", "Tailwind", "Supabase", "Groq AI", "Node.js"],
    live: "https://resume-cyan-pi.vercel.app/",
    code: null, // (repository is private) -> hidden
  },
  {
    n: "11",
    slug: "tipe-cpge",
    title: "TIPE CPGE",
    category: "EdTech / Coaching Platform",
    bullets: [
      "French-language coaching platform helping CPGE (French preparatory classes) students succeed in their TIPE research project.",
      "Includes experimental simulations, oral prep and scientific mentoring.",
    ],
    tech: ["React", "Vite", "Tailwind CSS"],
    live: "https://tipecpge.vercel.app/",
    code: null, // (none provided) -> hidden
  },
  {
    n: "12",
    slug: "rag-track",
    title: "RAG Track",
    category: "AI / Retrieval-Augmented Generation",
    bullets: [
      "Three downloadable RAG assistants that answer from your own documents or from research papers and cite their sources.",
      "Each one runs on your computer with your own API key (Groq, Google Gemini or Anthropic). The website never receives it.",
      "Download page with macOS and Windows packages, SHA-256 checks and a fallback that works without JavaScript.",
    ],
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "Python", "Docker", "Qdrant", "Google Gemini AI"],
    live: "https://rag-track.vercel.app/",
    code: "https://github.com/AYMANEFAKIHI/rag-track",
  },
  {
    n: "13",
    slug: "suivi-dossiers-sidi-kacem",
    title: "Suivi de dossiers, Province de Sidi Kacem",
    category: "GovTech / Administrative Platform (PFA 2026)",
    bullets: [
      "Bilingual (French/Arabic) platform to track the administrative files and mail of the Province of Sidi Kacem, shared by agents and citizens.",
      "Data secured at database level with PostgreSQL Row Level Security, role-based access and a tamper-proof, append-only history.",
      "Account-free tracking by code for citizens, with automatic classification suggestions and file summaries.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security", "Tailwind CSS", "Groq AI", "Google Gemini AI", "Bilingual FR/AR"],
    live: "https://suivi-dossiers-sidi-kacem.vercel.app/",
    code: null, // (private, institutional project) -> hidden
  },
];

// Display order: strongest work first, every project stays visible.
const order = [
  "suivi-dossiers-sidi-kacem",
  "emsi-central-portal",
  "interniq",
  "rag-track",
  "emsi-connect",
  "exambuilder",
  "offline-chatbot-rule-editor",
  "emsi-delegation-system",
  "emsi-studyhub",
  "webslide-generator",
  "tipe-cpge",
  "arduino-student-lab",
  "solar-system-explorer",
];
export const projects: Project[] = order.map((s) => projectsRaw.find((p) => p.slug === s)!);

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Frontend", items: ["JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5"] },
  { title: "Backend", items: ["Node.js", "Python", "Java", "C# / .NET", "ADO.NET", "Entity Framework", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"] },
  { title: "Mobile", items: ["Android (Java)"] },
  { title: "Databases", items: ["MySQL", "T-SQL (SQL Server)", "PL/SQL (Oracle)", "SQL*Plus", "NoSQL"] },
  { title: "Systems", items: ["Unix / Linux administration", "Red Hat"] },
  { title: "DevOps & Cloud", items: ["Git", "Docker", "AWS", "Firebase", "Vercel"] },
  { title: "Testing & Tools", items: ["Jest", "Cypress", "Figma", "Adobe XD", "Redis", "Socket.io"] },
  { title: "AI tools", items: ["Google Gemini AI", "Groq AI", "RAG (Qdrant)"] },
];

export const experience = [
  {
    role: "Developer (PFA)",
    org: "Province de Sidi Kacem",
    place: "Sidi Kacem, Morocco",
    dates: "2026 · PFA Internship",
    bullets: [
      "Built a bilingual (French/Arabic) platform to track the administrative files and mail of the Province, for agents and citizens.",
      "Secured the data at database level with PostgreSQL Row Level Security, role-based access and a tamper-proof, append-only history.",
      "Added account-free tracking by code for citizens, with automatic classification suggestions and file summaries.",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security"],
    highlight: null as string | null,
    link: "https://suivi-dossiers-sidi-kacem.vercel.app/" as string | null,
  },
  {
    role: "Web Developer",
    org: "Brief&Nous",
    place: "Rabat, Morocco",
    dates: "Summer 2025 · Internship",
    bullets: [
      "Developed and maintained modern web interfaces using React, Next.js and TailwindCSS.",
      "Designed and optimized backend services with Node.js and PostgreSQL.",
      "Improved page performance and SEO across production pages.",
    ],
    tech: ["React", "Next.js", "TailwindCSS", "Node.js", "PostgreSQL"],
    highlight: null as string | null,
    link: null as string | null,
  },
  {
    role: "Project Lead",
    org: "TIPE (CPGE), technical project",
    place: "Meknès / Rabat, Morocco",
    dates: "2022 – Present",
    bullets: [
      "Designed and built a complete technical project spanning data processing, embedded systems and software architecture.",
      "Led prototype development, technical documentation and performance analysis from concept to working system.",
      "Increased project efficiency by 30% through optimized processes.",
    ],
    tech: [],
    highlight: "+30%",
    link: null as string | null,
  },
];

export const certifications = [
  { name: "Oracle Cloud Infrastructure Certified Architect Associate", issuer: "Oracle University", date: "Oct. 2026" },
  { name: "CS50x: Introduction to Computer Science", issuer: "Harvard University", date: "April 2026" },
  { name: "Introduction to Software Development", issuer: "Coursera (Amazon)", date: "April 2026" },
  { name: "AWS AI Practitioner Challenge", issuer: "Udacity", date: "March 2026" },
  { name: "AWS Cloud Practitioner Essentials (Français)", issuer: "AWS Training & Certification", date: "Jul. 2026" },
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations", issuer: "Oracle University", date: "Mar. 2026" },
  { name: "Oracle Cloud Infrastructure 2025 Certified Foundations", issuer: "Oracle University", date: "Mar. 2026" },
  { name: "Oracle Data Platform 2025 Certified Foundations", issuer: "Oracle University", date: "Mar. 2026" },
  { name: "Data Science Essentials with Python", issuer: "Cisco Networking Academy", date: "Mar. 2026" },
  { name: "Software Engineering: Design and Project Management", issuer: "HKUST", date: "Mar. 2026" },
];

export const education = [
  { dates: "2024 – Present", note: "Expected graduation 2028", title: "EMSI Rabat", detail: "Computer Engineering & Networks · 4th year" },
  { dates: "2023 – 2024", note: "", title: "First Preparatory Classes (CPGE)", detail: "MP (Mathematics-Physics)" },
  { dates: "2022 – 2023", note: "", title: "First Preparatory Classes (CPGE)", detail: "MPSI (Mathematics-Physics-Engineering Sciences)" },
  { dates: "2021 – 2022", note: "", title: "Almansour Edahbi High School", detail: "High School Diploma (Mathematics Science)" },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent" },
  { name: "English", level: "Intermediate" },
];

export const volunteering = [{ role: "General Delegate", org: "EMSI Rabat" }];

export const about = [
  "I'm a fourth-year Software & Cloud Engineering student at EMSI Rabat, building full-stack products where performance and design meet. My 2026 PFA delivered a bilingual administrative-tracking platform for the Province of Sidi Kacem, secured at database level with PostgreSQL Row Level Security. Earlier work reached 5,000+ students across EMSI through campus and WhatsApp communities, from a central academic portal to a student community site.",
  "My core stack is Next.js, Node.js and PostgreSQL, backed by Oracle Cloud Infrastructure and AWS certifications. I also build AI-integrated applications, such as retrieval-augmented (RAG) assistants, and I'm developing my DevOps skills. I'm looking for a PFA internship in 2027.",
];

export const principles = [
  "Performance and design are one requirement, not a trade-off.",
  "Build for real users and real constraints.",
  "Secure and structure data from the start: access control, integrity and scale.",
  "Keep learning across cloud, DevOps and applied AI.",
];

export const services = [
  "Full Stack Web Development",
  "Next.js / React Applications",
  "REST API & Backend Design",
  "UI/UX Design (Figma)",
  "Cloud Deployment (AWS/Vercel)",
];

export const marqueeTools = skillGroups.flatMap((g) => g.items);

// Optional testimonials. Add real, approved quotes here and a section appears; empty -> hidden.
export const testimonials: { quote: string; name: string; role: string }[] = [];
