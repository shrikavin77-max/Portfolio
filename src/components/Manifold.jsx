import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Orbit,
  Shield,
  Database,
  Flower,
  Eye,
} from 'lucide-react'
import { projects } from '../data/projects'

import { travel } from './score'
const icons = [Orbit, Shield, Database, Flower, Eye]
export default function Manifold({
  light,
  open,
  quality,
  chapter,
  finale = false,
  stops,
}) {
  const [index, select] = useState(0)
  const story = chapter !== undefined
  const project = story ? chapter : projects[index - 1]
  const target = project ? projects.indexOf(project) + 1 : 0
  const [visible, show] = useState(false)
  const gpu = useRef(null)
  const [engine, setEngine] = useState(null)
  const [unsupported, fallback] = useState(false)
  const useGPU = quality !== 'Static' && !unsupported

  const [seen, markSeen] = useState(false)
  // Coarse pointers start on the transparent shader still, then wake on contact.
  const [touched, touch] = useState(false)
  const enabled =
    useGPU &&
    seen &&
    (story ||
      finale ||
      touched ||
      index > 0 ||
      matchMedia('(pointer:fine)').matches)
  useEffect(() => {
    if (enabled || touched || !useGPU) return
    const wake = () => touch(true)
    window.addEventListener('pointerdown', wake, { once: true })
    return () => window.removeEventListener('pointerdown', wake)
  }, [enabled, touched, useGPU])
  useEffect(() => {
    if (!enabled) return
    let cancelled = false,
      instance
    const stop = () => fallback(true)
    const element = gpu.current
    import('./engine')
      .then(({ createEngine }) => {
        if (cancelled) return
        instance = createEngine(element, stop)
        setEngine(instance)
      })
      .catch(stop)
    return () => {
      cancelled = true
      instance?.dispose()
    }
  }, [enabled])
  useEffect(() => {
    if (!enabled || !engine) return
    engine.update(target, light, quality, visible)
    if (!visible) return
    function track() {
      if (!gpu.current) return
      const rect = gpu.current.getBoundingClientRect()
      const storyNode = gpu.current.closest('.story')
      if (
        storyNode &&
        getComputedStyle(storyNode).getPropertyValue('--pin').trim() === '1' &&
        stops?.length > 1
      ) {
        const f = travel(storyNode) * (stops.length - 1)
        const a = Math.floor(f)
        engine.scroll(
          0.42 * Math.sin(Math.PI * f),
          stops[a] + (stops[Math.ceil(f)] - stops[a]) * (f - a),
        )
        return
      }
      engine.scroll(
        Math.max(
          -1,
          Math.min(1, (innerHeight - rect.top * 2 - rect.height) / innerHeight),
        ),
      )
    }
    track()
    window.addEventListener('resize', track)
    window.addEventListener('scroll', track, { passive: true })
    return () => {
      window.removeEventListener('resize', track)
      window.removeEventListener('scroll', track)
    }
  }, [engine, enabled, light, quality, target, visible, stops])
  const canvas = useRef(null)
  const renderer = useRef(null)

  const [failed, fail] = useState(!window.OffscreenCanvas || !window.Worker)
  useEffect(() => {
    let intersecting = false
    const sync = () => show(intersecting && !document.hidden)
    document.addEventListener('visibilitychange', sync)
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting
      sync()
      if (entry.isIntersecting) markSeen(true)
    })
    observer.observe(canvas.current.parentElement)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      renderer.current?.terminate()
      renderer.current = null
    }
  }, [])
  useEffect(() => {
    const reset = () => {
      renderer.current?.terminate()
      renderer.current = null
      if (canvas.current?.dataset.ready) {
        delete canvas.current.dataset.ready
        canvas.current.width = 1400
      }
    }
    if (enabled || failed || !project) {
      reset()
      return
    }
    if (!visible) {
      renderer.current?.postMessage({ paused: true })
      return
    }
    try {
      if (!renderer.current) {
        const worker = new Worker(
          new URL('./cloud.worker.js', import.meta.url),
          { type: 'module' },
        )
        const stopWorker = () => {
          reset()
          fail(true)
        }
        worker.onerror = stopWorker
        worker.onmessageerror = stopWorker
        worker.onmessage = ({ data }) => {
          const c = canvas.current
          if (c && renderer.current === worker) {
            const sink = c.getContext('bitmaprenderer')
            if (sink) sink.transferFromImageBitmap(data)
            else {
              const ctx = c.getContext('2d')
              ctx.clearRect(0, 0, c.width, c.height)
              ctx.drawImage(data, 0, 0)
            }
            c.dataset.ready = 'true'
          }
          data.close()
        }
        renderer.current = worker
      }
      renderer.current.postMessage({ id: project?.id, light, quality })
    } catch {
      reset()
    }
  }, [light, project, quality, visible, failed, enabled])
  function tilt(e) {
    if (quality === 'Static') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    if (enabled) {
      engine?.move(x, y)
      return
    }
    canvas.current.parentElement.style.transform =
      'perspective(850px) rotateX(' +
      -28 * y +
      'deg) rotateY(' +
      26 * x +
      'deg) rotateZ(' +
      12 * x +
      'deg)'
  }
  return (
    <div
      className="art"
      onPointerDown={tilt}
      onPointerMove={tilt}
      onPointerLeave={() => {
        engine?.move(0, 0)
        canvas.current.parentElement.style.transform = ''
      }}
    >
      <div className="scope" aria-hidden="true">
        {enabled && (
          <canvas className="gpu" width="1200" height="1200" ref={gpu} />
        )}
        <canvas hidden={enabled} width="1400" height="1400" ref={canvas} />
        <picture>
          <source
            media="(max-width: 740px)"
            srcSet={light ? './knot-light-sm.webp' : './knot-dark-sm.webp'}
          />
          <img
            fetchPriority="high"
            width="900"
            height="900"
            alt=""
            src={light ? './knot-light.webp' : './knot-dark.webp'}
          />
        </picture>
      </div>
      {finale ? null : story ? (
        <div className="counter">
          0{target} / 0{projects.length}　{project.title}
        </div>
      ) : (
        <>
          <div
            className="dial"
            role="group"
            aria-label="Explore project formations"
          >
            {[null, ...projects].map((item, i) => {
              const Icon = icons[i] || Orbit
              return (
                <button
                  key={i}
                  aria-label={item?.title || 'Atlas overview'}
                  title={item?.title || 'Atlas overview'}
                  aria-pressed={index === i}
                  onClick={() => {
                    select(i)
                  }}
                >
                  <Icon />
                </button>
              )
            })}
          </div>
          <div className="caption" aria-live="polite">
            {project ? (
              <button onClick={() => open(project)}>
                {project.title} <ArrowUpRight />
              </button>
            ) : (
              'Select a formation'
            )}
          </div>
        </>
      )}
    </div>
  )
}
