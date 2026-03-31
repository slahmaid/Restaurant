import '../home/home.css'
import '../menu/menu.css'
import { SiteHeader } from '../layout/SiteHeader'
import { ReservationBooking } from './ReservationBooking'
import './reservation.css'

export function ReservePage() {
  return (
    <div className="reserve-page">
      <a className="reserve-page__skip" href="#reservation-content">
        Skip to booking options
      </a>
      <SiteHeader variant="solid" />
      <main className="reserve-main" id="reservation-content">
        <h1 className="reserve-main__title">Reservations</h1>
        <p className="reserve-main__lead">
          See live availability and instant confirmation through our booking partner.
          Most guests are done in under two minutes.
        </p>
        <ReservationBooking />
      </main>
    </div>
  )
}
