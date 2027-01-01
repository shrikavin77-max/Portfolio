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

const icons = [Orbit, Shield, Database, Flower, Eye]
export default function Manifold({ light, open, quality }) {
  const [index, select] = useState(0)
  const project = projects[index - 1]
  const canvas = useRef(null)
  const renderer = useRef(null)
  const [visible, show] = useState(false)
  const [failed, fail] = useState(!window.OffscreenCanvas || !window.Worker)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    )
    observer.observe(canvas.current)
    return () => {
      observer.disconnect()
      renderer.current?.terminate()
      renderer.current = null
    }
  }, [])
  useEffect(() => {
    if (failed || (!project && !renderer.current)) return
    if (!visible) {
      renderer.current?.postMessage({ paused: true })
      return
    }
    const worker = (renderer.current ??= new Worker(
      new URL('./cloud.worker.js', import.meta.url),
      { type: 'module' },
    ))
    worker.onerror = () => fail(true)
    worker.onmessage = ({ data }) => {
      const c = canvas.current
      if (c) {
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
    worker.postMessage({ id: project?.id, light, quality })
  }, [light, project, quality, visible, failed])
  function tilt(e) {
    if (quality === 'Static' || e.pointerType === 'touch') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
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
      onPointerMove={tilt}
      onPointerLeave={() => (canvas.current.parentElement.style.transform = '')}
    >
      <div className="scope" aria-hidden="true">
        <canvas width="1400" height="1400" ref={canvas} />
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
              onClick={() => select(i)}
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
          'Select a project to explore'
        )}
      </div>
    </div>
  )
}
