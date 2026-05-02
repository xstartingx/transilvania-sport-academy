import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { assets } from '../assets'

export default function WhatIs() {
  const container = useRef(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  })

  // Translate-only parallax — no scale so the GPU never resamples the texture
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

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
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Section content */}
      <section
        className="section after-banner py-16 md:py-24"
        style={{
          position: 'relative',
          zIndex: 10,
          backgroundColor: 'var(--dark-blue)',
        }}
      >
        {/* Parallax background — absolute so it stays visible */}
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
            // Promote to its own compositor layer — translate runs on the GPU
            // without triggering paint or layout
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
          {/* Dark overlay for text legibility */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,20,80,0.65)' }} />
        </motion.div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>

          {/* Welcome heading */}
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

              {/* Logo — mobile only, above "What is" */}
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
      </section>

    </div>

    </div>
  )
}
