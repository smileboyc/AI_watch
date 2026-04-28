import { useState, useEffect } from 'react'
import ParticleCanvas from './components/ParticleCanvas'
import WatchDial from './components/WatchDial'

const THEMES = {
  cyan:   'inset 0 0 30px rgba(255,255,255,0.05), 0 0 80px cyan',
  purple: 'inset 0 0 30px rgba(255,255,255,0.05), 0 0 80px magenta',
  gold:   'inset 0 0 30px rgba(255,255,255,0.05), 0 0 80px gold',
}

const DEFAULT_SHADOW = 'inset 0 0 30px rgba(255,255,255,0.05), 0 0 80px rgba(0,255,255,0.15)'

export default function App() {
  const [boxShadow, setBoxShadow] = useState(DEFAULT_SHADOW)

  useEffect(() => {
    function applyShadow(x, y) {
      const ox = (x - window.innerWidth / 2) / 5
      const oy = (y - window.innerHeight / 2) / 5
      setBoxShadow(`${ox}px ${oy}px 80px rgba(0,255,255,0.3)`)
    }

    function onMouseMove(e) { applyShadow(e.clientX, e.clientY) }
    function onTouchMove(e) {
      const t = e.touches[0]
      applyShadow(t.clientX, t.clientY)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return (
    <>
      <ParticleCanvas />
      <WatchDial boxShadow={boxShadow} />
    </>
  )
}
