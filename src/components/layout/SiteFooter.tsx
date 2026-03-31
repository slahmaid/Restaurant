import { Link } from 'react-router-dom'
import { VENUE, venueMailtoHref, venueTelHref } from '../../config/venue'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__logo">{VENUE.name}</p>
            <p className="site-footer__tagline">
              Seasonal Italian dining · moody wine-bar energy · built for lingering.
            </p>

            <div className="site-footer__actions" role="group" aria-label="Quick actions">
              <Link className="btn btn--primary site-footer__btn" to="/reserve">
                Reserve
              </Link>
              <a className="btn btn--outline-dark site-footer__btn" href={venueTelHref()}>
                Call
              </a>
              <a
                className="btn btn--outline-dark site-footer__btn"
                href={VENUE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions
              </a>
            </div>
          </div>

          <div className="site-footer__cols" aria-label="Footer navigation">
            <div className="site-footer__col">
              <p className="site-footer__col-title">Explore</p>
              <ul className="site-footer__links">
                <li>
                  <Link to="/menu">Menus</Link>
                </li>
                <li>
                  <Link to="/gallery">Gallery</Link>
                </li>
                <li>
                  <Link to="/press">Press</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <p className="site-footer__col-title">Plan</p>
              <ul className="site-footer__links">
                <li>
                  <Link to="/reserve">Reservations</Link>
                </li>
                <li>
                  <Link to="/visit">Location &amp; hours</Link>
                </li>
                <li>
                  <Link to="/private-dining">Private dining</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <p className="site-footer__col-title">Contact</p>
              <ul className="site-footer__links">
                <li>
                  <a href={venueTelHref()}>{VENUE.phoneDisplay}</a>
                </li>
                <li>
                  <a href={venueMailtoHref()}>{VENUE.email}</a>
                </li>
                <li>
                  <a href={venueMailtoHref('Press kit request - Mercato')}>Press kit</a>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <p className="site-footer__col-title">Work with us</p>
              <ul className="site-footer__links">
                <li>
                  <Link to="/careers">Careers</Link>
                </li>
                <li>
                  <a href={venueMailtoHref('Vendor inquiry - Mercato')}>Vendors</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__meta" aria-label="Location and hours">
          <p className="site-footer__meta-line">
            <strong>{VENUE.name}</strong> · {VENUE.street}, {VENUE.cityLine}
          </p>
          <p className="site-footer__meta-line">
            {VENUE.hoursSummary} · {VENUE.closedNote}
          </p>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">© {year} {VENUE.name}. All rights reserved.</p>
          <nav className="site-footer__nav" aria-label="Legal">
            <Link to="/accessibility">Accessibility</Link>
            <span className="site-footer__sep" aria-hidden="true">
              ·
            </span>
            <Link to="/privacy">Privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
