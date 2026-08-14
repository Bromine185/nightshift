# Nightshift — the overnight desk

A small interactive prototype: you hand one trading idea (a single plain-English
sentence) to five adversarial AI agents and watch them work through the night.

1. **The research swarm** — fifty analyst personas read filings, transcripts,
   options flow and on-chain data, blinded to price, then settle into
   with / against / won't-touch-it clusters. Hover any dot for their one-line take.
2. **The coding agent** — turns the sentence into entry, exit, sizing and risk
   rules, visibly failing twice (lookahead bias, divide-by-zero) before it runs
   clean. Tap a card to see the first draft it refused to keep.
3. **The backtest agent** — replays five qualitative years in twelve seconds,
   with a scrubbable timeline and margin notes per regime.
4. **The breaker** — tries to kill the idea at doubled costs across the ten
   worst markets on record. Tap a room for the autopsy.
5. **The critic** — reads a synthetic trading journal and names the one mistake
   the author keeps making.

At 06:00 the desk leaves a morning note with each agent's verdict and a call.

Deliberately **no hard numbers** — every verdict is qualitative. The whole night
is deterministic: the idea sentence seeds a PRNG, so the same sentence always
produces the same night. **Everything is synthetic — no market data, no live
model calls, not investment advice.**

## Run

```bash
npm install
npm run dev        # http://localhost:5174
```

## Deploy (static, small scale)

```bash
npm run build      # outputs dist/ — ~58 KB gzipped, no backend, no env vars
```

Deploy `dist/` to any static host. With the CLIs: `vercel deploy` or
`netlify deploy -d dist`, or point GitHub Pages at the build output
(`base: './'` is already set, so subpath hosting works).

## Layout

- `src/data.js` — all synthetic content: personas, takes, rulebooks, regimes,
  breaker markets, autopsies, journal entries, verdict copy
- `src/sim.js` — sentence → seed → the whole night (deterministic)
- `src/App.jsx` — shell, overnight clock, stage rail
- `src/stages/` — one component per agent, plus the morning note
