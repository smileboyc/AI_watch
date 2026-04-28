import { useState, useRef } from 'react'
import './WoodenFish.css'

export default function WoodenFish() {
  const [merit, setMerit] = useState(0)
  const [bumps, setBumps] = useState([])
  const imgRef = useRef(null)
  const wrapRef = useRef(null)
  const idRef = useRef(0)

  function knock(x, y) {
    setMerit(m => m + 1)

    const id = ++idRef.current
    setBumps(b => [...b, { id, x, y }])
    setTimeout(() => setBumps(b => b.filter(p => p.id !== id)), 800)

    // 重置 GIF：修改 src 让动画从头播放
    const img = imgRef.current
    const src = img.src
    img.src = ''
    img.src = src
  }

  function onClick(e) {
    const rect = wrapRef.current.getBoundingClientRect()
    knock(e.clientX - rect.left, e.clientY - rect.top)
  }

  function onTouchStart(e) {
    e.preventDefault()
    const t = e.touches[0]
    const rect = wrapRef.current.getBoundingClientRect()
    knock(t.clientX - rect.left, t.clientY - rect.top)
  }

  return (
    <div className="wooden-fish-wrap">
      <div className="merit-count">功德 {merit}</div>

      <div
        className="wooden-fish"
        ref={wrapRef}
        onClick={onClick}
        onTouchStart={onTouchStart}
      >
        <img ref={imgRef} src="/muyu.gif" alt="木鱼" draggable={false} />
        {bumps.map(p => (
          <span
            key={p.id}
            className="merit-bump"
            style={{ left: p.x, top: p.y }}
          >
            +1
          </span>
        ))}
      </div>

      <div className="merit-label">敲击祈福</div>
    </div>
  )
}
