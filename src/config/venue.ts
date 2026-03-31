/**
 * Single source for address, hours, and contact across the site.
 */

export const VENUE = {
  name: 'Mercato',
  street: '428 Harbor Lane',
  cityLine: 'Seattle, WA 98101',
  /** Google Maps search / place URL */
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=428+Harbor+Lane+Seattle+WA+98101',
  phoneDisplay: '(206) 555-0123',
  phoneTel: '+12065550123',
  email: 'hello@mercatoseattle.com',
  /** Short line for hero / cards */
  hoursSummary: 'Tue–Thu 5–10 · Fri–Sat 5–11 · Sun 4–9',
  /** Closed days note */
  closedNote: 'Closed Mondays.',
  hours: [
    {
      label: 'Tuesday – Thursday',
      lines: ['Dinner 5:00 pm – 10:00 pm', 'Bar from 4:00 pm'],
    },
    {
      label: 'Friday – Saturday',
      lines: ['Dinner 5:00 pm – 11:00 pm', 'Bar from 4:00 pm'],
    },
    {
      label: 'Sunday',
      lines: ['4:00 pm – 9:00 pm', 'Bar from 4:00 pm'],
    },
  ],
  lunchNote: 'Lunch Tue–Fri 11:30 am – 2:30 pm (see Menus).',
  parking:
    'Validated evening parking after 5:00 pm in the Harbor Garage—entrance on Lane Street.',
  transit: 'Link light rail to University St. Station, ~6-minute walk.',
}

export function venueTelHref(): string {
  return `tel:${VENUE.phoneTel}`
}

export function venueMailtoHref(subject?: string): string {
  const base = `mailto:${VENUE.email}`
  if (!subject) return base
  return `${base}?subject=${encodeURIComponent(subject)}`
}
