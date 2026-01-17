
export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  link?: string;
  details?: string[];
  gallery?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location?: string;
  period: string;
  role: string;
  description?: string[];
  isHighlight?: boolean;
  category: string[];
  images?: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
}
