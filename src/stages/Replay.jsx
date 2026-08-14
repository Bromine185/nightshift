import { useEffect, useMemo, useRef, useState } from 'react'

const W = 800
const H = 340
const TOP = 34
const BOT = 306
const DUR = 12000 // five years in twelve seconds

export default function Replay({ night, instant, onSettled }) {
  const { points, regimes, verdict } = night.replay
  const [p, setP] = useState(instant ? 1 : 0)
  const [done, setDone] = useState(instant)
  const [len, setLen] = useState(0)
  const pathRef = useRef()
  const raf = useRef()

  const d = useMemo(
    () =>
      points
        .map((v, i) => {
          const x = (i / (points.length - 1)) * W
          const y = BOT - v * (BOT - TOP)
          return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
        })
        .join(' '),
    [points],
  )

  useEffect(() => {
    setLen(pathRef.current.getTotalLength())
  }, [d])

  useEffect(() => {
    if (instant || !len) return
    const t0 = performance.now()
    const tick = (now) => {
      const q = Math.min((now - t0) / DUR, 1)
      setP(q)
      if (q < 1) raf.current = requestAnimationFrame(tick)
      else setDone(true)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [instant, len])

  useEffect(() => {
    if (done) onSettled()
  }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  const idx = Math.min(Math.floor(p * (points.length - 1)), points.length - 1)
  const headX = (idx / (points.length - 1)) * W
  const headY = BOT - points[idx] * (BOT - TOP)
  const year = regimes[Math.min(Math.floor(p * 5), 4)]

  return (
    <section className="stage replay">
      <div className="stage-head">
        <span className="agent-tag">03 · the backtest agent</span>
        <h2>Five years, replayed in twelve seconds.</h2>
        <p className="stage-sub">
          <span className="year-now">{year.span} — {year.label}</span>
        </p>
      </div>

      <div className="chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="chart" preserveAspectRatio="none">
          {regimes.map((r, i) => (
            <g key={r.id}>
              <rect
                x={(i / 5) * W}
                y="0"
                width={W / 5}
                height={H}
                className={`band ${i % 2 ? 'alt' : ''} ${p * 5 >= i ? 'lit' : ''}`}
              />
              <text x={(i / 5) * W + 10} y="20" className="band-label">
                {r.label}
              </text>
            </g>
          ))}
          <path
            ref={pathRef}
            d={d}
            className="equity"
            style={
              len
                ? { strokeDasharray: len, strokeDashoffset: len * (1 - p) }
                : { opacity: 0 }
            }
          />
          {p > 0 && p < 1 && <line x1={headX} y1="0" x2={headX} y2={H} className="playhead" />}
          {p > 0 && <circle cx={headX} cy={headY} r="4" className="head-dot" />}
          {regimes.map((r, i) => (
            <text
              key={`n-${r.id}`}
              x={(i / 5) * W + W / 10}
              y={i % 2 ? H - 16 : 44}
              className={`regime-note tone-${r.tone}`}
              textAnchor="middle"
              style={{ opacity: p >= (i + 0.6) / 5 ? 1 : 0, transition: 'opacity 0.8s ease' }}
            >
              {r.note}
            </text>
          ))}
        </svg>
        <input
          type="range"
          min="0"
          max="1000"
          value={Math.round(p * 1000)}
          disabled={!done}
          className={`scrub ${done ? 'live' : ''}`}
          onChange={(e) => setP(Number(e.target.value) / 1000)}
          aria-label="scrub the replay"
        />
      </div>

      <div className={`stage-verdict ${done ? 'show' : ''}`}>
        <p>{verdict}</p>
        <p className="verdict-sub">grab the timeline — relive any year of it</p>
      </div>
    </section>
  )
}
