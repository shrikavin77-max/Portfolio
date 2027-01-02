export const availability = [
  'Available for freelance projects',
  'Limited availability',
  'Currently working on projects',
  'Open to collaboration',
  'Open to internships and opportunities',
  'Currently unavailable',
]
export const status =
  availability.find((s) => s === import.meta.env?.VITE_AVAILABILITY) ||
  'Ask about availability'
export function calendar(url) {
  try {
    const u = new URL(url)
    if (
      u.protocol === 'https:' &&
      u.hostname === 'calendly.com' &&
      u.pathname.length > 1 &&
      !u.username &&
      !u.password
    )
      return u.href
  } catch {}
}
export const booking = calendar(import.meta.env?.VITE_CALENDLY_URL)
export const paths = [
  'Freelance project',
  'Recruitment',
  'Technical collaboration',
  'General enquiry',
]
export const enquiry = (path = 0, service = '') => ({
  path,
  service,
  title: paths[path],
})
export const services = [
  [
    'Full-stack web development',
    'Connect a browser interface to a data service.',
    'Working app prototype and API contract',
    'React · FastAPI',
    1,
  ],
  [
    'Frontend development',
    'Translate designs into responsive interactions.',
    'Accessible pages and reusable components',
    'React · CSS',
  ],
  [
    'Backend and APIs',
    'Define how applications exchange data.',
    'Endpoint prototype and validation schemas',
    'FastAPI · Pydantic',
    1,
  ],
  [
    'AI and machine learning',
    'Explore a classification or prompt workflow.',
    'Proof of concept and evaluation notes',
    'Python · Scikit-learn',
    3,
  ],
  [
    'Data science and analytics',
    'Find patterns in structured data.',
    'Exploratory report and visualizations',
    'Python · NumPy',
    2,
  ],
  [
    'Creative websites and portfolios',
    'Build an interactive visual identity.',
    'Responsive site and motion alternatives',
    'WebGL · React',
  ],
  [
    'Workflow automation',
    'Reduce repetitive data preparation.',
    'Python script and usage guide',
    'Python · SQL',
    1,
  ],
  [
    'MVP and prototype development',
    'Test one core idea before expanding it.',
    'Interactive demo and feedback plan',
    'Streamlit · Python',
    0,
  ],
  [
    'Database integration',
    'Connect data models to application queries.',
    'Schema and query examples',
    'SQL · SQLAlchemy',
    1,
  ],
  [
    'Web application maintenance',
    'Investigate issues in an existing interface.',
    'Fixes and regression tests',
    'React · Playwright',
  ],
]
export const features = [
  'Authentication',
  'Database',
  'Admin dashboard',
  'Payments',
  'AI functionality',
  'Deployment',
  'Maintenance',
]
export const rates = {} // currency -> [minimum, maximum] per scope unit
export function scope(d, prices = rates) {
  const count = Number(d.Pages || 1)
  const selected = features.filter((f) => d[f])
  const units =
    count +
    selected.length +
    ['Minimal', 'Moderate', 'Complex'].indexOf(d.Animation || 'Minimal')
  const pair = prices[d.Currency]
  const price =
    Array.isArray(pair) &&
    pair.length === 2 &&
    pair.every((v) => Number.isFinite(v) && v >= 0) &&
    pair[1] >= pair[0]
      ? d.Currency +
        ' ' +
        pair.map((n) => n * units).join(' – ') +
        ' (indicative only)'
      : 'Request a custom quotation'
  return [
    d.Type,
    count + ' page(s)',
    selected.join(', ') || 'No extras',
    d.Animation + ' motion',
    units + ' scope units',
    price,
  ].join(' · ')
}
