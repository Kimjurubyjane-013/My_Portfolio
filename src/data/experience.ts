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

export interface BootcampProgramItem {
  id: string
  organization: string
  title: string
  status: 'Selected' | 'Joined / In Progress'
  imageUrl: string
  imageAlt: string
  imageAspect: 'aspect-[4/5]' | 'aspect-square'
  summary: string
  statusNote: string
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

export const BOOTCAMP_PROGRAMS: BootcampProgramItem[] = [
  {
    id: 'kbz-appcube-bootcamp',
    organization: 'KBZ',
    title: 'KBZ AppCube Bootcamp',
    status: 'Selected',
    imageUrl: '/assets/experience/kbz-appcube-bootcamp.jpg',
    imageAlt: 'KBZ AppCube Developers Bootcamp with Hackathon promotional poster',
    imageAspect: 'aspect-[4/5]',
    summary:
      'Selected for the KBZ AppCube Bootcamp. Listed strictly as a selected opportunity pending program start.',
    statusNote: 'Selected Opportunity',
  },
  {
    id: 'gci-world-bootcamp',
    organization: 'GCI World',
    title: 'GCI World Bootcamp',
    status: 'Joined / In Progress',
    imageUrl: '/assets/experience/gci-world.jpg',
    imageAlt: 'GCI World Bootcamp visual mark',
    imageAspect: 'aspect-square',
    summary:
      'Joined the GCI World Bootcamp and submitted the GCI World Final Assignment. Program remains in progress.',
    statusNote: 'Final Assignment Submitted',
  },
]
