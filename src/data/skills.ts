export type SkillIconName =
  | 'Terminal'
  | 'Coffee'
  | 'FileCode2'
  | 'Code2'
  | 'Layers'
  | 'Atom'
  | 'Server'
  | 'Zap'
  | 'Database'
  | 'HardDrive'
  | 'BrainCircuit'
  | 'Bot'
  | 'Cpu'
  | 'BarChart3'
  | 'LineChart'
  | 'Cloud'
  | 'Container'
  | 'Workflow'
  | 'Network'
  | 'Router'
  | 'GitBranch'
  | 'Laptop'
  | 'Globe'
  | 'Flame'

export interface SkillItem {
  name: string
  iconName: SkillIconName
  accent: 'cyan' | 'blue' | 'purple'
  note: string
}

export interface SkillCategory {
  id:
    | 'languages'
    | 'software-dev'
    | 'ai-data'
    | 'cloud-devops'
    | 'systems-networking'
    | 'tools-platforms'
  title: string
  subtitle: string
  fullWidth?: boolean
  items: SkillItem[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework, scripts, and applications',
    items: [
      {
        name: 'Python',
        iconName: 'Terminal',
        accent: 'cyan',
        note: 'Backend APIs, scripting, data analysis & AI workflows',
      },
      {
        name: 'Java',
        iconName: 'Coffee',
        accent: 'blue',
        note: 'Object-oriented design & problem solving',
      },
      {
        name: 'JavaScript',
        iconName: 'FileCode2',
        accent: 'purple',
        note: 'Interactive web interfaces & Node.js',
      },
      {
        name: 'TypeScript',
        iconName: 'Code2',
        accent: 'cyan',
        note: 'Type-safe frontend & application logic',
      },
    ],
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    subtitle: 'Frontend frameworks, backend APIs, and relational/NoSQL databases',
    fullWidth: true,
    items: [
      {
        name: 'Vue.js',
        iconName: 'Layers',
        accent: 'cyan',
        note: 'Reactive UI components & Vite SPAs',
      },
      {
        name: 'React',
        iconName: 'Atom',
        accent: 'blue',
        note: 'Component-driven web applications',
      },
      {
        name: 'Node.js',
        iconName: 'Server',
        accent: 'purple',
        note: 'REST APIs & Express backend routing',
      },
      {
        name: 'FastAPI',
        iconName: 'Zap',
        accent: 'cyan',
        note: 'Python REST APIs & service backends',
      },
      {
        name: 'Laravel',
        iconName: 'Code2',
        accent: 'blue',
        note: 'MVC web architecture & server logic',
      },
      {
        name: 'MySQL',
        iconName: 'Database',
        accent: 'cyan',
        note: 'Relational schema design & SQL queries',
      },
      {
        name: 'MongoDB',
        iconName: 'HardDrive',
        accent: 'purple',
        note: 'Document storage & flexible data models',
      },
      {
        name: 'PostgreSQL',
        iconName: 'Database',
        accent: 'blue',
        note: 'Structured relational persistence',
      },
      {
        name: 'SQLite',
        iconName: 'HardDrive',
        accent: 'cyan',
        note: 'Lightweight embedded SQL databases',
      },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data Science',
    subtitle: 'Machine learning foundations, data analysis, and agentic AI exploration',
    items: [
      {
        name: 'Artificial Intelligence',
        iconName: 'BrainCircuit',
        accent: 'purple',
        note: 'Rule-based & hybrid AI workflows',
      },
      {
        name: 'Agentic AI Engineering',
        iconName: 'Bot',
        accent: 'cyan',
        note: 'Specialization interest · tool-using & reasoning agents',
      },
      {
        name: 'Machine Learning',
        iconName: 'Cpu',
        accent: 'blue',
        note: 'Classification, regression & evaluation',
      },
      {
        name: 'Data Science',
        iconName: 'BarChart3',
        accent: 'purple',
        note: 'Exploratory analysis & data pipelines',
      },
      {
        name: 'Python Data Analysis',
        iconName: 'LineChart',
        accent: 'cyan',
        note: 'Jupyter Notebook & structured datasets',
      },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Containerization, CI workflows, and foundational cloud study',
    items: [
      {
        name: 'AWS (Cloud Foundations)',
        iconName: 'Cloud',
        accent: 'cyan',
        note: 'Learning core cloud concepts & AWS architecture',
      },
      {
        name: 'Docker',
        iconName: 'Container',
        accent: 'blue',
        note: 'Containerized services & Compose setups',
      },
      {
        name: 'GitHub Actions',
        iconName: 'Workflow',
        accent: 'purple',
        note: 'Hands-on CI workflows & repository checks',
      },
    ],
  },
  {
    id: 'systems-networking',
    title: 'Systems & Networking',
    subtitle: 'Operating system environments and network fundamentals',
    items: [
      {
        name: 'Linux',
        iconName: 'Terminal',
        accent: 'blue',
        note: 'Command-line workflows & container host environments',
      },
      {
        name: 'Computer Networking',
        iconName: 'Network',
        accent: 'cyan',
        note: 'Network architecture, TCP/IP & routing basics',
      },
      {
        name: 'Cisco Packet Tracer',
        iconName: 'Router',
        accent: 'purple',
        note: 'Network topology simulation & labs',
      },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    subtitle: 'Version control, editors, and application hosting platforms',
    items: [
      {
        name: 'Git & GitHub',
        iconName: 'GitBranch',
        accent: 'purple',
        note: 'Version control & collaborative repositories',
      },
      {
        name: 'VS Code',
        iconName: 'Laptop',
        accent: 'cyan',
        note: 'Primary code editing & debugging suite',
      },
      {
        name: 'Vercel',
        iconName: 'Globe',
        accent: 'blue',
        note: 'Frontend & Python web app deployments',
      },
      {
        name: 'Firebase',
        iconName: 'Flame',
        accent: 'cyan',
        note: 'Web hosting & application services',
      },
    ],
  },
]

/**
 * Representative technologies shown in the compact homepage preview
 * across categories. Names must match entries in SKILL_CATEGORIES.
 */
export const PREVIEW_SKILL_NAMES: string[] = [
  'Python',
  'TypeScript',
  'Vue.js',
  'FastAPI',
  'PostgreSQL',
  'Agentic AI Engineering',
  'Docker',
  'AWS (Cloud Foundations)',
]
