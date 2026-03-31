import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout'
import { NotFoundPage } from './components/system/NotFoundPage'

const Home = lazy(() =>
  import('./components/home/Home').then((m) => ({ default: m.Home })),
)
const MenuPage = lazy(() =>
  import('./components/menu/MenuPage').then((m) => ({ default: m.MenuPage })),
)
const AboutPage = lazy(() =>
  import('./components/about/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const EventsPage = lazy(() =>
  import('./components/events/EventsPage').then((m) => ({ default: m.EventsPage })),
)
const GalleryPage = lazy(() =>
  import('./components/gallery/GalleryPage').then((m) => ({ default: m.GalleryPage })),
)
const PressPage = lazy(() =>
  import('./components/press/PressPage').then((m) => ({ default: m.PressPage })),
)
const VisitPage = lazy(() =>
  import('./components/visit/VisitPage').then((m) => ({ default: m.VisitPage })),
)
const ReservePage = lazy(() =>
  import('./components/reservation/ReservePage').then((m) => ({
    default: m.ReservePage,
  })),
)
const CareersPage = lazy(() =>
  import('./components/careers/CareersPage').then((m) => ({
    default: m.CareersPage,
  })),
)
const AccessibilityPage = lazy(() =>
  import('./components/legal/AccessibilityPage').then((m) => ({
    default: m.AccessibilityPage,
  })),
)
const PrivacyPage = lazy(() =>
  import('./components/legal/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
)

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="route-loading">Loading…</div>}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/private-dining" element={<EventsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="/reserve" element={<ReservePage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
