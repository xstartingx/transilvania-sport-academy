import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIs from './components/WhatIs'

const CardsParallax = lazy(() =>
  import('./components/ui/scroll-cards').then(m => ({ default: m.CardsParallax }))
)
const Equipment     = lazy(() => import('./components/Equipment'))
const VisitCta      = lazy(() => import('./components/VisitCta'))
const Travel        = lazy(() => import('./components/Travel'))
const Footer        = lazy(() => import('./components/Footer'))

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIs />
        <Suspense fallback={null}>
          <CardsParallax items={[
            {
              title: "U9",
              description: "where it all begins",
              tag: "u9",
              src: "/u9.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U14",
              description: "where future stars begin their journey",
              tag: "u14",
              src: "/u15.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U16",
              description: "competitive play and athletic development",
              tag: "u16",
              src: "/u15.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U17",
              description: "building skills and team chemistry",
              tag: "u17",
              src: "/u19.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U19",
              description: "developing the next generation of champions",
              tag: "u19",
              src: "/u19.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "Seniors",
              description: "our top-tier competitive team",
              tag: "seniors",
              src: "/senior.webp",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
          ]} />
          <Equipment />
          <VisitCta />
          <Travel />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
