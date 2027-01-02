/** @type {import('./schema').Profile} */
export const person = {
  name: 'Shri Kavin D K',
  title: 'AI & Data Science Student',
  focus: 'Intelligent Systems & Trustworthy AI',
  institution: 'Sri Krishna College of Engineering and Technology (SKCET)',
  degree: 'B.Tech — Artificial Intelligence and Data Science',
  batch: '2025–2029',
  cgpa: '8.40 / 10.0',
  location: 'Coimbatore, Tamil Nadu',
  coordinates: '11.0168° N, 76.9558° E',
  email: 'shri.dk.kavin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shri-kavin-d-k-1a02343a4/',
  linkedinHandle: 'shri-kavin-d-k-1a02343a4',
  github: 'https://github.com/shrikavin77-max',
  githubHandle: 'shrikavin77-max',
  mission:
    'Exploring intelligent systems, trustworthy AI architectures, and practical engineering solutions.',
}

export const skills = [
  ['Python', 'C++', 'SQL', 'JavaScript / ES6+'],
  [
    'Trustworthy AI',
    'Prompt Safety & Guardrails',
    'LLM Evaluation & Red Teaming',
    'Computer Vision',
    'Responsible AI Governance',
    'Machine Learning Foundations',
  ],
  [
    'FastAPI',
    'Streamlit',
    'React 19 & Tailwind CSS',
    'Three.js & WebGL',
    'REST APIs & Data Schemas',
  ],
  [
    'Git & GitHub',
    'SQLite & SQLAlchemy',
    'Pandas & NumPy',
    'Matplotlib & Seaborn',
    'Plotly',
    'Docker & Linux',
  ],
]

/** @type {import('./schema').Position[]} */
export const jobs = [
  {
    company: 'Thirenex',
    role: 'Data Science Intern',
    contributions: [
      'Engineered automated exploratory data analysis workflows and data preprocessing pipelines for enterprise datasets.',
      'Developed predictive feature extraction scripts and evaluated machine learning model validation protocols.',
      'Collaborated with engineering teams to optimize pipeline throughput and document model performance benchmarks.',
    ],
  },
  {
    company: 'KRG Power Solar Limited',
    role: 'Engineering Intern',
    contributions: [
      'Assisted in technical data collection, sensor data tracking, and performance monitoring routines for solar energy systems.',
      'Conducted statistical analysis on energy generation variance and contributed to operational telemetry documentation.',
      'Collaborated on evaluating digital monitoring tools to improve data reliability across energy logging systems.',
    ],
  },
]

export const awardTitles = [
  "HackZen '26 — 2nd Runner-Up",
  'Hack With AmyPo — Finalist',
]

export const credential = 'NPTEL Python for Data Science — Elite Credential'

/** @type {import('./schema').RecordItem[]} */
export const publications = []
/** @type {import('./schema').RecordItem[]} */
export const certifications = [
  { title: credential, detail: 'IIT Madras · 2 academic credits' },
]
export const achievements = awardTitles.map((title, i) => ({
  title,
  detail: [
    'Contributed to AI architecture and prompt safety during a 36-hour team sprint.',
    'Advanced to the final round with the TRUSTDB-AI project.',
  ][i],
}))
