import { useEffect, useMemo, useState } from 'react'
import { SOURCES } from '../data.js'

// Deterministic jitter without touching the night's rng.
const j = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const CLUSTERS = {
  with: [73, 42],
  against: [27, 42],
  abstain: [50, 80],
}

export default function Research({ night, instant, onSettled }) {
  const [ph, setPh] = useState(instant ? 3 : 0)
  const [focus, setFocus] = useState(null)
  const { personas, verdict } = night.research

  useEffect(() => {
    if (instant) return
    const t = [
      setTimeout(() => setPh(1), 900),
      setTimeout(() => setPh(2), 4400),
      setTimeout(() => setPh(3), 6600),
    ]
    return () => t.forEach(clearTimeout)
  }, [instant])

  useEffect(() => {
    if (ph === 3) onSettled()
  }, [ph]) // eslint-disable-line react-hooks/exhaustive-deps

  const dots = useMemo(() => {
    const groupIdx = { with: 0, against: 0, abstain: 0 }
    return personas.map((p, i) => {
      const a = (i / personas.length) * Math.PI * 2
      const r = 26 + j(i) * 12
      const start = [50 + Math.cos(a) * r * 0.9, 46 + Math.sin(a) * r * 0.72]
      const g = groupIdx[p.lean]++
      const ga = g * 2.39996 // golden angle packs each cluster evenly
      const gr = 3.2 * Math.sqrt(g + 0.5)
      const [cx, cy] = CLUSTERS[p.lean]
      const end = [cx + Math.cos(ga) * gr, cy + Math.sin(ga) * gr * 0.72]
      return { ...p, start, end, delay: j(i + 77) * 0.7 }
    })
  }, [personas])

  const settled = ph >= 2

  return (
    <section className="stage research">
      <div className="stage-head">
        <span className="agent-tag">01 · the research swarm</span>
        <h2>Fifty analysts read the night away.</h2>
        <p className="stage-sub">
          {SOURCES.map((s) => (
            <span key={s.id} className={`source ${ph >= 1 ? 'live' : ''}`}>{s.label}</span>
          ))}
          <span className="blind-badge">price feed — withheld</span>
        </p>
      </div>

      <div className="swarm" onMouseLeave={() => setFocus(null)}>
        {dots.map((d) => (
          <button
            key={d.id}
            className={`dot ${settled ? `lean-${d.lean}` : ''} ${ph === 1 ? 'reading' : ''} ${focus?.id === d.id ? 'focused' : ''}`}
            style={{
              left: `${settled ? d.end[0] : d.start[0]}%`,
              top: `${settled ? d.end[1] : d.start[1]}%`,
              transitionDelay: `${d.delay}s`,
              animationDelay: `${d.delay}s`,
            }}
            onMouseEnter={() => setFocus(d)}
            onFocus={() => setFocus(d)}
            aria-label={d.name}
          />
        ))}
        {settled && (
          <>
            <span className="cluster-label label-with">with you</span>
            <span className="cluster-label label-against">against</span>
            <span className="cluster-label label-abstain">won’t touch it</span>
          </>
        )}
        <div className={`take-card ${focus ? 'show' : ''}`}>
          {focus && (
            <>
              <div className="take-name">{focus.name}</div>
              <div className="take-blurb">{focus.blurb}</div>
              <div className="take-line">“{focus.take}”</div>
            </>
          )}
        </div>
      </div>

      <div className={`stage-verdict ${ph >= 3 ? 'show' : ''}`}>
        <p>{verdict}</p>
        <p className="verdict-sub">hover the swarm — every analyst will tell you why</p>
      </div>
    </section>
  )
}
