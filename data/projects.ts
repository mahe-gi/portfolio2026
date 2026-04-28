export interface Project {
  id: string
  title: string
  impact: string
  tech: string[]
  metric: string
  metricLabel: string
  colorField: string
  image?: string
  hoverImage?: string
  liveUrl?: string
  codeUrl?: string
}

export const projects: Project[] = [
  {
    id: 'infra-dashboard',
    title: 'Infrastructure Dashboard',
    impact: 'Reduced incident response time by 60% for a team managing 400+ microservices.',
    tech: ['Next.js', 'TypeScript', 'D3', 'WebSockets'],
    metric: '60%',
    metricLabel: 'faster incident response',
    colorField: '#1a1a2e',
  },
  {
    id: 'design-system',
    title: 'Design System at Scale',
    impact: 'Unified 12 product teams under one component library — shipped 3× faster with zero visual regressions.',
    tech: ['React', 'TypeScript', 'Storybook', 'Figma'],
    metric: '3×',
    metricLabel: 'faster feature delivery',
    colorField: '#0d1f0d',
  },
  {
    id: 'perf-platform',
    title: 'Performance Platform',
    impact: 'Cut p95 load time from 4.2s to 0.8s across a platform serving 2.4M monthly users.',
    tech: ['Next.js', 'Edge Runtime', 'Redis', 'Vercel'],
    metric: '2.4M',
    metricLabel: 'monthly users',
    colorField: '#1f0d0d',
  },
  {
    id: 'realtime-collab',
    title: 'Real-time Collaboration',
    impact: 'Built a conflict-free collaborative editor handling 10K concurrent sessions with sub-50ms sync.',
    tech: ['React', 'CRDTs', 'WebSockets', 'Node.js'],
    metric: '10K',
    metricLabel: 'concurrent sessions',
    colorField: '#1a1a1a',
  },
]
