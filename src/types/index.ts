export type ProjectCategory =
  | "All"
  | "Marketing & Branding"
  | "Business Development"
  | "Aerospace & Defence"
  | "Corporate Partnerships"
  | "Social Impact & Sustainability"
  | "Academic Projects";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  myRole: string;
  status: "Documented Experience" | "Case Study in Development";
  overview: string;
  objective: string;
  myContribution: string[];
  approach: string[];
  deliverables: string[];
  outcomes: string;
  relevantSkills: string[];
  imagePlaceholderText: string;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  role: string;
  period: string;
  location: string;
  status: "Current Engagement" | "Internship Completed";
  overview: string;
  myResponsibilities: string[];
  skillsDeveloped: string[];
  contributions: string[];
  featuredInCloserLook?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: "In Progress" | "Completed";
  focus: string;
  details: string[];
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  description: string;
  status: "Verified Participation" | "Professional Credential" | "Pending Documentation Upload";
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: "Practiced Experience" | "Active Development" | "Working Proficiency" | "Native / Fluent";
    context: string;
  }[];
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  linkedInUrl: string;
  email: string;
  introduction: string;
  currentEducation: string;
  previousEducation: string;
  professionalInterests: string[];
  careerDirection: string;
  closerLookCards: {
    id: string;
    title: string;
    description: string;
    link: string;
    badge: string;
  }[];
}
