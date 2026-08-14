// All content is synthetic. Personas, markets, journal entries and verdicts are
// written for demonstration — nothing here is market data or advice.

export const EXAMPLE_IDEAS = [
  'Buy quality names when insiders buy their own weakness',
  'Fade weekend crypto pumps before Asia wakes up',
  'Sell volatility when the calendar is quiet and fear is expensive',
  'Follow the trend, but only after the crowd stops laughing at it',
]

export const SOURCES = [
  { id: 'filings', label: 'filings' },
  { id: 'transcripts', label: 'call transcripts' },
  { id: 'options', label: 'options flow' },
  { id: 'chain', label: 'on-chain data' },
]

export const PERSONAS = [
  ['The Forensic Accountant', 'reads footnotes for sport'],
  ['The Ex-Floor Trader', 'trusts tape over theory'],
  ['The Macro Tourist', 'sees rates in everything'],
  ['The Quant Purist', 'wants ten thousand samples'],
  ['The Short Seller', 'assumes fraud until proven'],
  ['The Dividend Monk', 'allergic to leverage'],
  ['The Options Ghost', 'lives in the vol surface'],
  ['The Chain Watcher', 'follows wallets, not words'],
  ['The Distressed Junkie', 'happiest in bankruptcy court'],
  ['The Perma-Skeptic', 'has seen this movie before'],
  ['The Growth Evangelist', 'pays up for stories'],
  ['The Value Archaeologist', 'digs where no one looks'],
  ['The Risk Officer', 'asks what kills us first'],
  ['The Market Historian', 'quotes 1907 from memory'],
  ['The Microstructure Nerd', 'obsessed with the spread'],
  ['The Commodity Lifer', 'thinks in barrels and bushels'],
  ['The Rate Whisperer', 'reads the curve like tea leaves'],
  ['The Event Arb', 'counts days to the catalyst'],
  ['The Insider Tracker', 'watches who buys their own stock'],
  ['The Transcript Linguist', 'parses hedged verbs'],
  ['The Engineer', 'wants the mechanism, not the vibe'],
  ['The Journalist', 'asks who benefits'],
  ['The Auditor', 'reconciles every claim twice'],
  ['The Game Theorist', 'models the other players'],
  ['The Behavioral Coach', 'hunts for bias, not alpha'],
  ['The Liquidity Hawk', 'asks who is on the other side'],
  ['The Cost Accountant', 'after fees, or it never happened'],
  ['The Compliance Officer', 'flags what you would rather ignore'],
  ['The Venture Refugee', 'allergic to narratives now'],
  ['The Pension Veteran', 'thinks in decades'],
  ['The Prop Desk Kid', 'thinks in minutes'],
  ['The Statistician', 'demands the base rate'],
  ['The Epidemiologist', 'models contagion paths'],
  ['The Supply Chain Scout', 'counts ships and pallets'],
  ['The Energy Realist', 'checks the physics first'],
  ['The Credit Analyst', 'reads covenants at breakfast'],
  ['The FX Nomad', 'prices everything in three currencies'],
  ['The Small-Cap Spelunker', 'comfortable in the dark'],
  ['The Index Plumber', 'knows where the flows drain'],
  ['The Volatility Farmer', 'harvests panic for a living'],
  ['The Earnings Whisperer', 'hears what guidance omits'],
  ['The Patent Reader', 'front-runs the lab bench'],
  ['The Regulation Watcher', 'reads the docket daily'],
  ['The Crowd Fader', 'sells comfort, buys dread'],
  ['The Trend Monk', 'never argues with direction'],
  ['The Mean Reverter', 'believes gravity is undefeated'],
  ['The Position Sizer', 'cares only about how much'],
  ['The Drawdown Survivor', 'remembers 2008 in the spine'],
  ['The Fresh Graduate', 'new math, no scars yet'],
  ['The Night Owl', 'does their best work at 3 a.m.'],
].map(([name, blurb], i) => ({ id: i, name, blurb }))

export const TAKES = {
  with: [
    'The mechanism is real. I have seen it pay before.',
    'The filings back it — quietly, but they do.',
    'The tone on the calls shifted a quarter ago. That is early.',
    'The logic survives my checklist. That is rare.',
    'Small edge, but the kind that compounds.',
    'I would want tighter risk, but yes.',
    'The trail in the data agrees with the thesis.',
    'It rhymes with a trade that worked for years.',
    'The catalyst is dated and the crowd is elsewhere.',
    'Someone informed is accumulating. I noticed.',
  ],
  against: [
    'Crowded logic. If I thought of it, so did everyone.',
    'This mechanism died two cycles ago.',
    'The transcripts say the opposite, past page one.',
    'Costs will eat this alive.',
    "Works until it doesn't — and 'doesn't' is violent.",
    'The sample is three lucky years.',
    'I cannot find who is on the losing side of this.',
    'The footnotes disagree with the headline.',
    'You are being paid to take a risk you cannot see.',
    'The base rate for this kind of idea is grim.',
  ],
  abstain: [
    'Not enough disclosure to hold an opinion.',
    'Outside my circle. I pass.',
    'I would need a cycle of data I do not have.',
    'Interesting. Unprovable. Pass.',
    'Ask me again after the next earnings season.',
    'My tools do not reach this market.',
  ],
}

export const RESEARCH_VERDICTS = {
  strongWith: 'The room leans your way — rare, and a little suspicious.',
  leanWith: 'A split house with a tilt in your favor. The dissenters are specific.',
  leanAgainst: 'The room tilts against you. Read the objections before you override them.',
  strongAgainst: 'The room is against you. That is information, not an insult.',
}

// Rule cards emitted by the coding agent, keyed by idea archetype.
// Each card: title, final rules, and the first-draft line the agent had to fix.
export const RULEBOOKS = {
  momentum: {
    entry: {
      rules: ['signal — close above its slow average', 'confirm — strength holds five sessions', 'act — enter next open, never chase gaps'],
      draft: 'entered on tomorrow’s open — lookahead bias',
    },
    exit: {
      rules: ['trail beneath the recent swing', 'leave on the first lower low', 'hard stop — never widened, ever'],
      draft: 'stop widened whenever losing — rejected',
    },
    sizing: {
      rules: ['size inversely to recent turbulence', 'halve after two straight losses', 'never more than a sleeve of the book'],
      draft: 'divided by volatility — zero when the tape is flat',
    },
    risk: {
      rules: ['one position per theme, max', 'kill switch — monthly loss limit', 'no adds below entry'],
      draft: 'risk limits — TODO',
    },
  },
  meanrev: {
    entry: {
      rules: ['signal — stretched far below its anchor', 'confirm — panic in volume, not in news', 'act — scale in thirds, never all at once'],
      draft: 'bought every dip, no filter — lookahead on the anchor',
    },
    exit: {
      rules: ['leave at the anchor, not the dream', 'time stop — stale after ten sessions', 'hard stop beneath the panic low'],
      draft: 'held until it came back — no time stop',
    },
    sizing: {
      rules: ['size to the distance from the stop', 'smaller when correlations rise', 'cap gross across all fades'],
      draft: 'divided by distance-to-anchor — zero at the anchor',
    },
    risk: {
      rules: ['no fades through earnings', 'one theme, one position', 'kill switch — monthly loss limit'],
      draft: 'risk limits — TODO',
    },
  },
  vol: {
    entry: {
      rules: ['signal — fear priced above its habit', 'confirm — the calendar is clear of events', 'act — defined-risk structures only'],
      draft: 'sold naked, undefined risk — rejected',
    },
    exit: {
      rules: ['leave when fear normalizes', 'never hold through the event', 'roll, do not ride, expiring risk'],
      draft: 'held through earnings for the last drop — rejected',
    },
    sizing: {
      rules: ['a fixed sliver of risk per structure', 'smaller as expiry nears', 'never more than you can watch'],
      draft: 'sized to margin allowed, not loss tolerated',
    },
    risk: {
      rules: ['defined loss on every structure', 'no event-week entries', 'kill switch — weekly loss limit'],
      draft: 'risk limits — TODO',
    },
  },
  crypto: {
    entry: {
      rules: ['signal — coins leaving exchanges, quietly', 'confirm — the loud wallets are asleep', 'act — enter in thirds across the week'],
      draft: 'entered on a tweet — source unverifiable',
    },
    exit: {
      rules: ['leave when funding turns euphoric', 'trail beneath the weekly shelf', 'hard stop, honored on weekends too'],
      draft: 'no weekend handling — gapped straight through the stop',
    },
    sizing: {
      rules: ['small — this market lies', 'sized for a weekend gap, not a weekday', 'the rest stays in cold storage'],
      draft: 'levered to make it interesting — rejected',
    },
    risk: {
      rules: ['never levered past sleep', 'one venue of exposure, max', 'kill switch — drawdown limit'],
      draft: 'risk limits — TODO',
    },
  },
  value: {
    entry: {
      rules: ['signal — insiders buying their own weakness', 'confirm — cash covers the doubt', 'act — enter with a season of patience'],
      draft: 'screened on last year’s book value — stale data',
    },
    exit: {
      rules: ['leave when the story becomes popular', 'reassess on any new filing', 'exit if the thesis breaks in print'],
      draft: 'no exit defined — “value always comes back”',
    },
    sizing: {
      rules: ['size to conviction, capped by liquidity', 'add only on new information', 'never a double-down'],
      draft: 'doubled on every decline — martingale',
    },
    risk: {
      rules: ['sector concentration capped', 'no leverage on single names', 'thesis review every quarter, in writing'],
      draft: 'risk limits — TODO',
    },
  },
  generic: {
    entry: {
      rules: ['signal — the condition, stated plainly', 'confirm — it must hold two sessions', 'act — enter next open, no chasing'],
      draft: 'entered on tomorrow’s open — lookahead bias',
    },
    exit: {
      rules: ['a target, a stop, and a time limit', 'whichever comes first wins', 'the stop is never renegotiated'],
      draft: 'exit “when it feels done” — not computable',
    },
    sizing: {
      rules: ['risk a fixed sliver per trade', 'smaller after losses, never bigger', 'cap the book’s total exposure'],
      draft: 'divided by volatility — zero when the tape is flat',
    },
    risk: {
      rules: ['one position per theme', 'kill switch — monthly loss limit', 'no adds below entry'],
      draft: 'risk limits — TODO',
    },
  },
}

export const DEBUG_LOG = [
  { ok: false, text: 'attempt one — lookahead bias: a rule read tomorrow’s data' },
  { ok: false, text: 'attempt two — sizing divides by zero when the tape goes flat' },
  { ok: true, text: 'attempt three — runs clean · four rules · costs included' },
]

export const REGIMES = [
  { id: 'euphoria', label: 'the euphoria', span: 'year one' },
  { id: 'unwind', label: 'the unwind', span: 'year two' },
  { id: 'chop', label: 'the chop', span: 'year three' },
  { id: 'meltup', label: 'the melt-up', span: 'year four' },
  { id: 'wobble', label: 'the wobble', span: 'year five' },
]

// Baseline tone of each regime for each archetype: kind | flat | cruel.
export const REGIME_AFFINITY = {
  momentum: ['kind', 'cruel', 'cruel', 'kind', 'flat'],
  meanrev: ['flat', 'cruel', 'kind', 'flat', 'kind'],
  vol: ['cruel', 'kind', 'kind', 'cruel', 'flat'],
  crypto: ['kind', 'cruel', 'flat', 'kind', 'cruel'],
  value: ['flat', 'kind', 'flat', 'flat', 'kind'],
  generic: ['flat', 'cruel', 'flat', 'kind', 'flat'],
}

export const REGIME_NOTES = {
  kind: ['it fed here', 'born for this tape', 'a clean run'],
  flat: ['survived, sideways', 'paid for patience, barely', 'mostly noise'],
  cruel: ['bled the whole way', 'this year nearly killed it', 'gave back its lead'],
}

export const REPLAY_VERDICTS = {
  aheadClean: 'It survives five years and comes out ahead — with one year it would rather forget.',
  aheadUgly: 'It ends ahead, but the middle would have shaken you out of it twice.',
  behind: 'Five years in, it never truly pays. The replay is a warning, not a maybe.',
}

export const MARKETS = [
  { name: 'Black Monday', year: '’87', nature: 'crash' },
  { name: 'LTCM autumn', year: '’98', nature: 'liquidity' },
  { name: 'Dot-com unwind', year: '’00', nature: 'grind' },
  { name: 'Lehman fall', year: '’08', nature: 'crash' },
  { name: 'Flash crash', year: '’10', nature: 'liquidity' },
  { name: 'Taper tantrum', year: '’13', nature: 'squeeze' },
  { name: 'Yuan shock', year: '’15', nature: 'crash' },
  { name: 'Volmageddon', year: '’18', nature: 'squeeze' },
  { name: 'The March', year: '’20', nature: 'crash' },
  { name: 'The hiking year', year: '’22', nature: 'grind' },
]

// P(survive) by archetype and market nature, before the rng roll. Costs are
// narratively doubled; that is baked into these being lower than you'd hope.
export const SURVIVAL = {
  momentum: { crash: 0.45, liquidity: 0.4, grind: 0.35, squeeze: 0.5 },
  meanrev: { crash: 0.25, liquidity: 0.3, grind: 0.6, squeeze: 0.35 },
  vol: { crash: 0.2, liquidity: 0.3, grind: 0.7, squeeze: 0.15 },
  crypto: { crash: 0.3, liquidity: 0.35, grind: 0.4, squeeze: 0.45 },
  value: { crash: 0.5, liquidity: 0.45, grind: 0.65, squeeze: 0.6 },
  generic: { crash: 0.45, liquidity: 0.45, grind: 0.45, squeeze: 0.45 },
}

export const AUTOPSIES = {
  crash: [
    'gapped through the stop — the exit existed on paper only',
    'doubled costs turned a scratch into a wound',
    'correlation went to one and took the hedge with it',
  ],
  liquidity: [
    'the bid vanished exactly when the rule said sell',
    'the spread widened past the edge — costs did the killing',
    'fills came back half a market away',
  ],
  grind: [
    'a thousand cuts — costs ate the edge before the thesis could',
    'the signal kept firing into a market going nowhere',
    'carry outlasted conviction',
  ],
  squeeze: [
    'the unwind was faster than the rule’s clock',
    'the margin call arrived before the reversion did',
    'one day undid a year',
  ],
}

export const WOUNDS = {
  crash: 'Where it breaks: the exits it assumes will be there.',
  liquidity: 'Where it breaks: it assumes someone will buy when it must sell.',
  grind: 'Where it breaks: costs. The slow years eat it alive.',
  squeeze: 'Where it breaks: speed. It is slower than the panic.',
  none: 'The breaker came back annoyed. It found bruises, not wounds.',
}

export const MISTAKES = [
  { id: 'stops', name: 'You move stops when you’re losing.', rx: 'The coding agent hard-coded your stop tonight. Don’t negotiate with it.' },
  { id: 'size', name: 'You double your size after wins.', rx: 'Your best months are the reason your worst months exist.' },
  { id: 'fomo', name: 'You can’t sit out.', rx: 'Flat is a position. You have never once held it.' },
  { id: 'avg', name: 'You add to losers to feel better.', rx: 'Averaging down is a comfort, not a strategy.' },
  { id: 'exit', name: 'You cut winners early and let losers breathe.', rx: 'You have been paying for relief with your best trades.' },
  { id: 'news', name: 'You trade headlines you read ten minutes ago.', rx: 'By the time you have read it, it is priced.' },
]

// Journal entries as segments; p tags a phrase as evidence for that mistake id.
export const JOURNAL = [
  {
    d: 'monday, week one',
    s: [
      { t: 'Stopped out early, then ' },
      { t: 're-entered higher and bigger', p: 'size' },
      { t: ' because ' },
      { t: 'a headline said the quarter was strong', p: 'news' },
      { t: '. Honestly I ' },
      { t: 'couldn’t watch it run without me', p: 'fomo' },
      { t: '.' },
    ],
  },
  {
    d: 'wednesday, week one',
    s: [
      { t: 'Position went against me at lunch. ' },
      { t: 'Moved the stop down a few ticks — just this once', p: 'stops' },
      { t: '. Then ' },
      { t: 'bought more to fix the average', p: 'avg' },
      { t: '. Closed red.' },
    ],
  },
  {
    d: 'friday, week two',
    s: [
      { t: 'Three green days in a row, so I ' },
      { t: 'doubled the size — felt obvious', p: 'size' },
      { t: '. Also ' },
      { t: 'a podcast said this market only goes up', p: 'news' },
      { t: '. Gave most of it back by the close.' },
    ],
  },
  {
    d: 'tuesday, week three',
    s: [
      { t: 'It owed me one, so I ' },
      { t: 'added to the loser at the low of day', p: 'avg' },
      { t: '. ' },
      { t: 'The stop is basically decorative now', p: 'stops' },
      { t: '.' },
    ],
  },
  {
    d: 'thursday, week three',
    s: [
      { t: 'Quiet tape. ' },
      { t: 'Forced a trade out of boredom', p: 'fomo' },
      { t: ', small loss. Meanwhile I ' },
      { t: 'took profits on the good one after an hour', p: 'exit' },
      { t: '.' },
    ],
  },
  {
    d: 'wednesday, week four',
    s: [
      { t: 'CPI morning — ' },
      { t: 'traded the number in the first minute', p: 'news' },
      { t: '. Whipsawed twice, then ' },
      { t: 'sized up to win it back', p: 'size' },
      { t: ' and ' },
      { t: 'scalped out of the winner in minutes', p: 'exit' },
      { t: '.' },
    ],
  },
  {
    d: 'monday, week five',
    s: [
      { t: 'Good entry, right thesis. ' },
      { t: 'Sold a third of the way to the target', p: 'exit' },
      { t: '. It went without me, so I ' },
      { t: 'bought it back near the top', p: 'fomo' },
      { t: '.' },
    ],
  },
  {
    d: 'friday, week five',
    s: [
      { t: 'Rough week. ' },
      { t: 'Kept adding — average down, average down', p: 'avg' },
      { t: '. ' },
      { t: 'Deleted the stop so I’d stop staring at it', p: 'stops' },
      { t: '. Flat only because Friday saved me.' },
    ],
  },
]

export const CALLS = [
  'Let this one go. The desk already has.',
  'Shelve the trade. Keep the research.',
  'There is something here. Fix what the breaker found first.',
  'Paper it for a month. Then we talk about size.',
]
