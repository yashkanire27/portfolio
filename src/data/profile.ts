import type { EducationItem } from '../types/portfolio';

export const PROFILE = {
  name: 'Yash Kanire',
  firstName: 'Yash',
  lastName: 'Kanire',
  monogram: 'YK',
  racingNumber: '27',
  headlineLine1: 'ENGINEERED TO BUILD.',
  headlineLine2: 'DRIVEN TO INNOVATE.',
  positioning: 'Software Developer | AI/ML | Data Analytics | Cloud Fundamentals',
  supportingDomains: 'Software Development. Data Intelligence. Artificial Intelligence.',
  heroIntro:
    "I'm Yash — a Computer Science undergraduate who enjoys building digital products, transforming data into insights and exploring intelligent technologies.",
  location: 'Kolhapur, Maharashtra, India',
  email: 'yashkanire27@gmail.com',
  github: 'https://github.com/yashkanire27',
  linkedin: 'https://linkedin.com/in/yash-kanire-55b290311',
  portfolioRepo: 'https://github.com/yashkanire27/portfolio',
  year: '2026',
  about: {
    heading: 'BEHIND THE HELMET.',
    subheading: 'Every great performance begins with understanding the machine.',
    paragraphs: [
      "I am a Computer Science and Engineering undergraduate at DKTE's Textile & Engineering Institute, Ichalkaranji.",
      'My interests span software development, data analytics, machine learning and emerging technologies.',
      'Through practical projects, technical training and development experience, I have explored building web applications, working with data, developing intelligent solutions and mentoring learners.',
      'I enjoy approaching problems from both technical and practical perspectives.',
    ],
    pillars: [
      {
        number: '01',
        title: 'ENGINEERING MINDSET',
        description: 'Building functional and maintainable digital solutions.',
      },
      {
        number: '02',
        title: 'ANALYTICAL THINKING',
        description: 'Turning structured information into useful insights.',
      },
      {
        number: '03',
        title: 'CONTINUOUS LEARNING',
        description: 'Exploring new technologies and improving technical capabilities.',
      },
      {
        number: '04',
        title: 'COMMUNICATION & COLLABORATION',
        description: 'Sharing knowledge, mentoring learners and working with teams.',
      },
    ],
  },
  beyondCode: {
    heading: 'THE HUMAN BEHIND THE ENGINEERING.',
    subheading:
      'Great engineering is built in the briefing room as much as on the circuit — through clarity, mentorship, and dependable collaboration.',
    strengths: [
      {
        code: '01',
        title: 'Technical Training',
        detail: 'Delivered structured sessions in Python, SQL, Excel, Power BI, and analytics workflows.',
      },
      {
        code: '02',
        title: 'Student Mentoring',
        detail: 'Guided learners through programming fundamentals, debugging, and hands-on case studies.',
      },
      {
        code: '03',
        title: 'Professional Communication',
        detail: 'Translating technical concepts clearly across learners, peers, and stakeholders.',
      },
      {
        code: '04',
        title: 'Team Coordination',
        detail: 'Collaborating across academic mega projects and technical student communities.',
      },
      {
        code: '05',
        title: 'Leadership',
        detail: 'Serving as Secretary of ACSES to support departmental initiatives and student teams.',
      },
      {
        code: '06',
        title: 'Event & Workshop Organization',
        detail: 'Planning and executing technical workshops, coding activities, and peer learning.',
      },
      {
        code: '07',
        title: 'Client Requirement Understanding',
        detail: 'Scoping practical business needs into responsive websites and billing workflows.',
      },
      {
        code: '08',
        title: 'Problem Solving',
        detail: 'Breaking down ambiguous challenges into structured, testable engineering steps.',
      },
      {
        code: '09',
        title: 'Analytical Thinking',
        detail: 'Cleaning, validating, and interpreting datasets before drawing technical conclusions.',
      },
      {
        code: '10',
        title: 'Documentation & Reporting',
        detail: 'Authoring clear assignments, dashboards, and maintainable project documentation.',
      },
    ],
  },
} as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    level: 'SECTOR 01 // UNDERGRADUATE',
    degree: 'B.Tech — Computer Science & Engineering',
    institution: "DKTE's Textile & Engineering Institute, Ichalkaranji",
    period: '2024 – 2027',
    metric: 'CGPA: 7.62 / 10',
    notes: 'Core focus in software engineering, database management, data analytics, and machine learning.',
  },
  {
    id: 'hsc',
    level: 'SECTOR 02 // HIGHER SECONDARY',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Zeal International School and Junior College, Sangli',
    period: '2023',
    notes: 'Science and mathematics foundation preparing for engineering studies.',
  },
  {
    id: 'ssc',
    level: 'SECTOR 03 // SECONDARY',
    degree: 'Secondary School Certificate (SSC)',
    institution: "My Mother's Education Society's My School, Chipri",
    period: '2021',
    metric: 'Percentage: 95.83%',
    notes: 'Strong academic discipline and foundational analytical performance.',
  },
];
