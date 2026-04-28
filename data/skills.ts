export interface SkillGroup {
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'PostgreSQL', 'Redis', 'tRPC', 'Prisma', 'Edge Runtime'],
  },
  {
    label: 'Tools',
    items: ['Figma', 'Vercel', 'Docker', 'GitHub Actions', 'Storybook', 'Turborepo'],
  },
]
