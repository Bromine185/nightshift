import { useEffect, useState } from 'react'

const STEP = 850

export default function Breaker({ night, instant, onSettled }) {
  const { rooms, wound } = night.breaker
  const [resolved, setResolved] = useState(instant ? rooms.length : 0)
  const [open, setOpen] = useState(null)
  const finished = resolved >= rooms.length

  useEffect(() => {
    if (instant) return
    const timers = rooms.map((_, i) =>
      setTimeout(() => setResolved(i + 1), 1400 + i * STEP),
    )
    return () => timers.forEach(clearTimeout)
  }, [instant, rooms])

  useEffect(() => {
    if (finished) {
      const t = setTimeout(onSettled, instant ? 0 : 500)
      return () => clearTimeout(t)
    }
  }, [finished]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="stage breaker">
      <div className="stage-head">
        <span className="agent-tag">04 · the breaker</span>
        <h2>Its only job is to kill your idea.</h2>
        <p className="stage-sub">
          <span className="cost-badge">costs doubled</span>
          <span className="cost-badge">ten worst markets on record</span>
        </p>
      </div>

      <div className="rooms">
        {rooms.map((r, i) => {
          const isResolved = i < resolved
          const isArming = i === resolved
          const isOpen = open === i
          return (
            <button
              key={r.name}
              className={`room ${isArming ? 'arming' : ''} ${
                isResolved ? (r.killed ? 'killed' : 'survived') : ''
              } ${isOpen ? 'open' : ''}`}
              disabled={!isResolved}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <div className="room-name">
                {r.name} <span className="room-year">{r.year}</span>
              </div>
              <div className="room-stamp">
                {isResolved ? (r.killed ? 'killed' : 'survived') : '···'}
              </div>
              {isOpen && (
                <div className="autopsy">
                  {r.killed ? r.autopsy : 'held — the margin was thinner than it looks'}
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className={`stage-verdict ${finished ? 'show' : ''}`}>
        <p>{wound}</p>
        <p className="verdict-sub">tap a room for the autopsy</p>
      </div>
    </section>
  )
}
