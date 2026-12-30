export interface ProfileData {
  name: string;
  monogram: string;
  roleHeadline: string;
  roles: string[];
  location: string;
  timezone: string;
  openTo: string[];
  availability: string;
  experienceYears: string;
  heroHeadline: string;
  heroSupport: string;
  aboutHeadline: string;
  aboutLead: string;
  aboutBody: string[];
  contactHeadline: string;
  contactEmail: string;
  phone: string;
  links: {
    linkedin: string;
    github: string;
    portfolio: string;
  };
  verifiedStats: {
    value: string;
    label: string;
    context: string;
  }[];
  disciplines: {
    index: string;
    title: string;
    summary: string;
    focus: string[];
    signal: string;
  }[];
}

export type ProjectCategory =
  | "Media Platform"
  | "Digital Media"
  | "Sports Media"
  | "AI EdTech"
  | "Creative Lab";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  period: string;
  organization: string;
  status: string;
  accent: string;
  motif: "mediaos" | "f4w" | "fadeaway" | "edtech" | "lab";
  overview: string;
  responsibilities: string[];
  technologies: string[];
  challenges: string[];
  decisions: string[];
  results: string[];
  links: {
    label: string;
    url: string;
    kind: "live" | "github" | "internal";
  }[];
}

export type SkillClusterId =
  | "frontend"
  | "backend"
  | "databases"
  | "performance"
  | "ai-realtime"
  | "tools";

export interface SkillCluster {
  id: SkillClusterId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export interface SkillNode {
  id: string;
  name: string;
  cluster: SkillClusterId;
  x: number;
  y: number;
  size: "core" | "major" | "standard";
  connections: string[];
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  platforms?: { label: string; url: string }[];
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  fullTitle: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  detail: string;
}
