import '../home/home.css'
import '../menu/menu.css'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../layout/SiteHeader'

export function NotFoundPage() {
  return (
    <div className="notfound-page">
      <SiteHeader variant="solid" />
      <main className="notfound-main" aria-labelledby="notfound-title">
        <p className="notfound-eyebrow">404</p>
        <h1 id="notfound-title">Page not found</h1>
        <p>
          This page may have moved. Use one of the links below to keep browsing.
        </p>
        <div className="notfound-actions">
          <Link className="btn btn--dark" to="/menu">
            View menus
          </Link>
          <Link className="btn btn--outline-dark" to="/reserve">
            Reserve a table
          </Link>
        </div>
      </main>
    </div>
  )
}