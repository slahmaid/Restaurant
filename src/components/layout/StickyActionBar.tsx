import { Link, useLocation } from 'react-router-dom'
import { VENUE, venueTelHref } from '../../config/venue'

const HIDE_ON = new Set(['/reserve'])

export function StickyActionBar() {
  const { pathname } = useLocation()

  if (HIDE_ON.has(pathname)) return null

  return (
    <nav className="sticky-actions" aria-label="Quick actions">
      <Link className="sticky-actions__btn" to="/reserve">
        Book now
      </Link>
      <a className="sticky-actions__btn" href={venueTelHref()}>
        Call host
      </a>
      <a className="sticky-actions__btn" href={VENUE.mapUrl} target="_blank" rel="noopener noreferrer">
        Get directions
      </a>
    </nav>
  )
}