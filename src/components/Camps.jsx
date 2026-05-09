import { assets } from '../assets'

export default function Camps() {
  return (
    <section className="section red-section pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="container">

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
          Camps
        </h2>

        {/* Camp photos layout */}
        <div className="flex flex-col gap-4">

          {/* Large main camp photo */}
          <div
            style={{
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
            }}
          >
            <img
              src="/camp1.png"
              alt="Camp Hauptbild"
              loading="lazy"
              style={{ width: '100%', display: 'block', objectFit: 'cover' }}
            />
          </div>

          {/* Two smaller camp photos side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div style={{ borderRadius: '4px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.35)' }}>
              <img
                src="/camp2.png"
                alt="Camp links"
                loading="lazy"
                style={{ width: '100%', display: 'block', objectFit: 'cover' }}
              />
            </div>
            <div style={{ borderRadius: '4px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.35)' }}>
              <img
                src="/camp3.png"
                alt="Camp rechts"
                loading="lazy"
                style={{ width: '100%', display: 'block', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* Camp icons row */}
        <div className="mt-10">
          <img
            src={assets.campIcons}
            alt="Camp Symbole"
            loading="lazy"
            style={{ width: '100%', maxWidth: '600px', display: 'block' }}
          />
        </div>

        {/* Body text + CTA */}
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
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
            more-or-less normal distribution of letters, as opposed to using 'Content here, content here'.
          </p>
          <a href="#" className="btn-regular flex-shrink-0">
            More info
            <img src={assets.arrow} alt="" style={{ height: '20px', marginLeft: '8px' }} />
          </a>
        </div>
      </div>
    </section>
  )
}
