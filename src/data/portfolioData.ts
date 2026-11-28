export const PROFILE_INFO = {
  fullName: 'Rishabraj Singh Shekhawat',
  shortName: 'Rishab Shekhawat',
  monogram: 'RS',
  role: 'Computer Science (AI & Machine Learning)',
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
    'First-year Computer Science student at Newton School of Technology (NST Pune), selected for an AI internship opportunity through AIESEC at AAST in Cairo, Egypt (June 2027). Passionate about Artificial Intelligence, Generative AI, Prompt Engineering, open-source engineering, and practical AI applications.',
  secondarySummary:
    'Combines strong English communication, student governance leadership, and national-level athletic discipline with hands-on software engineering and collaborative problem-solving.',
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

export interface SkillCategoryData {
  category: string
  accent: string
  skills: { name: string; level: number; desc: string }[]
}

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    category: 'AI, Generative AI & Prompt Workflows',
    accent: '#38bdf8',
    skills: [
      {
        name: 'Artificial Intelligence & Generative AI',
        level: 90,
        desc: 'AI & GenAI fundamentals, LLM concepts, and practical AI applications',
      },
      {
        name: 'Prompt Engineering & AI Tools',
        level: 92,
        desc: 'Structured prompting, context design, and effective utilization of AI tools',
      },
      {
        name: 'ChatGPT & AI-Assisted Workflows',
        level: 94,
        desc: 'Rapid prototyping, research synthesis, and productivity automation',
      },
      {
        name: 'Transformers & Neural Architectures',
        level: 85,
        desc: 'Tokenization, attention mechanics, embeddings, and evaluation pipelines',
      },
    ],
  },
  {
    category: 'Programming & Computer Science',
    accent: '#a855f7',
    skills: [
      {
        name: 'Python',
        level: 90,
        desc: 'Foundational CS scripting, automation utilities, and AI tooling',
      },
      {
        name: 'CS & Programming Fundamentals',
        level: 88,
        desc: 'Problem solving, core programming logic, data structures, and algorithms',
      },
      {
        name: 'TypeScript / JavaScript',
        level: 86,
        desc: 'Modern web applications and reliable software architecture',
      },
      {
        name: 'Git & GitHub',
        level: 88,
        desc: 'Version control, open-source pull requests, and team collaboration',
      },
    ],
  },
  {
    category: 'Communication & Leadership',
    accent: '#10b981',
    skills: [
      {
        name: 'English Communication & Presentation',
        level: 95,
        desc: 'Advanced English fluency, clarity, and academic & professional presentations',
      },
      {
        name: 'Leadership & Team Coordination',
        level: 93,
        desc: 'House Captain, Senate/Hostel responsibilities, and campus team initiatives',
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
  demoUrl: string
  category: 'AI/ML' | 'WEB/3D'
  featured: boolean
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'how-llms-work',
    title: 'How LLMs Work — Visual Masterclass',
    tagline: 'Interactive Large Language Model Architecture & Mechanics',
    description:
      'Interactive educational platform visualizing tokenization, attention mechanisms, vector embeddings, and transformer internals so students and engineers can understand foundational generative AI mechanics intuitively.',
    techStack: ['Python', 'TypeScript', 'React', 'Generative AI', 'Transformers'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
    demoUrl: 'https://github.com/RishabrajSinghShekhawat/how-llms-work',
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'perplexity-nexus',
    title: 'Perplexity Nexus — Intelligent Knowledge Engine',
    tagline: 'Contextual Search & Real-Time AI Synthesis',
    description:
      'AI-powered knowledge discovery and research workspace that synthesizes multi-source information, vector embeddings, and web intelligence for low-latency analysis.',
    techStack: ['Python', 'FastAPI', 'Vector Search', 'React', 'AI/ML'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
    demoUrl: 'https://github.com/RishabrajSinghShekhawat/perplexity-nexus',
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'openworld-3d-portfolio',
    title: 'Open-World 3D Interactive Portfolio',
    tagline: 'Playable 3D Open-World Game Feature inside This Portfolio',
    description:
      'A playable Three.js & Rapier physics 3D open-world experience integrated directly into this website as an optional interactive mode with custom GLSL ocean & aurora sky shaders.',
    techStack: ['Three.js', 'React Three Fiber', 'Rapier Physics', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/RishabrajSinghShekhawat/portfolio-3d',
    demoUrl: '#',
    category: 'WEB/3D',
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

export interface AchievementItem {
  title: string
  category: string
  icon: string
  desc: string
  highlight: string
  accent: string
  tier: string
}

export const ACHIEVEMENTS_SUMMARY = [
  { label: 'GLOBAL AI SELECTION', value: 'Cairo 2027', color: 'text-cyan-400' },
  { label: 'NATIONAL KARATE', value: 'Silver + Bronze', color: 'text-amber-300' },
  { label: 'IIT MANDI', value: 'Himshikhar 🏆', color: 'text-yellow-400' },
  { label: 'LEADERSHIP', value: 'House Captain', color: 'text-emerald-400' },
]

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'IIT Mandi Himshikhar 2026 — Parakram Champion',
    category: 'CAMPUS CHAMPIONSHIP • IIT MANDI',
    icon: '🏆',
    desc: 'Lifted championship silverware on stage during the IIT Mandi Himshikhar 2026 Certificate Distribution & Closing Ceremony, celebrating collective grit and victory at Parakram.',
    highlight: 'Gold Showcase',
    accent: 'from-[#facc15] to-[#f59e0b]',
    tier: 'CHAMPIONSHIP',
  },
  {
    title: 'Open National Karate Tournament — Silver & Bronze Medalist',
    category: 'NATIONAL ATHLETICS • COMBAT SPORTS',
    icon: '🥋',
    desc: 'Captured both Silver and Bronze medals on the national stage at the Open National Karate Tournament — forged through relentless training, precision, and composure under pressure.',
    highlight: '2× National Medals',
    accent: 'from-[#cbd5e1] to-[#d97706]',
    tier: 'SILVER & BRONZE',
  },
  {
    title: 'AIESEC Global AI Internship Selection — Cairo, Egypt',
    category: 'INTERNATIONAL TECH SELECTION • JUNE 2027',
    icon: '🌍',
    desc: 'Selected for an international Artificial Intelligence internship through AIESEC at the Arab Academy for Science, Technology & Maritime Transport (AAST) in Cairo, scheduled for June 2027.',
    highlight: 'AAST • Cairo 2027',
    accent: 'from-[#38bdf8] to-[#818cf8]',
    tier: 'GLOBAL SELECTION',
  },
  {
    title: 'House Captain — Architect of Team Morale',
    category: 'STUDENT LEADERSHIP • COORDINATION',
    icon: '👑',
    desc: 'Appointed House Captain to lead cohorts, rally teams across inter-house competitions, and translate shared goals into decisive collective momentum.',
    highlight: 'Captaincy Honor',
    accent: 'from-[#fbbf24] to-[#ea580c]',
    tier: 'LEADERSHIP',
  },
  {
    title: 'Student Senate & Hostel Coordination Lead',
    category: 'INSTITUTIONAL GOVERNANCE',
    icon: '🏛️',
    desc: 'Entrusted with Senate and hostel governance responsibilities — bridging communication between students and leadership while upholding discipline and campus harmony.',
    highlight: 'Student Senate',
    accent: 'from-[#34d399] to-[#059669]',
    tier: 'GOVERNANCE',
  },
  {
    title: 'AI Builder & Computer Science Journey — NST Pune',
    category: 'ACADEMIC MILESTONE • CS & AI',
    icon: '🚀',
    desc: 'Advancing from Prince EduHub (Sikar, Rajasthan) to First-Year Computer Science at Newton School of Technology, building Generative AI projects and contributing 10 open-source Pull Requests (#81–#90) to S-AI-Projects/Amazing-Python-Scripts.',
    highlight: 'NST Pune • 10 S&AI PRs',
    accent: 'from-[#c084fc] to-[#ec4899]',
    tier: 'INNOVATION',
  },
]
