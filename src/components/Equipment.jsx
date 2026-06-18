import { useState, useEffect, useRef } from 'react'
import { useInView } from 'motion/react'
import { CardStack } from './ui/card-stack'

const coachingCards = [
  { id: 1, title: '', description: '', imageSrc: '/TSA-0558.webp' },
  { id: 2, title: '', description: '', imageSrc: '/TSA-0425.webp' },
  { id: 3, title: '', description: '', imageSrc: '/TSA-0536.webp' },
  { id: 4, title: '', description: '', imageSrc: '/TSA-0631.webp' },
  { id: 5, title: '', description: '', imageSrc: '/TSA-0669.webp' },
]

const FEATURED_COACH = {
  role: 'ANTRENOR U15',
  name: 'Zeno Marius Bundea',
  lead: 'Reper al fotbalului bihorean, cu experiență în fotbalul național și internațional.',
  stats: [
    { num: '234', label: 'Meciuri Liga I' },
    { num: '22',  label: 'Goluri' },
    { num: "'99", label: 'Campion · Rapid' },
  ],
  bio: "A jucat pentru FC Bihor, Rapid București, Kickers Offenbach, Universitatea Craiova și Cluj, cu experiențe în Germania, Rusia și Israel, și o selecție la națională în 2003. La Transilvania Sport Academy pregătește grupa U15, aducând rigoarea și calmul unui jucător care cunoaște fotbalul din interior.",
}

export default function Equipment() {
  const [card, setCard] = useState({ w: 420, h: 560 })
  const sliderRef = useRef(null)
  const sliderInView = useInView(sliderRef, { margin: '200px 0px' })

  useEffect(() => {
    let rafId = 0
    const measure = () => {
      const w = Math.min(420, window.innerWidth - 32)
      const h = Math.round(w * 4 / 3)
      setCard(prev => (prev.w === w && prev.h === h) ? prev : { w, h })
    }
    const onResize = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        measure()
      })
    }
    measure()
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      className="section red-section"
      style={{
        paddingTop: 56,
        paddingBottom: 0,
        backgroundColor: '#CE1126',
      }}
    >

      {/* ── Section title ── */}
      <div className="container" style={{ paddingBottom: 24 }}>
        <h2
          className="font-ntf text-white"
          style={{
            fontFamily: "'Anton', Impact, sans-serif",
            fontSize: 'clamp(40px, 12vw, 64px)',
            lineHeight: 0.88,
            letterSpacing: '-0.48px',
            margin: 0,
          }}
        >
          ANTRENORI
        </h2>
      </div>

      {/* ── Coach photo slider (kept as-is) ── */}
      <div ref={sliderRef} className="container" style={{ paddingBottom: 16 }}>
        <CardStack
          items={coachingCards}
          initialIndex={1}
          autoAdvance={sliderInView}
          intervalMs={4000}
          pauseOnHover
          showDots={false}
          cardWidth={card.w}
          cardHeight={card.h}
          overlap={0.42}
          spreadDeg={36}
          depthPx={100}
          activeScale={1.04}
          inactiveScale={0.92}
        />
      </div>

      {/* ── Featured coach bio ── */}
      <div
        className="container"
        style={{
          padding: '30px 22px 58px',
          textAlign: 'center',
          color: '#fff',
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: "'Anton', Impact, sans-serif",
            fontSize: 13,
            letterSpacing: 3,
            color: 'rgba(255,255,255,0.82)',
          }}
        >
          {FEATURED_COACH.role}
        </p>

        <h3
          style={{
            margin: '8px 0 0',
            paddingBottom: 6,
            fontFamily: "'Anton', Impact, sans-serif",
            fontWeight: 400,
            fontSize: 'clamp(34px, 9vw, 42px)',
            lineHeight: 1.04,
            letterSpacing: '-0.5px',
          }}
        >
          {FEATURED_COACH.name}
        </h3>

        <p
          style={{
            margin: '20px auto 0',
            maxWidth: 312,
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 13.5,
            lineHeight: 1.4,
          }}
        >
          {FEATURED_COACH.lead}
        </p>

        <dl
          style={{
            display: 'flex',
            margin: '24px 0',
            padding: '16px 0',
            borderTop: '1px solid rgba(255,255,255,0.32)',
            borderBottom: '1px solid rgba(255,255,255,0.32)',
          }}
        >
          {FEATURED_COACH.stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                padding: '0 4px',
                borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.32)',
              }}
            >
              <dt
                style={{
                  margin: 0,
                  fontFamily: "'Anton', Impact, sans-serif",
                  fontSize: 28,
                  lineHeight: 1,
                }}
              >
                {s.num}
              </dt>
              <dd
                style={{
                  margin: '5px 0 0',
                  fontSize: 9.5,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.8)',
                }}
              >
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        <p
          style={{
            margin: '0 auto',
            maxWidth: 330,
            fontSize: 12,
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.92)',
            textWrap: 'pretty',
          }}
        >
          {FEATURED_COACH.bio}
        </p>
      </div>
    </section>
  )
}
