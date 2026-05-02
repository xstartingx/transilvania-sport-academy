import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIs from './components/WhatIs'
import Stats from './components/Stats'
import ParallaxHero from './components/ui/demo'
import { CardsParallax } from './components/ui/scroll-cards'
import Equipment from './components/Equipment'
import Camps from './components/Camps'
import Travel from './components/Travel'
import Footer from './components/Footer'

export default function App() {
  // Scroll reveal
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
        <WhatIs />
        <Stats />
        <CardsParallax items={[
          {
            title: "U9",
            description: "where it all begins",
            tag: "u9",
            src: "/TSA-0547.JPG",
            link: "#",
            color: "#FCD116",
            textColor: "black",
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
            color: "#001a4d",
            textColor: "white",
          },
          {
            title: "U17",
            description: "building skills and team chemistry",
            tag: "u17",
            src: "/TSA-0488.JPG",
            link: "#",
            color: "#CE1126",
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
            color: "#FCD116",
            textColor: "black",
          },
        ]} />
        <Equipment />
        <Camps />
        <Travel />
      </main>
      <Footer />
    </>
  )
}
