import { useEffect, useState } from 'react'
import { DEBUG_LOG } from '../data.js'

const CARDS = ['entry', 'exit', 'sizing', 'risk']

export default function Build({ night, instant, onSettled }) {
  const [lines, setLines] = useState(instant ? DEBUG_LOG.length : 0)
  const [built, setBuilt] = useState(instant)
  const [flipped, setFlipped] = useState(null)

  useEffect(() => {
    if (instant) return
    const t = [
      setTimeout(() => setLines(1), 1200),
      setTimeout(() => setLines(2), 3000),
      setTimeout(() => setLines(3), 4800),
      setTimeout(() => setBuilt(true), 5800),
    ]
    return () => t.forEach(clearTimeout)
  }, [instant])

  useEffect(() => {
    if (built) onSettled()
  }, [built]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="stage build">
      <div className="stage-head">
        <span className="agent-tag">02 · the coding agent</span>
        <h2>One sentence becomes a rulebook.</h2>
        <p className="idea-quote">“{night.sentence}”</p>
      </div>

      <div className="console">
        {DEBUG_LOG.slice(0, lines).map((l, i) => (
          <div key={i} className={`console-line ${l.ok ? 'ok' : 'fail'}`}>
            <span className="mark">{l.ok ? '✓' : '✗'}</span> {l.text}
          </div>
        ))}
        {lines < DEBUG_LOG.length && <div className="console-line cursor">▍</div>}
      </div>

      <div className={`rule-grid ${built ? 'show' : ''}`}>
        {CARDS.map((c, i) => {
          const card = night.rulebook[c]
          const isFlipped = flipped === c
          return (
            <button
              key={c}
              className={`rule-card ${isFlipped ? 'flipped' : ''}`}
              style={{ transitionDelay: built ? `${i * 0.12}s` : '0s' }}
              onClick={() => setFlipped(isFlipped ? null : c)}
            >
              <div className="rule-title">
                {c}
                <span className="rule-hint">{isFlipped ? 'final draft →' : '← first draft'}</span>
              </div>
              {!isFlipped ? (
                <ul>
                  {card.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              ) : (
                <div className="draft">
                  <div className="draft-line">{card.draft}</div>
                  <div className="draft-note">caught and rewritten before dawn</div>
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className={`stage-verdict ${built ? 'show' : ''}`}>
        <p>It argued with itself twice, then shipped. Tap a card to see what it refused to keep.</p>
      </div>
    </section>
  )
}
