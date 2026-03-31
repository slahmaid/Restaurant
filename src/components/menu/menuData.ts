export type MenuTabId = 'lunch' | 'dinner' | 'drinks' | 'seasonal'

/** Dietary cues shown next to dish names (not a guarantee—kitchen can confirm). */
export type DietaryTag = 'V' | 'GF' | 'DF'

export type MenuItem = {
  name: string
  price: string
  description?: string
  dietary?: DietaryTag[]
}

/**
 * Optional PDF for guests who want to save or print. Set to `null` to hide.
 * Replace with your CDN or static path, e.g. "/menus/mercato-dinner.pdf"
 */
export const MENU_PDF_URL: string | null = null

export type MenuSection = {
  title: string
  note?: string
  items: MenuItem[]
}

export const MENU_TABS: { id: MenuTabId; label: string; blurb: string }[] = [
  {
    id: 'lunch',
    label: 'Lunch',
    blurb: 'Tue–Fri 11:30–2:30 · light plates & midday pasta',
  },
  {
    id: 'dinner',
    label: 'Dinner',
    blurb: 'Nightly · full kitchen through last seating',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    blurb: 'Bar opens 4pm · last pour at close',
  },
  {
    id: 'seasonal',
    label: 'Seasonal',
    blurb: 'Winter 2026 · limited runs while they last',
  },
]

export const MENUS: Record<MenuTabId, MenuSection[]> = {
  lunch: [
    {
      title: 'Pranzo',
      note: 'Add a glass of house white or red +9',
      items: [
        {
          name: 'Minestrone verde',
          price: '12',
          description: 'Spring greens, cannellini, basil oil',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Burrata & roasted beets',
          price: '18',
          description: 'Saba, pistachio, grilled sourdough',
        },
        {
          name: 'Tagliatelle al ragù bianco',
          price: '24',
          description: 'Pork & fennel sugo, pecorino',
        },
        {
          name: 'Grilled branzino',
          price: '28',
          description: 'Charred lemon, castelvetrano, parsley',
        },
        {
          name: 'Zucchine scapece',
          price: '17',
          description: 'Fried zucchini, mint, lemon zest',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Roasted cauliflower & caper aioli',
          price: '19',
          description: 'Smoky paprika, crispy capers, herb oil',
          dietary: ['V', 'GF'],
        },
      ],
    },
    {
      title: 'Insalate',
      note: 'Light plates for midday + shared tables',
      items: [
        {
          name: 'Arugula, pear & pecorino',
          price: '16',
          description: 'Cider vinaigrette, toasted walnuts, black pepper',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Tomato, basil & whipped ricotta',
          price: '15',
          description: 'Warm focaccia, sea salt, olive oil',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Citrus fennel & olives',
          price: '18',
          description: 'Orange segments, shaved fennel, Calabrian chile',
          dietary: ['V', 'DF'],
        },
        {
          name: 'Chicken, lemon & herbs (salad bowl)',
          price: '24',
          description: 'Roasted chicken, green herbs, lemon vinaigrette',
          dietary: ['DF', 'GF'],
        },
      ],
    },
    {
      title: 'Dolci (lunch)',
      items: [
        {
          name: 'Olive oil cake',
          price: '11',
          description: 'Citrus, whipped mascarpone',
        },
        {
          name: 'Affogato',
          price: '10',
          description: 'Espresso over vanilla gelato',
        },
        {
          name: 'Saffron gelato',
          price: '12',
          description: 'Honeyed almond crumble',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Lemon sorbetto',
          price: '10',
          description: 'Salted lemon, fresh mint',
          dietary: ['DF', 'GF'],
        },
      ],
    },
  ],
  dinner: [
    {
      title: 'Antipasti',
      items: [
        {
          name: 'Crudo di orata',
          price: '22',
          description: 'Sea bream, blood orange, capers',
        },
        {
          name: 'Carciofi alla romana',
          price: '16',
          description: 'Slow-braised artichokes, mint',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Prosciutto & gnocco fritto',
          price: '21',
          description: '24-month Parma, fried dough pillows',
        },
        {
          name: 'Crostini di funghi',
          price: '18',
          description: 'Wild mushrooms, garlic confit, thyme',
          dietary: ['V'],
        },
        {
          name: 'Charred broccolini & almond gremolata',
          price: '17',
          description: 'Citrus zest, toasted almonds, chili flakes',
          dietary: ['V', 'GF', 'DF'],
        },
      ],
    },
    {
      title: 'Pasta & risotto',
      items: [
        {
          name: 'Agnolotti del plin',
          price: '29',
          description: 'Veal & pork, sage butter, Parmigiano',
        },
        {
          name: 'Spaghetti alle vongole',
          price: '32',
          description: 'Manila clams, garlic, white wine',
        },
        {
          name: 'Risotto al nero',
          price: '34',
          description: 'Squid ink, cuttlefish, lemon',
        },
        {
          name: 'Tagliatelle al cacciucco',
          price: '31',
          description: 'Seafood ragù, fennel fronds, tomato broth',
        },
        {
          name: 'Fettuccine al limone (seasonal)',
          price: '30',
          description: 'Preserved lemon, basil, pecorino',
          dietary: ['V', 'GF'],
        },
      ],
    },
    {
      title: 'Secondi',
      items: [
        {
          name: 'Bistecca alla Fiorentina (for two)',
          price: '98',
          description: 'Dry-aged rib, rosemary potatoes',
        },
        {
          name: 'Anatra arrosto',
          price: '42',
          description: 'Roasted duck, cherries, polenta',
        },
        {
          name: 'Caponata di verdure',
          price: '26',
          description: 'Sicilian vegetables, pine nuts, raisins',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Polpo arrosto',
          price: '38',
          description: 'Charred octopus, olive relish, smoked paprika',
          dietary: ['DF', 'GF'],
        },
      ],
    },
    {
      title: 'From the garden',
      note: 'Vegetables from wood and flame',
      items: [
        {
          name: 'Wood-fired mushrooms',
          price: '24',
          description: 'Garlic butter, parsley, cracked pepper',
          dietary: ['V', 'GF'],
        },
        {
          name: 'Smoked eggplant parmigiana (shared)',
          price: '26',
          description: 'Layered eggplant, basil, aged cheese',
          dietary: ['V'],
        },
        {
          name: 'Roasted fennel & orange',
          price: '22',
          description: 'Citrus segments, olive oil, fennel pollen',
          dietary: ['V', 'DF', 'GF'],
        },
      ],
    },
    {
      title: 'Dolci',
      items: [
        {
          name: 'Tiramisù',
          price: '14',
          description: 'Espresso, cocoa, mascarpone',
        },
        {
          name: 'Panna cotta',
          price: '13',
          description: 'Vanilla, winter citrus',
          dietary: ['DF'],
        },
        {
          name: 'Chocolate budino',
          price: '14',
          description: 'Sea salt caramel, espresso dust',
          dietary: ['GF'],
        },
        {
          name: 'Orange blossom gelato',
          price: '12',
          description: 'Candied orange, honeyed almond',
          dietary: ['V', 'GF'],
        },
      ],
    },
  ],
  drinks: [
    {
      title: 'Cocktails',
      items: [
        {
          name: 'Negroni Mercato',
          price: '16',
          description: 'Gin, Campari, vermouth, orange',
        },
        {
          name: 'Amaro spritz',
          price: '14',
          description: 'Select amaro, prosecco, soda',
        },
        {
          name: 'Sicilian highball',
          price: '15',
          description: 'Citrus, caper brine, soda',
        },
        {
          name: 'Espresso martini (house)',
          price: '17',
          description: 'Vodka, espresso, vanilla bean',
          dietary: ['GF'],
        },
        {
          name: 'Rosso sour',
          price: '16',
          description: 'Red citrus, amaro, egg white, bitters',
        },
      ],
    },
    {
      title: 'Wine by the glass',
      note: 'Ask your server for tonight’s Coravin pours',
      items: [
        {
          name: 'Prosecco, Veneto',
          price: '14',
        },
        {
          name: 'Vermentino, Sardegna',
          price: '15',
        },
        {
          name: 'Chianti Classico',
          price: '16',
        },
        {
          name: 'Barbera d’Alba',
          price: '17',
        },
      ],
    },
    {
      title: 'Beer & NA',
      items: [
        {
          name: 'Italian lager',
          price: '8',
        },
        {
          name: 'Bitter rossa',
          price: '9',
        },
        {
          name: 'San Pellegrino / Acqua Panna',
          price: '7',
        },
        {
          name: 'Zero-proof aperitivo',
          price: '12',
          dietary: ['V'],
        },
      ],
    },
    {
      title: 'Amari & digestivi',
      note: 'A slow finish for late-night conversations',
      items: [
        {
          name: 'Amaro dell\'Etna',
          price: '16',
          description: 'Citrus-peel bitterness, volcanic spice',
          dietary: ['DF', 'GF'],
        },
        {
          name: 'Fernet & cola (small)',
          price: '15',
          description: 'Classic finish with cola twist',
          dietary: ['DF'],
        },
        {
          name: 'House limoncello',
          price: '14',
          description: 'Fresh lemon, chilled pour',
          dietary: ['DF', 'GF'],
        },
      ],
    },
  ],
  seasonal: [
    {
      title: 'Winter tasting · 5 courses',
      note: 'Optional wine pairing +68 · reservations required',
      items: [
        {
          name: 'Course one — crudo & citrus',
          price: '—',
          description: 'Hamachi, cara cara, fennel pollen',
        },
        {
          name: 'Course two — brodo',
          price: '—',
          description: 'Tortellini en brodo, Parmigiano',
        },
        {
          name: 'Course three — radicchio',
          price: '—',
          description: 'Grilled treviso, gorgonzola dolce, walnuts',
        },
        {
          name: 'Course four — venison',
          price: '—',
          description: 'Loin, juniper, celeriac, barolo',
        },
        {
          name: 'Course five — dolce',
          price: '—',
          description: 'Chestnut, chocolate, espresso',
        },
      ],
    },
    {
      title: 'À la carte additions',
      items: [
        {
          name: 'Shaved white truffle (market)',
          price: 'MP',
          description: 'When available · ask tonight',
        },
        {
          name: 'Supplement · cheese',
          price: '16',
          description: 'Selection of three, honey & mostarda',
        },
        {
          name: 'Extra course · dolci share',
          price: '22',
          description: 'Chef\'s selection of seasonal sweets + espresso',
          dietary: ['V'],
        },
      ],
    },
  ],
}
