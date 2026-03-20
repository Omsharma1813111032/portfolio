import awardsData from "@/data/awards.json";
import journalData from "@/data/journal.json";
import journeyData from "@/data/journey.json";
import projectsData from "@/data/projects.json";
import siteData from "@/data/site.json";
import skillsData from "@/data/skills.json";
import type {
  AwardItem,
  JournalPost,
  JourneyStep,
  Project,
  SiteContent,
  SkillCategory,
} from "@/types/portfolio";

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") {
    return false;
  }

  const project = value as Project;
  return (
    typeof project.slug === "string" &&
    typeof project.title === "string" &&
    typeof project.summary === "string" &&
    typeof project.role === "string" &&
    typeof project.duration === "string" &&
    typeof project.cover === "string" &&
    isStringArray(project.tags) &&
    !!project.details &&
    typeof project.details.overview === "string" &&
    typeof project.details.problem === "string" &&
    typeof project.details.solution === "string" &&
    isStringArray(project.details.techStack) &&
    Array.isArray(project.details.challenges) &&
    typeof project.details.outcome === "string"
  );
}

function isJourneyStep(value: unknown): value is JourneyStep {
  if (!value || typeof value !== "object") {
    return false;
  }

  const step = value as JourneyStep;
  return (
    typeof step.year === "string" &&
    typeof step.title === "string" &&
    typeof step.description === "string"
  );
}

function isSkillCategory(value: unknown): value is SkillCategory {
  if (!value || typeof value !== "object") {
    return false;
  }

  const category = value as SkillCategory;
  return typeof category.title === "string" && isStringArray(category.items);
}

function isSiteContent(value: unknown): value is SiteContent {
  if (!value || typeof value !== "object") {
    return false;
  }

  const site = value as SiteContent;

  return (
    !!site.hero &&
    typeof site.hero.name === "string" &&
    typeof site.hero.title === "string" &&
    typeof site.hero.subtitle === "string" &&
    typeof site.hero.ctaPrimary === "string" &&
    typeof site.hero.ctaSecondary === "string" &&
    !!site.contact &&
    typeof site.contact.email === "string" &&
    typeof site.contact.location === "string" &&
    (!site.contact.phone || typeof site.contact.phone === "string")
  );
}

function isAwardItem(value: unknown): value is AwardItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const award = value as AwardItem;
  return (
    typeof award.title === "string" &&
    (award.variant === undefined || award.variant === "primary" || award.variant === "accent")
  );
}

function isJournalPost(value: unknown): value is JournalPost {
  if (!value || typeof value !== "object") {
    return false;
  }

  const post = value as JournalPost;
  return (
    typeof post.title === "string" &&
    typeof post.image === "string" &&
    typeof post.link === "string" &&
    typeof post.source === "string"
  );
}

export function getProjects() {
  const parsed = projectsData as unknown;
  return Array.isArray(parsed) ? parsed.filter(isProject) : [];
}

export function getProjectBySlug(slug: string) {
  return getProjects().find((project) => project.slug === slug);
}

export function getJourney() {
  const parsed = journeyData as unknown;
  return Array.isArray(parsed) ? parsed.filter(isJourneyStep) : [];
}

export function getSkills() {
  const parsed = skillsData as unknown;
  return Array.isArray(parsed) ? parsed.filter(isSkillCategory) : [];
}

export function getAwards() {
  const parsed = awardsData as unknown;
  return Array.isArray(parsed) ? parsed.filter(isAwardItem) : [];
}

export function getJournalPosts() {
  const parsed = journalData as unknown;
  return Array.isArray(parsed) ? parsed.filter(isJournalPost) : [];
}

export function getSiteContent() {
  const parsed = siteData as unknown;
  return isSiteContent(parsed)
    ? parsed
    : {
        hero: {
          name: "Your Name",
          title: "Frontend Developer",
          subtitle: "Build interfaces with quality and performance in mind.",
          ctaPrimary: "View Projects",
          ctaSecondary: "Contact Me",
          highlights: ["Production-ready frontend", "Performance-driven UI"],
        },
        contact: {
          email: "your-email@example.com",
          location: "Your Location",
          phone: "+91-000-0000-000",
        },
        links: {
          github: "https://github.com/your-username",
          portfolio: "https://portfolio.example.com",
          linkedin: "https://linkedin.com/in/your-handle",
          resume: "/files/your-resume.pdf",
        },
      };
}
