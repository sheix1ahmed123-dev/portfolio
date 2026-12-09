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
    years: '2023–2027',
    qualification: 'BS Software Engineering (BSSE)',
    institution: 'International Islamic University Islamabad (IIUI)',
    status: 'Ongoing',
  },
  {
    years: '2021–2022',
    qualification: 'FSc',
    institution: 'Aslam Foundation Model College',
  },
  {
    years: '2019–2020',
    qualification: 'Matric',
    institution: 'Al Qalam Public School',
  },
]

export const skills = {
  groups: [
    { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
    { title: 'Backend', items: ['Python', 'FastAPI', 'Node.js'] },
    { title: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  ],
  additional: 'Machine Learning (basic)',
}

export const projects = [
  {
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
