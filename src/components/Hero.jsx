import { useEffect, useRef } from 'react'
import { assets } from '../assets'

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.play().catch(() => {})
  }, [])

  const handleVideoEnd = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section
      className="section banner-section"
      style={{ paddingTop: '76px', backgroundColor: '#001a4d' }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        preload="auto"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay so text stays legible */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,20,80,0.45)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />


      {/* Content wrapper */}
      <div className="relative" style={{ zIndex: 3, minHeight: 'calc(100svh - 76px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '0', overflow: 'visible' }}>

        {/* READY SET GO — large display text */}
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '5%',
            zIndex: 10,
          }}
        >
          <h2
            className="font-ntf text-white leading-none"
            style={{
              fontSize: 'clamp(3.5rem, 12vw, 8rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.01em',
              margin: 0,
              textShadow: '0 4px 32px rgba(0,0,0,0.2)',
            }}
          >
            READY<br />SET<br />GO!
          </h2>

        </div>

        {/* Banner text — top right, hidden on mobile */}
        <p className="banner-text hidden md:block">
          Bereite dich auf RENNEN,<br />
          SPRINGEN und<br />
          FLIEGEN vor!
        </p>

      </div>

      {/* ── Diagonal paint-brush transition into the next section ── */}
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 20,
          left: 0,
          width: '100%',
          height: 'clamp(50px, 8vw, 120px)',
          zIndex: 5,
          pointerEvents: 'none',
          display: 'block',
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
    </section>
  )
}
