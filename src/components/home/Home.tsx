import './home.css'
import { Hero } from './Hero'
import { AboutTeaser } from './AboutTeaser'
import { Highlights } from './Highlights'
import { GalleryTeaser } from './GalleryTeaser'
import { Trust } from './Trust'
import { FAQ } from './FAQ'
import { CTAs } from './CTAs'

export function Home() {
  return (
    <div className="home">
      <a className="home__skip" href="#highlights">
        Skip to highlights
      </a>
      <main>
        <Hero />
        <Highlights />
        <AboutTeaser />
        <GalleryTeaser />
        <Trust />
        <FAQ />
        <CTAs />
      </main>
    </div>
  )
}
