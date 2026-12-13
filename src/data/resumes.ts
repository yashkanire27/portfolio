import type { ResumeDossier } from '../types/portfolio';

/**
 * Automatically detects actual PDF files placed inside `src/assets/resumes/`.
 * When a PDF file exists, Vite bundles it and exposes a genuine download URL.
 * When missing, the UI renders an honest placeholder instructing which file to add.
 */
const resumeModules = import.meta.glob('../assets/resumes/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const RESUME_DOSSIERS: ResumeDossier[] = [
  {
    id: 'master',
    code: 'DOSSIER-01',
    category: 'Master Resume',
    description:
      'Complete engineering overview combining software development, data analytics, machine learning, technical training, and leadership.',
    targetRoles: ['General SWE', 'Graduate Engineer', 'Cross-Domain Roles'],
    expectedFilename: 'Yash_Kanire_Master_Resume.pdf',
    directoryHint: 'src/assets/resumes/Yash_Kanire_Master_Resume.pdf',
  },
  {
    id: 'software-dev',
    code: 'DOSSIER-02',
    category: 'Software Development Resume',
    description:
      'Focused on React.js, TypeScript, Node.js, Express.js, FastAPI, Django, PostgreSQL, MySQL, and full-stack product builds.',
    targetRoles: ['Full-Stack Developer', 'Frontend Engineer', 'Backend Developer'],
    expectedFilename: 'Yash_Kanire_Software_Development_Resume.pdf',
    directoryHint: 'src/assets/resumes/Yash_Kanire_Software_Development_Resume.pdf',
  },
  {
    id: 'data-analytics',
    code: 'DOSSIER-03',
    category: 'Data Analytics Resume',
    description:
      'Highlights Python, SQL, Power BI, Microsoft Excel, Pandas, exploratory data analysis, dashboard reporting, and trainer experience.',
    targetRoles: ['Data Analyst', 'BI Developer', 'Analytics Trainer'],
    expectedFilename: 'Yash_Kanire_Data_Analytics_Resume.pdf',
    directoryHint: 'src/assets/resumes/Yash_Kanire_Data_Analytics_Resume.pdf',
  },
  {
    id: 'ai-ml',
    code: 'DOSSIER-04',
    category: 'AI / ML Resume',
    description:
      'Centred on Scikit-learn, NLP, TF-IDF, feature engineering, Gemini & Groq LLM integrations, and ML projects including ResumeAI and Slotify.',
    targetRoles: ['ML Intern / Engineer', 'NLP Developer', 'Applied AI Builder'],
    expectedFilename: 'Yash_Kanire_AI_ML_Resume.pdf',
    directoryHint: 'src/assets/resumes/Yash_Kanire_AI_ML_Resume.pdf',
  },
  {
    id: 'cloud-devops',
    code: 'DOSSIER-05',
    category: 'Cloud / DevOps Fundamentals Resume',
    description:
      'Emphasizes AWS Cloud Fundamentals, deployment workflows, Git/GitHub, Linux/SQL tooling, and relational/cloud database foundations.',
    targetRoles: ['Cloud Fundamentals Trainee', 'Junior Platform Support'],
    expectedFilename: 'Yash_Kanire_Cloud_DevOps_Resume.pdf',
    directoryHint: 'src/assets/resumes/Yash_Kanire_Cloud_DevOps_Resume.pdf',
  },
];

export function resolveResumeUrl(expectedFilename: string): string | null {
  const matchKey = Object.keys(resumeModules).find((path) =>
    path.endsWith(`/${expectedFilename}`)
  );
  return matchKey ? resumeModules[matchKey] : null;
}
