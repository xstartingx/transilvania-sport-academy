import { useState, useEffect } from 'react'
import { assets } from '../assets'
import { CardStack } from './ui/card-stack'

const coachingCards = [
  { id: 1, title: '', description: '', imageSrc: '/TSA-0558.JPG' },
  { id: 2, title: '', description: '', imageSrc: '/TSA-0425.JPG' },
  { id: 3, title: '', description: '', imageSrc: '/TSA-0536.JPG' },
  { id: 4, title: '', description: '', imageSrc: '/TSA-0631.JPG' },
  { id: 5, title: '', description: '', imageSrc: '/TSA-0669.JPG' },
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
          initialIndex={4}
          autoAdvance
          intervalMs={2500}
          pauseOnHover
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
