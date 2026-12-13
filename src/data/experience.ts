export type ExperienceStatus =
  | 'Completed'
  | 'Selected'
  | 'Joined / In Progress'
  | 'Participated'

export interface ExperienceCardItem {
  id: string
  categoryLabel: string
  organization: string
  title: string
  status: ExperienceStatus
  dateOrDuration?: string
  engagement?: string
  summary: string
  purpose?: string
  activities: string[]
  tools?: string[]
  achievements?: string[]
  repoUrl?: string
  repoLabel?: string
  imageUrl?: string
  imageAlt?: string
  imageAspect?: 'aspect-[4/5]' | 'aspect-square' | 'aspect-[4/3]'
  accent: 'blue' | 'violet' | 'indigo' | 'sky'
}

export const EXPERIENCE_RECORDS: ExperienceCardItem[] = [
  {
    id: 'datheon-ml-ds',
    categoryLabel: 'Virtual Internship',
    organization: 'Datheon — AI Systems & Automation Studio',
    title: 'Machine Learning & Data Science Internship Intern',
    status: 'Completed',
    dateOrDuration: 'Commenced November 5, 2026 · 4 weeks (1-month virtual industrial program)',
    engagement: '100% Remote / Virtual Project-Based',
    summary:
      'Completed a 4-week virtual Machine Learning & Data Science internship cohort with audited repository deliverables (4Tasks).',
    purpose:
      'Apply machine learning, data preprocessing, and statistical modeling workflows to structured project deliverables.',
    activities: [
      'Completed and submitted 4Tasks repository notebooks (Iris classification, housing regression, customer churn, and NLP sentiment)',
      'Evaluated through static AST code audit and automated evaluation scripts',
    ],
    tools: ['Python', 'Jupyter Notebook'],
    achievements: [
      'Audit decision: Approved & Certification Cleared',
      'Overall composite score: 9.4 / 10',
      'Academic grading: Grade A+ (Distinction)',
    ],
    repoUrl: 'https://github.com/Kimjurubyjane-013/4Tasks',
    repoLabel: '4Tasks Repository',
    imageUrl: '/assets/internship/datheon-scorecard-redacted.jpg',
    imageAlt: 'Redacted Datheon Official Performance Scorecard & Code Audit',
    imageAspect: 'aspect-[4/3]',
    accent: 'blue',
  },
  {
    id: 'kbz-appcube-bootcamp',
    categoryLabel: 'Bootcamp Selection',
    organization: 'KBZ',
    title: 'KBZ AppCube Bootcamp',
    status: 'Selected',
    summary:
      'Selected for the KBZ AppCube Bootcamp. Listed strictly as a selected opportunity pending program start.',
    purpose:
      'Selected to join the KBZ AppCube Developers Bootcamp with Hackathon.',
    activities: [
      'Selection confirmed; program participation and dates pending start',
    ],
    imageUrl: '/assets/experience/kbz-appcube-bootcamp.jpg',
    imageAlt: 'KBZ AppCube Developers Bootcamp with Hackathon promotional poster',
    imageAspect: 'aspect-[4/5]',
    accent: 'violet',
  },
  {
    id: 'gci-world-bootcamp',
    categoryLabel: 'Bootcamp Program',
    organization: 'GCI World',
    title: 'GCI World Bootcamp',
    status: 'Joined / In Progress',
    summary:
      'Joined the GCI World Bootcamp and submitted the GCI World Final Assignment. Program remains in progress.',
    purpose:
      'Structured bootcamp participation and assignment submission with GCI World.',
    activities: [
      'Joined the GCI World Bootcamp',
      'Submitted the GCI World Final Assignment (bootcamp completion pending)',
    ],
    imageUrl: '/assets/experience/gci-world.jpg',
    imageAlt: 'GCI World Bootcamp visual mark',
    imageAspect: 'aspect-square',
    accent: 'indigo',
  },
  {
    id: 'ai-career-readiness',
    categoryLabel: 'Training Program',
    organization: 'ASEAN-HEAD · ASEAN Foundation · Supported by LinkedIn',
    title: 'AI Career Readiness Training',
    status: 'Completed',
    dateOrDuration: 'Completed November 22, 2026',
    summary:
      'Completed the AI Career Readiness Training organized by the ASEAN Foundation and supported by LinkedIn.',
    purpose:
      'Build foundational AI literacy and career readiness skills for emerging technology roles.',
    activities: [
      'Completed the ASEAN-HEAD AI Career Readiness Training curriculum on ada.aseanfoundation.org',
    ],
    achievements: ['Certificate of Completion issued November 22, 2026'],
    imageUrl: '/assets/certificates/ai-career-readiness-training.jpg',
    imageAlt: 'AI Career Readiness Training Certificate of Completion',
    imageAspect: 'aspect-[4/3]',
    accent: 'sky',
  },
  {
    id: 'nasa-space-apps-2026',
    categoryLabel: 'Global Hackathon',
    organization: 'NASA Space Apps Challenge',
    title: 'NASA Space Apps Challenge 2026',
    status: 'Participated',
    dateOrDuration: 'November 14–15, 2026',
    summary:
      'Participated in the 2026 NASA Space Apps Challenge and received Galactic Problem Solver recognition.',
    purpose:
      'Collaborate in an international hackathon addressing challenges on Earth and in space.',
    activities: [
      'Participated during November 14–15, 2026 hackathon sprint',
    ],
    achievements: ['Recognition: Galactic Problem Solver'],
    imageUrl: '/assets/certificates/nasa-space-apps-2026.jpg',
    imageAlt: 'NASA Space Apps Challenge 2026 Galactic Problem Solver Certificate',
    imageAspect: 'aspect-[4/3]',
    accent: 'blue',
  },
]
