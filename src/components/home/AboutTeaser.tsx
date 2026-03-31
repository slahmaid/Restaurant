import { Link } from 'react-router-dom'
import { ABOUT } from '../../content/about'

const TEASER_IMG =
  'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80'

export function AboutTeaser() {
  return (
    <section
      id="story"
      className="story-teaser"
      aria-labelledby="story-heading"
    >
      <div className="story-teaser__grid">
        <div
          className="story-teaser__media"
          style={{ backgroundImage: `url(${TEASER_IMG})` }}
          role="img"
          aria-label=""
        />
        <div className="story-teaser__body">
          <p className="story-teaser__label">Chef &amp; story</p>
          <h2 id="story-heading" className="story-teaser__title">
            {ABOUT.chef.name.split(' ')[0]}’s kitchen
          </h2>
          <p className="story-teaser__text">{ABOUT.chef.tagline}</p>
          <p className="story-teaser__excerpt">{ABOUT.homeTeaser}</p>
          <Link className="story-teaser__link" to="/about">
            Read the full story →
          </Link>
        </div>
      </div>
    </section>
  )
}
