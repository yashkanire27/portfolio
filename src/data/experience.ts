import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'softspera',
    sector: 'LAP 01 // TRAINING & MENTORSHIP',
    role: 'DATA ANALYTICS & PYTHON TRAINER',
    organization: 'Softspera Technology Pvt. Ltd.',
    period: 'June 2026 – December 2026',
    type: 'Training',
    responsibilities: [
      'Conducted practical training in Python Programming, Data Analytics, SQL, Microsoft Excel and Power BI.',
      'Mentored students through programming exercises, data cleaning, visualization and exploratory data analysis.',
      'Designed practical assignments and case studies.',
      'Guided learners in developing dashboards, reports and data-driven applications.',
    ],
  },
  {
    id: 'sunbeam',
    sector: 'LAP 02 // INDUSTRY INTERNSHIP',
    role: 'DATA SCIENCE & MACHINE LEARNING INTERN',
    organization: 'Sunbeam Infotech (CDAC)',
    location: 'Pune',
    period: 'December 2025 – January 2026',
    type: 'Internship',
    responsibilities: [
      'Cleaned and preprocessed datasets using Python, Pandas and NumPy.',
      'Performed exploratory data analysis and visualization.',
      'Developed and evaluated machine learning models using Scikit-learn.',
      'Worked with SQL, Excel and Power BI for reporting and analytics.',
    ],
  },
  {
    id: 'freelance',
    sector: 'LAP 03 // CLIENT DELIVERY',
    role: 'FREELANCE WEB DEVELOPER',
    organization: 'Independent Client Work',
    period: 'Client Engagements',
    type: 'Freelance',
    responsibilities: [
      'Developed responsive websites for client requirements using HTML, CSS and JavaScript.',
      'Integrated REST APIs.',
      'Focused on usability, responsive design and maintainable delivery.',
    ],
  },
  {
    id: 'acses',
    sector: 'LAP 04 // STUDENT LEADERSHIP',
    role: 'SECRETARY — ACSES',
    organization: 'Association of Computer Science & Engineering Students',
    period: 'Departmental Leadership',
    type: 'Leadership',
    responsibilities: [
      'Coordinated technical events and workshops.',
      'Supported student teams and departmental activities.',
      'Assisted with planning, execution and communication.',
    ],
  },
];
