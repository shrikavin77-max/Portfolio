import { Services, Hub } from './components/Business'
import { status } from './data/business'
import { Seal, Signal, Decode } from './components/Signal'
import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  Command,
} from 'lucide-react'
import {
  person,
  skills,
  jobs,
  certifications,
  achievements,
  publications,
} from './data/portfolioData'
import { projects } from './data/projects'

import { handleMagneticMove, handleMagneticLeave } from './utils/magnetic'
import Projects from './components/Projects'
import Activity from './components/Activity'
import Manifold from './components/Manifold'
const Modes = lazy(() => import('./components/Modes'))
const Lab = lazy(() => import('./components/Lab'))
const Graph = lazy(() =>
  import('./components/Lab').then((m) => ({ default: m.Graph })),
)
const Overlay = lazy(() => import('./components/Overlay'))

const year = new Date().getFullYear()
const links = [
  'Home',
  'About',
  'Projects',
  'Lab',
  'Atlas',
  'Experience',
  'Research',
  'Services',
  'Contact',
]
const system = matchMedia('(prefers-color-scheme: light)')
const magnetic = {
  onMouseMove: (e) => handleMagneticMove(e, 0.065),
  onMouseLeave: handleMagneticLeave,
}

function useTheme() {
  const [mode, setMode] = useState(
    document.documentElement.dataset.theme || 'system',
  )
  const [systemLight, setSystemLight] = useState(system.matches)
  useEffect(() => {
    const update = () => setSystemLight(system.matches)
    system.addEventListener('change', update)
    return () => system.removeEventListener('change', update)
  }, [])
  const light = mode === 'system' ? systemLight : mode === 'light'
  function change(next) {
    document.documentElement.dataset.theme = next
    setMode(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Session-only preference */
    }
  }
  return { mode, light, change }
}

function Header({ light, change, open, view, switchView, links }) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('Home')
  useEffect(() => {
    const update = () =>
      setActive(
        window.scrollY > 0 &&
          window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2
          ? 'Contact'
          : links
              .filter(
                (label) =>
                  document
                    .getElementById(label.toLowerCase())
                    ?.getBoundingClientRect().top <= 150,
              )
              .at(-1) || 'Home',
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [links])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setMenu(false)
          document.querySelector('.menu').focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)
      }}
    >
      <div className="wrap bar">
        <a className="logo" href="#home" onClick={() => setMenu(false)}>
          <Seal />
          Shri Kavin
        </a>
        <button
          className="icon menu"
          aria-label="Menu"
          aria-expanded={menu}
          aria-controls="nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={menu ? 'shown' : ''}>
          {links.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={active === label ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="icon command"
            aria-label="Command palette"
            title="Commands (Ctrl or ⌘ K)"
            onClick={() => open('Commands')}
          >
            <Command />
          </button>
          <button
            className="icon"
            aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' theme'}
            onClick={() => change(light ? 'dark' : 'light')}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <select
            aria-label="Experience mode"
            value={view}
            onChange={(e) => {
              setMenu(false)
              switchView(e.target.value)
            }}
          >
            {['Immersive', 'Recruiter', 'Developer'].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  )
}

function Hero({ light, quality, open, choose }) {
  const [first, last, ...initials] = person.name.split(' ')
  return (
    <section id="home" className="hero">
      <div className="stage wrap">
        <div className="mast">
          <small>Intelligence Atlas　/　04</small>
          <span>Beyond human intelligence</span>
          <div>
            <Signal />
            <button
              disabled={motion.matches}
              onClick={() => choose(quality === 'Static' ? 'Auto' : 'Static')}
            >
              {motion.matches
                ? 'Reduced motion'
                : quality === 'Static'
                  ? 'Enable motion'
                  : 'Stop motion'}
            </button>
          </div>
        </div>
        <div className="orbital" aria-hidden="true" />
        <Manifold {...{ light, quality, open }} />
        <div className="intro">
          <h1 aria-label={person.name}>
            <span>{first}</span>{' '}
            <span>
              {last}
              <sup>{initials.join('')}</sup>
            </span>
          </h1>
          <div className="identity">
            <small>●　{status}</small>
            <p>
              {person.title}
              <br />
              SKCET　/　{person.batch}
            </p>
          </div>
          <div className="actions">
            <a className="btn primary" href="#projects" {...magnetic}>
              View projects <ArrowDown />
            </a>
            <a
              className="btn"
              href="./Shri-Kavin-D-K.pdf"
              download
              {...magnetic}
            >
              <Download /> Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
function About() {
  return (
    <section className="wrap split" id="about">
      <div>
        <Decode text="02 / The human behind intelligence" />
        <h2>
          Can I <em>trust</em> the answer?
        </h2>
        <p>
          I’m studying artificial intelligence and data science at SKCET in
          Coimbatore. I’m interested in how people can check the answers they
          get from AI systems.
        </p>
        <p>
          My projects explore questions like what leaves a device when a prompt
          is sent, and whether a SQL query actually answers the question someone
          asked.
        </p>
      </div>
      <div>
        <h3>Technical skills</h3>
        <p>
          {person.degree} · {person.batch}
        </p>
        {skills.map((group, i) => (
          <details key={i}>
            <summary>
              {
                [
                  'Programming',
                  'AI & data science',
                  'Web engineering',
                  'Tools & platforms',
                ][i]
              }
            </summary>
            <p>{group.join(' · ')}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
function Background() {
  return (
    <>
      <section className="wrap split" id="experience">
        <div>
          <Decode text="07 / Field record" />
          <h2>Experience &amp; education</h2>
          <div className="timeline">
            {jobs.map((job) => (
              <article key={job.company}>
                <small>Completed internship</small>
                <h3>{job.role}</h3>
                {job.company}
                <p>{job.contributions[0]}</p>
              </article>
            ))}
            <article>
              <small>{person.batch}</small>
              <h3>{person.degree}</h3>
              {person.institution}
              <p>CGPA {person.cgpa}</p>
            </article>
          </div>
        </div>
        <div>
          <h3>Hackathons &amp; achievements</h3>
          {achievements.map((a) => (
            <article key={a.title}>
              <strong>{a.title}</strong>
              <p>{a.detail}</p>
            </article>
          ))}
          <h3>Certification</h3>
          {certifications.map((c) => (
            <article key={c.title}>
              {c.title}
              <p>{c.detail}</p>
              <a
                className="textlink"
                href={
                  c.url ||
                  'mailto:' + person.email + '?subject=Certificate%20request'
                }
              >
                {c.url ? 'Verify certificate' : 'Request certificate'}{' '}
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap split" id="research">
        <div>
          {publications.map((p) => (
            <a key={p.title} href={p.url}>
              {p.title}
            </a>
          ))}
          <h2>Research notes</h2>
          <p>
            Open questions from my projects in trustworthy AI, simulation and
            computer vision.
          </p>
        </div>
        <div>
          {projects.map((p) => (
            <details key={p.id}>
              <summary>{p.title}</summary>
              <p>{p.note}</p>
            </details>
          ))}
        </div>
      </section>
      <Activity />
    </>
  )
}

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const devLinks = ['Home', 'Projects', 'Lab', 'Atlas', 'Contact'],
  quickLinks = ['Home', 'Projects', 'Contact']
function caseFromHash() {
  return projects.find((p) => location.hash === '#case-' + p.id) || null
}
function read(key, values) {
  try {
    const saved = localStorage.getItem(key)
    if (values.includes(saved)) return saved
  } catch {}
  return values[0]
}
function save(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}
export default function App() {
  const [view, setView] = useState(() =>
    read('view', ['Immersive', 'Developer', 'Recruiter']),
  )
  const [quality, setQuality] = useState(() =>
    read('graphics', ['Auto', 'Ultra', 'High', 'Balanced', 'Low', 'Static']),
  )
  const [reduce, setReduce] = useState(motion.matches)
  const effective = reduce
    ? 'Static'
    : quality === 'Auto'
      ? navigator.connection?.saveData
        ? 'Static'
        : navigator.hardwareConcurrency <= 4
          ? 'Balanced'
          : 'High'
      : quality
  const menu =
    view === 'Immersive' ? links : view === 'Developer' ? devLinks : quickLinks
  const [overlay, setOverlay] = useState(caseFromHash)
  function open(value) {
    if (value === 'GitHub' && view !== 'Immersive') {
      window.location.assign(person.github)
      return
    }
    if (
      (value === 'About' || value === 'Experience') &&
      !menu.includes(value)
    ) {
      setOverlay('Recruiter view')
      return
    }

    if (value?.id) history.pushState(null, '', '#case-' + value.id)
    else if (caseFromHash())
      history.replaceState(null, '', location.pathname + location.search)
    setOverlay(value)
  }
  function switchView(value) {
    setView(value)
    save('view', value)
    history.replaceState(null, '', '#home')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  useEffect(() => {
    const sync = () => setOverlay(caseFromHash())
    const update = () => setReduce(motion.matches)
    window.addEventListener('hashchange', sync)
    motion.addEventListener('change', update)
    return () => {
      window.removeEventListener('hashchange', sync)
      motion.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.motion = effective
  }, [effective])
  const theme = useTheme()
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (caseFromHash())
          history.replaceState(null, '', location.pathname + location.search)
        setOverlay((current) => (current === 'Commands' ? null : 'Commands'))
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [])
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header
        {...theme}
        open={open}
        view={view}
        switchView={switchView}
        links={menu}
      />
      <Suspense
        fallback={
          <p className="wrap" role="status">
            Opening {view}…
          </p>
        }
      >
        {view !== 'Immersive' ? (
          <Modes mode={view} open={open} />
        ) : (
          <main className="film">
            <Hero
              choose={(v) => {
                setQuality(v)
                save('graphics', v)
              }}
              light={theme.light}
              open={open}
              quality={effective}
            />
            <About />
            <Projects open={open} quality={effective} light={theme.light} />
            <Suspense fallback={null}>
              <Lab open={open} />
              <Graph open={open} />
            </Suspense>
            <Background />
            <Services open={open} />
            <section id="contact" className="wrap">
              <Manifold finale quality={effective} light={theme.light} />
              <Decode text="09 / Final transmission" />
              <Seal />
              <Hub open={open} />
              <a className="textlink" href={'mailto:' + person.email}>
                {person.email} <ArrowUpRight />
              </a>
              <div className="actions">
                <a href={person.github}>GitHub ↗</a>
                <a href={person.linkedin}>LinkedIn ↗</a>
                <a href="./Shri-Kavin-D-K.pdf" download>
                  Résumé ↓
                </a>
                <button onClick={() => switchView('Recruiter')}>
                  Recruiter mode ↗
                </button>
              </div>
            </section>
          </main>
        )}
      </Suspense>
      <footer className="wrap">
        © {year} {person.name}
        <a href={person.github}>GitHub</a>
        <a href={person.linkedin}>LinkedIn</a>
        <label>
          Motion{' '}
          <select
            aria-label="Animation quality"
            value={quality}
            onChange={(e) => {
              setQuality(e.target.value)
              save('graphics', e.target.value)
            }}
          >
            {['Auto', 'Ultra', 'High', 'Balanced', 'Low', 'Static'].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Theme{' '}
          <select
            value={theme.mode}
            onChange={(e) => theme.change(e.target.value)}
          >
            {['system', 'dark', 'light'].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
      <button className="btn ask" onClick={() => open('Ask Kavin')}>
        <Sparkles /> Ask Kavin
      </button>
      {overlay && (
        <Suspense fallback={null}>
          <Overlay
            key={overlay.id || overlay.title || overlay}
            value={overlay}
            open={open}
            links={menu}
          />
        </Suspense>
      )}
    </>
  )
}
