import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import type { LegalSection } from '../../content/legal'
import { SiteHeader } from '../layout/SiteHeader'
import './legal.css'

type Props = {
  title: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
}

export function LegalDocumentPage({
  title,
  lastUpdated,
  intro,
  sections,
}: Props) {
  return (
    <div className="legal-page">
      <a className="legal-page__skip" href="#legal-main">
        Skip to content
      </a>
      <SiteHeader variant="solid" />
      <main className="legal-main" id="legal-main">
        <h1 className="legal-main__title">{title}</h1>
        <p className="legal-main__updated">Last updated: {lastUpdated}</p>
        <p className="legal-main__intro">{intro}</p>
        {sections.map((section) => (
          <section
            key={section.heading}
            className="legal-section"
            aria-labelledby={`legal-${slug(section.heading)}`}
          >
            <h2 id={`legal-${slug(section.heading)}`} className="legal-section__title">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
        <p className="legal-back">
          <Link to="/">← Back to home</Link>
        </p>
      </main>
    </div>
  )
}

function slug(s: string): string {
  return s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}
