import { status } from '../data/business'
import { projects } from '../data/projects'
import {
  person,
  jobs,
  skills,
  certifications,
  achievements,
} from '../data/portfolioData'
import { Study } from './Overlay'
import Lab, { Graph } from './Lab'
import metrics from '../../review/lighthouse.json'

export default function Modes({ mode, open }) {
  const dev = mode === 'Developer'
  return (
    <main id="home" className={dev ? 'mode' : 'mode recruiter'}>
      <section className="wrap">
        <small>Intelligence Atlas / {mode}</small>
        <h1>
          {dev ? 'Engineering index' : person.name}
          <span>.</span>
        </h1>
        <p>
          {dev
            ? 'Inspect implementation choices, trace data flows and test the core ideas locally.'
            : 'AI & Data Science student building privacy tools and database assistants. ' +
              status}
        </p>
        {dev ? (
          <>
            <div className="stats">
              {Object.entries(metrics.scores).map(([label, value]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  {label}
                </div>
              ))}
            </div>
            <p>
              Immersive mode · Local mobile Lighthouse {metrics.version} ·{' '}
              {metrics.metrics['largest-contentful-paint']} LCP ·{' '}
              {metrics.metrics['cumulative-layout-shift']} CLS
            </p>
            <details>
              <summary>Portfolio architecture</summary>
              <p>
                React and Vite serve a static page. WebGL2 samples a folded
                surface and estimates normals from adjacent points. Grazing
                reflections and simulated studio lights color the metal. A
                second pass draws particles with a worker fallback. Local search
                ranks typed portfolio records. Only public repository activity
                needs an API.
              </p>
              <a
                className="textlink"
                href={person.github + '/Portfolio/tree/feature/portfolio-v2'}
              >
                Development documentation ↗
              </a>
            </details>
          </>
        ) : (
          <>
            <div className="actions">
              <button className="btn" onClick={() => window.print()}>
                Print profile
              </button>
              <a className="btn primary" href="./Shri-Kavin-D-K.pdf" download>
                Download résumé
              </a>
              <a className="textlink" href={'mailto:' + person.email}>
                {person.email}
              </a>
            </div>
            <div className="brief">
              <div>
                <small>Education</small>
                <h3>{person.degree}</h3>
                {person.institution}
                <p>
                  {person.batch} · CGPA {person.cgpa}
                </p>
              </div>
              <div>
                <small>Experience</small>
                {jobs.map((j) => (
                  <h3 key={j.company}>
                    {j.role} · {j.company}
                    {j.period && ' · ' + j.period}
                  </h3>
                ))}
              </div>
              <div>
                <small>Expertise</small>
                <p>{skills[0].concat(skills[1].slice(0, 4)).join(' · ')}</p>
              </div>
              <div>
                <small>Recognition</small>
                <p>
                  {[...achievements, ...certifications]
                    .map((a) => a.title)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </>
        )}
      </section>
      <section className="wrap" id="projects">
        <h2>Projects</h2>
        {projects.map((p, i) => (
          <article className="projectline" key={p.id}>
            <div>
              <small>
                0{i + 1} / {p.category}
              </small>
              <h3>{p.title}</h3>
              {p.summary}
            </div>
            <div>
              {dev ? (
                <>
                  <p>{p.stack.join(' · ')}</p>
                  <details>
                    <summary>Explore architecture</summary>
                    <Study project={p} />
                  </details>
                </>
              ) : (
                <p>{p.contribution}</p>
              )}
              <button className="textlink" onClick={() => open(p)}>
                Full case study ↗
              </button>
            </div>
          </article>
        ))}
      </section>
      {dev && (
        <>
          <Lab open={open} />
          <Graph open={open} />
        </>
      )}
      <section className="wrap" id="contact">
        <h2>Contact</h2>
        <a className="textlink" href={'mailto:' + person.email}>
          {person.email}
        </a>{' '}
        · <a href={person.github}>GitHub</a> ·{' '}
        <a href={person.linkedin}>LinkedIn ↗</a>
      </section>
    </main>
  )
}
