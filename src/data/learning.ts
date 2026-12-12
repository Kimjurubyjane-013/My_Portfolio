export type LearningStatus = 'Learning' | 'Learning / Exploring'

export interface LearningTrackItem {
  id: string
  title: string
  status: LearningStatus
  focus: string
}

export const CURRENTLY_LEARNING: LearningTrackItem[] = [
  {
    id: 'aws-saa-course',
    title: 'AWS Solutions Architect Associate (SAA) Course',
    status: 'Learning',
    focus: 'Studying core AWS compute, networking, storage, and cloud architecture concepts.',
  },
  {
    id: 'aws-skill-builder',
    title: 'AWS Skill Builder',
    status: 'Learning',
    focus: 'Hands-on cloud fundamentals and guided AWS learning modules.',
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud',
    status: 'Learning',
    focus: 'Practicing Docker containers, CI workflows with GitHub Actions, and Linux environments.',
  },
  {
    id: 'agentic-ai-engineering',
    title: 'Agentic AI Engineering',
    status: 'Learning / Exploring',
    focus: 'Exploring tool-using workflows, structured reasoning, and practical AI agent systems.',
  },
]
