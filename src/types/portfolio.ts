export interface ProjectSection {
  title: string;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  duration: string;
  cover: string;
  tags: string[];
  links: {
    live?: string;
    github?: string;
  };
  details: {
    overview: string;
    problem: string;
    solution: string;
    techStack: string[];
    challenges: ProjectSection[];
    outcome: string;
  };
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface JourneyStep {
  year: string;
  title: string;
  description: string;
}

export interface AwardItem {
  title: string;
  variant?: "primary" | "accent";
}

export interface SiteContent {
  hero: {
    name: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    highlights?: string[];
  };
  contact: {
    email: string;
    location: string;
    phone?: string;
  };
  links?: {
    github?: string;
    portfolio?: string;
    linkedin?: string;
    resume?: string;
  };
}

export interface ChatPreset {
  triggers: string[];
  response: string;
}

export interface JournalPost {
  title: string;
  image: string;
  link: string;
  source: string;
}
