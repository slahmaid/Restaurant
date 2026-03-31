import { Link, NavLink } from 'react-router-dom'
import { useEffect, useId, useRef, useState } from 'react'

type Variant = 'hero' | 'solid'

type Props = {
  variant: Variant
}

export function SiteHeader({ variant }: Props) {
  const cls =
    variant === 'hero'
      ? 'home-header'
      : 'home-header home-header--solid'

  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileNavId = useId()
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!mobileOpen) return
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus the first item in the drawer for better keyboard usability.
    const timer = window.setTimeout(() => {
      const panel = document.getElementById(mobileNavId)
      const focusTarget = panel?.querySelector<HTMLElement>('a, button')
      focusTarget?.focus()
    }, 0)

    // Basic focus trap so Tab doesn't escape the drawer.
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled'))

      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null

      if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, mobileNavId])

  function closeMobile() {
    setMobileOpen(false)
  }

  return (
    <header className={cls}>
      <Link className="home-logo" to="/">
        Mercato
      </Link>
      <button
        type="button"
        className={`home-nav-toggle${mobileOpen ? ' home-nav-toggle--open' : ''}`}
        aria-expanded={mobileOpen}
        aria-controls={mobileNavId}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMobileOpen((v) => !v)}
        ref={toggleBtnRef}
      >
        <span className="home-nav-toggle__bars" aria-hidden="true">
          <span className="home-nav-toggle__bar" />
          <span className="home-nav-toggle__bar" />
          <span className="home-nav-toggle__bar" />
        </span>
      </button>
      <nav className="home-nav" aria-label="Primary">
        <Link to={{ pathname: '/', hash: 'highlights' }}>Experience</Link>
        <NavLink
          to="/press"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Press
        </NavLink>
        <NavLink
          to="/gallery"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Gallery
        </NavLink>
        <NavLink
          to="/menu"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Menus
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          About
        </NavLink>
        <NavLink
          to="/private-dining"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Events
        </NavLink>
        <NavLink
          to="/visit"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Visit
        </NavLink>
        <NavLink
          to="/reserve"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Reserve
        </NavLink>
        <NavLink
          to="/careers"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Careers
        </NavLink>
      </nav>

      {mobileOpen ? (
        <div
          className="home-nav-drawer home-nav-drawer--open"
          role="dialog"
          aria-modal="true"
          id={mobileNavId}
        >
          <div
            className="home-nav-drawer__overlay"
            aria-hidden="true"
            onClick={closeMobile}
          />
          <div
            className="home-nav-drawer__panel"
            onClick={(e) => e.stopPropagation()}
            ref={panelRef}
          >
            <div className="home-nav-drawer__top">
              <p className="home-nav-drawer__title">Menu</p>
              <button
                type="button"
                className="home-nav-drawer__close"
                onClick={closeMobile}
                aria-label="Close menu"
              >
                Close
              </button>
            </div>
            <nav className="home-nav-drawer__nav" aria-label="Mobile primary">
              <Link
                to={{ pathname: '/', hash: 'highlights' }}
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Experience
              </Link>
              <Link
                to="/press"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Press
              </Link>
              <NavLink
                to="/gallery"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Gallery
              </NavLink>
              <NavLink
                to="/menu"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Menus
              </NavLink>
              <NavLink
                to="/about"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                About
              </NavLink>
              <NavLink
                to="/private-dining"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Events
              </NavLink>
              <NavLink
                to="/visit"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Visit
              </NavLink>
              <NavLink
                to="/reserve"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Reserve
              </NavLink>
              <NavLink
                to="/careers"
                className="home-nav-drawer__link"
                onClick={closeMobile}
              >
                Careers
              </NavLink>
            </nav>
            <div className="home-nav-drawer__hint">
              Tip: use the sticky bar at the bottom for Reserve, Call, or Directions.
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
