export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  major?: string;
  period: string;
  details?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
  skillsLearned: string[];
}

export interface ProjectItem {
  title: string;
  category?: string;
  description: string;
  highlights?: string[];
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  statusNote?: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  period: string;
  description?: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  detail: string;
}

export const personalInfo = {
  name: "Suvijak Phuphakdeepan",
  logoText: "<dev />",
  title: "Software Engineer",
  roles: [
    "software engineer.",
    "full-stack developer.",
    "AI & data builder.",
    "backend engineer.",
  ],
  bioShort:
    "Computer Engineering (CEDT) student at Chulalongkorn University building production web apps, data pipelines, and practical LLM integrations — previously interning at PorTCAS and Index Living Mall.",
  aboutLead:
    "I'm Suvijak, a Computer Engineering and Digital Technology (CEDT) student at Chulalongkorn University building full-stack web applications, data pipelines, and practical AI integrations.",
  aboutParagraphs: [
    "During my internship at PorTCAS, I built Gemini-powered document processing pipelines for 30-page academic files alongside a token-based credit system. Earlier at Index Living Mall, I developed mobile-first web apps and tuned raw SQL hot paths for clearance events serving 60,000–100,000 shoppers.",
    "I enjoy working across the stack — from database schemas and resilient backend APIs to responsive, detail-oriented interfaces — turning messy real-world requirements into software people can rely on.",
  ],
  aboutHighlights: [
    {
      label: "Education",
      value: "Chulalongkorn",
      detail: "B.Eng. CEDT · GPAX 3.41",
    },
    {
      label: "Internships",
      value: "2 SWE Roles",
      detail: "PorTCAS & Index Living Mall",
    },
    {
      label: "Core Focus",
      value: "Full-Stack & AI",
      detail: "Web · Data · LLM Pipelines",
    },
  ] as AboutHighlight[],
  // Place your Resume PDF at public/resume.pdf (or update this path)
  resumeUrl: "/resume.pdf",
  // Tip: consider replacing with a personal firstname.lastname@gmail.com address for long-term job applications
  email: "suvijak237@gmail.com",
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/MooncakeXI",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/suvijak-phuphakdeepan/",
      platform: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:suvijak237@gmail.com",
      platform: "email",
    },
  ] as SocialLink[],
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Web & Backend",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST API Design",
      "Prisma",
    ],
  },
  {
    category: "Data, AI & Infra",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Gemini API",
      "Apache Airflow",
      "scikit-learn",
      "Docker",
      "Git",
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: "Chulalongkorn University",
    degree: "Bachelor of Engineering",
    major: "Computer Engineering and Digital Technology (CEDT)",
    period: "Aug 2024 - Present",
    details:
      "GPAX: 3.41 · Coursework & project focus in Full-Stack Software Engineering, Data Pipelines, and Applied AI.",
  },
  {
    school: "Suratpittaya School",
    degree: "High School Diploma",
    major: "Science, Mathematics, Technology and Environment (SMTE)",
    period: "2021 - 2023",
    details: "GPAX: 3.70",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "PorTCAS",
    role: "Software Product Engineer Intern",
    period: "May 2026 - Jul 2026",
    points: [
      "Prototyped how far Google Drive and Gemini could push the platform past a typical web app, turning the proof-of-concepts that worked into real integrations.",
      "Built a document pipeline that reads transcripts, portfolios, and pitch decks up to 30 pages long and turns them into structured data with the Gemini API, with retries and timeouts built in so it doesn't fall over in production.",
      "Designed a token-based credit system from scratch, schema through 4 API endpoints, to keep usage of the platform's AI features fair and trackable.",
    ],
    skillsLearned: [
      "Gemini API",
      "Google Drive API",
      "Node.js",
      "Credit System Design",
      "Retry/Timeout Handling",
    ],
  },
  {
    company: "Index Living Mall",
    role: "Full Stack Developer Intern",
    period: "May 2025 - Jul 2025",
    points: [
      "Shipped 'DC Clearance,' a web app built for Index Living Mall's biannual clearance sales, events that draw 60,000-100,000 shoppers through 6,000+ SKUs.",
      "Built out 11 REST endpoints covering everything from product listings and pricing/discount rules to wishlists and order history.",
      "Traced slow queries back to the ORM and rewrote the hot paths as hand-written SQL joins, keeping things fast as the catalog kept growing.",
      "Designed the UI mobile-first from day one, since most shoppers were browsing the clearance floor from their phones.",
      "Sat down with warehouse and sales staff directly and shipped feature changes mid-event based on what they actually needed on the floor.",
    ],
    skillsLearned: [
      "REST API Design",
      "SQL Optimization",
      "Mobile-First UI",
      "Stakeholder Collaboration",
      "React",
    ],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    title: "ThaiAir",
    category: "Full-Stack & ML Forecasting",
    description:
      "Built a Bangkok PM2.5 monitoring platform combining live OpenAQ station readings with scikit-learn 3-hour step forecasts out to 24 hours ahead. Engineered an automatic cached-snapshot fallback so the map stays usable when upstream air-quality APIs go down.",
    highlights: [
      "Live OpenAQ ingestion + 24h ML forecast horizon",
      "Graceful snapshot fallback during upstream outages",
    ],
    tech: ["Next.js", "FastAPI", "scikit-learn", "OpenAQ"],
    github: "https://github.com/MooncakeXI/thaiair",
    live: "https://thaiair-web.vercel.app",
    image: "/images/projects/thaiair.webp",
  },
  {
    title: "School Bag Planner",
    category: "Role-Based Full-Stack PWA",
    description:
      "Developed a multi-role Progressive Web App helping Thai students pack daily school bags from class timetables, verify QR-tagged items, and earn completion rewards while giving parents and teachers real-time progress visibility.",
    highlights: [
      "Multi-role access for students, parents, and teachers",
      "Timetable-driven packing flow with QR item verification",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js"],
    github: "https://github.com/MooncakeXI/School-Bag-Planner",
    live: "https://school-bag-planner.vercel.app",
    image: "/images/projects/school-bag-planner.webp",
  },
];

export const otherProjects: ProjectItem[] = [
  {
    title: "End-to-End ML Pipeline: Condo Happiness Scoring",
    description:
      "Built an Apache Airflow data and ML pipeline processing 180,000+ urban complaint records and 2,000+ condo listings to compute district-level livability scores, paired with interactive price, risk, and happiness visualizations across all 50 Bangkok districts.",
    tech: ["Python", "Apache Airflow", "Machine Learning", "Data Visualization"],
    github: "https://github.com/ApiwitJoey/DSDE_SING_WATER_2025",
    image: "/images/projects/condo-ml-pipeline.webp",
  },
  {
    title: "Smart Farming IoT System for Urban Residents",
    description:
      "Architected embedded sensor nodes and real-time telemetry pipelines streaming environmental readings from 6 nodes every 5 seconds into Firebase, with automated LINE threshold alerts and remote irrigation control on a web dashboard.",
    tech: [
      "IoT / Embedded",
      "Firebase",
      "Real-time Telemetry",
      "LINE Messaging API",
    ],
    statusNote: "Embedded + Cloud Capstone",
    image: "/images/projects/smart-farm-iot.webp",
  },
];

export const certificates: CertificateItem[] = [
  {
    title: "POSN Computer Olympiad Camp 2 (สอวน.)",
    issuer: "Walailak University POSN Center",
    period: "2022 & 2023",
    description:
      "Selected two consecutive years for Regional Computer Olympiad Training Camp 2, focusing on competitive algorithms and data structures.",
  },
  {
    title: "MakeX Robotics Competition – 2nd Runner-up",
    issuer: "MakeX Asian Intercontinental Tournament",
    period: "Jul 2023",
    description:
      "Won 2nd runner-up representing Thailand with Team Hoperation in the Energy Innovator robotics engineering track.",
  },
  {
    title: "NAT Olympic Applied Math Camp – Candidate",
    issuer: "Office of National Academic Test Program",
    period: "Oct 2023",
    description:
      "Qualified as a regional candidate in Applied Mathematics; also earned Gold & Silver awards in the Computer category at the 13th SMTE Innovation Fair.",
  },
];
