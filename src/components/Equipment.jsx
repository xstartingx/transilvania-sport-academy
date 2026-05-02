import { useState, useEffect } from 'react'
import { assets } from '../assets'
import { CardStack } from './ui/card-stack'

const coachingCards = [
  {
    id: 1,
    title: 'Luxury Performance',
    description: 'Experience the thrill of precision engineering',
    imageSrc: 'https://i.pinimg.com/736x/e7/cf/cb/e7cfcbd7a8af10b8839c8d9a3d8eb4ce.jpg',
    href: 'https://www.ruixen.com/',
  },
  {
    id: 2,
    title: 'Elegant Design',
    description: 'Where beauty meets functionality',
    imageSrc: 'https://i.pinimg.com/736x/f4/b0/00/f4b000a6880f7e8d0c677812d789e001.jpg',
    href: 'https://www.ruixen.com/',
  },
  {
    id: 3,
    title: 'Power & Speed',
    description: 'Unleash the true potential of the road',
    imageSrc: 'https://i.pinimg.com/1200x/ae/cf/d7/aecfd72b2439914647ec06d19cb182b5.jpg',
    href: 'https://www.ruixen.com/',
  },
  {
    id: 4,
    title: 'Timeless Craftsmanship',
    description: 'Built with passion, driven by excellence',
    imageSrc: 'https://i.pinimg.com/736x/5d/f7/69/5df7696c4f24b7961c8c72748a355ff8.jpg',
    href: 'https://www.ruixen.com/',
  },
  {
    id: 5,
    title: 'Future of Mobility',
    description: 'Innovation that moves you forward',
    imageSrc: 'https://i.pinimg.com/736x/9c/f2/8b/9cf28b4df4e06e0ca34fbe87f25734b6.jpg',
    href: 'https://www.ruixen.com/',
  },
]

export default function Equipment() {
  const [cardW, setCardW] = useState(560)
  const [cardH, setCardH] = useState(480)

  useEffect(() => {
    const update = () => {
      const w = Math.min(560, window.innerWidth - 32)
      setCardW(w)
      setCardH(w < 420 ? 340 : 480)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section className="section red-section" style={{ paddingTop: 0, paddingBottom: 0 }}>

      {/* Elite Coaching label — above the red shape */}
      <div className="container" style={{ paddingTop: '80px', paddingBottom: '40px' }}>
        <h2
          className="font-ntf text-white"
          style={{
            fontSize: 'clamp(3rem, 12vw, 8rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          Meet The Coaches
        </h2>
      </div>

      {/* Card Stack under Meet The Coaches */}
      <div className="container" style={{ paddingBottom: '24px' }}>
        <CardStack
          items={coachingCards}
          autoAdvance
          intervalMs={2500}
          pauseOnHover
          showDots
          cardWidth={cardW}
          cardHeight={cardH}
          overlap={0.42}
          spreadDeg={36}
          depthPx={100}
          activeScale={1.04}
          inactiveScale={0.92}
        />
      </div>

      {/* Equipment content */}
      <div className="pt-12 pb-20 md:pt-20 md:pb-28" style={{ position: 'relative', overflow: 'hidden' }}>

<div className="container" style={{ position: 'relative', zIndex: 1 }}>

          {/* Section heading */}
          <h2
            className="font-ntf text-white"
            style={{
              fontSize: 'clamp(3rem, 12vw, 8rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.01em',
              margin: '0 0 40px',
            }}
          >
            Equipment
          </h2>

          {/* Body text + CTA */}
          <div className="mt-10 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <p
              className="font-rubik text-white"
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                fontWeight: 500,
                opacity: 0.9,
                maxWidth: '520px',
                margin: 0,
              }}
            >
              It is a long established fact that a reader will be distracted by the readable content
              of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
              more-or-less normal distribution of letters.
            </p>
            <a href="#" className="btn-regular flex-shrink-0">
              More info
              <img src={assets.arrow} alt="" style={{ height: '20px', marginLeft: '8px' }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
