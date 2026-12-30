import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "lh2-holdings",
    role: "Frontend Engineer",
    company: "LH2 Holdings",
    location: "Bengaluru, India",
    period: "Jul 2026 – Present",
    current: true,
    summary:
      "Engineering high-traffic digital media publications and internal editorial operations tooling with Next.js, React.js, SSR/SSG, and reusable component architecture.",
    platforms: [
      { label: "Fadeaway World", url: "https://fadeawayworld.net" },
      { label: "F4W Online", url: "https://www.f4wonline.com" },
      { label: "MediaOS", url: "https://dashboard.lh2holdings.org" },
    ],
    highlights: [
      "Build and maintain Next.js/React.js frontends for Fadeaway World (NBA news) and F4W Online (pro wrestling news).",
      "Develop the frontend of MediaOS (dashboard.lh2holdings.org), delivering responsive, data-driven editorial operations interfaces.",
      "Implement SSR/SSG, structured metadata, and clean routing for article pages to support SEO and fast loads.",
      "Create reusable components and use Cursor and Claude daily to accelerate delivery, debugging, and refactoring; collaborate with design, editorial, and backend teams and review code across all three projects.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "SSR/SSG", "SEO", "Cursor", "Claude"],
  },
  {
    id: "dataspark-ai",
    role: "Full Stack Developer & Frontend Team Lead",
    company: "DataSpark AI Solutions",
    location: "Chennai, India",
    period: "Jun 2024 – Mar 2026",
    summary:
      "Led a 6-member frontend engineering team building AI-enabled EdTech platforms serving 1,000+ active users across four competitive exam verticals.",
    highlights: [
      "Led sprint planning, task allocation, and code reviews for a 6-member frontend team across NEET, JEE, IELTS, and PTE verticals.",
      "Owned frontend architecture from reusable design system through production deployment for platforms serving 1,000+ active users.",
      "Improved load performance ~30% using lazy loading and code splitting in React.js/Next.js with Redux and Tailwind CSS; shipped SSR with structured metadata for search visibility.",
      "Integrated REST APIs (Node.js, MongoDB, PostgreSQL), Razorpay checkout end-to-end, and JWT-based RBAC UI flows for admin, faculty, and student roles with zero unauthorized-access incidents.",
      "Partnered with the AI/ML team to ship LLM-based automated answer evaluation and TTS/STT voice UI, cutting manual evaluation effort ~40%.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "LLM APIs",
      "TTS/STT",
      "Razorpay",
      "JWT RBAC",
    ],
  },
  {
    id: "sign-adss",
    role: "Web Development Intern",
    company: "SIGN ADSS (Signboard Manufacturing Co.)",
    location: "India",
    period: "Jan 2024 – Apr 2024",
    summary:
      "Contributed foundational web pages focused on user experience, search visibility, and database-backed lead capture.",
    highlights: [
      "Built responsive website pages improving UX clarity and on-page SEO.",
      "Implemented a contact form connected to database storage for lead capture.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "SEO", "Database Integration"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "MCA",
    fullTitle: "Master of Computer Applications",
    institution: "SFR College for Women, Sivakasi",
    period: "2021 – 2023",
    score: "CGPA: 8.2",
  },
  {
    degree: "BCA",
    fullTitle: "Bachelor of Computer Applications",
    institution: "SFR College for Women, Sivakasi",
    period: "2018 – 2021",
    score: "CGPA: 7.5",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    year: "2026",
    detail: "AI-powered desktop automation and productivity workflows.",
  },
  {
    title: "React Web Development Program + Internship",
    issuer: "Infycle Technologies",
    year: "Sep – Nov 2023",
    detail: "Hands-on React component architecture and practical frontend delivery.",
  },
];
