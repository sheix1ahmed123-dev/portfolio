import portrait from '../assets/ahmed-atiq.png'

export const profile = {
  name: "Ahmed Atiq",
  role: "Full Stack Web Developer",
  headline: "Hi, I’m Ahmed Atiq. I build web apps from the interface to the database.",
  introduction: "I’m a Software Engineering student at International Islamic University Islamabad. I work with Python, FastAPI and SQL or NoSQL databases.",
  portrait,
}

export const education = [
  {
    years: '2023\u20132027',
    qualification: 'BS Software Engineering (BSSE)',
    institution: 'International Islamic University Islamabad (IIUI)',
    status: 'Ongoing',
  },
  {
    years: '2021\u20132022',
    qualification: 'FSc',
    institution: 'Aslam Foundation Model College',
  },
  {
    years: '2019\u20132020',
    qualification: 'Matric',
    institution: 'Al Qalam Public School',
  },
]

export const skills = {
  groups: [
    { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
    { title: 'Backend', items: ['Python', 'FastAPI', 'Node.js'] },
    { title: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
    { title: 'Machine Learning', items: ['scikit-learn'] },
  ],
}

export const projects = [
  {
    id: 'prime-and-press',
    name: 'Prime & Press',
    description:
      'A full-stack restaurant management platform covering customer ordering, QR dine-in, kitchen operations, inventory, finance, CRM and administration.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    screenshot: '/projects/prime-and-press-dashboard.webp',
    screenshotAlt: 'Prime & Press restaurant management platform.',
    githubUrl: 'https://github.com/sheix1ahmed123-dev/prime-and-press',
    liveUrl: null,
  },  {
    id: 'resumematch-ai',
    name: 'ResumeMatch AI',
    description:
      'Compare a PDF resume with a job description. The dashboard explains the match score, highlights missing skills and suggests improvements.',
    technologies: ['Python', 'FastAPI', 'spaCy', 'scikit-learn'],
    screenshot: '/projects/resumematch-dashboard.png',
    screenshotAlt: 'ResumeMatch AI dashboard showing the match score, scoring breakdown and detected skills.',
    githubUrl: 'https://github.com/sheix1ahmed123-dev/resumematch-ai',
    liveUrl: 'https://resumematch-ai-production-2bf211d4.up.railway.app/',
  },
]

export const contact = {
  introduction: 'Have a project or a job opening? Get in touch.',
  githubUrl: 'https://github.com/sheix1ahmed123-dev',
}


