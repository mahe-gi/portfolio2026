export interface Experience {
  company: string
  role: string
  start: string
  end: string
  impact: string[]
  logo?: string
}

export const experience: Experience[] = [
  {
    company: 'Vercel',
    role: 'Senior Frontend Engineer',
    start: '2023',
    end: 'Present',
    impact: [
      'Shipped the redesigned dashboard to 800K+ users with zero regression incidents.',
      'Cut bundle size by 34% through systematic code-splitting and tree-shaking.',
      'Led motion design system adopted across 6 product teams.',
    ],
  },
  {
    company: 'Linear',
    role: 'Frontend Engineer',
    start: '2021',
    end: '2023',
    impact: [
      'Rebuilt the issue detail view — reduced render time by 70% for lists exceeding 10K items.',
      'Designed and shipped the keyboard shortcut system used by 90% of power users.',
      'Reduced CI build time from 18 minutes to 4 minutes by parallelising test suites.',
    ],
  },
  {
    company: 'Stripe',
    role: 'Software Engineer',
    start: '2019',
    end: '2021',
    impact: [
      'Owned the Radar fraud dashboard — prevented $12M in fraudulent transactions in year one.',
      'Migrated 40K lines of Flow-typed code to TypeScript with zero production incidents.',
      'Mentored 3 junior engineers who each shipped independently within their first quarter.',
    ],
  },
]
