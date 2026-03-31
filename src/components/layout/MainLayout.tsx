import { Outlet } from 'react-router-dom'
import { StructuredData } from '../seo/StructuredData'
import { SiteFooter } from './SiteFooter'
import { StickyActionBar } from './StickyActionBar'

export function MainLayout() {
  return (
    <div className="layout-root">
      <StructuredData />
      <Outlet />
      <StickyActionBar />
      <SiteFooter />
    </div>
  )
}
