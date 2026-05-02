import { assets } from '../assets'

export default function Tournaments() {
  return (
    <section
      className="section lightblue-section py-12 md:py-20"
      style={{ overflow: 'hidden', position: 'relative' }}
    >
      {/* TSA logo background — desktop only */}
      <div
        className="hidden md:block"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingLeft: '5%',
        }}
      >
        <img
          src="/tsa-bg.png"
          alt=""
          aria-hidden="true"
          style={{
            width: 'clamp(300px, 50vw, 700px)',
            height: 'clamp(300px, 50vw, 700px)',
            objectFit: 'cover',
            borderRadius: '50%',
            opacity: 0.12,
            filter: 'blur(4px)',
          }}
        />
      </div>

      {/* Tournaments border decoration */}
      <img
        src={assets.tournamentsBorder}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          {/* Left: Heading + text */}
          <div className="flex-1">
            {/* Heading with decorative text-bg */}
            <div className="relative inline-block">
              <img
                src={assets.tournamentsTextBg}
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '120%',
                  opacity: 0.25,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <h2
                className="font-ntf text-white relative"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 6.5rem)',
                  lineHeight: 0.88,
                  letterSpacing: '-0.01em',
                  margin: '0 0 32px',
                  zIndex: 1,
                }}
              >
                Tournaments
              </h2>
            </div>

            <p
              className="font-rubik text-white"
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                fontWeight: 500,
                opacity: 0.9,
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

          {/* Right: Tournament cups */}
          <div className="flex-shrink-0 flex justify-center">
            <img
              src="/tournament-cups.png"
              alt="Turnier Pokale"
              style={{
                width: 'clamp(200px, 40vw, 420px)',
                filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.4))',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
