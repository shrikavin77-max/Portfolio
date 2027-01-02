import { useState } from 'react'
import { services, paths, status, booking, enquiry } from '../data/business'
import { projects } from '../data/projects'
import { handleMagneticMove, handleMagneticLeave } from '../utils/magnetic'
import './business.css'
const stages = [
  ['Discovery', 'Identify the audience and problem in a short brief.'],
  ['Planning', 'Agree on priorities and a milestone plan.'],
  ['Design', 'Review a wireframe and interaction notes.'],
  ['Development', 'Build the agreed features in a working preview.'],
  ['Testing', 'Check key flows and record issues in a test report.'],
  ['Deployment', 'After approval, publish the build and deliver setup notes.'],
  ['Support', 'Agree on follow-up fixes and a maintenance plan.'],
]
export function Services({ open }) {
  const [i, pick] = useState(0),
    [step, set] = useState(0)
  const [title, desc, out, tech, id] = services[i]
  return (
    <section id="services" className="wrap">
      <small>08 / Services　 ·　 {status}</small>
      <h2>What can we build?</h2>
      <div className="catalog">
        <div>
          {services.map(([label], j) => (
            <button
              key={label}
              aria-pressed={j === i}
              onClick={() => {
                pick(j)
                if (innerWidth <= 740)
                  requestAnimationFrame(() =>
                    document.querySelector('.plate')?.scrollIntoView(),
                  )
              }}
            >
              {' '}
              {String(j + 1).padStart(2, '0')}　{label}
            </button>
          ))}
        </div>
        <div key={title} className="plate" aria-live="polite">
          <svg viewBox="0 0 500 170" aria-hidden="true">
            {Array.from({ length: 39 }, (_, n) => (
              <ellipse
                key={n}
                cx={80 + n * 9}
                cy={85 + 30 * Math.sin(n * 0.16 + i)}
                rx="65"
                ry={14 + i * 3}
                transform={
                  'rotate(' + (n * 4 + i * 15) + ' ' + (80 + n * 9) + ' 85)'
                }
              />
            ))}
          </svg>
          <h3>{title}</h3>
          <p>{desc}</p>
          <p>Possible handoff — {out}</p>
          <small>{tech}</small>
          <p>
            {id == null ? (
              'Example · Intelligence Atlas'
            ) : (
              <button className="textlink" onClick={() => open(projects[id])}>
                Related work · {projects[id].title} ↗
              </button>
            )}
          </p>
          <button
            className="btn primary"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            onClick={() => open(enquiry(0, title))}
          >
            Start a Project ↗
          </button>
        </div>
      </div>
      <h3>From discovery to support</h3>
      <div className="pipeline">
        {stages.map(([name], j) => (
          <button key={name} aria-pressed={step === j} onClick={() => set(j)}>
            {name}
          </button>
        ))}
      </div>
      <p className="explain" key={step} aria-live="polite">
        {stages[step][1]}
      </p>
    </section>
  )
}
export function Hub({ open }) {
  return (
    <>
      <small>The Connection Hub　 /　{status}</small>
      <h2>
        Have an idea?
        <br />
        Let’s build it.
      </h2>
      <div className="routes">
        {paths.map((name, i) => (
          <button key={name} onClick={() => open(enquiry(i))}>
            {i === 0 ? 'Hire me · ' : ''}
            {name} ↗
          </button>
        ))}
      </div>
      {booking && (
        <p>
          <a href={booking}>Book a discovery call on Calendly ↗</a>
        </p>
      )}
    </>
  )
}
