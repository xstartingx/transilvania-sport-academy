import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'motion/react'
import { assets } from '../assets'

// ── Scoreboard count-up ──────────────────────────────────────────
const STATS = [
  { value: 400, suffix: '+', label: 'Players Joined' },
  { value: 150, suffix: '',  label: 'Matches Won' },
  { value: 7,   suffix: '',  label: 'Tournaments Won' },
  { value: 5,   suffix: '',  label: 'International Titles' },
]

const DURATION = 1800
const STAGGER = 180
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

function useCountUp(target, active, delay = 0) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf, start
    const timer = setTimeout(() => {
      const tick = (t) => {
        if (start == null) start = t
        const p = Math.min(1, (t - start) / DURATION)
        setValue(Math.round(target * easeOutCubic(p)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => { clearTimeout(timer); if (raf) cancelAnimationFrame(raf) }
  }, [target, active, delay])
  return value
}

function StatRow({ value, suffix, label, active, delay, isLast }) {
  const n = useCountUp(value, active, delay)
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 8px',
      width: '100%',
      gap: 12,
      borderBottom: isLast ? 'none' : '1px dashed rgba(255,255,255,0.18)',
    }}>
      <span style={{
        fontFamily: "'Space Mono', monospace",
        fontWeight: 700,
        fontSize: 'clamp(42px, 10vw, 56px)',
        color: '#CE1126',
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
        fontFeatureSettings: "'zero' 0",
        letterSpacing: '-0.02em',
        flexShrink: 0,
      }}>
        {n.toLocaleString()}{suffix}
      </span>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10,
        color: 'rgba(255,255,255,0.85)',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        textAlign: 'right',
        lineHeight: 1.3,
      }}>
        {label}
      </div>
    </div>
  )
}
// ────────────────────────────────────────────────────────────────

export default function WhatIs() {
  const container = useRef(null)
  const statsRef = useRef(null)
  const ctaRef = useRef(null)
  const ctaInView = useInView(ctaRef, { margin: '0px' })
  const [inView, setInView] = useState(false)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  useEffect(() => {
    if (!statsRef.current) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      })
    }, { threshold: 0.2 })
    io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <div style={{ position: 'relative', zIndex: 2, marginTop: '-2px' }}>

      {/* ── Paint-brush wave at top — transition from Hero ── */}
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -25,
          left: 0,
          width: '100%',
          height: 'clamp(90px, 11vw, 170px)',
          zIndex: 11,
          pointerEvents: 'none',
          display: 'block',
          transform: 'scaleY(-1)',
        }}
      >
        <path
          d="M0,200 C60,185 120,210 190,190 C250,173 280,198 360,175 C430,155 460,182 550,158 C620,138 655,168 740,144 C810,123 845,154 930,130 C1000,109 1040,140 1120,115 C1190,93 1230,124 1310,98 C1360,82 1400,108 1440,85 L1440,280 L0,280 Z"
          fill="#002B7F"
        />
        <path
          d="M0,240 C80,228 160,245 250,230 C340,215 380,235 480,218 C560,204 600,224 700,207 C780,193 820,214 920,196 C1000,181 1040,202 1140,184 C1220,170 1260,190 1360,172 C1400,164 1425,178 1440,168 L1440,280 L0,280 Z"
          fill="#001a4d"
          opacity="0.5"
        />
      </svg>

      <div
        ref={container}
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        <section
          className="section after-banner"
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '56px 0 72px',
            gap: '72px',
            isolation: 'isolate',
            backgroundColor: '#002B7F',
          }}
        >
          {/* Parallax background */}
          <motion.div
            style={{
              y,
              position: 'absolute',
              top: '-10%',
              left: 0,
              right: 0,
              bottom: '-10%',
              zIndex: 0,
              pointerEvents: 'none',
              willChange: 'transform',
              backfaceVisibility: 'hidden',
            }}
          >
            <img
              src="/parallax-bg.webp"
              alt=""
              aria-hidden="true"
              width={1800}
              height={1200}
              loading="lazy"
              decoding="async"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,20,80,0.45)' }} />
          </motion.div>

          {/* ── Welcome heading ── */}
          <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 520, padding: '0 16px', textAlign: 'center' }}>
            <p
              className="font-ntf"
              style={{
                fontSize: 'clamp(18px, 5vw, 25.6px)',
                lineHeight: 1.1,
                letterSpacing: '-0.5px',
                color: 'rgba(166,185,166,0.9)',
                margin: 0,
              }}
            >
              Welcome to
            </p>
            <h1
              className="font-ntf text-white"
              style={{
                fontSize: 'clamp(2rem, 8vw, 3.2rem)',
                lineHeight: 1.1,
                letterSpacing: '-1px',
                margin: '12px 0 0',
              }}
            >
              Transilvania Sport Academy
            </h1>
          </div>

          {/* ── Middle block: where we / Train Rise Win / body / button ── */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              maxWidth: 520,
              padding: '0 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 22,
            }}
          >
            <p
              className="font-ntf"
              style={{
                fontSize: 12,
                lineHeight: 1,
                letterSpacing: '0.448px',
                color: 'rgba(153,174,153,0.98)',
                margin: '0 0 -16px',
              }}
            >
              where we
            </p>

            <h3
              className="font-ntf text-white"
              style={{
                fontSize: 'clamp(20px, 5.5vw, 22.4px)',
                lineHeight: 1.1,
                letterSpacing: '0.448px',
                margin: 0,
              }}
            >
              Train, Rise, Win
            </h3>

            <p
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 15,
                lineHeight: 1.47,
                letterSpacing: '-0.5px',
                color: '#fff',
                margin: '4px 0 6px',
                maxWidth: 360,
              }}
            >
              It is a long established fact that a reader will be distracted by the
              readable content of a page when looking at its layout. The point of
              using Lorem Ipsum is that it has a more-or-less normal distribution of
              letters, as opposed to using 'Content here, content here'.
            </p>

            <a
              ref={ctaRef}
              href="#"
              className={`cta-warm${ctaInView ? '' : ' cta-warm--paused'}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 16,
                padding: '14px 28.6px',
                borderRadius: 999,
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: 13,
                lineHeight: '20px',
                letterSpacing: '0.75px',
                textTransform: 'uppercase',
                color: '#fff',
                textDecoration: 'none',
                background: 'transparent',
              }}
            >
              Discover our morals
              <img src={assets.arrow} alt="" width={13} height={13} style={{ height: 13, width: 13 }} />
            </a>
          </div>

          {/* ── Scoreboard block ── */}
          <div
            ref={statsRef}
            style={{
              maxWidth: 520,
              width: '100%',
              padding: '0 16px',
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ marginBottom: 12, textAlign: 'center' }}>
              <h2 style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: 'clamp(22px, 5vw, 26px)',
                margin: 0,
                fontWeight: 700,
                letterSpacing: '-0.48px',
                color: '#fff',
                lineHeight: 1.1,
              }}>
                On the scoreboard.
              </h2>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 15.5,
                lineHeight: 1.4,
                letterSpacing: '-1px',
                color: '#FCD116',
                marginTop: 2,
              }}>
                In just 2 years…
              </div>
            </div>

            <div style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'stretch',
              isolation: 'isolate',
              width: '100%',
              maxWidth: 362,
              minHeight: '300.4px',
              background: 'linear-gradient(180deg, rgba(0,43,127,0.8) 0%, rgba(0,26,77,0.8) 100%)',
              borderRadius: 21,
              padding: '10px 14px 8px',
              boxShadow: '0px 20px 60px rgba(0,0,0,0.6), 0px 4px 20px rgba(0,0,0,0.4), inset 0px 0px 0px 1px rgba(255,255,255,0.06)',
            }}>
              <div style={{
                position: 'absolute',
                left: 0, top: 0, bottom: 0,
                width: 4,
                background: 'linear-gradient(180deg, #002B7F 0% 33.3%, #FCD116 33.3% 66.6%, #CE1126 66.6% 100%)',
              }} />
              {STATS.map((s, i) => (
                <StatRow
                  key={i}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  active={inView}
                  delay={i * STAGGER}
                  isLast={i === STATS.length - 1}
                />
              ))}
            </div>

            <div style={{
              fontFamily: "'Space Mono', monospace",
              marginTop: 24,
              fontSize: 8,
              lineHeight: '20px',
              color: 'rgba(255,255,255,0.5)',
              textAlign: 'center',
              letterSpacing: '1.28px',
            }}>
              ── TRANSILVANIA SPORT ACADEMY · ROMÂNIA ──
            </div>

            <div style={{
              fontFamily: "'Space Mono', monospace",
              marginTop: 6,
              fontSize: 9,
              lineHeight: '20px',
              color: 'rgba(255,255,255,0.5)',
              textAlign: 'center',
              letterSpacing: '1.44px',
            }}>
              [ 2024 ────── 2026 ]
            </div>
          </div>

          {/* ── Logo ── */}
          <img
            src="/logo.webp"
            alt="Transilvania Sport Academy"
            width={256}
            height={256}
            loading="lazy"
            decoding="async"
            style={{
              width: 'clamp(90px, 22vw, 180px)',
              height: 'clamp(90px, 22vw, 180px)',
              objectFit: 'cover',
              borderRadius: '50%',
              position: 'relative',
              zIndex: 20,
            }}
          />

        </section>
      </div>

    </div>
  )
}
