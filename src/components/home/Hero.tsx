import { Link } from 'react-router-dom'
import { VENUE } from '../../config/venue'
import { SiteHeader } from '../layout/SiteHeader'
import { venueTelHref } from '../../config/venue'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true" />
      <SiteHeader variant="solid" />
      <div className="hero__inner">
        <p className="hero__announce" role="status">
          <span className="hero__announce-dot" aria-hidden="true" />
          Tonight at {VENUE.name} · {VENUE.hoursSummary}
        </p>
        <p className="hero__eyebrow">
          {VENUE.name} · {VENUE.cityLine}
        </p>
        <h1 id="hero-heading" className="hero__title">
          Fire, season, and slow Sunday suppers.
        </h1>
        <p className="hero__lead">
          Hand-rolled pasta, a cellar built for pairing, and a dining room made
          for lingering—Tuesday through Sunday. Dinner reservations usually fill first.
        </p>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/reserve">
            Reserve in 2 minutes
          </Link>
          <Link className="btn btn--ghost" to="/menu?tab=dinner">
            See tonight's menus
          </Link>
          <a className="btn btn--ghost" href={venueTelHref()} aria-label={`Call ${VENUE.phoneDisplay}`}>
            Questions? Call us
          </a>
        </div>

        <ul className="hero__trust" aria-label="Restaurant highlights">
          <li className="hero__trust-item">
            <strong>Pasta</strong> made in-house
          </li>
          <li className="hero__trust-item">
            <strong>Seasonal</strong> Italian plates
          </li>
          <li className="hero__trust-item">
            <strong>Pairings</strong> with our wine list
          </li>
        </ul>

        <dl className="hero__meta">
          <div>
            <dt>Hours</dt>
            <dd>{VENUE.hoursSummary}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>
              {VENUE.street}, {VENUE.cityLine}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
