export interface SkillGroup {
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'JWT Auth', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'PM2', 'Postman', 'TypeORM', 'Agile'],
  },
]
