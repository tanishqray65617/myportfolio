export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  dates: string;
  location: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'AI / ML' | 'FULL-STACK' | 'WEB';
  period: string;
  context: string;
  summary: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ResearchItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  status: string;
  summary: string;
  architecture: string[];
  projectId?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export const ABOUT_DATA = {
  headline:
    'Building AI-driven systems at the intersection of agentic workflows, applied machine learning, and expressive web engineering.',
  bio: [
    'Currently pursuing a B.Tech in Artificial Intelligence & Data Science at NMIMS Indore (8.9 CGPA), I work at the intersection of full-stack development and applied AI—turning research concepts into functional, product-driven software.',
    'From autonomous multi-agent pipelines with Hermes Agent and n8n to deep learning radiograph analysis and geospatial decision support systems, my focus is on real-world usability in public systems, automation, and intelligent tooling.',
  ],
  education: [
    {
      institution: 'NMIMS Indore',
      degree: 'B.Tech, Artificial Intelligence & Data Science',
      period: 'Jul 2024 – Present',
      metric: '8.9 CGPA',
    },
    {
      institution: 'Greenfield Public School',
      degree: 'Class XII',
      period: 'Mar 2023 – Mar 2024',
      metric: '92%',
    },
  ],
} as const;

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'infotact',
    role: 'Data Science & Machine Learning Intern',
    organization: 'Infotact Solutions',
    type: 'Internship',
    dates: 'Sep 2026 – Present',
    location: 'Indore · Remote',
    summary:
      'Developing end-to-end machine learning models, data preprocessing pipelines, and analytical workflows in Python (Pandas, NumPy, Scikit-Learn, PyTorch).',
  },
  {
    id: 'asr-aviation',
    role: 'AI Developer Intern',
    organization: 'ASR Aviation',
    type: 'Internship',
    dates: 'Sep 2026 – Present',
    location: 'Indore · Remote',
    summary:
      'Architecting autonomous agentic workflows using Hermes Agent, n8n, OpenRouter, and Python—including an AI Sales Agent, B2B Lead Generation System, and an open-weight AI Content Studio.',
  },
  {
    id: 'gdg-organiser',
    role: 'GDG on Campus Organiser',
    organization: "GDGC SVKM's NMIMS",
    type: 'Leadership',
    dates: 'Sep 2026 – Present',
    location: 'Indore · On-site',
    summary:
      'Leading developer community initiatives, technical events, and collaborative learning programs at NMIMS Indore.',
  },
  {
    id: 'eway',
    role: 'Full Stack Developer',
    organization: 'Eway IT Solutions Pvt. Ltd.',
    type: 'Internship',
    dates: 'May 2026 – Jul 2026',
    location: 'Ujjain · On-site',
    summary:
      'Collaborated on HRCRM, a recruitment and workforce management platform built with React, Vite, Tailwind CSS, Zustand, Supabase (PostgreSQL, Auth, Storage), and Edge Functions with RBAC.',
  },
  {
    id: 'turing-club',
    role: 'Development OC',
    organization: 'Turing Club',
    type: 'Part-time',
    dates: 'Oct 2025 – May 2026',
    location: 'Indore · On-site',
    summary:
      'Led web development initiatives and technical coordination for student engineering projects.',
  },
  {
    id: 'gdg-core',
    role: 'GDG-on Campus Technical Core Member',
    organization: "GDGC SVKM's NMIMS",
    type: 'Part-time',
    dates: 'Aug 2024 – Aug 2026',
    location: 'Indore',
    summary:
      'Designed and built quiz software for HITNEXT 2025, authored challenge content, and supported Cloud Jams and developer workshops.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'marrow',
    index: '01',
    title: 'Marrow',
    category: 'AI / ML',
    period: 'Mar 2026 – Apr 2026',
    context: 'NMIMS Indore · IEEE Submission',
    summary:
      'Deep learning-based musculoskeletal radiograph analysis and bone fracture detection platform powered by DenseNet121.',
    tech: ['Python', 'TensorFlow', 'Keras', 'DenseNet121', 'Computer Vision'],
    liveUrl: 'https://marrow-website-tau.vercel.app/',
    githubUrl:
      'https://github.com/tanishqray65617/Musco-skeletal-radiograph-detection-using-DenseNet121',
  },
  {
    id: 'orion',
    index: '02',
    title: 'Orion — AEO, SEO & Content Generation Workflow Dashboard',
    category: 'FULL-STACK',
    period: '',
    context: '',
    summary: 'A dashboard for AEO, SEO, and content generation workflows.',
    tech: [],
  },
  {
    id: 'enroute',
    index: '03',
    title: 'EnRoute',
    category: 'FULL-STACK',
    period: 'Aug 2026 – Oct 2026',
    context: 'NMIMS Indore',
    summary:
      'Real-time Android campus bus tracking system supporting dedicated hardware GPS devices and phone-based tracking with live locations, speed, routes, and arrival timings.',
    tech: ['Android SDK', 'Java', 'GPS Telemetry'],
  },
  {
    id: 'hrcrm',
    index: '04',
    title: 'HRCRM',
    category: 'FULL-STACK',
    period: 'May 2026 – Jul 2026',
    context: 'Eway IT Solutions',
    summary:
      'Centralized recruitment and workforce management platform with role-based dashboards, secure document storage, and RBAC.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://hrcrm-orcin.vercel.app/',
    githubUrl: 'https://github.com/tanishqray65617/HRCRM',
  },
  {
    id: 'urus',
    index: '05',
    title: 'URUS — Energy Marketplace',
    category: 'FULL-STACK',
    period: 'Mar 2026',
    context: 'TechNext Hackathon · Track 2 Winner',
    summary:
      'Decentralized peer-to-peer renewable energy marketplace with biometric verification (Aadhaar + facial recognition), real-time exchange, and investor analytics.',
    tech: ['React', 'Node.js', 'Express', 'Supabase', 'face-api.js'],
  },
  {
    id: 'stranger-things',
    index: '06',
    title: 'Stranger Things: The Game',
    category: 'WEB',
    period: 'Feb 2026',
    context: 'IDEATHON-2026 · GDG NMIMS',
    summary:
      'Scrollytelling concept game launch website featuring choreographed motion, fandom archive, and interactive mini-experiences.',
    tech: ['React', 'Framer Motion', 'Scrollytelling'],
    liveUrl: 'https://stranger-things-omega-rose.vercel.app/',
  },
  {
    id: 'aerion',
    index: '07',
    title: 'Aerion — Lead Generation n8n Workflow',
    category: 'FULL-STACK',
    period: '',
    context: '',
    summary: 'A lead generation workflow built with n8n.',
    tech: ['n8n'],
  },
  {
    id: 'clearspeak',
    index: '08',
    title: 'ClearSpeak',
    category: 'AI / ML',
    period: '',
    context: '',
    summary: 'A multilingual speech assistant for Deaf and hard-of-hearing users.',
    tech: [],
  },
];

export const EXPLORE_PROJECTS: { title: string; liveUrl?: string }[] = [
  { title: 'Atmograph' },
  { title: 'Ecotwin' },
  { title: 'ResourceHub', liveUrl: 'https://elegant-speculoos-e185a9.netlify.app/' },
  { title: 'CMEUJJAIN', liveUrl: 'https://cmeujjain.in/' },
  { title: 'RakmeMarine', liveUrl: 'https://www.rakmemarine.com/' },
  { title: 'GoldenScan' },
  { title: 'Hitnext2026' },
  { title: 'VanNetra FRA Atlas' },
  { title: 'YT Automation Clipper' },
];

export const RESEARCH_DATA: ResearchItem[] = [
  {
    id: 'marrow-research',
    index: 'R—01',
    title: 'Musculoskeletal Radiograph Fracture Detection',
    domain: 'Medical Imaging · Deep Learning',
    status: 'Presented at ADCIS 2026 · Accepted for Springer proceedings',
    summary:
      'Evaluated DenseNet121 convolutional architectures for automated bone fracture classification across musculoskeletal X-ray datasets, paired with an accessible web diagnostic interface.',
    architecture: ['DenseNet121', 'TensorFlow / Keras', 'Transfer Learning', 'Grad-CAM'],
    projectId: 'marrow',
    liveUrl: 'https://marrow-website-tau.vercel.app/',
    githubUrl:
      'https://github.com/tanishqray65617/Musco-skeletal-radiograph-detection-using-DenseNet121',
  },
  {
    id: 'fra-atlas',
    index: 'R—02',
    title: 'FRA Atlas — Geospatial Claims Decision Support',
    domain: 'Geospatial Intelligence · Public Systems',
    status: 'Applied Research System',
    summary:
      'AI-powered government claims management system combining satellite/geospatial imagery analysis with a structured decision support system to digitally verify and manage land claims.',
    architecture: ['Geospatial Imagery', 'Decision Support System', 'Python', 'AI Verification'],
  },
  {
    id: 'clearspeak',
    index: 'R—03',
    title: 'ClearSpeak — Multilingual Speech Assistant',
    domain: 'Accessibility · Speech Assistance',
    status: 'Research Project',
    summary: 'A multilingual speech assistant for Deaf and hard-of-hearing people.',
    architecture: [],
  },
];

export const SKILLS_GROUPS = [
  {
    category: 'AI, ML & Data Science',
    items: [
      'Python',
      'PyTorch',
      'TensorFlow / Keras',
      'Scikit-Learn',
      'Pandas & NumPy',
      'Computer Vision',
      'Geospatial Intelligence',
      'Medical Imaging',
    ],
  },
  {
    category: 'Agentic Systems & Automation',
    items: [
      'Hermes Agent',
      'n8n Workflows',
      'OpenRouter',
      'Autonomous Sales & Lead Agents',
      'AI Content Pipelines',
    ],
  },
  {
    category: 'Full-Stack & Creative Web',
    items: [
      'React & TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP & Lenis',
      'Node.js & Express',
      'Supabase & PostgreSQL',
      'Zustand',
      'Android SDK (Java)',
    ],
  },
] as const;

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: 'Google AI Professional',
    issuer: 'Google',
    date: 'Dec 2026',
    credentialId: 'S7BK4MEBFRW3',
  },
  {
    title: 'Machine Learning with Python: Build Real-World ML Models',
    issuer: 'IBM',
    date: 'Dec 2026',
    credentialId: 'OH0L0R2UKSED',
  },
  {
    title: '100 Days of Code™: The Complete Python Pro Bootcamp',
    issuer: 'Udemy',
    date: 'Dec 2026',
    credentialId: 'UC-dffcb826-6d50-48f0-9ea1-d7b95cb53beb',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    date: 'Oct 2026',
    credentialId: '50QMREUVVJ0J',
  },
  {
    title: 'Introduction to Database Management Systems',
    issuer: 'NPTEL',
    date: 'Jan 2026',
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    title: 'Track 2 Winner — TechNext Hackathon',
    detail: 'Built URUS, a decentralized peer-to-peer renewable energy marketplace.',
    year: '2026',
  },
  {
    title: 'AIR-2 — AISSEE (326/400)',
    detail: 'All India Sainik Schools Entrance Examination national rank.',
    year: '2021',
  },
  {
    title: 'AIR-3 — RMS CET',
    detail: 'Rashtriya Military School Common Entrance Test (Dholpur).',
    year: '2021',
  },
] as const;

export const INTERESTS_DATA = [
  {
    title: 'Community Teaching & Outreach',
    detail:
      'Volunteered 21 days with Jazba Social Foundation in Ujjain, conducting a 6-day "Easy to Use Mobile AIs" workshop and teaching Classes 4–6.',
  },
  {
    title: 'Developer Community Leadership',
    detail:
      'Organizing technical events, Cloud Jams, and hackathons as GDG on Campus Organiser at NMIMS Indore.',
  },
  {
    title: 'Experimental Web & Motion',
    detail:
      'Exploring brutalist typography, scrollytelling, and GSAP/Lenis choreography for high-craft digital experiences.',
  },
] as const;
