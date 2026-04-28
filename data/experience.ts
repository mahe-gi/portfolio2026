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
    company: 'Digital Bevy Private Limited',
    role: 'Junior Full Stack Developer',
    start: '2025',
    end: 'Present',
    impact: [
      'Built full-stack features using React, Node.js, and Laravel, improving feature delivery speed across the team.',
      'Developed and maintained RESTful APIs with authentication and authorisation, enabling secure and scalable backend systems.',
      'Contributed to production-level features, improving application performance and reliability.',
    ],
  },
  {
    company: 'Verdicta Legal Solutions',
    role: 'Web Development Intern',
    start: '2025',
    end: '2025',
    impact: [
      'Developed and deployed the company\'s official website, responsive across devices with measurably faster load performance.',
      'Improved UI/UX and frontend structure, making the platform more accessible and user-friendly.',
      'Managed end-to-end deployment, gaining hands-on experience in real-world production environments.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Web Developer',
    start: '2022',
    end: '2025',
    impact: [
      'Delivered multiple client websites with responsive design and modern UI, helping businesses establish their online presence.',
      'Built and customised web solutions based on client requirements, improving usability and engagement.',
      'Managed projects independently from development to deployment, ensuring timely delivery.',
    ],
  },
]
