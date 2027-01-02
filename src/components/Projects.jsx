import { flushSync } from 'react-dom'
import Manifold from './Manifold'
import { useEffect, useState, useRef } from 'react'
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

export default function Projects({ open, light, quality }) {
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
  const rail = useRef(null)
  const [illustrate, setIllustrate] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIllustrate(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(rail.current)
    return () => observer.disconnect()
  }, [])
  const [active, focus] = useState(null)
  useEffect(() => {
    if (!illustrate) return
    const parent = rail.current
    let frame
    function update() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const items = Array.from(parent.children)
        const distance = (el) =>
          Math.abs(
            el.getBoundingClientRect().top +
              el.offsetHeight / 2 -
              innerHeight * 0.54,
          )
        focus(items.sort((a, b) => distance(a) - distance(b))[0]?.dataset.id)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [filter, query, illustrate])
  const chapter = results.find((p) => p.id === active) || results[0]
  function clear() {
    setFilter('All')
    setQuery('')
  }
  return (
    <section className="wrap" id="projects">
      <div className="row">
        <h2>
          Selected work<span>.</span>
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
      <div className="story">
        {chapter && (
          <aside aria-hidden="true">
            <Manifold chapter={chapter} quality={quality} light={light} />
          </aside>
        )}
        <div className="cards" ref={rail}>
          {results.map((p) => (
            <button
              key={p.id}
              data-id={p.id}
              aria-current={chapter === p ? 'step' : undefined}
              className={'card ' + p.id}
              onClick={async (e) => {
                const source = e.currentTarget.querySelector('strong')
                if (
                  document.documentElement.dataset.motion === 'Static' ||
                  !source.animate
                ) {
                  open(p)
                  return
                }
                await import('./Overlay')
                if (!source.isConnected) return
                const origin = source.getBoundingClientRect()
                flushSync(() => open(p))
                requestAnimationFrame(() => {
                  const title = document.querySelector('dialog #title')
                  if (!title || title.textContent !== p.title) return
                  const end = title.getBoundingClientRect()
                  const dx = origin.left - end.left,
                    dy = origin.top - end.top
                  const scale = origin.width / end.width
                  const dialog = title.closest('dialog')
                  dialog.animate(
                    [
                      {
                        transform:
                          'translate(' + dx + 'px,' + dy + 'px) scale(.86)',
                        opacity: 0.25,
                      },
                      { transform: 'none', opacity: 1 },
                    ],
                    { duration: 430, easing: 'cubic-bezier(.16,1,.3,1)' },
                  )
                  title.animate(
                    [
                      { transform: 'scale(' + Math.min(scale, 1.5) + ')' },
                      { transform: 'none' },
                    ],
                    { duration: 420, easing: 'ease-out' },
                  )
                })
              }}
            >
              {illustrate && <Blueprint id={p.id} />}
              <small>
                0{projects.indexOf(p) + 1}　/　{p.category}
              </small>
              <strong>{p.title}</strong>
              <span>{p.summary}</span>
              <span className="question">{p.problem}</span>
              <span className="toolsUsed">
                {p.stack.slice(0, 3).join('  ·  ')}
              </span>
              <b>
                Case study <ArrowUpRight />
              </b>
            </button>
          ))}
        </div>
      </div>
      {!results.length && (
        <p role="status">
          No matches. <button onClick={clear}>Clear filters</button>
        </p>
      )}
    </section>
  )
}
