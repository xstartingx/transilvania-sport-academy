import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const WhatIs        = lazy(() => import('./components/WhatIs'))
const CardsParallax = lazy(() =>
  import('./components/ui/scroll-cards').then(m => ({ default: m.CardsParallax }))
)
const Equipment     = lazy(() => import('./components/Equipment'))
const Camps         = lazy(() => import('./components/Camps'))
const Travel        = lazy(() => import('./components/Travel'))
const Footer        = lazy(() => import('./components/Footer'))

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <WhatIs />
          <CardsParallax items={[
            {
              title: "U9",
              description: "where it all begins",
              tag: "u9",
              src: "/TSA-0547.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U14",
              description: "where future stars begin their journey",
              tag: "u14",
              src: "/TSA-0054.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U16",
              description: "competitive play and athletic development",
              tag: "u16",
              src: "/TSA-0243.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U17",
              description: "building skills and team chemistry",
              tag: "u17",
              src: "/TSA-0488.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "U19",
              description: "developing the next generation of champions",
              tag: "u19",
              src: "/TSA-0455.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
            {
              title: "Seniors",
              description: "our top-tier competitive team",
              tag: "seniors",
              src: "/TSA-0606.JPG",
              link: "#",
              color: "#002B7F",
              textColor: "white",
            },
          ]} />
          <Equipment />
          <Camps />
          <Travel />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
