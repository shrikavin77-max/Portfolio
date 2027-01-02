import { useEffect, useState, useRef } from 'react'
export function Seal() {
  return (
    <svg className="seal" viewBox="0 0 86 54" aria-hidden="true" fill="none">
      <path
        stroke="currentColor"
        style={{ strokeWidth: 8 }}
        d="M48 6H19L7 25H36L22 48H2M57 2L28 52M80 5L45 28L59 50"
      />
    </svg>
  )
}
export function Signal() {
  const ctx = useRef(null)
  const [on, set] = useState(false)
  useEffect(() => {
    function silence() {
      ctx.current?.close()
      ctx.current = null
      set(false)
    }
    function hide() {
      if (document.hidden) silence()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      silence()
    }
  }, [])
  if (!window.AudioContext) return null
  return (
    <button
      aria-pressed={on}
      onClick={() => {
        if (ctx.current) {
          ctx.current.close()
          ctx.current = null
          set(false)
          return
        }
        const audio = new AudioContext()
        ctx.current = audio
        const gain = audio.createGain()
        gain.gain.value = 0
        gain.gain.linearRampToValueAtTime(0.023, audio.currentTime + 0.65)
        gain.connect(audio.destination)
        for (const hz of [92, 92.34, 184.1]) {
          const osc = audio.createOscillator()
          osc.frequency.value = hz
          osc.connect(gain)
          osc.start()
        }
        set(true)
      }}
    >
      ◖ Ambient {on ? 'on' : 'off'}
    </button>
  )
}
export function Decode({ text }) {
  const ref = useRef(null)
  useEffect(() => {
    let timer
    const node = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (
        !entry.isIntersecting ||
        document.documentElement.dataset.motion === 'Static'
      )
        return
      observer.disconnect()
      let i = 0
      timer = setInterval(() => {
        i += 2
        node.textContent =
          text.slice(0, i) +
          text
            .slice(i)
            .replace(/[a-z]/gi, () =>
              String.fromCharCode(65 + Math.floor(Math.random() * 26)),
            )
        if (
          i >= text.length ||
          document.documentElement.dataset.motion === 'Static'
        ) {
          node.textContent = text
          clearInterval(timer)
        }
      }, 43)
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [text])
  return (
    <small aria-hidden="true" ref={ref}>
      {text}
    </small>
  )
}
