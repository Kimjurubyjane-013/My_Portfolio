export type ProjectStatus = 'Completed' | 'In Progress' | 'Learning'

export type ProjectCategory =
  | 'ai-data'
  | 'systems-devops'
  | 'fullstack'
  | 'web-apps'

/** Ids of the custom animated SVG visuals in src/components/visuals */
export type ProjectVisualId =
  | 'contextshield'
  | 'dockscope'
  | 'yangon-traffic'
  | '4tasks'
  | 'ai-python'
  | 'flight-nav'
  | 'task-board'

export interface ProjectItem {
  id: string
  title: string
  description: string
  highlights: string[]
  repoUrl: string
  liveUrl: string | null
  technologies: string[]
  status: ProjectStatus
  featured: boolean
  ownership?: 'owned' | 'collaborative'
  repoOwner?: string
  contributionNote?: string
  categories: ProjectCategory[]
  /** Animated visual (preferred). */
  visual?: ProjectVisualId
  /** Static image fallback when no animated visual exists. */
  thumbnailUrl?: string
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'contextshield',
    title: 'ContextShield',
    description:
      'Privacy-first Hybrid AI Security Assistant for phishing detection with client-side PII masking and separated local/cloud inference.',
    highlights: [
      'Client-side PII detection and masking before any cloud inference',
      'Strict separation across independent local and cloud analysis engines',
      'Transparent phishing threat explanations for every decision',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/ContextShield',
    liveUrl: 'https://contextshield-547bb.web.app',
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Firebase'],
    status: 'Completed',
    featured: true,
    categories: ['ai-data'],
    visual: 'contextshield',
  },
  {
    id: 'dockscope',
    title: 'DockScope',
    description:
      'Docker and Linux infrastructure monitoring and management platform with authentication, container intelligence, images/volumes management, and agent enrollment.',
    highlights: [
      'Authentication and host agent enrollment workflow',
      'Container intelligence, images, and volumes management UI',
      'Vue 3 + TypeScript frontend paired with FastAPI, Python, and PostgreSQL',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/DockScope',
    liveUrl: null,
    technologies: ['Vue 3', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    status: 'In Progress',
    featured: true,
    categories: ['systems-devops', 'fullstack'],
    visual: 'dockscope',
  },
  {
    id: 'yangon-traffic-agent',
    title: 'YangonTrafficAgent',
    description:
      'Explainable route-planning and city traffic analysis agent using OpenStreetMap, FastAPI, and SWI-Prolog.',
    highlights: [
      'Provider-validated road routing between Yangon landmarks via OpenStreetMap',
      'Deterministic traffic inference, numeric route ranking, and SWI-Prolog rules',
      'Shared application logic serving FastAPI web deployment and desktop client',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/YangonTrafficAgent',
    liveUrl: 'https://yangon-traffic-agent.vercel.app',
    technologies: ['Python', 'FastAPI', 'SWI-Prolog', 'JavaScript'],
    status: 'Learning',
    featured: true,
    categories: ['ai-data'],
    visual: 'yangon-traffic',
  },
  {
    id: '4tasks',
    title: '4Tasks',
    description:
      'Internship data science notebooks covering Iris classification, housing prediction, customer churn, and NLP sentiment.',
    highlights: [
      'Task 01 & 02: Iris classification and housing price prediction notebooks',
      'Task 03: Customer churn analysis and evaluation',
      'Task 04: NLP sentiment analysis workflow in Jupyter Notebook',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/4Tasks',
    liveUrl: null,
    technologies: ['Jupyter Notebook', 'Python'],
    status: 'Completed',
    featured: true,
    categories: ['ai-data'],
    visual: '4tasks',
  },
  {
    id: 'module-01-ai-python',
    title: 'Module-01-Introduction-to-AI-Python',
    description:
      'Beginner AI and Python fundamentals exploring core AI concepts and foundational programming exercises.',
    highlights: [
      'Day 1 to Day 4 structured Python programming exercises',
      'Introductory artificial intelligence concepts and markdown study notes',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Module-01-Introduction-to-AI-Python',
    liveUrl: null,
    technologies: ['Python', 'Markdown', 'Git & GitHub'],
    status: 'Learning',
    featured: true,
    categories: ['ai-data'],
    visual: 'ai-python',
  },
  {
    id: 'air-flight-navigation',
    title: 'Air-Flight-Navigation',
    description:
      'Space vectors in air flight navigation visualized in 3D with React, Vite, and Three.js.',
    highlights: [
      'Interactive 3D space vector visualization for flight navigation',
      'Built with React, Vite, and Three.js',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Air-Flight-Navigation',
    liveUrl: 'https://air-flight-navigation-vhft.vercel.app',
    technologies: ['JavaScript', 'React', 'Vite', 'Three.js'],
    status: 'Completed',
    featured: true,
    categories: ['web-apps'],
    visual: 'flight-nav',
  },
]

export const MORE_PROJECTS: ProjectItem[] = [
  {
    id: 'full-stack',
    title: 'Full_Stack',
    description:
      'Dual-folder monorepo scaffold pairing a React + Vite + Tailwind CSS client with a Node.js + Express backend.',
    highlights: [
      'Isolated client and server folders managed via npm workspaces',
      'React + Vite + Tailwind CSS frontend paired with Node.js + Express API',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Full_Stack',
    liveUrl: null,
    technologies: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
    status: 'Learning',
    featured: false,
    categories: ['fullstack'],
    thumbnailUrl: '/assets/projects/full-stack.svg',
  },
  {
    id: 'student-grade-management',
    title: 'student-grade-management',
    description:
      'Python application for managing student records, validating subject marks, calculating grades and class statistics, and saving data in JSON.',
    highlights: [
      'Add, display, and search student records with 3-subject mark validation',
      'Automatic average, grade classification (A–F), and class statistics',
      'Persistent JSON storage implemented in Python',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/student-grade-management',
    liveUrl: null,
    technologies: ['Python', 'JSON'],
    status: 'Completed',
    featured: false,
    categories: ['ai-data'],
    thumbnailUrl: '/assets/projects/student-grade-management.svg',
  },
  {
    id: 'task-board',
    title: 'Task-Board',
    description:
      'Task management workflow experiment exploring Node.js and Express routes, controllers, and API structure.',
    highlights: [
      'Backend practice with Express routes, controllers, and request handling',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Task-Board',
    liveUrl: null,
    technologies: ['JavaScript', 'Node.js', 'Express'],
    status: 'Learning',
    featured: false,
    categories: ['fullstack'],
    visual: 'task-board',
  },
  {
    id: 'code-learn',
    title: 'Code-Learn-',
    description:
      'Interactive programming learning web application built with React, Vite, and Tailwind CSS.',
    highlights: [
      'Web-based programming study interface deployed on Vercel',
      'Built with React, Vite, and Tailwind CSS',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Code-Learn-',
    liveUrl: 'https://code-learn-vert.vercel.app',
    technologies: ['JavaScript', 'React', 'Vite', 'Tailwind CSS'],
    status: 'Completed',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/code-learn.svg',
  },
  {
    id: 'student-registration-system',
    title: 'Student-Registration-System',
    description:
      'Student registration web app built with React to practice form state, validation, and components.',
    highlights: [
      'React form state management and input validation practice',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Student-Registration-System',
    liveUrl: null,
    technologies: ['JavaScript', 'React'],
    status: 'Learning',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/student-registration-system.svg',
  },
  {
    id: 'library',
    title: 'Library',
    description:
      'Web-based library interface practice project focused on HTML structure and CSS layout design.',
    highlights: [
      'Semantic HTML structure and responsive CSS layout practice',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Library',
    liveUrl: null,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'Learning',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/library.svg',
  },
  {
    id: 'game',
    title: 'Game',
    description:
      'Interactive browser game built in JavaScript to practice DOM manipulation, events, and state.',
    highlights: [
      'DOM manipulation, browser event handling, and interactive game state',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Game',
    liveUrl: null,
    technologies: ['JavaScript'],
    status: 'Learning',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/game.svg',
  },
]

export const COLLABORATIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'collab-studenthub',
    title: 'studenthub',
    description:
      'StudentHub — Interactive Digital Bulletin Board for UIT students built collaboratively in Java.',
    highlights: [
      'Collaborative team repository owned by cigarePhyoPyaePyaeKhaing',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/cigarePhyoPyaePyaeKhaing/studenthub',
    liveUrl: 'https://httpsstudenthub.us/',
    technologies: ['Java'],
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'cigarePhyoPyaePyaeKhaing',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps', 'fullstack'],
    thumbnailUrl: '/assets/projects/collaborative.svg',
  },
  {
    id: 'collab-astrocareai',
    title: 'AstroCareAI',
    description:
      'NASA Hackathon Practice round collaborative TypeScript project.',
    highlights: [
      'Collaborative team repository owned by Harry-Pyae',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/Harry-Pyae/AstroCareAI',
    liveUrl: 'https://astro-care-ai.vercel.app',
    technologies: ['TypeScript'],
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'Harry-Pyae',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['ai-data', 'web-apps'],
    thumbnailUrl: '/assets/projects/collaborative.svg',
  },
  {
    id: 'collab-cafe-app',
    title: 'cafe-app',
    description:
      'Collaborative JavaScript web application deployed on Vercel.',
    highlights: [
      'Collaborative team repository owned by DevHuang1',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/DevHuang1/cafe-app',
    liveUrl: 'https://cafe-app-inky.vercel.app',
    technologies: ['JavaScript'],
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'DevHuang1',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/collaborative.svg',
  },
  {
    id: 'collab-disasterlink-sea',
    title: 'DisasterLink_SEA',
    description:
      'Collaborative Vue web application built with the DevGuild-mm team.',
    highlights: [
      'Collaborative team repository owned by DevGuild-mm',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/DevGuild-mm/DisasterLink_SEA',
    liveUrl: null,
    technologies: ['Vue'],
    status: 'In Progress',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'DevGuild-mm',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps', 'fullstack'],
    thumbnailUrl: '/assets/projects/collaborative.svg',
  },
]

export const ALL_PROJECTS: ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...MORE_PROJECTS,
  ...COLLABORATIVE_PROJECTS,
]
