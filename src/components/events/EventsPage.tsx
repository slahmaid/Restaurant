import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { EVENTS } from '../../content/events'
import { venueMailtoHref } from '../../config/venue'
import { SiteHeader } from '../layout/SiteHeader'
import './events.css'

export function EventsPage() {
  const inquiry = venueMailtoHref('Private event / catering — Mercato')

  return (
    <div className="events-page">
      <a className="events-page__skip" href="#events-content">
        Skip to event options
      </a>
      <SiteHeader variant="solid" />
      <main className="events-main" id="events-content">
        <header className="events-hero">
          <p className="events-hero__eyebrow">Mercato</p>
          <h1 className="events-hero__title">{EVENTS.hero.title}</h1>
          <p className="events-hero__lead">{EVENTS.hero.lead}</p>
        </header>

        <section className="events-offerings" aria-labelledby="events-offerings-h">
          <h2 id="events-offerings-h" className="visually-hidden">
            Event options
          </h2>
          <div className="events-offerings__grid">
            {EVENTS.offerings.map((o) => (
              <article
                key={o.id}
                className="events-offering-card"
                aria-labelledby={`events-${o.id}`}
              >
                <div className="events-offering__head">
                  <h3 id={`events-${o.id}`} className="events-offering__title">
                    {o.title}
                  </h3>
                  <span className="events-offering__badge">{o.badge}</span>
                </div>
                <p className="events-offering__summary">{o.summary}</p>
                <ul className="events-offering__list">
                  {o.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="events-lower">
          <section className="events-process" aria-labelledby="events-process-h">
            <h2 id="events-process-h" className="events-process__title">
              {EVENTS.process.title}
            </h2>
            <ol className="events-process__list">
              {EVENTS.process.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <div className="events-cta">
            <div className="events-cta__actions">
              <a className="btn btn--dark" href={inquiry}>
                Check event availability
              </a>
              <Link className="btn btn--outline-dark" to="/reserve">
                Book a regular table
              </Link>
            </div>
            <p className="events-cta__note">
              For parties of six or fewer, <Link to="/reserve">reserve online</Link>—it is the
              fastest way to lock in your time.
            </p>
          </div>
        </div>

        <p className="events-footnote">{EVENTS.footerNote}</p>

        <p className="events-back">
          <Link to="/visit">Location &amp; hours →</Link>
        </p>
      </main>
    </div>
  )
}
