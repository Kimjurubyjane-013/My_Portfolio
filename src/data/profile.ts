export interface LanguageProficiency {
  name: string
  level: string
}

export interface ProfileConfig {
  name: string
  initials: string
  roleLabel: string
  careerDirection: string
  university: string
  universityShort: string
  degree: string
  educationPeriod: string
  gpa: string
  location: string
  careerInterest: string
  heroSummary: string
  aboutText: string
  tagline: string
  languages: LanguageProficiency[]
  githubUsername: string
  githubUrl: string
  linkedinUrl: string
  email: string
  cvUrl: string
}

/**
 * Authoritative personal profile configuration sourced from official CV.
 */
export const PROFILE: ProfileConfig = {
  name: 'Jue Hnin Pwint Htun',
  initials: 'JHPH',
  roleLabel: 'Software Engineering Student',
  careerDirection: 'Aspiring Software Systems Engineer',
  university: 'University of Information Technology (UIT)',
  universityShort: 'UIT',
  degree: 'Bachelor of Information Technology',
  educationPeriod: '2024–2028',
  gpa: '3.93 / 4.0',
  location: 'Yangon, Myanmar',
  careerInterest: 'Software Systems, Agentic AI Engineering, Cloud (AWS) & DevOps',
  heroSummary:
    'Software Engineering Student at UIT and Aspiring Software Systems Engineer building practical software, exploring Agentic AI Engineering, Cloud & DevOps, Linux, Networking, and AI/Data Science.',
  aboutText:
    "I'm a Software Engineering Student pursuing a Bachelor of Information Technology (2024–2028) at the University of Information Technology (UIT) with a 3.93 / 4.0 GPA. As an Aspiring Software Systems Engineer, I learn through hands-on projects across Software Development, Software Systems, Agentic AI Engineering, Linux & Networking, AI/Data Science, and Cloud & DevOps Foundations.",
  tagline: 'Always learning. Always improving.',
  languages: [
    { name: 'Myanmar', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
    { name: 'Japanese', level: 'Basic' },
  ],
  githubUsername: 'kimjurubyjane-013',
  githubUrl: 'https://github.com/kimjurubyjane-013',
  linkedinUrl: 'https://www.linkedin.com/in/jue-hnin-pwint-tun-42854740b/',
  email: 'juehninnpwint@gmail.com',
  cvUrl: '/Jue_Hnin_Pwint_Tun_CV.pdf',
}
