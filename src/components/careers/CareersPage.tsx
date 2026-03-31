import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { CAREERS } from '../../content/careers'
import { venueMailtoHref } from '../../config/venue'
import { SiteHeader } from '../layout/SiteHeader'
import './careers.css'

export function CareersPage() {
  const applyHref = venueMailtoHref('Careers — Mercato')
  const hasRoles = CAREERS.openRoles.length > 0

  return (
    <div className="careers-page">
      <a className="careers-page__skip" href="#careers-content">
        Skip to open roles
      </a>
      <SiteHeader variant="solid" />
      <main className="careers-main" id="careers-content">
        <header className="careers-hero">
          <p className="careers-hero__eyebrow">Mercato</p>
          <h1 className="careers-hero__title">{CAREERS.hero.title}</h1>
          <p className="careers-hero__lead">{CAREERS.hero.lead}</p>
        </header>

        {hasRoles ? (
          <section className="careers-roles" aria-labelledby="roles-heading">
            <h2 id="roles-heading" className="careers-roles__title">
              Open roles
            </h2>
            <div className="careers-roles__grid">
              {CAREERS.openRoles.map((role) => (
                <article key={role.title} className="careers-role">
                  <h3 className="careers-role__title">{role.title}</h3>
                  <p className="careers-role__schedule">{role.schedule}</p>
                  <p className="careers-role__blurb">{role.blurb}</p>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <p className="careers-paused">{CAREERS.hiringPausedMessage}</p>
        )}

        <section className="careers-culture" aria-label="Benefits and policies">
          {CAREERS.culture.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <section className="careers-apply" aria-labelledby="apply-heading">
          <h2 id="apply-heading" className="careers-apply__title">
            {CAREERS.howToApply.title}
          </h2>
          <ol className="careers-apply__list">
            {CAREERS.howToApply.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="careers-apply__cta">
            <a className="btn btn--dark" href={applyHref}>
              Email careers
            </a>
          </div>
          <p className="careers-foot">
            Use subject: <strong>Careers — Mercato</strong> so your message routes to
            the right inbox.
          </p>
        </section>

        <p className="careers-back">
          <Link to="/visit">Location &amp; contact →</Link>
        </p>
      </main>
    </div>
  )
}
