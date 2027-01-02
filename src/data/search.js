import { services, enquiry, status, paths } from './business.js'
import {
  person,
  jobs,
  skills,
  awardTitles,
  credential,
} from './portfolioData.js'
import { projects } from './projects.js'

const records = [
  ...services.map(([name, desc, out, tech]) => [
    'Services · ' + name,
    [desc, out, tech].join(' · '),
    enquiry(0, name),
  ]),
  ...paths.map((name, i) => [
    name +
      ' · ' +
      [
        'Hire freelance availability start a project',
        'Career opportunities',
        'Research collaborate',
        'Contact',
      ][i],
    status +
      ' · Open a ' +
      name.toLowerCase() +
      ' enquiry or email ' +
      person.email,
    enquiry(i),
  ]),
  [
    'Education college CGPA',
    [
      person.degree,
      person.institution,
      person.batch,
      'CGPA ' + person.cgpa,
    ].join(' · '),
  ],
  [
    'Contact email location',
    [person.email, person.location, person.github, person.linkedin].join(' · '),
  ],
  ...jobs.map((j) => [
    'Experience internships',
    j.role + ' at ' + j.company + ' · ' + j.contributions[0],
  ]),
  ['Skills technologies', skills.flat().join(' · ')],
  ['Achievements hackathons awards', awardTitles.join(' · ')],
  ['Certification', credential],
  ...projects.map((p) => [
    'Project · ' + p.title,
    [p.summary, p.contribution, p.stack.join(', ')].join(' '),
  ]),
]

const synonyms = {
  work: 'experience',
  worked: 'experience',
  interned: 'intern',
  study: 'college',
  studie: 'college',
  grade: 'cgpa',
  mail: 'email',
  reach: 'contact',
  language: 'skills',
  tech: 'technologies',
  privacy: 'masking',
  vision: 'vision',
  database: 'sql',
  research: 'project',
  award: 'hackathon',
}
export function lookup(query) {
  const words =
    query
      .toLowerCase()
      .match(/[a-z0-9+#]+/g)
      ?.filter(
        (w) =>
          (w.length > 2 || w === 'ai') &&
          ![
            'what',
            'where',
            'does',
            'shri',
            'kavin',
            'the',
            'and',
            'are',
            'his',
            'your',
            'about',
            'you',
            'has',
          ].includes(w),
      ) || []
  return records
    .map(([title, body, action]) => {
      const project = projects.find((p) => title === 'Project · ' + p.title)
      const target =
        action ||
        project ||
        (title.startsWith('Contact')
          ? 'Contact'
          : title.startsWith('Skills')
            ? 'About'
            : 'Experience')

      const content = (title + ' ' + body).toLowerCase()
      return {
        title,
        body,
        target,
        score: words.reduce((total, word) => {
          const key = word.startsWith('intern')
            ? 'intern'
            : word.replace(/s$/, '')
          const weight = (t) =>
            title.toLowerCase().includes(t) ? 6 : content.includes(t) ? 2 : 0
          return (
            total +
            (project?.stack.some((s) => s.toLowerCase() === key) ? 5 : 0) +
            Math.max(weight(key), weight(synonyms[key] || word) * 0.75)
          )
        }, 0),
      }
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
}
