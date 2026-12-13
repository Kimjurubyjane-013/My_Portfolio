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
  | 'studenthub'
  | 'astrocare'
  | 'cafe-app'
  | 'disaster-link'

export interface ProjectTechGroups {
  languages?: string[]
  frameworks?: string[]
  databases?: string[]
  tools?: string[]
  cloud?: string[]
  aiMl?: string[]
}

export interface ProjectPurpose {
  problem: string
  objective: string
  audience: string
}

export interface ProjectItem {
  id: string
  title: string
  categoryLabel: string
  description: string
  purpose?: ProjectPurpose
  highlights: string[]
  repoUrl: string
  liveUrl: string | null
  technologies: string[]
  techGroups?: ProjectTechGroups
  status: ProjectStatus
  featured: boolean
  ownership?: 'owned' | 'collaborative'
  repoOwner?: string
  contributionNote?: string
  categories: ProjectCategory[]
  accent: 'blue' | 'violet' | 'indigo' | 'sky'
  /** Animated visual (preferred). */
  visual?: ProjectVisualId
  /** Static image fallback when no animated visual exists. */
  thumbnailUrl?: string
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'contextshield',
    title: 'ContextShield',
    categoryLabel: 'AI Security',
    accent: 'blue',
    description:
      'Privacy-first Hybrid AI Security Assistant for phishing detection with client-side PII masking and separated local/cloud inference.',
    purpose: {
      problem:
        'Users evaluating suspicious messages often risk leaking sensitive personal identifiers to cloud AI models.',
      objective:
        'Detect phishing threats while masking PII locally in the browser and keeping local vs. cloud inference strictly separated.',
      audience: 'Everyday users and security-conscious teams reviewing suspicious messages.',
    },
    highlights: [
      'Client-side PII detection and masking before any cloud inference',
      'Strict separation across independent local and cloud analysis engines',
      'Transparent phishing threat explanations for every decision',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/ContextShield',
    liveUrl: 'https://contextshield-547bb.web.app',
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Firebase'],
    techGroups: {
      languages: ['TypeScript'],
      frameworks: ['React', 'Tailwind CSS'],
      tools: ['Vite'],
      cloud: ['Firebase'],
      aiMl: ['Hybrid Local/Cloud Inference', 'PII Detection'],
    },
    status: 'Completed',
    featured: true,
    categories: ['ai-data'],
    visual: 'contextshield',
  },
  {
    id: 'dockscope',
    title: 'DockScope',
    categoryLabel: 'Systems & DevOps',
    accent: 'violet',
    description:
      'Docker and Linux infrastructure monitoring and management platform with authentication, container intelligence, images/volumes management, and agent enrollment.',
    purpose: {
      problem:
        'Managing distributed Docker containers and Linux hosts often requires juggling detached SSH sessions and fragmented CLI tools.',
      objective:
        'Provide a self-hosted web platform for monitoring host telemetry, managing containers/images/volumes, and enrolling agents.',
      audience: 'Developers and system administrators managing Docker and Linux environments.',
    },
    highlights: [
      'Authentication and host agent enrollment workflow',
      'Container intelligence, images, and volumes management UI',
      'Vue 3 + TypeScript frontend paired with FastAPI, Python, and PostgreSQL',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/DockScope',
    liveUrl: null,
    technologies: ['Vue 3', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    techGroups: {
      languages: ['TypeScript', 'Python'],
      frameworks: ['Vue 3', 'FastAPI'],
      databases: ['PostgreSQL'],
      cloud: ['Docker', 'Linux'],
    },
    status: 'In Progress',
    featured: true,
    categories: ['systems-devops', 'fullstack'],
    visual: 'dockscope',
  },
  {
    id: 'yangon-traffic-agent',
    title: 'YangonTrafficAgent',
    categoryLabel: 'AI & Routing',
    accent: 'indigo',
    description:
      'Explainable route-planning and city traffic analysis agent using OpenStreetMap, FastAPI, and SWI-Prolog.',
    purpose: {
      problem:
        'Urban route suggestions rarely explain why one road corridor is ranked ahead of another under changing congestion.',
      objective:
        'Combine OpenStreetMap geometry, deterministic traffic inference, and SWI-Prolog rules for transparent route ranking.',
      audience: 'Students, commuters, and learners exploring explainable routing systems.',
    },
    highlights: [
      'Provider-validated road routing between Yangon landmarks via OpenStreetMap',
      'Deterministic traffic inference, numeric route ranking, and SWI-Prolog rules',
      'Shared application logic serving FastAPI web deployment and desktop client',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/YangonTrafficAgent',
    liveUrl: 'https://yangon-traffic-agent.vercel.app',
    technologies: ['Python', 'FastAPI', 'SWI-Prolog', 'JavaScript'],
    techGroups: {
      languages: ['Python', 'JavaScript', 'SWI-Prolog'],
      frameworks: ['FastAPI'],
      cloud: ['Vercel'],
      aiMl: ['Rule-Based Reasoning', 'Route Ranking'],
    },
    status: 'Completed',
    featured: true,
    categories: ['ai-data'],
    visual: 'yangon-traffic',
  },
  {
    id: '4tasks',
    title: '4Tasks',
    categoryLabel: 'Data Science',
    accent: 'sky',
    description:
      'Internship data science notebooks covering Iris classification, housing prediction, customer churn, and NLP sentiment.',
    purpose: {
      problem:
        'Applying supervised ML, regression, and NLP pipelines on real tabular and text datasets during virtual internship evaluation.',
      objective:
        'Deliver four clean, reproducible Jupyter notebooks covering classification, regression, churn, and sentiment analysis.',
      audience: 'Internship code audit evaluators and ML learners.',
    },
    highlights: [
      'Task 01 & 02: Iris classification and housing price prediction notebooks',
      'Task 03: Customer churn analysis and evaluation',
      'Task 04: NLP sentiment analysis workflow in Jupyter Notebook',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/4Tasks',
    liveUrl: null,
    technologies: ['Jupyter Notebook', 'Python'],
    techGroups: {
      languages: ['Python'],
      tools: ['Jupyter Notebook'],
      aiMl: ['Classification', 'Regression', 'NLP Sentiment'],
    },
    status: 'Completed',
    featured: true,
    categories: ['ai-data'],
    visual: '4tasks',
  },
  {
    id: 'module-01-ai-python',
    title: 'Module-01-Introduction-to-AI-Python',
    categoryLabel: 'AI Fundamentals',
    accent: 'violet',
    description:
      'Beginner AI and Python fundamentals exploring core AI concepts and foundational programming exercises.',
    purpose: {
      problem:
        'Building a structured foundation in Python syntax and introductory AI concepts.',
      objective:
        'Document Day 1 to Day 4 Python exercises and introductory AI study notes in a public learning repository.',
      audience: 'Beginner Python and AI learners.',
    },
    highlights: [
      'Day 1 to Day 4 structured Python programming exercises',
      'Introductory artificial intelligence concepts and markdown study notes',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Module-01-Introduction-to-AI-Python',
    liveUrl: null,
    technologies: ['Python', 'Markdown', 'Git & GitHub'],
    techGroups: {
      languages: ['Python'],
      tools: ['Markdown', 'Git & GitHub'],
    },
    status: 'Learning',
    featured: true,
    categories: ['ai-data'],
    visual: 'ai-python',
  },
  {
    id: 'air-flight-navigation',
    title: 'Air-Flight-Navigation',
    categoryLabel: '3D Visualization',
    accent: 'blue',
    description:
      'Space vectors in air flight navigation visualized in 3D with React, Vite, and Three.js.',
    purpose: {
      problem:
        '3D space vectors and flight navigation geometry are difficult to grasp from static 2D diagrams alone.',
      objective:
        'Visualize flight vector math interactively in 3D using Three.js inside a React + Vite web application.',
      audience: 'Students studying 3D vectors and flight navigation concepts.',
    },
    highlights: [
      'Interactive 3D space vector visualization for flight navigation',
      'Built with React, Vite, and Three.js',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Air-Flight-Navigation',
    liveUrl: 'https://air-flight-navigation-vhft.vercel.app',
    technologies: ['JavaScript', 'React', 'Vite', 'Three.js'],
    techGroups: {
      languages: ['JavaScript'],
      frameworks: ['React', 'Three.js'],
      tools: ['Vite'],
      cloud: ['Vercel'],
    },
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
    categoryLabel: 'Monorepo Scaffold',
    accent: 'indigo',
    description:
      'Dual-folder monorepo scaffold pairing a React + Vite + Tailwind CSS client with a Node.js + Express backend.',
    highlights: [
      'Isolated client and server folders managed via npm workspaces',
      'React + Vite + Tailwind CSS frontend paired with Node.js + Express API',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Full_Stack',
    liveUrl: null,
    technologies: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
    techGroups: {
      languages: ['JavaScript'],
      frameworks: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
    },
    status: 'Learning',
    featured: false,
    categories: ['fullstack'],
    thumbnailUrl: '/assets/projects/full-stack.svg',
  },
  {
    id: 'student-grade-management',
    title: 'student-grade-management',
    categoryLabel: 'Python CLI',
    accent: 'sky',
    description:
      'Python application for managing student records, validating subject marks, calculating grades and class statistics, and saving data in JSON.',
    purpose: {
      problem:
        'Manual calculation of student averages, grade bands, and class statistics is repetitive and error-prone.',
      objective:
        'Automate student record entry, 3-subject mark validation, grade assignment (A–F), and JSON persistence in Python.',
      audience: 'Students and instructors practicing structured Python file I/O.',
    },
    highlights: [
      'Add, display, and search student records with 3-subject mark validation',
      'Automatic average, grade classification (A–F), and class statistics',
      'Persistent JSON storage implemented in Python',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/student-grade-management',
    liveUrl: null,
    technologies: ['Python', 'JSON'],
    techGroups: {
      languages: ['Python'],
      tools: ['JSON'],
    },
    status: 'Completed',
    featured: false,
    categories: ['ai-data'],
    thumbnailUrl: '/assets/projects/student-grade-management.svg',
  },
  {
    id: 'task-board',
    title: 'Task-Board',
    categoryLabel: 'Backend Practice',
    accent: 'violet',
    description:
      'Task management workflow experiment exploring Node.js and Express routes, controllers, and API structure.',
    highlights: [
      'Backend practice with Express routes, controllers, and request handling',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Task-Board',
    liveUrl: null,
    technologies: ['JavaScript', 'Node.js', 'Express'],
    techGroups: {
      languages: ['JavaScript'],
      frameworks: ['Node.js', 'Express'],
    },
    status: 'Completed',
    featured: false,
    categories: ['fullstack'],
    visual: 'task-board',
  },
  {
    id: 'code-learn',
    title: 'Code-Learn-',
    categoryLabel: 'Web App',
    accent: 'blue',
    description:
      'Interactive programming learning web application built with React, Vite, and Tailwind CSS.',
    highlights: [
      'Web-based programming study interface deployed on Vercel',
      'Built with React, Vite, and Tailwind CSS',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Code-Learn-',
    liveUrl: 'https://code-learn-vert.vercel.app',
    technologies: ['JavaScript', 'React', 'Vite', 'Tailwind CSS'],
    techGroups: {
      languages: ['JavaScript'],
      frameworks: ['React', 'Tailwind CSS'],
      tools: ['Vite'],
      cloud: ['Vercel'],
    },
    status: 'Completed',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/code-learn.svg',
  },
  {
    id: 'student-registration-system',
    title: 'Student-Registration-System',
    categoryLabel: 'React Practice',
    accent: 'indigo',
    description:
      'Student registration web app built with React to practice form state, validation, and components.',
    highlights: [
      'React form state management and input validation practice',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Student-Registration-System',
    liveUrl: null,
    technologies: ['JavaScript', 'React'],
    techGroups: {
      languages: ['JavaScript'],
      frameworks: ['React'],
    },
    status: 'Completed',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/student-registration-system.svg',
  },
  {
    id: 'library',
    title: 'Library',
    categoryLabel: 'Frontend Practice',
    accent: 'sky',
    description:
      'Web-based library interface practice project focused on HTML structure and CSS layout design.',
    highlights: [
      'Semantic HTML structure and responsive CSS layout practice',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Library',
    liveUrl: null,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    techGroups: {
      languages: ['HTML', 'CSS', 'JavaScript'],
    },
    status: 'Completed',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/library.svg',
  },
  {
    id: 'game',
    title: 'Game',
    categoryLabel: 'Browser Game',
    accent: 'violet',
    description:
      'Interactive browser game built in JavaScript to practice DOM manipulation, events, and state.',
    highlights: [
      'DOM manipulation, browser event handling, and interactive game state',
    ],
    repoUrl: 'https://github.com/kimjurubyjane-013/Game',
    liveUrl: null,
    technologies: ['JavaScript'],
    techGroups: {
      languages: ['JavaScript'],
    },
    status: 'Completed',
    featured: false,
    categories: ['web-apps'],
    thumbnailUrl: '/assets/projects/game.svg',
  },
]

export const COLLABORATIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'collab-studenthub',
    title: 'studenthub',
    categoryLabel: 'Collaborative · Campus',
    accent: 'blue',
    description:
      'StudentHub — Interactive Digital Bulletin Board for UIT students built collaboratively in Java.',
    purpose: {
      problem:
        'Campus announcements and student updates are often scattered across different channels.',
      objective:
        'Provide an interactive digital bulletin board tailored for UIT students.',
      audience: 'UIT students and campus community members.',
    },
    highlights: [
      'Collaborative team repository owned by cigarePhyoPyaePyaeKhaing',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/cigarePhyoPyaePyaeKhaing/studenthub',
    liveUrl: 'https://httpsstudenthub.us/',
    technologies: ['Java'],
    techGroups: {
      languages: ['Java'],
    },
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'cigarePhyoPyaePyaeKhaing',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps', 'fullstack'],
    visual: 'studenthub',
  },
  {
    id: 'collab-astrocareai',
    title: 'AstroCareAI',
    categoryLabel: 'Collaborative · Space AI',
    accent: 'violet',
    description:
      'NASA Hackathon Practice round collaborative TypeScript project.',
    purpose: {
      problem:
        'Preparing and prototyping a space-themed health/care web concept for NASA hackathon practice.',
      objective:
        'Collaborate in TypeScript to build and deploy a rapid hackathon practice prototype.',
      audience: 'Hackathon reviewers and team collaborators.',
    },
    highlights: [
      'Collaborative team repository owned by Harry-Pyae',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/Harry-Pyae/AstroCareAI',
    liveUrl: 'https://astro-care-ai.vercel.app',
    technologies: ['TypeScript'],
    techGroups: {
      languages: ['TypeScript'],
      cloud: ['Vercel'],
    },
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'Harry-Pyae',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['ai-data', 'web-apps'],
    visual: 'astrocare',
  },
  {
    id: 'collab-cafe-app',
    title: 'cafe-app',
    categoryLabel: 'Collaborative · Web',
    accent: 'indigo',
    description:
      'Collaborative JavaScript web application deployed on Vercel.',
    highlights: [
      'Collaborative team repository owned by DevHuang1',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/DevHuang1/cafe-app',
    liveUrl: 'https://cafe-app-inky.vercel.app',
    technologies: ['JavaScript'],
    techGroups: {
      languages: ['JavaScript'],
      cloud: ['Vercel'],
    },
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'DevHuang1',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps'],
    visual: 'cafe-app',
  },
  {
    id: 'collab-disasterlink-sea',
    title: 'DisasterLink_SEA',
    categoryLabel: 'Collaborative · Vue',
    accent: 'sky',
    description:
      'Collaborative Vue web application built with the DevGuild-mm team.',
    highlights: [
      'Collaborative team repository owned by DevGuild-mm',
      'Verified contributor with public commits in repository history',
    ],
    repoUrl: 'https://github.com/DevGuild-mm/DisasterLink_SEA',
    liveUrl: null,
    technologies: ['Vue'],
    techGroups: {
      frameworks: ['Vue'],
    },
    status: 'Completed',
    featured: false,
    ownership: 'collaborative',
    repoOwner: 'DevGuild-mm',
    contributionNote: 'Collaborative Project · Verified Contributor',
    categories: ['web-apps', 'fullstack'],
    visual: 'disaster-link',
  },
]

export const ALL_PROJECTS: ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...MORE_PROJECTS,
  ...COLLABORATIVE_PROJECTS,
]
