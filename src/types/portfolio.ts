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

export interface SiteContent {
  hero: {
    name: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contact: {
    email: string;
    location: string;
  };
}

export interface ChatPreset {
  triggers: string[];
  response: string;
}
