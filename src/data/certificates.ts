export interface CertificateItem {
  id: string
  title: string
  organization: string
  category: 'Coursework' | 'Hackathon' | 'Networking'
  statusLabel?: string
  date: string
  description: string
  imageUrl: string
}

/**
 * Verified certificate records sourced directly from original certificate images.
 * ITPEC IP and internship documents (offer letters / scorecards) are excluded here.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ai-career-readiness-training',
    title: 'AI Career Readiness Training',
    organization: 'ASEAN-HEAD · ASEAN Foundation · Supported by LinkedIn',
    category: 'Coursework',
    statusLabel: 'Completed',
    date: 'Nov 22, 2026',
    description:
      'Completed the ASEAN-HEAD AI Career Readiness Training program organized by the ASEAN Foundation and supported by LinkedIn.',
    imageUrl: '/assets/certificates/ai-career-readiness-training.jpg',
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver',
    organization: 'NASA Space Apps Challenge',
    category: 'Hackathon',
    statusLabel: 'Participated',
    date: 'Nov 14–15, 2026',
    description:
      'Awarded Galactic Problem Solver recognition for participating in the 2026 NASA Space Apps Challenge.',
    imageUrl: '/assets/certificates/nasa-space-apps-2026.jpg',
  },
  {
    id: 'crash-course-python',
    title: 'Crash Course on Python',
    organization: 'Google · Coursera',
    category: 'Coursework',
    statusLabel: 'Completed',
    date: 'May 17, 2026',
    description:
      'Foundational Python programming course covering core syntax, data structures, and problem-solving scripts.',
    imageUrl: '/assets/certificates/crash-course-python.jpg',
  },
  {
    id: 'java-programming',
    title: 'Java Programming: Solving Problems with Software',
    organization: 'Duke University · Coursera',
    category: 'Coursework',
    statusLabel: 'Completed',
    date: 'May 17, 2026',
    description:
      'University coursework focused on Java problem solving, control flow, strings, and structured software logic.',
    imageUrl: '/assets/certificates/java-programming.jpg',
  },
  {
    id: 'data-science-essentials-python',
    title: 'Data Science Essentials with Python',
    organization: 'Cisco Networking Academy',
    category: 'Coursework',
    statusLabel: 'Completed',
    date: 'Nov 1, 2026',
    description:
      'Cisco Networking Academy coursework introducing data science workflows and Python-based data analysis.',
    imageUrl: '/assets/certificates/data-science-essentials-python.jpg',
  },
  {
    id: 'networking-basics',
    title: 'Networking Basics',
    organization: 'Cisco Networking Academy',
    category: 'Networking',
    statusLabel: 'Completed',
    date: 'Nov 2, 2026',
    description:
      'Core computer networking concepts including IP addressing, network protocols, and local connectivity.',
    imageUrl: '/assets/certificates/networking-basics.jpg',
  },
  {
    id: 'network-architecture-fundamentals',
    title: 'Network Architecture Fundamentals',
    organization: 'Cisco Learning and Certifications · Coursera',
    category: 'Networking',
    statusLabel: 'Completed',
    date: 'Jul 14, 2026',
    description:
      'Structured study of network architecture layers, routing concepts, and modern infrastructure design.',
    imageUrl: '/assets/certificates/network-architecture-fundamentals.jpg',
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    organization: 'Cisco Networking Academy',
    category: 'Networking',
    statusLabel: 'Completed',
    date: 'Nov 1, 2026',
    description:
      'Hands-on network simulation fundamentals using Cisco Packet Tracer to model and test topologies.',
    imageUrl: '/assets/certificates/cisco-packet-tracer.jpg',
  },
  {
    id: 'unesco-youth-hackathon-2026',
    title: 'UNESCO Youth Hackathon 2026',
    organization: 'UNESCO',
    category: 'Hackathon',
    statusLabel: 'Participated',
    date: 'Oct 24, 2026',
    description:
      'Participated in the UNESCO Youth Hackathon 2026 focused on youth-led technology solutions.',
    imageUrl: '/assets/certificates/unesco-youth-hackathon-2026.jpg',
  },
  {
    id: 'ibm-bob-in-action-2026',
    title: 'IBM Dev Day: Bob in Action',
    organization: 'IBM · Virtual Event + Hackathon',
    category: 'Hackathon',
    statusLabel: 'Participated',
    date: 'Aug 27–30, 2026',
    description:
      'Participated in IBM Dev Day: Bob in Action virtual developer event and hackathon sprint.',
    imageUrl: '/assets/certificates/ibm-bob-in-action-2026.png',
  },
  {
    id: 'java-oop-course',
    title: 'Java OOP Course',
    organization: "Let's Learn Programming - Myanmar",
    category: 'Coursework',
    statusLabel: 'Completed',
    date: 'Dec 25, 2025',
    description:
      'Completed object-oriented programming coursework in Java covering classes, inheritance, and encapsulation.',
    imageUrl: '/assets/certificates/java-oop-course.jpg',
  },
]
