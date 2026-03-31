import { ReservationBooking } from '../reservation/ReservationBooking'
import '../reservation/reservation.css'

export function CTAs() {
  return (
    <section
      id="reserve"
      className="cta-band"
      aria-labelledby="cta-heading"
    >
      <h2 id="cta-heading" className="cta-band__title">
        Ready to plan your evening?
      </h2>
      <p className="cta-band__text">
        Parties up to six book online in seconds. For larger groups or same-day
        changes, call the host stand and we will fit you in when we can.
      </p>
      <p className="cta-band__text">
        Tell us your occasion and dietary needs in the notes; we will guide timing,
        seating, and menu recommendations before you arrive.
      </p>
      <ReservationBooking />
    </section>
  )
}
