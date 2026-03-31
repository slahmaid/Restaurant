/**
 * Third-party reservation integration (no bespoke engine).
 *
 * Paste values from your provider’s dashboard:
 * - OpenTable: Restaurant Center → Marketing → Widgets / booking link
 * - Resy: Dashboard → Widgets & links
 * - Tock: Dashboard → Embeds / booking URL
 * - SevenRooms: Control Panel → Booking links & widgets
 */

export type ReservationProvider =
  | 'opentable'
  | 'resy'
  | 'tock'
  | 'sevenrooms'

export const RESERVATION = {
  /** Which platform you use (drives button copy only). */
  provider: 'opentable' as ReservationProvider,

  /**
   * Deep link to your restaurant’s booking flow on the provider.
   * Opens in a new tab from the primary CTA.
   */
  bookingUrl:
    'https://www.opentable.com/booking/restaurant-details?restaurantId=REPLACE_WITH_YOUR_RESTAURANT_ID',

  /**
   * Optional iframe `src` for an embedded widget (same provider as above).
   * If null/empty, only the deep link + phone/directions are shown.
   *
   * Example (shape varies): OpenTable widget loader URL from “Reserve” embed.
   */
  embedSrc: null as string | null,
}

const PRIMARY_LABELS: Record<ReservationProvider, string> = {
  opentable: 'Reserve with OpenTable',
  resy: 'Reserve with Resy',
  tock: 'Reserve with Tock',
  sevenrooms: 'Reserve with SevenRooms',
}

export function reservationPrimaryLabel(): string {
  return PRIMARY_LABELS[RESERVATION.provider]
}

export function reservationProviderName(): string {
  const names: Record<ReservationProvider, string> = {
    opentable: 'OpenTable',
    resy: 'Resy',
    tock: 'Tock',
    sevenrooms: 'SevenRooms',
  }
  return names[RESERVATION.provider]
}
