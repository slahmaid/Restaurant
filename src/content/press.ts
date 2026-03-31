export type PressLogo = {
  name: string
}

export type PressQuote = {
  outlet: string
  year: string
  quote: string
}

export type PressKit = {
  blurb: string
  ctaLabel: string
}

export const PRESS = {
  hero: {
    eyebrow: 'Press & reviews',
    title: 'What guests and critics are saying',
    lead:
      'A room built for conversation, a menu that changes with the market, and service that feels personal. Here are a few things people keep coming back to.',
  },
  quotes: [
    {
      outlet: 'Seattle Table',
      year: '2025',
      quote:
        'Mercato nails the balance between special-occasion polish and the comfort of a neighborhood trattoria.',
    },
    {
      outlet: 'The Dining Ledger',
      year: '2025',
      quote:
        'A wood-fired kitchen with real restraint - every plate has a point of view.',
    },
    {
      outlet: 'Coastal Living',
      year: '2024',
      quote:
        'Hand-rolled pasta, thoughtful pairings, and a wine program that reads like a love letter to Italy.',
    },
    {
      outlet: 'PNW Food',
      year: '2024',
      quote:
        'A dependable “just one more glass” kind of place - warm light, precise flavors, and zero fuss.',
    },
  ] satisfies PressQuote[],
  logos: [
    { name: 'Seattle Table' },
    { name: 'Coastal Living' },
    { name: 'PNW Food' },
    { name: 'The Line' },
    { name: 'Wine Spectator' },
    { name: 'James Beard' },
  ] satisfies PressLogo[],
  awardsTitle: 'Recognition',
  awards: [
    'James Beard semifinalist - outstanding wine program',
    'Wine Spectator - Best of Award of Excellence',
    'Local pick: “Best date night room”',
  ],
  pressKit: {
    blurb:
      'For media requests, image sourcing, and interviews, request our press kit. We respond within one business day.',
    ctaLabel: 'Request press kit',
  } satisfies PressKit,
} as const

