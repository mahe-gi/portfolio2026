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
    id: 'qflowx',
    title: 'Qflowx',
    impact: 'Digitized patient flow for clinics, managing queues, appointments, prescriptions, and staff in one system. Eliminated manual coordination and wait-time confusion.',
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
    metric: 'Real-time',
    metricLabel: 'queue management via Redis',
    colorField: '#1a1a2e',
    codeUrl: 'https://github.com/mahe-gi/Qflowx',
  },
  {
    id: 'gymflow',
    title: 'GymFlow',
    impact: 'Replaced manual gym tracking with a complete operations platform. Memberships, renewals, payments, and check-ins automated end-to-end.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'PM2', 'Web Audio API'],
    metric: 'Zero',
    metricLabel: 'admin errors on renewals',
    colorField: '#0d1f0d',
    codeUrl: 'https://github.com/mahe-gi/gymflow',
  },
  {
    id: 'quickshare-qr',
    title: 'QuickShare QR',
    impact: 'Instant file sharing for classrooms via QR codes. Cut distribution delays and removed dependency on WhatsApp and email entirely.',
    tech: ['React', 'Node.js', 'WebSockets', 'QR Code API'],
    metric: 'Instant',
    metricLabel: 'multi-user file access',
    colorField: '#1f0d0d',
    codeUrl: 'https://github.com/mahe-gi/quickshare-qr',
  },
]
