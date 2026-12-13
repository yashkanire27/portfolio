export type ProjectCategory =
  | 'Software Development'
  | 'Data Analytics'
  | 'AI / Machine Learning'
  | 'Mobile Applications'
  | 'Client Work';

export type ProjectFilter = 'All Projects' | ProjectCategory;

export type ProjectEngagementType =
  | 'Ongoing'
  | 'Academic'
  | 'Collaborative'
  | 'Completed'
  | 'Personal'
  | 'Client';

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  category: ProjectCategory;
  filterCategories: ProjectCategory[];
  engagementType: ProjectEngagementType;
  statusLabel: string;
  description: string;
  technologies: string[];
  features: string[];
  contribution: string;
  disclaimer?: string;
  githubUrl?: string;
  liveUrl?: string;
  repositoryNote: string;
  visualTheme: 'pos' | 'billing' | 'community' | 'mobile' | 'nlp' | 'medical' | 'algo' | 'bi' | 'insurance' | 'safety';
  accentColor: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface SkillDepartment {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  telemetryTag: string;
  description: string;
  groups: SkillGroup[];
}

export interface ExperienceItem {
  id: string;
  sector: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: 'Training' | 'Internship' | 'Freelance' | 'Leadership';
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  period: string;
  metric?: string;
  notes?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Programming' | 'Data & AI' | 'Cloud & Security' | 'Simulation';
  year?: string;
  credentialUrl?: string;
}

export interface ResumeDossier {
  id: string;
  code: string;
  roleTitle: string;
  pdfHeadline: string;
  description: string;
  skills: string[];
  featuredProjects: string[];
  pdfFilename: string;
  downloadFilename: string;
}
