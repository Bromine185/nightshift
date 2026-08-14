import { useEffect, useState } from 'react'
import { JOURNAL } from '../data.js'

export default function Critic({ night, instant, onSettled }) {
  const { mistake } = night
  const [shown, setShown] = useState(instant ? JOURNAL.length : 0)
  const [marked, setMarked] = useState(instant)
  const [named, setNamed] = useState(instant)
  const [tracing, setTracing] = useState(false)

  useEffect(() => {
    if (instant) return
    const timers = JOURNAL.map((_, i) => setTimeout(() => setShown(i + 1), 400 + i * 300))
    timers.push(setTimeout(() => setMarked(true), 400 + JOURNAL.length * 300 + 600))
    timers.push(setTimeout(() => setNamed(true), 400 + JOURNAL.length * 300 + 2400))
    return () => timers.forEach(clearTimeout)
  }, [instant])

  useEffect(() => {
    if (named) onSettled()
  }, [named]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="stage critic">
      <div className="stage-head">
        <span className="agent-tag">05 · the critic</span>
        <h2>It read your journal. All of it.</h2>
        <p className="stage-sub">
          <span className="cost-badge">five weeks of entries · synthetic sample journal</span>
        </p>
      </div>

      <div className="critic-body">
        <div
          className={`journal ${marked ? 'marked' : ''} ${tracing ? 'tracing' : ''}`}
          onMouseLeave={() => setTracing(false)}
        >
          {JOURNAL.slice(0, shown).map((e, i) => (
            <article key={e.d} className="entry" style={{ animationDelay: `${instant ? 0 : 0}s` }}>
              <div className="entry-date">{e.d}</div>
              <p>
                {e.s.map((seg, k) =>
                  seg.p === mistake.id ? (
                    <mark
                      key={k}
                      className="hl"
                      style={{ transitionDelay: marked ? `${(i * 0.35 + 0.2)}s` : '0s' }}
                      onMouseEnter={() => setTracing(true)}
                    >
                      {seg.t}
                    </mark>
                  ) : (
                    <span key={k}>{seg.t}</span>
                  ),
                )}
              </p>
            </article>
          ))}
        </div>

        <aside className={`critic-note ${named ? 'show' : ''}`}>
          <div className="critic-kicker">the pattern has a name</div>
          <div className="critic-name">{mistake.name}</div>
          <div className="critic-rx">{mistake.rx}</div>
          <div className="critic-tie">Before this idea trades, that does not.</div>
        </aside>
      </div>

      <div className={`stage-verdict ${named ? 'show' : ''}`}>
        <p className="verdict-sub">touch a highlight — see the same hand write it five weeks running</p>
      </div>
    </section>
  )
}
