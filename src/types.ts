export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  activities: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  demoUrl: string;
  githubUrl?: string;
  isFeatured?: boolean;
  isFictional?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}