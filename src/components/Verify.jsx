import { useRef, useEffect, useState } from 'react'
let ready
function load() {
  if (!ready)
    ready = new Promise((resolve, reject) => {
      window.atlasCaptchaReady = () => resolve(window.hcaptcha)
      const script = document.createElement('script')
      script.src =
        'https://js.hcaptcha.com/1/api.js?onload=atlasCaptchaReady&render=explicit'
      script.onerror = () => {
        ready = null
        reject()
      }
      document.head.append(script)
    })
  return ready
}
export default function Verify({ token }) {
  const box = useRef(null)
  const [state, set] = useState('')
  useEffect(() => {
    const node = box.current
    return () => {
      if (node.dataset.widget) window.hcaptcha?.remove(node.dataset.widget)
      token.current = ''
    }
  }, [token])
  async function start() {
    set('Loading verification…')
    try {
      const api = await load()
      if (!box.current) return
      box.current.dataset.widget = api.render(box.current, {
        sitekey: '50b2fe65-b00b-4b9e-ad62-3ba471098be2',
        size: 'compact',
        callback: (v) => {
          token.current = v
          set('Verified')
        },
        'expired-callback': () => {
          token.current = ''
          set('Verification expired. Try again.')
        },
        'error-callback': () => {
          token.current = ''
          set('Verification failed. Use direct email.')
        },
      })
      if (!token.current) set('Complete the challenge')
    } catch {
      set('Verification unavailable. Use direct email.')
    }
  }
  return (
    <>
      <p>
        Verification connects to hCaptcha and shares device and network data.
      </p>
      {!state && (
        <button type="button" className="textlink" onClick={start}>
          Load hCaptcha
        </button>
      )}
      <div ref={box} />
      <span role="status">{state}</span>
    </>
  )
}
