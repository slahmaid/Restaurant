import {
  RESERVATION,
  reservationPrimaryLabel,
  reservationProviderName,
} from '../../config/reservations'
import { VENUE, venueTelHref } from '../../config/venue'

export function ReservationBooking() {
  const { bookingUrl, embedSrc } = RESERVATION
  const hasEmbed = Boolean(embedSrc?.trim())

  return (
    <div className="reservation-booking">
      <div className={`reservation-booking__grid${hasEmbed ? '' : ' reservation-booking__grid--no-embed'}`}>
        {hasEmbed ? (
          <div className="reservation-booking__embed">
            <iframe
              title={`${reservationProviderName()} reservation widget`}
              src={embedSrc!}
              className="reservation-booking__frame"
              height={600}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="reservation-booking__embed-note">
              Reservations run on {reservationProviderName()}—same live table
              inventory as their app and website.
            </p>
          </div>
        ) : null}

        <div className="reservation-booking__side" aria-label="Reservation actions">
          <div className="reservation-booking__actions">
            <a
              className="btn btn--dark"
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {reservationPrimaryLabel()}
            </a>
            <a className="btn btn--outline-dark" href={venueTelHref()}>
              Call host stand
            </a>
            <a
              className="btn btn--outline-dark"
              href={VENUE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>

          <p className="reservation-booking__note">
            You will receive confirmation and reminders from our reservation
            partner. Running late or changing headcount? Call us and we will
            do our best to adjust your table.
          </p>

          {hasEmbed ? (
            <p className="reservation-booking__deep-link">
              Prefer the full booking page?{' '}
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Open {reservationProviderName()} in a new tab
              </a>
              .
            </p>
          ) : null}
        </div>
      </div>

    </div>
  )
}
