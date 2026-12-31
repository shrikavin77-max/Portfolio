import { useEffect, useRef } from 'react'

export default function Manifold({ light }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.OffscreenCanvas) return
    const worker = new Worker(new URL('./cloud.worker.js', import.meta.url), {
      type: 'module',
    })
    worker.onmessage = ({ data }) => {
      ref.current?.getContext('2d')?.drawImage(data, 0, 0)
      data.close()
      worker.terminate()
    }
    worker.postMessage(light)
    return () => worker.terminate()
  }, [light])
  function tilt(e) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    ref.current.style.transform =
      'perspective(800px) rotateX(' +
      -22 * y +
      'deg) rotateY(' +
      22 * x +
      'deg) rotateZ(' +
      10 * x +
      'deg)'
  }
  return (
    <div
      className="tilt"
      aria-hidden="true"
      onPointerMove={tilt}
      onPointerLeave={() => (ref.current.style.transform = '')}
    >
      <canvas width="1400" height="1400" ref={ref} />
    </div>
  )
}
