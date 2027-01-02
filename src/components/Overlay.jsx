import Enquiry from './Enquiry'
import { Blueprint } from './Projects'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronRight, X } from 'lucide-react'
import {
  person,
  jobs,
  skills,
  credential,
  awardTitles,
} from '../data/portfolioData'
import { projects } from '../data/projects'
import { lookup } from '../data/search'

export function Study({ project: p }) {
  const [index, set] = useState(0)
  return (
    <>
      <button
        className="textlink share"
        onClick={async (e) => {
          const url = location.origin + location.pathname + '#case-' + p.id
          const button = e.currentTarget
          try {
            await navigator.clipboard.writeText(url)
            button.textContent = 'Link copied'
          } catch {
            window.prompt('Copy project link', url)
          }
        }}
      >
        Copy link
      </button>
      <small>{p.category}</small>
      <h3>Problem</h3>
      <p>{p.problem}</p>
      <h3>Solution</h3>
      <p>{p.solution}</p>
      <h3>Architecture</h3>
      <div className="steps">
        {p.steps.map(([step], i) => (
          <button key={step} aria-pressed={index === i} onClick={() => set(i)}>
            {step}
            {i < p.steps.length - 1 && <ChevronRight />}
          </button>
        ))}
      </div>
      <p key={index} className="stepnote" aria-live="polite">
        {p.steps[index][1]}
      </p>
      <h3>Technical stack</h3>
      <p>{p.stack.join(' · ')}</p>
      <h3>My contribution</h3>
      <p>{p.contribution}</p>
      {p.team && <p>Team · {p.team.join(', ')}</p>}
      {p.demo && (
        <a className="textlink" href={p.demo}>
          View demo ↗
        </a>
      )}
      <h3>Outcome &amp; limitations</h3>
      <p>{p.outcome}</p>
      <a
        className="textlink"
        href={p.repo || 'mailto:' + person.email + '?subject=HemoVision'}
      >
        {p.repo ? 'View repository' : 'Ask about HemoVision'} <ArrowUpRight />
      </a>
      {p.source && (
        <a className="textlink source" href={p.source}>
          Inspect source <ArrowUpRight />
        </a>
      )}
      {p.screenshots && (
        <details>
          <summary>Project screenshots</summary>
          {p.screenshots.map(([label, url]) => (
            <a className="gallery" key={url} href={url}>
              {label} ↗
              <img loading="lazy" src={url} alt={label + ' in NEURA-X'} />
            </a>
          ))}
        </details>
      )}
    </>
  )
}

export function Recruiter() {
  return (
    <>
      <h3>{person.name}</h3>
      <p>
        {person.degree}
        <br />
        {person.institution} · {person.batch}
        <br />
        CGPA {person.cgpa} · {person.location}
      </p>
      <h3>Core skills</h3>
      <p>
        {skills[0].join(' · ')} · {skills[1].slice(0, 4).join(' · ')}
      </p>
      <h3>Internships</h3>
      {jobs.map((j) => (
        <p key={j.company}>
          {j.role} · {j.company}
        </p>
      ))}
      <h3>Projects</h3>
      {projects.map((p) => (
        <p key={p.title}>
          <strong>{p.title}</strong> — {p.summary}
        </p>
      ))}
      <h3>Recognition</h3>
      <p>{[credential, ...awardTitles].join(' · ')}</p>
      <div className="actions">
        <a className="btn primary" download href="./Shri-Kavin-D-K.pdf">
          Résumé
        </a>
        <a className="btn" href={'mailto:' + person.email}>
          Email me
        </a>
      </div>
    </>
  )
}

function Finder({ ask, links, open }) {
  const [q, set] = useState('')
  const hits = lookup(q)
  const actions = [
    ...links,
    'GitHub',
    'Recruiter view',
    'Ask Kavin',
    ...projects,
  ].filter((item) =>
    (item.title || item).toLowerCase().includes(q.trim().toLowerCase()),
  )
  function go(item) {
    if (
      links.includes(item) ||
      (item === 'GitHub' && document.getElementById('github'))
    ) {
      open(null)
      requestAnimationFrame(() => {
        location.hash = item.toLowerCase()
        document.getElementById(item.toLowerCase())?.scrollIntoView()
      })
    } else open(item)
  }
  return (
    <>
      {ask && (
        <p>
          Local keyword search of my portfolio. No AI model or chat history.
        </p>
      )}
      <input
        type="search"
        aria-label={ask ? 'Search portfolio' : 'Search commands'}
        value={q}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (!ask && e.key === 'Enter' && actions.length) {
            e.preventDefault()
            go(actions[0])
          }
        }}
        placeholder={
          ask ? 'Try “Python” or “internships”' : 'Find a section or project…'
        }
      />
      {ask ? (
        <div aria-live="polite">
          {!q ? (
            [
              'Which projects use Python?',
              'Where did Kavin intern?',
              'What is his CGPA?',
              'Contact',
            ].map((topic) => (
              <button className="option" key={topic} onClick={() => set(topic)}>
                {topic}
              </button>
            ))
          ) : hits.length ? (
            hits.map(({ title, body, target }) => (
              <article key={body}>
                <strong>{title}</strong>
                <p>{body}</p>
                <button className="textlink" onClick={() => go(target)}>
                  {target.title || target} <ArrowUpRight />
                </button>
              </article>
            ))
          ) : (
            <p>No matching portfolio information.</p>
          )}
        </div>
      ) : actions.length ? (
        actions.map((item) => (
          <button
            key={item.title || item}
            className="option"
            onClick={() => go(item)}
          >
            {item.title || item}
            <ArrowUpRight />
          </button>
        ))
      ) : (
        <p>No results.</p>
      )}
    </>
  )
}

export default function Overlay({ value, open, links }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    dialog.querySelector('input[type=search]')?.focus()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      aria-labelledby="title"
      ref={ref}
      onCancel={() => open(null)}
      onClick={(e) => {
        if (e.target === ref.current) open(null)
      }}
    >
      <div className="content">
        <div className="row">
          <h2 id="title">{value.title || value}</h2>
          <button
            className="icon"
            aria-label="Close"
            onClick={() => open(null)}
          >
            <X />
          </button>
        </div>
        {value.path != null ? (
          <Enquiry value={value} />
        ) : value.id ? (
          <>
            <div className="studyArt">
              <Blueprint id={value.id} />
            </div>
            <Study project={value} />
            <div className="chapterJump">
              {[-1, 1].map((dir) => {
                const next =
                  projects[
                    (projects.indexOf(value) + projects.length + dir) %
                      projects.length
                  ]
                return (
                  <button key={dir} onClick={() => open(next)}>
                    <small>{dir < 0 ? '← Previous' : 'Next →'}</small>
                    {next.title}
                  </button>
                )
              })}
            </div>
          </>
        ) : value === 'Recruiter view' ? (
          <Recruiter />
        ) : (
          <Finder ask={value === 'Ask Kavin'} links={links} open={open} />
        )}
      </div>
    </dialog>
  )
}
