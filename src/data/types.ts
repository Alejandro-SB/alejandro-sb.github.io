export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  ogImage: string;
  siteDescription: string;
}

export interface I18nString {
  es: string;
  en: string;
}

export interface Project {
  title: string;
  description: I18nString;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  iconSlug: string;
}

export interface SkillCategory {
  category: "Languages" | "Frameworks" | "Tools";
  skills: Skill[];
}

export type Tech =
  | "C#"
  | ".NET"
  | "jQuery"
  | "Vue"
  | "React"
  | "F#"
  | "Rust"
  | "Elixir"
  | "TypeScript"
  | "JavaScript"
  | "KnockoutJS"
  | "AWS"
  | "SQL"
  | "Azure"
  | "Docker";

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  jobLocation?: string;
  startDate: string;
  endDate?: string;
  bullets: I18nString[];
  techStack: Tech[];
}

export interface EducationItem {
  degree: I18nString;
  field: I18nString;
  institution: string;
  institutionUrl?: string;
  startYear: number;
  endYear: number | "Present";
  gpa?: string;
  highlights?: string[];
}
