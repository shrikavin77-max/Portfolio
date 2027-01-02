import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { person } from '../data/portfolioData'

export default function Activity() {
  const section = useRef(null)
  const [repos, setRepos] = useState(null)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    let timeout
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        timeout = setTimeout(() => controller.abort(), 8000)
        fetch(
          'https://api.github.com/users/' +
            person.githubHandle +
            '/repos?sort=pushed&per_page=30',
          { signal: controller.signal },
        )
          .then((res) => (res.ok ? res.json() : Promise.reject()))
          .then((data) =>
            setRepos(
              data
                .filter(
                  (r) =>
                    !r.fork &&
                    typeof r.pushed_at === 'string' &&
                    /^[a-z0-9_.-]+$/i.test(r.name) &&
                    r.html_url === person.github + '/' + r.name,
                )
                .slice(0, 3),
            ),
          )
          .catch(() => {
            if (controller.signal.reason !== 'cleanup') setRepos([])
          })
          .finally(() => clearTimeout(timeout))
      },
      { rootMargin: '200px' },
    )
    observer.observe(section.current)
    return () => {
      observer.disconnect()
      clearTimeout(timeout)
      controller.abort('cleanup')
    }
  }, [attempt])
  return (
    <section ref={section} className="wrap split" id="github">
      <div>
        <h2>GitHub activity</h2>
        <a href={person.github} className="textlink">
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div aria-live="polite">
        {!repos ? (
          'Loading recent projects…'
        ) : repos.length ? (
          repos.map((repo) => (
            <a key={repo.id} className="repo" href={repo.html_url}>
              {repo.name}
              <small>Last push {repo.pushed_at.slice(0, 10)}</small>
            </a>
          ))
        ) : (
          <>
            Recent activity unavailable.{' '}
            <button
              onClick={() => {
                setRepos(null)
                retry(attempt + 1)
              }}
            >
              Retry
            </button>
          </>
        )}
      </div>
    </section>
  )
}
