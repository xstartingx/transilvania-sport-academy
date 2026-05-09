import { useEffect, useRef, useState } from 'react'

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

export default function Stats() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      })
    }, { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{
      padding: 'clamp(48px, 8vw, 80px) 16px',
      background: '#002B7F',
      color: '#fff',
    }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>

        <div style={{ marginBottom: 14 }}>
          <div style={{
            fontFamily: "'Caveat', cursive",
            fontWeight: 600,
            fontSize: 18,
            color: 'rgba(255,255,255,0.5)',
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
          boxShadow: '0 8px 0 0 rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)',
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
  )
}
