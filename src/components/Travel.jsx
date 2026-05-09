import { assets } from '../assets'

export default function Travel() {
  return (
    <section
      className="section blue-section pb-20 md:pb-36"
      style={{ paddingTop: 0, overflow: 'hidden', position: 'relative' }}
    >
      {/* Red→Blue transition shape at top */}
      <img
        src={assets.sectionRedBottom}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ display: 'block', width: '100%', marginTop: '-2px' }}
      />

      {/* Travel background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <img
          src={assets.travelBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.2,
          }}
        />
      </div>

      <div className="container pt-14 md:pt-28" style={{ position: 'relative', zIndex: 1 }}>

        {/* Section heading */}
        <h2
          className="font-ntf text-white"
          style={{
            fontSize: 'clamp(3rem, 12vw, 8rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.01em',
            textTransform: 'lowercase',
            margin: '0 0 50px',
          }}
        >
          Testimonials
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          {/* Left: girl in uniform + decorative elements */}
          <div className="relative flex-shrink-0">
            {/* Globe vector behind girl */}
            <img
              src={assets.globeVector}
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '110%',
                opacity: 0.5,
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />
            {/* Girl in uniform */}
            <img
              src={assets.girlInUniform}
              alt="Spielerin in Uniform"
              loading="lazy"
              style={{
                width: 'clamp(180px, 35vw, 320px)',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))',
              }}
            />
          </div>

          {/* Right: text + CTA */}
          <div className="flex-1">
            <h2
              className="font-ntf text-white"
              style={{
                fontSize: 'clamp(2rem, 6vw, 4rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.01em',
                margin: '0 0 24px',
              }}
            >
              What our<br />players say
            </h2>

            <p
              className="font-rubik text-white"
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                fontWeight: 500,
                opacity: 0.85,
                maxWidth: '500px',
                marginBottom: '32px',
              }}
            >
              It is a long established fact that a reader will be distracted by the readable content
              of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
              more-or-less normal distribution of letters, as opposed to using 'Content here, content here'.
            </p>

            <a href="#" className="btn-regular" style={{ width: 'fit-content' }}>
              More info
              <img src={assets.arrow} alt="" style={{ height: '20px', marginLeft: '8px' }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
