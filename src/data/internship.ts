export type InternshipDocType = 'Offer Letter' | 'Scorecard / Graded Report'

export interface InternshipDocument {
  id: string
  title: string
  organization: string
  documentType: InternshipDocType
  roleOrTrack: string
  dateLabel: string
  referenceId: string
  summaryNote: string
  imageUrl: string
}

/**
 * Genuine internship offer letters and evaluation scorecard.
 * Datheon records use redacted display copies to protect personal email and application IDs.
 */
export const INTERNSHIP_DOCUMENTS: InternshipDocument[] = [
  {
    id: 'codomax-offer-letter',
    title: 'Codomax Digital Solutions Offer Letter',
    organization: 'Codomax Digital Solutions',
    documentType: 'Offer Letter',
    roleOrTrack: 'AI & ML Intern · 1-Month Virtual Internship Program',
    dateLabel: '09/11/2026 – 07/12/2026',
    referenceId: 'CDS/INT/202699601',
    summaryNote: 'Official internship offer letter issued 09/11/2026.',
    imageUrl: '/assets/internship/codomax-offer-letter.png',
  },
  {
    id: 'datheon-offer-letter',
    title: 'DTH Internship Offer Letter',
    organization: 'Datheon (AI Systems & Automation Studio)',
    documentType: 'Offer Letter',
    roleOrTrack: 'Machine Learning & Data Science Internship · 4 Weeks',
    dateLabel: 'Commenced Nov 5, 2026',
    referenceId: 'Redacted for privacy',
    summaryNote: 'Redacted display copy of the Datheon 2026 Engineering Cohort offer letter.',
    imageUrl: '/assets/internship/datheon-offer-letter-redacted.jpg',
  },
  {
    id: 'datheon-scorecard',
    title: 'DTH Internship Scorecard / Graded Report',
    organization: 'Datheon · Academic Evaluation Directorate',
    documentType: 'Scorecard / Graded Report',
    roleOrTrack: 'Submitted Repository: 4Tasks (ML & Data Science Track)',
    dateLabel: 'Nov 10, 2026',
    referenceId: 'Redacted for privacy',
    summaryNote: 'Overall Composite Score: 9.4 / 10.0 · Grade A+ (Distinction) · Approved & Certification Cleared.',
    imageUrl: '/assets/internship/datheon-scorecard-redacted.jpg',
  },
]
