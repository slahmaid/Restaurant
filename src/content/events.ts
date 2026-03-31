/**
 * Private dining, catering & events — edit packages and policies here.
 */

export const EVENTS = {
  hero: {
    title: 'Private dining & events',
    lead:
      'Host a dinner that still feels like Mercato—our team, our kitchen, and menus built for your head count. From an intimate mezzanine supper to off-site catering across Seattle.',
  },
  offerings: [
    {
      id: 'private',
      title: 'Private dining',
      badge: 'On-site',
      summary:
        'The mezzanine overlooks the dining room with its own service door to the kitchen—ideal for client dinners, family milestones, and rehearsal suppers.',
      details: [
        'Seated: up to 14 guests · reception: up to 20',
        'Family-style or coursed menus; wine pairings optional',
        'Minimum food & beverage applies Fri–Sat; inquire for seasonal minimums',
        'Welcome aperitivo (spritz or house white/red) included for certain party sizes',
      ],
    },
    {
      id: 'catering',
      title: 'Catering & drop-off',
      badge: 'Off-site',
      summary:
        'Office gatherings, gallery openings, and backyard celebrations—we pack pastas, salads, and dolci so everything arrives ready to serve with reheating notes.',
      details: [
        'Drop-off within greater Seattle; staffed buffets on request',
        '48-hour lead time for most orders; tasting trays for 25+ guests',
        'Custom menus for dietary needs—note allergies when you write in',
        'Labelled containers + reheating notes; includes disposable service ware on request',
      ],
    },
    {
      id: 'buyouts',
      title: 'Buyouts & large parties',
      badge: 'Full venue',
      summary:
        'Full-restaurant buyouts for product launches, weddings, and holiday parties—custom timelines, bar packages, and optional late-night bites.',
      details: [
        'Up to 85 seated / 120 standing (seasonal capacity may vary)',
        'Dedicated event captain and tasting prior to contract',
        'Load-in and vendor coordination available',
        'Optional late-night dolci bar for celebrations that run long',
      ],
    },
  ],
  process: {
    title: 'How booking works',
    steps: [
      'Send your preferred date, guest range, and occasion—we reply within one business day.',
      'We’ll propose a menu tier and beverage outline; tastings available for buyouts and large on-site events.',
      'Contract and deposit secure the date; final head count and dietary notes due one week prior.',
      'On the night, your captain confirms timing with your group and keeps service seamless from welcome to last pour.',
    ],
  },
  footerNote:
    'Tax, gratuity, and service charge are quoted in your proposal. We’re licensed and insured for off-site service within Washington.',
}
