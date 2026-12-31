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
  MapPin,
  Mail,
  Sparkles,
  Command,
  UserRound,
} from 'lucide-react'
import {
  person,
  skills,
  jobs,
  credential,
  awardTitles,
} from './data/portfolioData'
import { projects } from './data/projects'
import { GithubIcon, LinkedinIcon } from './components/Social'
import { handleMagneticMove, handleMagneticLeave } from './utils/magnetic'
import Projects from './components/Projects'
import Activity from './components/Activity'
import Manifold from './components/Manifold'
const Overlay = lazy(() => import('./components/Overlay'))

const year = new Date().getFullYear()
const links = ['Home', 'Projects', 'About', 'Experience', 'Research', 'Contact']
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

function Header({ light, change, open }) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('Home')
  useEffect(() => {
    const update = () =>
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? 'Contact'
          : links
              .filter(
                (label) =>
                  document
                    .getElementById(label.toLowerCase())
                    .getBoundingClientRect().top <= 150,
              )
              .at(-1) || 'Home',
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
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
          <img width="43" height="30" src="./favicon.svg" alt="" />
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
          <button
            className="btn small"
            onClick={() => {
              setMenu(false)
              open('Recruiter view')
            }}
          >
            <UserRound />
            Recruiter view
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ light }) {
  return (
    <section id="home" className="hero">
      <div className="wrap stage">
        <div className="art">
          <Manifold light={light} />
        </div>
        <div className="intro">
          <div className="availability">
            <i />
            Open to internships &amp; research
          </div>
          <h1>
            {person.name}
            <span>.</span>
          </h1>
          <div className="role">{person.title}</div>
          <p>
            I build tools that protect private data in prompts and check whether
            AI-generated SQL answers the right question.
          </p>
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
          <div className="social">
            <a href={person.github} aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={person.linkedin} aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={'mailto:' + person.email} aria-label="Email Kavin">
              <Mail />
            </a>
            <span>
              <MapPin /> Coimbatore, India
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Background() {
  return (
    <>
      <section className="wrap split" id="about">
        <div>
          <h2>About me</h2>
          <p>
            I’m studying artificial intelligence and data science at SKCET in
            Coimbatore. I’m interested in how people can check the answers they
            get from AI systems.
          </p>
          <p>
            My projects explore questions like what leaves a device when a
            prompt is sent, and whether a SQL query actually answers the
            question someone asked.
          </p>
        </div>
        <div>
          <h3>Technical skills</h3>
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
      <section className="wrap split" id="experience">
        <div>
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
          {awardTitles.map((title, i) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>
                {i
                  ? 'Advanced to the final round with the TRUSTDB-AI project.'
                  : 'Contributed to AI architecture and prompt safety during a 36-hour team sprint.'}
              </p>
            </article>
          ))}
          <h3>Certification</h3>
          <article>
            {credential}
            <p>IIT Madras · 2 academic credits</p>
            <a
              className="textlink"
              href={
                'mailto:' +
                person.email +
                '?subject=NPTEL%20certificate%20request'
              }
            >
              Request certificate <ArrowUpRight />
            </a>
          </article>
        </div>
      </section>
      <section className="wrap split" id="research">
        <div>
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

export default function App() {
  const [overlay, open] = useState(null)
  const theme = useTheme()
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open((current) => (current === 'Commands' ? null : 'Commands'))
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
      <Header {...theme} open={open} />
      <main>
        <Hero light={theme.light} />
        <Projects open={open} />
        <Background />
        <section id="contact" className="wrap">
          <h2>Let’s talk</h2>
          <p>
            For internships, research or project questions, email me directly.
          </p>
          <a className="textlink" href={'mailto:' + person.email}>
            {person.email} <ArrowUpRight />
          </a>
        </section>
      </main>
      <footer className="wrap">
        © {year} {person.name}
        <a href={person.github}>GitHub</a>
        <a href={person.linkedin}>LinkedIn</a>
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
            key={overlay.id || overlay}
            value={overlay}
            open={open}
            links={links}
          />
        </Suspense>
      )}
    </>
  )
}
