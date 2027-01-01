import { flushSync } from 'react-dom'
import { useState } from 'react'
import { ArrowUpRight, Search, Check, SlidersHorizontal } from 'lucide-react'
import { projects } from '../data/projects'

function Blueprint({ id }) {
  return (
    <svg
      className="blueprint"
      aria-hidden="true"
      viewBox="0 0 300 240"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <linearGradient id={id} x2=".8" y2="1">
          <stop stopColor="currentColor" stopOpacity=".85" />
          <stop offset=".55" stopColor="currentColor" stopOpacity=".18" />
          <stop offset="1" stopColor="#070910" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <g opacity=".36" strokeDasharray="4 4">
        <path d="M0 42L300 192M0 192L300 42M150 0V240" />
        <circle cx="150" cy="120" r="101" />
      </g>
      {Array.from({ length: id === 'thermal' ? 26 : 6 }, (_, i) => (
        <g
          key={i}
          transform={
            'translate(' +
            (id === 'thermal' ? 0 : 14 - i * 5) +
            ' ' +
            (20 - i * 4) +
            ')'
          }
          fill={'url(#' + id + ')'}
        >
          {id === 'prompt' && (
            <path d="M150 34Q187 61 223 64V118Q221 171 150 206Q79 171 77 118V64Q113 61 150 34Z" />
          )}
          {id === 'trust' && (
            <g>
              {[140, 96, 52].map((y) => (
                <g key={y}>
                  <path
                    transform={'translate(0 ' + y + ')'}
                    d="M73 0v34a77 28 0 0 0 154 0V0"
                  />
                  <ellipse cx="150" cy={y} rx="77" ry="28" />
                </g>
              ))}
            </g>
          )}
          {id === 'thermal' && (
            <ellipse
              cx="150"
              cy="146"
              rx="96"
              ry="30"
              transform={'rotate(' + i * 4 + ' 150 146)'}
              fill="none"
            />
          )}
          {id === 'vision' && (
            <>
              <path d="M40 120Q150 -14 260 120Q150 254 40 120Z" />
              <circle cx="150" cy="120" r="53" />
              <circle cx="150" cy="120" r="24" />
            </>
          )}
        </g>
      ))}
      {id === 'prompt' && (
        <path
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          d="M110 117l20 21 39-45"
        />
      )}
    </svg>
  )
}

export default function Projects({ open }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [show, toggle] = useState(false)
  const results = projects.filter(
    (p) =>
      (filter === 'All' || p.category === filter) &&
      [p.title, p.category, p.summary, ...p.stack]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  function clear() {
    setFilter('All')
    setQuery('')
  }
  return (
    <section className="wrap" id="projects">
      <div className="row">
        <h2>
          Featured projects<span>.</span>
        </h2>
        <button
          className="btn small"
          aria-expanded={show}
          onClick={() => {
            toggle(!show)
            clear()
          }}
        >
          <SlidersHorizontal /> Filters
        </button>
      </div>
      {show && (
        <div className="filters">
          <label>
            <Search />
            <input
              type="search"
              value={query}
              aria-label="Search projects"
              placeholder="Search projects or tools"
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {['All', ...projects.map((p) => p.category)].map((label) => (
            <button
              className="btn small"
              key={label}
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >
              {filter === label && <Check />}
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="cards">
        {results.map((p) => (
          <button
            key={p.id}
            className={'card ' + p.id}
            onClick={async (e) => {
              if (
                !document.startViewTransition ||
                document.documentElement.dataset.motion === 'Static'
              ) {
                open(p)
                return
              }
              const label = e.currentTarget.querySelector('strong')
              await import('./Overlay')
              document
                .startViewTransition(() => {
                  label.style.viewTransitionName = 'none'
                  flushSync(() => open(p))
                })
                .finished.finally(() => {
                  label.style.viewTransitionName = 'case-' + p.id
                })
            }}
          >
            <Blueprint id={p.id} />
            <small>{p.category}</small>
            <strong style={{ viewTransitionName: 'case-' + p.id }}>
              {p.title}
            </strong>
            <span>{p.summary}</span>
            <b>
              Case study <ArrowUpRight />
            </b>
          </button>
        ))}
      </div>
      {!results.length && (
        <p role="status">
          No matches. <button onClick={clear}>Clear filters</button>
        </p>
      )}
    </section>
  )
}
