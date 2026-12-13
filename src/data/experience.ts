export interface PitStopExperience {
  id: string;
  stopCode: string;
  pitTitle: string;
  role: string;
  organization?: string;
  period?: string;
  /** Normalized position 0..1 along the open-ended career circuit path */
  trackProgress: number;
  responsibilities: string[];
}

export const PIT_STOP_EXPERIENCES: PitStopExperience[] = [
  {
    id: 'pit-01-training',
    stopCode: 'PIT STOP 01',
    pitTitle: 'TECHNICAL TRAINING',
    role: 'Data Analytics & Python Trainer',
    organization: 'Softspera Technology Pvt. Ltd.',
    period: 'June 2026 – December 2026',
    trackProgress: 0.16,
    responsibilities: [
      'Conducted practical training in Python, SQL, Excel, Power BI and Data Analytics.',
      'Mentored students through programming and analytics exercises.',
      'Guided learners through data cleaning, EDA and visualization.',
      'Developed practical assignments and case studies.',
    ],
  },
  {
    id: 'pit-02-internship',
    stopCode: 'PIT STOP 02',
    pitTitle: 'INDUSTRY EXPOSURE',
    role: 'Data Science & Machine Learning Intern',
    organization: 'Sunbeam Infotech (CDAC), Pune',
    period: 'December 2025 – January 2026',
    trackProgress: 0.41,
    responsibilities: [
      'Worked with Python, Pandas and NumPy.',
      'Performed exploratory data analysis.',
      'Explored machine learning workflows using Scikit-learn.',
      'Worked with SQL, Excel and Power BI.',
    ],
  },
  {
    id: 'pit-03-freelance',
    stopCode: 'PIT STOP 03',
    pitTitle: 'INDEPENDENT BUILDS',
    role: 'Freelance Web Developer',
    trackProgress: 0.66,
    responsibilities: [
      'Developed responsive websites for client requirements.',
      'Worked on frontend development and UI implementation.',
      'Integrated APIs.',
      'Focused on usability and responsive layouts.',
      'Worked on practical digital solutions for businesses.',
    ],
  },
  {
    id: 'pit-04-leadership',
    stopCode: 'PIT STOP 04',
    pitTitle: 'LEADERSHIP & COLLABORATION',
    role: 'Secretary — ACSES',
    organization: 'Association of Computer Science & Engineering Students',
    trackProgress: 0.88,
    responsibilities: [
      'Coordinated technical events and workshops.',
      'Supported student teams and departmental activities.',
      'Participated in planning and execution.',
      'Developed communication, leadership and coordination skills.',
    ],
  },
];
