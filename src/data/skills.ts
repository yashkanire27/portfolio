import type { SkillDepartment } from '../types/portfolio';

export const SKILL_DEPARTMENTS: SkillDepartment[] = [
  {
    id: 'software-engineering',
    code: 'DEPT-01',
    title: 'SOFTWARE ENGINEERING',
    subtitle: 'Full-Stack Applications, APIs & Core Languages',
    telemetryTag: 'CHASSIS // APPLICATION ARCHITECTURE',
    description:
      'Building structured user interfaces, RESTful backend services, and cross-platform applications with clean, maintainable code.',
    groups: [
      {
        group: 'Programming',
        items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'SQL'],
      },
      {
        group: 'Frontend',
        items: ['HTML5', 'CSS3', 'React.js', 'React Native', 'Tailwind CSS'],
      },
      {
        group: 'Backend',
        items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs'],
      },
    ],
  },
  {
    id: 'data-intelligence',
    code: 'DEPT-02',
    title: 'DATA & INTELLIGENCE',
    subtitle: 'Analytics, Machine Learning & Generative AI Workflows',
    telemetryTag: 'AERO // INSIGHT & PREDICTION ENGINE',
    description:
      'Transforming raw datasets into structured insights, predictive models, interactive BI dashboards, and LLM-assisted workflows.',
    groups: [
      {
        group: 'Data Analytics',
        items: ['Microsoft Excel', 'Power BI', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      },
      {
        group: 'Analytics',
        items: [
          'Data Cleaning',
          'Data Validation',
          'Exploratory Data Analysis',
          'Data Visualization',
          'Dashboard Development',
          'Reporting',
        ],
      },
      {
        group: 'Machine Learning',
        items: [
          'Scikit-learn',
          'Data Preprocessing',
          'Feature Engineering',
          'Classification',
          'Regression',
          'Model Training and Evaluation',
        ],
      },
      {
        group: 'Generative AI & NLP',
        items: [
          'Gemini API',
          'Groq API',
          'Prompt Engineering',
          'LLM Integration',
          'NLP',
          'TF-IDF',
          'Text Processing',
        ],
      },
    ],
  },
  {
    id: 'systems-infrastructure',
    code: 'DEPT-03',
    title: 'SYSTEMS & INFRASTRUCTURE',
    subtitle: 'Databases, Cloud Fundamentals & Engineering Tooling',
    telemetryTag: 'POWER UNIT // STORAGE & ENVIRONMENT',
    description:
      'Managing relational and NoSQL data stores alongside foundational cloud concepts, version control, and developer workflows.',
    groups: [
      {
        group: 'Databases',
        items: ['MySQL', 'PostgreSQL', 'SQLite', 'Supabase', 'Redis', 'Neon', 'Firebase', 'Firestore'],
      },
      {
        group: 'Cloud & DevOps Fundamentals',
        items: [
          'AWS Cloud Fundamentals',
          'Cloud Computing Concepts',
          'Git',
          'GitHub',
          'Deployment Workflows',
        ],
      },
      {
        group: 'Tools',
        items: ['VS Code', 'Jupyter Notebook', 'Google Colab'],
      },
      {
        group: 'Core Concepts',
        items: ['DBMS', 'OOP', 'Problem Solving', 'Database Management'],
      },
    ],
  },
];
