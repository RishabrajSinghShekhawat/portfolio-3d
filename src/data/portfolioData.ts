export const PROFILE_INFO = {
  fullName: 'Rishabraj Singh Shekhawat',
  shortName: 'Rishab Shekhawat',
  monogram: 'RS',
  role: 'Computer Science Undergraduate • AI & Machine Learning',
  institution: 'Newton School of Technology (NST Pune)',
  year: 'First Year Undergraduate',
  highSchool: 'Prince EduHub, Sikar, Rajasthan',
  highSchoolDetail: 'Senior Secondary Education',
  location: 'Pune, India',
  email: 'rishabshekhawat026@gmail.com',
  phoneDisplay: '+91 6367808685',
  phoneHref: '+916367808685',
  githubHandle: 'RishabrajSinghShekhawat',
  githubUrl: 'https://github.com/RishabrajSinghShekhawat',
  linkedinUrl: 'https://www.linkedin.com/in/rishabraj-singh-shekhawat-5a1a43408/',
  linkedinSlug: 'linkedin.com/in/rishabraj-singh-shekhawat-5a1a43408',
  internshipHighlight:
    'Selected for an AI Internship opportunity through AIESEC at AAST in Cairo, Egypt (June 2027)',
  summary:
    'First-year Computer Science student at Newton School of Technology (NST Pune), selected for an AI internship opportunity through AIESEC at AAST in Cairo, Egypt (June 2027). Passionate about Artificial Intelligence, Machine Learning, software development, open-source Python tooling, and interactive digital experiences.',
  secondarySummary:
    'Pairs analytical problem-solving and clean engineering habits with strong English communication, institutional student governance, and national-level martial arts discipline.',
}

export const KEY_STRENGTHS = [
  'Leadership',
  'Teamwork',
  'English Communication',
  'Discipline',
  'Adaptability',
  'Learning Mindset',
  'AI Interest',
]

export interface SkillItem {
  name: string
  tag: string
  level: number
  desc: string
  iconKey: 'ai' | 'ml' | 'prompt' | 'python' | 'js' | 'web' | 'dsa' | 'git' | 'comms' | 'lead'
}

export interface SkillCategoryData {
  category: string
  subtitle: string
  accent: string
  skills: SkillItem[]
}

// Preserves verified skills without unrelated game/WebGL bragging or unverified claims
export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    category: 'Artificial Intelligence & Machine Learning',
    subtitle: 'Conceptual modeling, LLM workflows & structured prompt systems',
    accent: '#2dd4bf',
    skills: [
      {
        name: 'Artificial Intelligence & Machine Learning',
        tag: 'AI / ML',
        level: 90,
        desc: 'Foundational neural network mechanics, supervised learning concepts, and applied AI tooling.',
        iconKey: 'ml',
      },
      {
        name: 'Generative AI & Transformer Internals',
        tag: 'LLM',
        level: 89,
        desc: 'Tokenization, attention mechanisms, embeddings, and practical LLM evaluation patterns.',
        iconKey: 'ai',
      },
      {
        name: 'Prompt Engineering & AI Workflows',
        tag: 'PROMPT',
        level: 92,
        desc: 'Structured reasoning chains, schema-constrained outputs, and ChatGPT-assisted research loops.',
        iconKey: 'prompt',
      },
    ],
  },
  {
    category: 'Programming, Web & Core CS',
    subtitle: 'Verified coursework, open-source Python PRs & React engineering',
    accent: '#94a3b8',
    skills: [
      {
        name: 'Python',
        tag: 'LANG',
        level: 90,
        desc: 'Algorithmic scripting, OpenCV checks, pytest contracts, and S&AI open-source pull requests.',
        iconKey: 'python',
      },
      {
        name: 'JavaScript, TypeScript & React',
        tag: 'WEB',
        level: 86,
        desc: 'Modern component architecture, state management, and responsive interactive interfaces.',
        iconKey: 'js',
      },
      {
        name: 'HTML, CSS & UI Styling',
        tag: 'UI',
        level: 88,
        desc: 'Semantic HTML, accessible layout hierarchy, and modern responsive Tailwind CSS systems.',
        iconKey: 'web',
      },
      {
        name: 'Data Structures & CS Fundamentals',
        tag: 'DSA',
        level: 87,
        desc: 'Problem solving, algorithmic complexity, unit invariant verification, and benchmark analysis.',
        iconKey: 'dsa',
      },
      {
        name: 'Git & GitHub',
        tag: 'VCS',
        level: 88,
        desc: 'Branch workflows, clean commits, code review readiness, and upstream PR collaboration.',
        iconKey: 'git',
      },
    ],
  },
  {
    category: 'Communication & Leadership',
    subtitle: 'Academic articulation & campus governance responsibilities',
    accent: '#fbbf24',
    skills: [
      {
        name: 'English Communication & Presentation',
        tag: 'SPEAKING',
        level: 95,
        desc: 'Articulate technical explanations, documentation clarity, and cross-cultural collaboration.',
        iconKey: 'comms',
      },
      {
        name: 'Team Leadership & Institutional Governance',
        tag: 'LEAD',
        level: 93,
        desc: 'House Captaincy, Student Senate duties, and organizing collaborative academic events.',
        iconKey: 'lead',
      },
    ],
  },
]

export interface ProjectData {
  id: string
  title: string
  tagline: string
  description: string
  techStack: string[]
  githubUrl: string
  demoUrl?: string
  category: 'AI / ML' | 'CREATIVE WEB'
  visualTheme: 'llm' | 'nexus' | 'sanctuary'
  featured: boolean
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'how-llms-work',
    title: 'How LLMs Work — Visual Masterclass',
    tagline: 'Interactive Transformer Architecture & Attention Explorer',
    description:
      'Educational engineering platform breaking down byte-pair tokenization, self-attention matrices, embedding geometry, and decoding probabilities so students can inspect LLM internals visually.',
    techStack: ['Python', 'TypeScript', 'React', 'Generative AI', 'Transformers'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
    demoUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
    category: 'AI / ML',
    visualTheme: 'llm',
    featured: true,
  },
  {
    id: 'perplexity-nexus',
    title: 'Perplexity Nexus — Intelligent Knowledge Engine',
    tagline: 'Contextual Synthesis & Multi-Source Research Workspace',
    description:
      'Structured AI research engine uniting fast retrieval, contextual document synthesis, and semantic indexing for clear low-latency analytical workflows.',
    techStack: ['Python', 'FastAPI', 'Vector Search', 'React', 'AI / ML'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
    demoUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
    category: 'AI / ML',
    visualTheme: 'nexus',
    featured: true,
  },
  {
    id: 'portfolio-3d',
    title: 'Atmospheric Floating Sanctuary — 3D Portfolio',
    tagline: 'Scroll-Choreographed Three.js World & Custom GLSL Shaders',
    description:
      'Immersive web architecture blending procedurally sculpted floating islands, animated GLSL waterfall and twilight sky shaders, Framer Motion choreography, and accessible high-contrast typography.',
    techStack: ['React', 'TypeScript', 'Three.js', 'GLSL Shaders', 'Framer Motion'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/portfolio-3d',
    demoUrl: 'https://rishab-portfolio-3d.vercel.app/',
    category: 'CREATIVE WEB',
    visualTheme: 'sanctuary',
    featured: true,
  },
]

export interface SAIContribution {
  number: number
  task: string
  title: string
  area: string
  group: 'AI & VISION' | 'TESTING & CONTRACTS' | 'BENCHMARKS & CLI'
  status: 'OPEN' | 'MERGED'
  date: string
  url: string
}

export const SAI_CONTRIBUTIONS: SAIContribution[] = [
  {
    number: 90,
    task: 'R29-T050',
    title: 'Strengthen showCal tests',
    area: 'Unit Testing',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/90',
  },
  {
    number: 89,
    task: 'R29-T049',
    title: 'Measure Search File scaling',
    area: 'Benchmarking',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/89',
  },
  {
    number: 88,
    task: 'R29-T048',
    title: 'Cover TODO CLI empty-list behavior',
    area: 'CLI Testing',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/88',
  },
  {
    number: 87,
    task: 'R29-T047',
    title: 'Publish NeuralNetwork worked example',
    area: 'AI / Neural Nets',
    group: 'AI & VISION',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/87',
  },
  {
    number: 86,
    task: 'R29-T046',
    title: 'Simplify elapsed-time calculation in Torrent to Drive Downloader',
    area: 'Automation',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/86',
  },
  {
    number: 85,
    task: 'R29-T045',
    title: 'Make change_wall verification repeatable',
    area: 'Reliability',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/85',
  },
  {
    number: 84,
    task: 'R29-T044',
    title: 'Test Rock-paper-scissors winner invariant',
    area: 'Invariant Tests',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/84',
  },
  {
    number: 83,
    task: 'R29-T043',
    title: 'Cross-check Pose Estimation Using OpenCV coordinates',
    area: 'OpenCV / Vision',
    group: 'AI & VISION',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/83',
  },
  {
    number: 82,
    task: 'R29-T042',
    title: 'Define supported boundaries for Real Estate Webscrapper',
    area: 'Web Scraping',
    group: 'BENCHMARKS & CLI',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/82',
  },
  {
    number: 81,
    task: 'R29-T041',
    title: 'Lock down the contract of gen (passowrd_gen.py)',
    area: 'Contract Tests',
    group: 'TESTING & CONTRACTS',
    status: 'OPEN',
    date: 'Nov 19, 2026',
    url: 'https://github.com/S-AI-Projects/Amazing-Python-Scripts/pull/81',
  },
]

export interface EducationEntry {
  period: string
  institution: string
  location: string
  degree: string
  status: string
  details: string[]
  accent: 'teal' | 'amber' | 'silver'
}

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    period: 'Current • First Year',
    institution: 'Newton School of Technology (NST Pune)',
    location: 'Pune, Maharashtra, India',
    degree: 'Undergraduate Computer Science (AI & Machine Learning Focus)',
    status: 'IN PROGRESS',
    details: [
      'Building foundations in Data Structures, Algorithms, Python engineering, and modern AI workflows.',
      'Active participant in technical initiatives, team software builds, and campus community programs.',
    ],
    accent: 'teal',
  },
  {
    period: 'Scheduled June 2027',
    institution: 'AIESEC Global Selection — AAST',
    location: 'Cairo, Egypt',
    degree: 'Artificial Intelligence Internship Opportunity',
    status: 'SELECTED',
    details: [
      'Selected through AIESEC for an international Artificial Intelligence internship track at AAST in Cairo.',
      'Prepared to contribute technical execution and collaborate inside a diverse cross-cultural research environment.',
    ],
    accent: 'amber',
  },
  {
    period: 'Senior Secondary',
    institution: 'Prince EduHub',
    location: 'Sikar, Rajasthan, India',
    degree: 'High School (Senior Secondary Education)',
    status: 'COMPLETED',
    details: [
      'Served as House Captain — coordinating inter-house cohorts, teamwork, and student morale.',
      'Entrusted with Student Senate and hostel coordination responsibilities upholding institutional discipline.',
    ],
    accent: 'silver',
  },
]

export interface AchievementItem {
  title: string
  category: string
  desc: string
  highlight: string
  tier: string
  accentColor: 'amber' | 'teal' | 'silver'
}

export const ACHIEVEMENTS_SUMMARY = [
  { label: 'GLOBAL SELECTION', value: 'AIESEC Cairo 2027', color: 'text-teal-300' },
  { label: 'NATIONAL KARATE', value: 'Silver & Bronze', color: 'text-amber-300' },
  { label: 'IIT MANDI', value: 'Himshikhar 2026', color: 'text-amber-200' },
  { label: 'GOVERNANCE', value: 'House Captain & Senate', color: 'text-slate-200' },
]

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'IIT Mandi Himshikhar 2026 — Parakram Champion',
    category: 'CAMPUS CHAMPIONSHIP • IIT MANDI',
    desc: 'Lifted championship silverware on stage at the IIT Mandi Himshikhar 2026 Certificate Distribution & Closing Ceremony.',
    highlight: 'Championship Silverware',
    tier: 'CAMPUS HONOR',
    accentColor: 'amber',
  },
  {
    title: 'Open National Karate Tournament — Silver & Bronze Medalist',
    category: 'NATIONAL ATHLETICS • COMBAT SPORTS',
    desc: 'Earned both Silver and Bronze medals on the national stage — reflecting consistent discipline, precision, and composure under pressure.',
    highlight: '2× National Medals',
    tier: 'NATIONAL MEDALIST',
    accentColor: 'amber',
  },
  {
    title: 'AIESEC Global AI Internship Selection — AAST Cairo',
    category: 'INTERNATIONAL TECH SELECTION • JUNE 2027',
    desc: 'Selected for an international Artificial Intelligence internship through AIESEC at the Arab Academy for Science, Technology & Maritime Transport (AAST), scheduled June 2027.',
    highlight: 'Cairo, Egypt • 2027',
    tier: 'GLOBAL SELECTION',
    accentColor: 'teal',
  },
  {
    title: 'House Captain — Cohort & Team Coordination',
    category: 'STUDENT LEADERSHIP • PRINCE EDUHUB',
    desc: 'Appointed House Captain to guide student teams, build shared momentum, and organize inter-house initiatives cleanly.',
    highlight: 'Captaincy Honor',
    tier: 'LEADERSHIP',
    accentColor: 'amber',
  },
  {
    title: 'Student Senate & Hostel Responsibilities',
    category: 'INSTITUTIONAL GOVERNANCE',
    desc: 'Supported transparent student-faculty communication, hostel coordination, and constructive institutional standards.',
    highlight: 'Student Senate',
    tier: 'GOVERNANCE',
    accentColor: 'silver',
  },
  {
    title: 'Upstream Python Open-Source Contributor (10 PRs)',
    category: 'OPEN SOURCE • S-AI-PROJECTS',
    desc: 'Authored Pull Requests #81–#90 for S-AI-Projects/Amazing-Python-Scripts covering neural network examples, OpenCV verification, and pytest test suites.',
    highlight: 'PRs #81–#90',
    tier: 'ENGINEERING',
    accentColor: 'teal',
  },
]
