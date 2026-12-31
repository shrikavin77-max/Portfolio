import {
  person,
  jobs,
  skills,
  awardTitles,
  credential,
} from './portfolioData.js'
import { projects } from './projects.js'

const records = [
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
    .map(([title, body]) => {
      const content = (title + ' ' + body).toLowerCase()
      return {
        title,
        body,
        score: words.filter((w) =>
          content.includes(
            w.startsWith('intern') ? 'intern' : w.replace(/s$/, ''),
          ),
        ).length,
      }
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
}
