import profilePhoto from '../assets/profile-photo.jpg';
import aboutMumbaiNight from '../assets/about-mumbai-night.jpg';
import persistentPhoto from '../assets/persistent-semicolon.jpg';
import sihWinnerPhoto from '../assets/sih-2023-winner.jpg';
import chainifyPreview from '../assets/chainify-preview.jpg';
import vesitConvocation from '../assets/vesit-convocation.jpg';

const BASE = import.meta.env.BASE_URL;

export const profile = {
  name: 'Sujal Patil',
  shortName: 'Sujal',
  role: 'Software Engineer (Full-Stack)',
  location: 'Mumbai, India',
  description:
    'Building scalable, configuration-driven web applications with React.js, TypeScript, Node.js, and PostgreSQL. 2+ years of experience shipping enterprise platforms from scratch.',
  avatar: profilePhoto,
  resumeUrl: `${BASE}resume.pdf`,
  resumeFilename: 'Sujal-Patil-Resume.pdf',
  email: 'sujalcode@gmail.com',
  socials: [
    {
      name: 'LinkedIn',
      handle: 'in/sujaljp',
      url: 'https://www.linkedin.com/in/sujaljp/',
      icon: 'uil uil-linkedin-alt',
      boxIcon: 'bx bxl-linkedin',
    },
    {
      name: 'GitHub',
      handle: '@Sujaljp',
      url: 'https://github.com/Sujaljp',
      icon: 'uil uil-github-alt',
      boxIcon: 'bx bxl-github',
    },
    {
      name: 'X (Twitter)',
      handle: '@sujaljp',
      url: 'https://x.com/sujaljp',
      icon: 'bx bxl-twitter',
      boxIcon: 'bx bxl-twitter',
      customSvg: true,
    },
  ],
};

export const about = {
  image: aboutMumbaiNight,
  imageAlt: 'Sujal Patil by the Mumbai seafront at night',
  stats: [
    {
      icon: 'bx bx-briefcase-alt',
      title: 'Experience',
      subtitle: '2+ Years',
    },
    {
      icon: 'bx bx-trophy',
      title: 'SIH 2023',
      subtitle: 'National Winner',
    },
    {
      icon: 'bx bx-award',
      title: 'B.E. Comp Engg',
      subtitle: 'VESIT · 8.59 CGPA',
    },
  ],
  description:
    'Full-Stack Software Engineer at Dark Horse Digital based in Mumbai. I build scalable, configuration-driven web applications with React.js, TypeScript, Node.js, and PostgreSQL — from migrating legacy enterprise platforms to shipping dynamic form and rule engines.',
};

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'Java', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React.js', 'Redux', 'Context API', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs', 'DBMS'],
  },
  {
    id: 'tools',
    title: 'Tools & Fundamentals',
    skills: [
      'Git',
      'Postman',
      'Linux',
      'Data Structures & Algorithms',
      'System Design (LLD, HLD)',
    ],
  },
];

export const experience = [
  {
    id: 'dark-horse-digital',
    company: 'Dark Horse Digital',
    role: 'Software Engineer',
    location: 'Mumbai, India',
    period: 'June 2024 – Present',
    highlights: [
      'Migrated a legacy Claims Processing Platform to a modern React.js, TypeScript, and Node.js architecture, reducing processing latency by approximately 40% and improving daily operational efficiency.',
      'Collaborated directly with product stakeholders to onboard a major enterprise client (Pramerica Life), developing a modular React.js frontend and PostgreSQL database-driven backend to integrate a multi-variant insurance product on strict deadlines.',
      'Designed a configuration-driven architecture utilizing PostgreSQL master databases for business conditions, decreasing time-to-market for new feature rollouts by 3 weeks without requiring core code refactoring.',
    ],
  },
];

export const caseStudies = [
  {
    id: 'dynamic-form-engine',
    index: '01',
    title: 'Dynamic 150+ Field Form Engine',
    category: 'Enterprise Architecture',
    proprietary: true,
    techStack: ['React.js', 'TypeScript', 'Redux / Context API', 'Node.js', 'Express.js'],
    problem:
      'Enterprise insurance issuance required 150+ interdependent fields spread across 10 nested tabs, where changes in one tab dynamically altered validations and requirements across others.',
    architecture:
      'Built a state-managed dynamic form engine with real-time tab-wise validation and cross-field dependency tracking. Consolidated form submission into a single optimized API payload alongside Life Asia enterprise API synchronization and Base64 DMS document viewing.',
    impact: [
      { metric: '80% reduction', detail: 'in server API calls' },
      { metric: '~40% reduction', detail: 'in overall platform processing latency' },
    ],
  },
  {
    id: 'hierarchical-rule-engine',
    index: '02',
    title: 'Configuration-Driven Hierarchical Rule Engine',
    category: 'Enterprise Architecture',
    proprietary: true,
    techStack: ['Node.js', 'Express.js', 'PostgreSQL', 'React.js'],
    problem:
      'Rigid multi-band approval workflows slowed down procurement and claims verification, and every business rule adjustment required core code changes and redeployments.',
    architecture:
      'Engineered a database-driven rule engine backed by PostgreSQL master tables that dynamically evaluates organizational hierarchies and automatically skips redundant approval bands.',
    impact: [
      { metric: 'Up to 50% faster', detail: 'verification and approval workflows' },
      { metric: '3 weeks faster', detail: 'time-to-market for new feature rollouts' },
    ],
  },
];

export const projects = [
  {
    id: 'sih-2023',
    title: 'Smart India Hackathon 2023',
    badge: 'National Winner (1st in India)',
    subtitle: 'Dec 2023 · Ministry of Jal Shakti',
    featured: true,
    image: sihWinnerPhoto,
    imageAlt: 'Team Hash Coders holding the Smart India Hackathon 2023 Winner check',
    imagePosition: 'center 25%',
    highlights: [
      'Built a lightweight, accessible Progressive Web App (PWA) to crowdsource water-related issues across India.',
      'Owned frontend architecture, user authentication, and blockchain-based monetary transactions with wallet abstraction; presented the technical architecture directly to government ministry officials.',
    ],
    techStack: ['PWA', 'Frontend Architecture', 'Auth', 'Blockchain'],
  },
  {
    id: 'chainify',
    title: 'Chainify',
    badge: 'Project',
    subtitle: 'React.js, Express.js, Hyperledger Fabric',
    image: chainifyPreview,
    imageAlt: 'Chainify web application landing screen',
    imagePosition: 'center center',
    highlights: [
      'Collaborated in a 4-person team to build a tamper-resistant, enterprise-grade land registration system on Hyperledger Fabric, replacing error-prone paper-based workflows.',
    ],
    techStack: ['React.js', 'Express.js', 'Hyperledger Fabric'],
    githubUrl: 'https://github.com/Sujaljp/Land-registry-using-Hyperledger-Fabric-',
  },
  {
    id: 'bankwiz',
    title: 'Bankwiz',
    badge: 'Hackathon',
    subtitle: 'Persistent Semicolon 2023 · React.js, Yahoo Finance API',
    image: persistentPhoto,
    imageAlt: 'Sujal Patil receiving certificate at Persistent Semicolon 2023',
    imagePosition: 'center 20%',
    highlights: [
      'Developed corporate banking frontend integrations featuring real-time market data widgets for the Persistent Semicolon 2023 hackathon.',
    ],
    techStack: ['React.js', 'Yahoo Finance API'],
    githubUrl: 'https://github.com/Sujaljp/bankwiz',
  },
];

export const education = [
  {
    id: 'vesit-be',
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: "Vivekanand Education Society's Institute of Technology (VESIT), Mumbai, India",
    period: 'May 2024',
    cgpa: '8.59',
    image: vesitConvocation,
    imageAlt: 'Sujal Patil receiving degree certificate at VESIT Convocation',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Object-Oriented Programming',
      'Software Engineering',
    ],
  },
];

export const navItems = [
  { id: 'home', label: 'Home', icon: 'uil uil-estate' },
  { id: 'about', label: 'About', icon: 'uil uil-user' },
  { id: 'skills', label: 'Skills', icon: 'uil uil-file-alt' },
  { id: 'experience', label: 'Experience', icon: 'uil uil-briefcase-alt' },
  { id: 'education', label: 'Education', icon: 'uil uil-graduation-cap' },
  { id: 'projects', label: 'Projects', icon: 'uil uil-scenery' },
  { id: 'case-studies', label: 'Case Studies', icon: 'uil uil-layer-group' },
  { id: 'contact', label: 'Contact', icon: 'uil uil-message' },
];
