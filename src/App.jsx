import { useEffect, useRef, useState } from 'react'
import { EXAMPLE_IDEAS } from './data.js'
import { buildNight } from './sim.js'
import Research from './stages/Research.jsx'
import Build from './stages/Build.jsx'
import Replay from './stages/Replay.jsx'
import Breaker from './stages/Breaker.jsx'
import Critic from './stages/Critic.jsx'
import Morning from './stages/Morning.jsx'

const STAGES = [
  { id: 'research', label: 'research', agent: 'the swarm' },
  { id: 'build', label: 'build', agent: 'the coder' },
  { id: 'replay', label: 'replay', agent: 'the backtester' },
  { id: 'breaker', label: 'break', agent: 'the breaker' },
  { id: 'critic', label: 'critic', agent: 'the critic' },
]

// Fictional overnight clock: minutes past 21:00 at each stage boundary.
const CLOCK = [63, 161, 238, 314, 447, 518]
const CLOCK_DUR = [9000, 9000, 14000, 12000, 9000]

const fmt = (m) => {
  const t = (21 * 60 + Math.round(m)) % 1440
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

const NEXT_LABELS = [
  'wake the coding agent',
  'start the replay',
  'send in the breaker',
  'wake the critic',
  'read the morning note',
]

export default function App() {
  const [night, setNight] = useState(null)
  const [view, setView] = useState(-1) // -1 idle · 0..4 stages · 5 morning
  const [furthest, setFurthest] = useState(-1)
  const [settled, setSettled] = useState({})
  const [clock, setClock] = useState(CLOCK[0])
  const [text, setText] = useState('')
  const clockRaf = useRef()

  const begin = (sentence) => {
    const s = sentence.trim()
    if (!s) return
    setNight(buildNight(s))
    setSettled({})
    setView(0)
    setFurthest(0)
  }

  const reset = () => {
    cancelAnimationFrame(clockRaf.current)
    setNight(null)
    setView(-1)
    setFurthest(-1)
    setSettled({})
    setClock(CLOCK[0])
    setText('')
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  // Tick the fictional clock across the current stage's window on first entry.
  useEffect(() => {
    if (furthest < 0) return
    if (furthest >= STAGES.length) {
      setClock(540) // 06:00
      return
    }
    const from = CLOCK[furthest]
    const to = CLOCK[furthest + 1]
    const dur = CLOCK_DUR[furthest]
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(Math.max((now - t0) / dur, 0), 1) // Safari rAF can tick before t0
      setClock(from + (to - from) * p)
      if (p < 1) clockRaf.current = requestAnimationFrame(tick)
    }
    clockRaf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(clockRaf.current)
  }, [furthest])

  const onSettled = (i) => setSettled((s) => ({ ...s, [i]: true }))
  const advance = () => {
    const n = furthest + 1
    setFurthest(n)
    setView(n)
  }

  const running = view >= 0
  const atFront = view === furthest
  const canAdvance = running && atFront && furthest < STAGES.length && settled[furthest]
  const isMorning = view >= STAGES.length

  return (
    <div className={`shell ${isMorning ? 'morning-shell' : ''}`}>
      <header className="top">
        <div className="wordmark" onClick={reset} role="button" tabIndex={0}>
          nightshift
        </div>
        <div className="top-right">
          <span className="sim-tag">simulated · synthetic data</span>
          {running && <span className="clock">{fmt(clock)}</span>}
        </div>
      </header>

      {!running && (
        <main className="hero">
          <p className="hero-kicker">the overnight desk</p>
          <h1 className="hero-title">
            Hand one idea to five agents.
            <br />
            None of them are on your side.
          </h1>
          <p className="hero-sub">
            A blinded research swarm, a coder that debugs itself, a five-year replay,
            a breaker paid to kill it, and a critic who has read your journal.
          </p>
          <form
            className="idea-form"
            onSubmit={(e) => {
              e.preventDefault()
              begin(text)
            }}
          >
            <input
              className="idea-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Describe the trade in one sentence…"
              aria-label="Describe the trade in one sentence"
            />
            <button className="run-btn" type="submit" disabled={!text.trim()}>
              run the night
            </button>
          </form>
          <div className="chips">
            {EXAMPLE_IDEAS.map((idea) => (
              <button key={idea} className="chip" onClick={() => begin(idea)}>
                {idea}
              </button>
            ))}
          </div>
        </main>
      )}

      {running && !isMorning && (
        <main className="stage-area" key={`${view}-${night.sentence}`}>
          {view === 0 && <Research night={night} instant={settled[0]} onSettled={() => onSettled(0)} />}
          {view === 1 && <Build night={night} instant={settled[1]} onSettled={() => onSettled(1)} />}
          {view === 2 && <Replay night={night} instant={settled[2]} onSettled={() => onSettled(2)} />}
          {view === 3 && <Breaker night={night} instant={settled[3]} onSettled={() => onSettled(3)} />}
          {view === 4 && <Critic night={night} instant={settled[4]} onSettled={() => onSettled(4)} />}
        </main>
      )}

      {isMorning && (
        <main className="stage-area">
          <Morning night={night} onReset={reset} />
        </main>
      )}

      {running && (
        <footer className="rail">
          <div className="rail-dots">
            {STAGES.map((s, i) => (
              <button
                key={s.id}
                className={`rail-item ${i === view ? 'current' : ''} ${i <= furthest ? 'reached' : ''}`}
                disabled={i > furthest}
                onClick={() => setView(i)}
              >
                <span className="rail-dot" />
                {s.label}
              </button>
            ))}
            <button
              className={`rail-item ${isMorning ? 'current reached' : ''}`}
              disabled={furthest < STAGES.length}
              onClick={() => setView(STAGES.length)}
            >
              <span className="rail-dot morning-dot" />
              morning
            </button>
          </div>
          <div className="rail-next">
            {!atFront && view < STAGES.length && (
              <button className="next-btn ghost" onClick={() => setView(furthest)}>
                back to {furthest >= STAGES.length ? 'morning' : STAGES[furthest].label} →
              </button>
            )}
            {canAdvance && (
              <button className="next-btn" onClick={advance}>
                {NEXT_LABELS[furthest]} →
              </button>
            )}
          </div>
        </footer>
      )}

      <div className="legal">
        simulated demonstration · every number, persona and outcome is synthetic · not investment advice
      </div>
    </div>
  )
}
