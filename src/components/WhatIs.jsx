import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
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
      padding: '14px 8px',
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
        maxWidth: 110,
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
          top: -20,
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
            backgroundColor: 'var(--dark-blue)',
            paddingTop: 'clamp(4rem, 8vw, 6rem)',
            paddingBottom: 'clamp(48px, 8vw, 80px)',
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
              src="/parallax-bg.png"
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,20,80,0.65)' }} />
          </motion.div>

          {/* ── Welcome block ── */}
          <div className="container" style={{ position: 'relative', zIndex: 10 }}>

            <h2
              className="font-ntf text-white"
              style={{
                fontSize: 'clamp(1.6rem, 4vw, 3rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                margin: '0 0 40px',
              }}
            >
              Welcome to Transilvania Sport Academy!
            </h2>

            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

              {/* Left: Logo — desktop only */}
              <div className="hidden md:flex flex-shrink-0 items-center justify-center" style={{ flex: '0 0 auto', position: 'relative', zIndex: 20 }}>
                <img
                  src="/logo.png"
                  alt="Transilvania Sport Academy"
                  style={{ width: 'clamp(140px, 28vw, 240px)', height: 'clamp(140px, 28vw, 240px)', objectFit: 'cover', borderRadius: '50%' }}
                />
              </div>

              {/* Right: text content */}
              <div className="flex-1 text-white">

                {/* Logo — mobile only */}
                <img
                  src="/logo.png"
                  alt="Transilvania Sport Academy"
                  className="md:hidden"
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%', marginBottom: '16px' }}
                />

                <p
                  className="font-ntf uppercase text-white"
                  style={{ fontSize: '16px', letterSpacing: '0.15em', margin: '0 0 6px', opacity: 0.7 }}
                >
                  What is
                </p>

                <h3
                  className="font-ntf text-white"
                  style={{
                    fontSize: 'clamp(1.4rem, 3.5vw, 2rem)',
                    lineHeight: 1.1,
                    letterSpacing: '0.02em',
                    margin: '0 0 20px',
                  }}
                >
                  Transilvania Sport Academy!
                </h3>

                <p
                  className="font-rubik text-white"
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.7,
                    fontWeight: 500,
                    opacity: 0.85,
                    maxWidth: '520px',
                    marginBottom: '32px',
                  }}
                >
                  It is a long established fact that a reader will be distracted by the
                  readable content of a page when looking at its layout. The point of
                  using Lorem Ipsum is that it has a more-or-less normal distribution of
                  letters, as opposed to using 'Content here, content here'.
                </p>

                <a href="#" className="btn-regular" style={{ width: 'fit-content' }}>
                  More info
                  <img src={assets.arrow} alt="" style={{ height: '20px', marginLeft: '8px' }} />
                </a>
              </div>
            </div>
          </div>

          {/* ── Scoreboard block ── */}
          <div
            ref={statsRef}
            style={{
              maxWidth: 520,
              margin: 'clamp(48px, 8vw, 80px) auto 0',
              padding: '0 16px',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <div style={{ marginBottom: 14 }}>
              <div style={{
                fontFamily: "'Caveat', cursive",
                fontWeight: 600,
                fontSize: 18,
                color: '#CE1126',
                lineHeight: 1,
              }}>
                In just 2 years…
              </div>
              <h2 style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontSize: 'clamp(24px, 5vw, 36px)',
                margin: '4px 0 0',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#fff',
                lineHeight: 1.1,
              }}>
                On the scoreboard.
              </h2>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9,
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.16em',
                marginTop: 6,
              }}>
                [ 2024 ────── 2026 ]
              </div>
            </div>

            <div style={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(180deg, #002B7F 0%, #001a4d 100%)',
              borderRadius: 8,
              padding: '8px 14px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 4px 20px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.06)',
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
              marginTop: 12,
              fontSize: 8,
              color: 'rgba(255,255,255,0.5)',
              textAlign: 'center',
              letterSpacing: '0.16em',
            }}>
              ── TRANSILVANIA SPORT ACADEMY · ROMÂNIA ──
            </div>
          </div>

        </section>
      </div>

    </div>
  )
}
