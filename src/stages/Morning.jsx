import { useEffect, useState } from 'react'

export default function Morning({ night, onReset }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 300)
    return () => clearTimeout(t)
  }, [])

  const rows = [
    ['the swarm', night.research.verdict],
    ['the backtester', night.replay.verdict],
    ['the breaker', night.breaker.wound],
    ['the critic', night.mistake.name],
  ]

  return (
    <section className={`stage morning ${show ? 'show' : ''}`}>
      <div className="stage-head">
        <span className="agent-tag">06:00 · first light</span>
        <h2>The desk’s note, waiting with the coffee.</h2>
        <p className="idea-quote">“{night.sentence}”</p>
      </div>

      <div className="note">
        {rows.map(([who, line], i) => (
          <div className="note-row" key={who} style={{ transitionDelay: `${0.2 + i * 0.25}s` }}>
            <span className="note-who">{who}</span>
            <span className="note-line">{line}</span>
          </div>
        ))}
        <div className="note-call" style={{ transitionDelay: '1.4s' }}>
          {night.call}
        </div>
      </div>

      <button className="run-btn again" onClick={onReset}>
        hand the desk another idea
      </button>
    </section>
  )
}
