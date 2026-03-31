import { Link } from 'react-router-dom'
import { GALLERY } from '../../content/gallery'

export function GalleryTeaser() {
  const preview = GALLERY.slice(0, 4)

  return (
    <section className="gallery-teaser" aria-labelledby="gallery-teaser-heading">
      <div className="gallery-teaser__head">
        <p className="gallery-teaser__label">Gallery</p>
        <h2 id="gallery-teaser-heading" className="gallery-teaser__title">
          The room, the plates, the pour
        </h2>
        <p className="gallery-teaser__subtitle">
          A quick look at Mercato—what guests see when they arrive.
        </p>
      </div>

      <div className="gallery-teaser__grid">
        {preview.map((img) => (
          <div key={img.src} className="gallery-teaser__tile">
            <img className="gallery-teaser__img" src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>

      <div className="gallery-teaser__actions">
        <Link className="btn btn--primary" to="/gallery">
          View full gallery →
        </Link>
      </div>
    </section>
  )
}

