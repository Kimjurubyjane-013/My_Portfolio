export interface InternshipExperienceItem {
  id: string
  organization: string
  subtitle: string
  position: string
  status: 'COMPLETED'
  duration: string
  commencement: string
  engagement: string
  repoUrl: string
  repoLabel: string
  evidence: string[]
  scorecardHighlights: string[]
  note: string
}

export interface OpportunityItem {
  id: string
  title: string
  status: 'Selected'
  imageUrl: string
  imageAlt: string
  summary: string
}

export const INTERNSHIP_EXPERIENCE: InternshipExperienceItem[] = [
  {
    id: 'datheon-ml-ds',
    organization: 'Datheon — AI Systems & Automation Studio',
    subtitle: 'Virtual Industrial Cohort',
    position: 'Machine Learning & Data Science Internship Intern',
    status: 'COMPLETED',
    duration: '4 weeks (1-month virtual industrial program)',
    commencement: 'November 5, 2026',
    engagement: '100% Remote / Virtual Project-Based',
    repoUrl: 'https://github.com/Kimjurubyjane-013/4Tasks',
    repoLabel: '4Tasks Repository',
    evidence: [
      'Internship offer letter',
      'Official performance scorecard',
      'Repository submission (4Tasks)',
    ],
    scorecardHighlights: [
      'Audit decision: Approved & Certification Cleared',
      'Overall composite score: 9.4 / 10',
      'Academic grading: Grade A+ (Distinction)',
    ],
    note: 'Documented with redacted offer letter and official performance scorecard.',
  },
]

export const SELECTED_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'kbz-appcube-bootcamp',
    title: 'KBZ AppCube Bootcamp',
    status: 'Selected',
    imageUrl: '/assets/experience/kbz-appcube-bootcamp.jpg',
    imageAlt: 'KBZ AppCube Developers Bootcamp with Hackathon visual',
    summary:
      'Selected for the KBZ AppCube Bootcamp. Listed strictly as a selected opportunity pending program start.',
  },
]
