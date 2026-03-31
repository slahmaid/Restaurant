import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { ABOUT } from '../../content/about'
import { SiteHeader } from '../layout/SiteHeader'
import './about.css'

const CHEF_IMAGE =
  'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80'

export function AboutPage() {
  return (
    <div className="about-page">
      <a className="about-page__skip" href="#about-content">
        Skip to story
      </a>
      <SiteHeader variant="solid" />
      <main className="about-main" id="about-content">
        <header className="about-hero">
          <p className="about-hero__eyebrow">About Mercato</p>
          <h1 className="about-hero__title">{ABOUT.chef.name}</h1>
          <p className="about-hero__chef">{ABOUT.chef.role}</p>
          <p className="about-hero__tag">{ABOUT.chef.tagline}</p>
          <p className="about-hero__lead">{ABOUT.heroLead}</p>
        </header>

        <figure className="about-figure">
          <img
            className="about-figure__img"
            src={CHEF_IMAGE}
            alt={`${ABOUT.chef.name}, ${ABOUT.chef.role}`}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="about-figure__cap">
            In the kitchen at Mercato—pastry, pasta, and the pass at service.
          </figcaption>
        </figure>

        {ABOUT.sections.map((section, i) => (
          <section
            key={section.title}
            className="about-section"
            aria-labelledby={`about-section-${i}`}
          >
            <h2 id={`about-section-${i}`} className="about-section__title">
              {section.title}
            </h2>
            {section.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </section>
        ))}

        <p className="about-footnote">{ABOUT.teamNote}</p>

        <p className="about-back">
          <Link to="/menu">See current menus →</Link>
        </p>
      </main>
    </div>
  )
}
