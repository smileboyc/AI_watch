import { useEffect, useRef, useState } from 'react'
import WoodenFish from './WoodenFish'

const DIAL_SIZE = 320
const CENTER = DIAL_SIZE / 2
const NUMBER_RADIUS = 125
const TICK_RADIUS = 150

function useClock() {
  const [angles, setAngles] = useState({ hr: 0, min: 0, sec: 0, time: '' })

  useEffect(() => {
    let rafId

    function tick() {
      const now = new Date()
      const ms = now.getMilliseconds()
      const sec = now.getSeconds() + ms / 1000
      const min = now.getMinutes() + sec / 60
      const hr = now.getHours() + min / 60

      setAngles({
        hr: hr * 30,
        min: min * 6,
        sec: sec * 6,
        time: now.toLocaleTimeString(),
      })
      rafId = requestAnimationFrame(tick)
    }

    tick()
    return () => cancelAnimationFrame(rafId)
  }, [])

  return angles
}

function useDialScale() {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    function update() {
      setScale(Math.min(1, (window.innerWidth * 0.85) / DIAL_SIZE))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return scale
}

export default function WatchDial({ boxShadow }) {
  const dialRef = useRef(null)
  const { hr, min, sec, time } = useClock()
  const scale = useDialScale()

  useEffect(() => {
    const dial = dialRef.current

    function applyTilt(nx, ny) {
      const rx = (nx - 0.5) * 20
      const ry = (ny - 0.5) * 20
      dial.style.transform = `rotateX(${-ry}deg) rotateY(${rx}deg)`
    }

    function onMouseMove(e) {
      applyTilt(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
    }

    function onTouchMove(e) {
      const t = e.touches[0]
      applyTilt(t.clientX / window.innerWidth, t.clientY / window.innerHeight)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  const ticks = Array.from({ length: 60 }, (_, i) => (
    <div
      key={i}
      className={`tick${i % 5 === 0 ? ' big' : ''}`}
      style={{ transform: `rotate(${i * 6}deg) translateY(-${TICK_RADIUS}px)` }}
    />
  ))

  const numbers = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1
    const rad = (n * 30 * Math.PI) / 180
    const x = CENTER + NUMBER_RADIUS * Math.sin(rad)
    const y = CENTER - NUMBER_RADIUS * Math.cos(rad)
    return (
      <div key={n} className="number" style={{ left: x, top: y }}>
        {n}
      </div>
    )
  })

  return (
    <div className="watch" style={{ transform: `translate(-50%, -50%) perspective(1000px) scale(${scale})` }}>
      <div className="dial" ref={dialRef} style={{ boxShadow }}>
        <WoodenFish />
        <div>{ticks}</div>

        <div>{numbers}</div>

        <div className="hand hour" style={{ transform: `rotate(${hr}deg)` }} />
        <div className="hand minute" style={{ transform: `rotate(${min}deg)` }} />
        <div className="hand second" style={{ transform: `rotate(${sec}deg)` }} />

        <div className="center-dot" />
        {/* <div className="digital">{time}</div> */}
      </div>
    </div>
  )
}
