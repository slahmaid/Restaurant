/**
 * Careers — open roles and culture copy. Toggle roles when hiring.
 */

export type OpenRole = {
  title: string
  schedule: string
  blurb: string
}

export const CAREERS = {
  hero: {
    title: 'Join our team',
    lead:
      'Mercato is built on people who care about hospitality—whether you’re on the floor, behind the bar, or on the pass. We train hard, taste everything, and leave ego at the door.',
  },
  /** Set to empty array when you’re fully staffed; keep the page live with a friendly note. */
  openRoles: [
    {
      title: 'Line cook',
      schedule: 'Full-time · PM shifts',
      blurb:
        'Experience on a busy sauté or pasta station; Italian technique a plus. Benefits for 30+ hours.',
    },
    {
      title: 'Server assistant / runner',
      schedule: 'Part-time · dinner',
      blurb:
        'Support servers during service, run food, polish glassware. Prior restaurant experience preferred.',
    },
    {
      title: 'Host / guest experience',
      schedule: 'Part-time · evenings',
      blurb:
        'Welcome guests, manage waitlists, and help keep service warm and organized. Strong communication required.',
    },
    {
      title: 'Barback',
      schedule: 'Part-time · evenings',
      blurb:
        'Restock glassware, prep garnishes, and support bartenders during peak service. We train for bar flow.',
    },
  ] as OpenRole[],
  hiringPausedMessage:
    'We’re fully staffed for the season—thank you for your interest. Send a resume anyway; we keep a short list for the next opening.',

  culture: [
    'We offer competitive hourly wages plus tip pooling where applicable, health options for full-time roles, and meal shifts on long doubles.',
    'Washington paid sick leave applies. We’re an equal opportunity employer and welcome applicants of all backgrounds.',
    'Training is weekly and hands-on: we taste, we practice, and we improve together—especially on menu change weeks.',
  ],

  howToApply: {
    title: 'How to apply',
    steps: [
      'Email your resume and a few lines about why Mercato with the subject line below.',
      'We read every message; if there’s a fit, our GM will reach out for a short phone screen.',
      'In-person stages are paid when we ask you to work a trial shift.',
      'Include your availability and any constraints (accessibility needs, school schedule, or preferred shift patterns).',
    ],
  },
}
