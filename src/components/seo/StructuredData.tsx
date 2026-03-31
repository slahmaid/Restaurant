import { VENUE } from '../../config/venue'

export function StructuredData() {
  const DAYS = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ] as const

  function parseTimeRange12h(line: string): { opens: string; closes: string } | null {
    // Example inputs:
    // "Dinner 5:00 pm - 10:00 pm"
    // "4:00 pm - 9:00 pm"
    const match = line.match(
      /(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*[-\u2013]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i,
    )
    if (!match) return null

    const [, openHRaw, openMRaw, openAmpmRaw, closeHRaw, closeMRaw, closeAmpmRaw] = match
    const openH = Number(openHRaw)
    const openM = Number(openMRaw ?? '00')
    const closeH = Number(closeHRaw)
    const closeM = Number(closeMRaw ?? '00')
    const openAmpm = String(openAmpmRaw).toLowerCase()
    const closeAmpm = String(closeAmpmRaw).toLowerCase()

    function to24h(h: number, m: number, ampm: string) {
      // 12am -> 00:xx, 12pm -> 12:xx
      const base = ampm === 'pm' ? 12 : 0
      const adjusted = base + (h % 12)
      return `${String(adjusted).padStart(2, '0')}:${String(m).padStart(2, '0')}`
    }

    return {
      opens: to24h(openH, openM, openAmpm),
      closes: to24h(closeH, closeM, closeAmpm),
    }
  }

  const openingHoursSpecification = VENUE.hours.map((block) => {
    const dayOfWeek = DAYS.filter((d) => block.label.toLowerCase().includes(d.toLowerCase()))
    const dinnerLine =
      block.lines.find((l) => /Dinner/i.test(l)) ??
      block.lines.find((l) => /Lunch/i.test(l)) ??
      block.lines[0]

    const parsed = dinnerLine ? parseTimeRange12h(dinnerLine) : null
    const fallback = { opens: '17:00', closes: '22:00' }

    return {
      dayOfWeek: dayOfWeek.length ? [...dayOfWeek] : [],
      opens: parsed?.opens ?? fallback.opens,
      closes: parsed?.closes ?? fallback.closes,
    }
  })

  const [cityPart, regionAndPostal] = VENUE.cityLine.split(',').map((s) => s.trim())
  const [regionPart, postalPart] = regionAndPostal ? regionAndPostal.split(' ').filter(Boolean) : []
  const addressLocality = cityPart || 'Seattle'
  const addressRegion = regionPart || 'WA'
  const postalCode = postalPart || '98101'

  const url =
    typeof window !== 'undefined' && window.location
      ? `${window.location.origin}/`
      : 'https://mercatoseattle.com/'

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: VENUE.name,
    servesCuisine: ['Italian'],
    telephone: VENUE.phoneTel,
    email: VENUE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: VENUE.street,
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry: 'US',
    },
    image: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80',
    ],
    url,
    openingHoursSpecification,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}