import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../layout/SiteHeader'
import { venueMailtoHref, venueTelHref } from '../../config/venue'
import { PRESS } from '../../content/press'
import './press.css'

export function PressPage() {
  return (
    <div className="press-page">
      <a className="press-page__skip" href="#press-content">
        Skip to press content
      </a>
      <SiteHeader variant="solid" />

      <main className="press-main" id="press-content">
        <header className="press-hero">
          <p className="press-hero__eyebrow">{PRESS.hero.eyebrow}</p>
          <h1 className="press-hero__title">{PRESS.hero.title}</h1>
          <p className="press-hero__lead">{PRESS.hero.lead}</p>
        </header>

        <div className="press-grid" aria-label="Press content">
          <section className="press-quotes" aria-labelledby="press-quotes-heading">
            <h2 id="press-quotes-heading" className="press-section__title">
              Selected quotes
            </h2>

            <div className="press-quotes__grid">
              {PRESS.quotes.map((q) => (
                <article key={`${q.outlet}-${q.year}`} className="press-quote">
                  <p className="press-quote__meta">
                    <span className="press-quote__outlet">{q.outlet}</span>
                    <span className="press-quote__dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="press-quote__year">{q.year}</span>
                  </p>
                  <blockquote className="press-quote__text">“{q.quote}”</blockquote>
                </article>
              ))}
            </div>
          </section>

          <aside className="press-rail" aria-label="Press details">
            <section className="press-logos" aria-labelledby="press-logos-heading">
              <h2 id="press-logos-heading" className="press-section__title">
                As seen in
              </h2>
              <div className="press-logos__grid" role="list" aria-label="Press outlets">
                {PRESS.logos.map((l) => (
                  <div key={l.name} className="press-logo" role="listitem">
                    {l.name}
                  </div>
                ))}
              </div>
            </section>

            <section className="press-awards" aria-labelledby="press-awards-heading">
              <h2 id="press-awards-heading" className="press-section__title">
                {PRESS.awardsTitle}
              </h2>
              <ul className="press-awards__list">
                {PRESS.awards.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section className="press-kit" aria-labelledby="press-kit-heading">
              <h2 id="press-kit-heading" className="press-section__title">
                Press kit & media requests
              </h2>

              <p className="press-kit__lead">{PRESS.pressKit.blurb}</p>

              <div className="press-kit__actions" role="group" aria-label="Press kit actions">
                <a className="btn btn--primary" href={venueMailtoHref('Press kit request - Mercato')}>
                  {PRESS.pressKit.ctaLabel}
                </a>
                <a className="btn btn--outline-dark" href={venueTelHref()}>
                  Call for media
                </a>
              </div>
            </section>
          </aside>
        </div>

        <section className="press-next" aria-labelledby="press-next-heading">
          <h2 id="press-next-heading" className="press-section__title">
            Plan your night at Mercato
          </h2>
          <div className="press-next__actions">
            <Link className="btn btn--dark" to="/reserve">
              Reserve your table
            </Link>
            <Link className="btn btn--outline-dark" to="/menu">
              Preview the menu
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

