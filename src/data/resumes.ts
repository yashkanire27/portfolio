import type { ResumeDossier } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

/**
 * Maps each selectable career profile directly to the verified PDF files
 * stored inside `public/resumes/` (served at `/resumes/<filename>`).
 * Descriptions and skill tags come directly from each PDF's actual contents.
 */
export const RESUME_DOSSIERS: ResumeDossier[] = [
  {
    id: 'software-engineer',
    code: 'DOSSIER-01',
    roleTitle: 'Software Engineer',
    pdfHeadline: 'Software Developer | Full-Stack Developer',
    description:
      'Focused on full-stack web and multi-platform applications, REST API integration, relational database modeling, and responsive React + TypeScript interfaces.',
    skills: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'JWT',
      'Python',
      'Java',
      'MySQL',
    ],
    featuredProjects: [
      'Poultry Farm Billing & Management System',
      'CafeFlow',
      'Punch-App',
      'Autism Connect India',
    ],
    pdfFilename: 'Yash-SDE.pdf',
    downloadFilename: 'Yash_Kanire_Software_Engineer_Resume.pdf',
  },
  {
    id: 'data-analyst',
    code: 'DOSSIER-02',
    roleTitle: 'Data Analyst',
    pdfHeadline: 'Data Analyst | Python | SQL | Power BI',
    description:
      'Centred on data cleaning, preprocessing, exploratory data analysis, SQL querying, Power BI KPI dashboards, Excel reporting, and Python data visualization.',
    skills: [
      'Python',
      'SQL',
      'Power BI',
      'Microsoft Excel',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'EDA',
      'Scikit-learn',
    ],
    featuredProjects: [
      'Sales Analytics Dashboard',
      'Vehicle Insurance Prediction System',
      'Slotify',
      'Autism Connect India',
    ],
    pdfFilename: 'Yash-Data-Analytics.pdf',
    downloadFilename: 'Yash_Kanire_Data_Analyst_Resume.pdf',
  },
  {
    id: 'ai-ml-engineer',
    code: 'DOSSIER-03',
    roleTitle: 'AI / ML Engineer',
    pdfHeadline: 'AI/ML Engineer | Data Science | Generative AI',
    description:
      'Highlights predictive machine learning models, feature engineering, NLP and TF-IDF similarity workflows, FastAPI/Django inference apps, and Gemini & Groq LLM integrations.',
    skills: [
      'Python',
      'Scikit-learn',
      'FastAPI',
      'NLTK',
      'TF-IDF',
      'Gemini API',
      'Groq API',
      'LLM Integration',
      'Django',
      'Flask',
    ],
    featuredProjects: [
      'ResumeAI',
      'MediScanAI',
      'Slotify',
      'Autism Connect India',
    ],
    pdfFilename: 'Yash-AI.pdf',
    downloadFilename: 'Yash_Kanire_AI_ML_Engineer_Resume.pdf',
  },
  {
    id: 'cloud-devops-engineer',
    code: 'DOSSIER-04',
    roleTitle: 'Cloud / DevOps Engineer',
    pdfHeadline: 'Cloud / DevOps Engineer',
    description:
      'Grounded in AWS Cloud Practitioner Essentials, cloud computing fundamentals, backend REST APIs, relational databases, and Git/GitHub engineering workflows.',
    skills: [
      'AWS Cloud Fundamentals',
      'Cloud Computing Concepts',
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Python',
      'MySQL',
      'SQLite',
      'Git & GitHub',
    ],
    featuredProjects: ['Autism Connect India', 'ResumeAI', 'Slotify'],
    pdfFilename: 'Yash-Cloud.pdf',
    downloadFilename: 'Yash_Kanire_Cloud_DevOps_Resume.pdf',
  },
  {
    id: 'master-resume',
    code: 'DOSSIER-05',
    roleTitle: 'Master Resume',
    pdfHeadline: 'Software Developer | AI/ML | Data Analytics | Cloud Fundamentals',
    description:
      'Complete two-page engineering dossier covering full-stack systems, data analytics, machine learning, generative AI, technical training, and all ten builds.',
    skills: [
      'Full-Stack Development',
      'Python',
      'React.js',
      'Node.js',
      'FastAPI',
      'PostgreSQL',
      'Power BI',
      'Scikit-learn',
      'Gemini API',
      'AWS Fundamentals',
    ],
    featuredProjects: [
      'Poultry Farm Billing',
      'CafeFlow',
      'Punch-App',
      'Autism Connect India',
      'ResumeAI',
    ],
    pdfFilename: 'Yash-Master-Resume.pdf',
    downloadFilename: 'Yash_Kanire_Master_Resume.pdf',
  },
];

export function getResumePublicUrl(pdfFilename: string): string {
  return assetUrl(`resumes/${pdfFilename}`);
}

/**
 * Verifies at runtime that the target PDF exists and is served as an actual PDF
 * (preventing SPA fallback HTML from being misreported as available).
 */
export async function verifyPdfExists(
  url: string,
  signal?: AbortSignal
): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD', signal });
    if (!res.ok) return false;
    const contentType = res.headers.get('content-type') || '';
    if (contentType && contentType.includes('text/html')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
