import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../layout/SiteHeader'
import { GALLERY } from '../../content/gallery'
import '../home/home.css'
import '../menu/menu.css'
import './gallery.css'

export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  const active = useMemo(() => {
    if (activeIndex === null) return null
    return GALLERY[activeIndex]
  }, [activeIndex])

  useEffect(() => {
    if (activeIndex === null) return

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    closeBtnRef.current?.focus()
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  return (
    <div className="gallery-page">
      <a className="gallery-page__skip" href="#gallery-content">
        Skip to gallery
      </a>
      <SiteHeader variant="solid" />
      <main className="gallery-main" id="gallery-content">
        <header className="gallery-hero">
          <p className="gallery-hero__eyebrow">Mercato</p>
          <h1 className="gallery-hero__title">A night at Mercato</h1>
          <p className="gallery-hero__lead">
            Warm light, hand-rolled pasta, cellar pours, and the kind of dining
            room that makes guests linger.
          </p>
        </header>

        <section className="gallery-grid" aria-label="Photo gallery">
          {GALLERY.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="gallery-tile"
              onClick={() => setActiveIndex(i)}
              aria-label={`Open photo: ${img.alt}`}
            >
              <img className="gallery-tile__img" src={img.src} alt={img.alt} loading="lazy" />
              {img.caption ? (
                <span className="gallery-tile__caption">{img.caption}</span>
              ) : null}
            </button>
          ))}
        </section>

        <div className="gallery-actions" role="group" aria-label="Next steps">
          <Link className="btn btn--primary" to="/reserve">
            Reserve a table
          </Link>
          <Link className="btn btn--outline-dark" to="/menu?tab=dinner">
            View dinner menus
          </Link>
        </div>
      </main>

      {active ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="gallery-lightbox__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gallery-lightbox__top">
              <p className="gallery-lightbox__caption">{active.caption ?? ''}</p>
              <button
                ref={closeBtnRef}
                type="button"
                className="gallery-lightbox__close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
              >
                Close
              </button>
            </div>
            <img
              className="gallery-lightbox__img"
              src={active.src}
              alt={active.alt}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}

