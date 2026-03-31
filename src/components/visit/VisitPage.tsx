import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../layout/SiteHeader'
import { VENUE, venueMailtoHref, venueTelHref } from '../../config/venue'
import './visit.css'

export function VisitPage() {
  return (
    <div className="visit-page">
      <a className="visit-page__skip" href="#visit-content">
        Skip to location and hours
      </a>
      <SiteHeader variant="solid" />
      <main className="visit-main" id="visit-content">
        <header className="visit-hero">
          <p className="visit-hero__eyebrow">Mercato</p>
          <h1 className="visit-hero__title">Location, hours &amp; contact</h1>
          <p className="visit-hero__lead">
            We’re in downtown Seattle—steps from the waterfront. Questions about
            tonight’s service? Call the host stand; we answer from 3:00 pm and
            can help with late arrivals, directions, and group seating.
          </p>
        </header>

        <div className="visit-grid" aria-label="Visit information">
          <section className="visit-section visit-section--card" aria-labelledby="hours-heading">
            <h2 id="hours-heading" className="visit-section__title">
              Hours
            </h2>
            <p className="visit-hours__closed">{VENUE.closedNote}</p>
            {VENUE.hours.map((block) => (
              <div key={block.label} className="visit-hours__block">
                <p className="visit-hours__label">{block.label}</p>
                <ul className="visit-hours__lines">
                  {block.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="visit-hours__extra">{VENUE.lunchNote}</p>
          </section>

          <div className="visit-grid__right">
            <section className="visit-section visit-section--card" aria-labelledby="location-heading">
              <h2 id="location-heading" className="visit-section__title">
                Location
              </h2>
              <address className="visit-address">
                {VENUE.name}
                <br />
                {VENUE.street}
                <br />
                {VENUE.cityLine}
              </address>
              <div className="visit-actions">
                <a
                  className="btn btn--dark"
                  href={VENUE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open directions
                </a>
                <Link className="btn btn--outline-dark" to="/reserve">
                  Reserve now
                </Link>
              </div>
              <p className="visit-note">
                <strong>Parking.</strong> {VENUE.parking}
              </p>
              <p className="visit-note">
                <strong>Transit.</strong> {VENUE.transit}
              </p>
            </section>

            <section className="visit-section visit-section--card" aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="visit-section__title">
                Contact
              </h2>
              <dl className="visit-contact-list">
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={venueTelHref()}>{VENUE.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={venueMailtoHref()}>{VENUE.email}</a>
                  </dd>
                </div>
              </dl>
              <p className="visit-events">
                <Link to="/private-dining">Private dining, catering &amp; buyouts</Link>
                —or email{' '}
                <a href={venueMailtoHref('Event inquiry — Mercato')}>
                  {VENUE.email}
                </a>{' '}
                with your date, headcount, and occasion. We reply within one
                business day.
              </p>
              <p className="visit-events">
                <Link to="/careers">Careers &amp; join our team</Link>
                —open roles, culture, and how to apply.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
