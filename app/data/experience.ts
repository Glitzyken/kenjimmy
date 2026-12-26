export interface ExperienceItem {
  id: string
  company: string
  role: string
  employmentType?: string
  period: string
  highlights: string[]
}

export const RESUME_SUMMARY =
  'Backend-heavy full-stack Product Engineer with over five years of experience in JavaScript/TypeScript frameworks and software development. Independently built and deployed production-grade systems for two startups, with a track record across product teams and open-source tooling. Available for full-time or contract roles, remote only.'

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'mycover-ai',
    company: 'MyCover.ai',
    role: 'Snr. Backend Eng. / Solutions Architect',
    employmentType: 'Fulltime, Hybrid',
    period: 'January 2023 – Present',
    highlights: [
      'Revamped core backend transaction and product pricing systems.',
      'Architected an asynchronous policy purchase and renewal pipeline using the Saga pattern.',
      'Redesigned the client-side JavaScript SDK with Nuxt 3.',
      'Took ownership of public developer documentation and partner integration support.',
      'Led a contractor team to deliver a CMS.',
      'Built the unofficial dependency-free TypeScript Node.js SDK (mca-nodejs-sdk).',
    ],
  },
  {
    id: 'emedicstore',
    company: 'eMedicstore',
    role: 'Backend Eng. / Solutions Architect',
    employmentType: 'Fulltime, Hybrid',
    period: 'October 2022 – December 2022',
    highlights: [
      'Refactored legacy code for performance and maintainability.',
      'Created solution intent/context for PI planning.',
      'Evaluated technical trade-offs and collaborated with frontend, UX, and user research.',
    ],
  },
  {
    id: 'bossbus',
    company: 'BossBus Technologies',
    role: 'Backend Lead',
    employmentType: 'Fulltime, Remote',
    period: 'October 2021 – November 2022',
    highlights: [
      'Owned core APIs and API-key third-party partner integrations (including Wakanow).',
      'Implemented API and database security best practices.',
      'Pioneered CI/CD pipelines.',
      'Established semantic versioning and Git release workflows.',
    ],
  },
  {
    id: 'utiva',
    company: 'Utiva',
    role: 'Instructor',
    period: 'March 2022 – June 2022',
    highlights: [
      'Taught and mentored a 4-month full-stack cohort (HTML, CSS, JavaScript, Bootstrap, Git & GitHub, React.js, Node.js, Express.js, MongoDB) through certification and portfolio projects.',
    ],
  },
  {
    id: 'novugrid',
    company: 'NovuGrid',
    role: 'Full-Stack Developer',
    employmentType: 'Contract, Remote',
    period: 'March 2021 – June 2021',
    highlights: [
      'Contributed to in-house project Noja360 — codebase refactoring, Swagger API documentation, and core features (invoice template generator, customer grouping, PIN lock security, OTP auth, transaction tracking, push notifications, sales target monitoring, inventory management).',
    ],
  },
]
