export type ExperienceItem = {
  company: string
  role: string
  dates?: string
  location?: string
  summary?: string
  technologies?: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'Infolanze',
    role: 'Full Stack Developer',
    dates: 'Mar 2024 — Jan 2025',
    summary: 'Designed and developed responsive web applications, built reusable UI components, and implemented backend APIs to support business workflows. Contributed to product features across frontend, data handling, and deployment-ready code.',
    technologies: ['React.js', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs']
  },
  {
    company: 'Serviots',
    role: 'Full Stack Developer + Mobile App Developer',
    dates: 'Jan 2025 — Present',
    summary: 'Currently working across modern web and mobile product development, delivering scalable features, REST APIs, dashboards, and client-facing interfaces for projects including ServiRx, Maha Royal, and Nuvano. Focused on end-to-end product delivery and performance.',
    technologies: ['React.js', 'Next.js', 'React Native', 'Node.js', 'Express', 'MongoDB', 'AWS', 'REST APIs']
  }
]
