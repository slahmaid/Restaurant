import { Link } from 'react-router-dom'

const cards = [
  {
    title: 'Seasonal tasting',
    text: 'Five courses that follow the market—local produce, coastal fish, and our own sourdough.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    link: '/menu?tab=seasonal',
    linkLabel: 'See dates',
    internal: true,
  },
  {
    title: 'Cellar & pairings',
    text: 'Italian bottles from family growers, plus a by-the-glass list that changes weekly.',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    link: '/menu?tab=drinks',
    linkLabel: 'Explore wine',
    internal: true,
  },
  {
    title: 'Private dining',
    text: 'The mezzanine seats up to fourteen—family-style menus and optional wine flights.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    link: '/private-dining',
    linkLabel: 'Plan an event',
    internal: true,
  },
  {
    title: 'Gallery moments',
    text: 'A quick look at the room, the light, and how the evening comes together.',
    image:
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
    link: '/gallery',
    linkLabel: 'View gallery',
    internal: true,
  },
  {
    title: 'Reservations, done',
    text: 'Book online for parties up to six. Larger groups: call and we’ll handle the rest.',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    link: '/reserve',
    linkLabel: 'Reserve tonight',
    internal: true,
  },
  {
    title: 'Know your menu',
    text: 'Look for V, GF, and DF cues—then tell your server what matters most to you.',
    image:
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    link: '/menu',
    linkLabel: 'Browse menus',
    internal: true,
  },
] as const

export function Highlights() {
  return (
    <section
      id="highlights"
      className="highlights"
      aria-labelledby="highlights-heading"
    >
      <div className="highlights__head">
        <p className="highlights__label">Why guests return</p>
        <h2 id="highlights-heading" className="highlights__title">
          Three reasons to plan your evening
        </h2>
        <p className="highlights__subtitle">
          Thoughtful food without the fuss—just clear flavors, warm service, and
          a room that feels like a night out.
        </p>
      </div>
      <div className="highlights__grid">
        {cards.map((card) => (
          <article key={card.title} className="highlight-card">
            <div
              className="highlight-card__img"
              style={{ backgroundImage: `url(${card.image})` }}
              aria-hidden="true"
            />
            <div className="highlight-card__body">
              <h3 className="highlight-card__title">{card.title}</h3>
              <p className="highlight-card__text">{card.text}</p>
              {card.internal ? (
                <Link className="highlight-card__link" to={card.link}>
                  {card.linkLabel} →
                </Link>
              ) : (
                <a className="highlight-card__link" href={card.link}>
                  {card.linkLabel} →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
