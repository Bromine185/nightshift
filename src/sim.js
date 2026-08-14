// Deterministic overnight simulation. The idea sentence seeds everything, so
// the same sentence always produces the same night. Purely synthetic.

import {
  PERSONAS, TAKES, RESEARCH_VERDICTS, RULEBOOKS, REGIMES, REGIME_AFFINITY,
  REGIME_NOTES, REPLAY_VERDICTS, MARKETS, SURVIVAL, AUTOPSIES, WOUNDS,
  MISTAKES, CALLS,
} from './data.js'

export function hashSeed(str) {
  let h = 2166136261
  for (const c of str.toLowerCase().trim()) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)]

export function detectArchetype(sentence) {
  const s = sentence.toLowerCase()
  if (/vol|vix|straddle|gamma|theta|fear|option/.test(s)) return 'vol'
  if (/crypto|chain|btc|eth|coin|token|defi|funding/.test(s)) return 'crypto'
  if (/momentum|trend|breakout|follow|strength|new high/.test(s)) return 'momentum'
  if (/fade|mean|revert|dip|oversold|pullback|panic|pump/.test(s)) return 'meanrev'
  if (/value|quality|insider|cheap|fundamental|dividend|book/.test(s)) return 'value'
  return 'generic'
}

function buildResearch(rng) {
  const withProb = 0.26 + rng() * 0.36
  const abstainProb = 0.1 + rng() * 0.12
  const personas = PERSONAS.map((p) => {
    const r = rng()
    const lean = r < abstainProb ? 'abstain' : r < abstainProb + withProb ? 'with' : 'against'
    return { ...p, lean, take: pick(rng, TAKES[lean]) }
  })
  const w = personas.filter((p) => p.lean === 'with').length
  const a = personas.filter((p) => p.lean === 'against').length
  const share = w / (w + a)
  const verdict =
    share > 0.62 ? RESEARCH_VERDICTS.strongWith
    : share > 0.5 ? RESEARCH_VERDICTS.leanWith
    : share > 0.38 ? RESEARCH_VERDICTS.leanAgainst
    : RESEARCH_VERDICTS.strongAgainst
  return { personas, counts: { with: w, against: a, abstain: 50 - w - a }, leansWith: share > 0.5, verdict }
}

function buildReplay(rng, archetype) {
  const shift = { kind: 'flat', flat: 'kind', cruel: 'flat' }
  const tones = REGIME_AFFINITY[archetype].map((t) => (rng() < 0.25 ? shift[t] : t))
  const drift = { kind: 0.011, flat: 0.001, cruel: -0.012 }
  const PER = 56
  const points = []
  let y = 0
  let peak = 0
  let maxDip = 0
  const regimes = REGIMES.map((r, i) => {
    for (let j = 0; j < PER; j++) {
      y += drift[tones[i]] + (rng() - 0.5) * 0.035
      peak = Math.max(peak, y)
      maxDip = Math.max(maxDip, peak - y)
      points.push(y)
    }
    return { ...r, tone: tones[i], note: pick(rng, REGIME_NOTES[tones[i]]) }
  })
  const ahead = points[points.length - 1] > 0.12
  const verdict = !ahead ? REPLAY_VERDICTS.behind
    : maxDip > 0.55 ? REPLAY_VERDICTS.aheadUgly
    : REPLAY_VERDICTS.aheadClean
  // Normalize to 0..1 for drawing.
  const lo = Math.min(...points)
  const hi = Math.max(...points)
  const span = Math.max(hi - lo, 0.001)
  return {
    regimes,
    points: points.map((v) => (v - lo) / span),
    ahead,
    verdict,
  }
}

function buildBreaker(rng, archetype) {
  const table = SURVIVAL[archetype]
  const rooms = MARKETS.map((m) => {
    const killed = rng() > table[m.nature]
    return { ...m, killed, autopsy: killed ? pick(rng, AUTOPSIES[m.nature]) : null }
  })
  const kills = rooms.filter((r) => r.killed)
  let wound = WOUNDS.none
  if (kills.length > 2) {
    const tally = {}
    for (const k of kills) tally[k.nature] = (tally[k.nature] || 0) + 1
    const worst = Object.entries(tally).sort((x, z) => z[1] - x[1])[0][0]
    wound = WOUNDS[worst]
  }
  return { rooms, killCount: kills.length, wound }
}

export function buildNight(sentence) {
  const rng = mulberry32(hashSeed(sentence))
  const archetype = detectArchetype(sentence)
  const research = buildResearch(rng)
  const rulebook = RULEBOOKS[archetype]
  const replay = buildReplay(rng, archetype)
  const breaker = buildBreaker(rng, archetype)
  const mistake = pick(rng, MISTAKES)

  const score =
    (research.leansWith ? 1 : 0) + (replay.ahead ? 1 : 0) + (breaker.killCount <= 4 ? 1 : 0)

  return {
    sentence,
    archetype,
    research,
    rulebook,
    replay,
    breaker,
    mistake,
    call: CALLS[score],
  }
}
