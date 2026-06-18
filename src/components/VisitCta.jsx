export default function VisitCta() {
  return (
    <section
      className="section red-section"
      style={{
        backgroundColor: '#CE1126',
        paddingTop: 56,
        paddingBottom: 72,
      }}
    >
      <div
        className="container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center"
        style={{
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          color: '#fff',
        }}
      >
        {/* LEFT — heading + contacts + button */}
        <div>
          <h2
            style={{
              margin: 0,
              fontFamily: "'Anton', Impact, sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(38px, 11vw, 62px)',
              lineHeight: 0.96,
              letterSpacing: '-1px',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ display: 'block', color: 'rgba(255,255,255,0.45)' }}>
              We invite you to
            </span>
            <span style={{ display: 'block', color: '#fff' }}>
              Visit our academy
            </span>
          </h2>

          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: '32px 0 0',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <li style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={iconWrapStyle} aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href="tel:+40700000000" style={contactLinkStyle}>
                +40 700 000 000
              </a>
            </li>

            <li style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={iconWrapStyle} aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m2 7 10 6 10-6" />
                </svg>
              </span>
              <a href="mailto:contact@transilvaniasportacademy.ro" style={contactLinkStyle}>
                contact@transilvaniasportacademy.ro
              </a>
            </li>

            <li style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={iconWrapStyle} aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span style={{ color: '#fff', fontSize: 18, fontWeight: 500, letterSpacing: '-0.2px' }}>
                Oradea, BH
              </span>
            </li>
          </ul>

          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              marginTop: 40,
              padding: '17px 30px',
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: '-0.2px',
              color: '#CE1126',
              background: '#fff',
              border: 'none',
              borderRadius: 999,
              textDecoration: 'none',
              cursor: 'pointer',
              boxShadow: '0 14px 26px -10px rgba(0,0,0,0.45)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
          >
            Book Free Trial Session
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>

        {/* RIGHT — team photo */}
        <div
          style={{
            width: '100%',
            aspectRatio: '446 / 470',
            borderRadius: 22,
            overflow: 'hidden',
            background: 'rgba(0,0,0,0.15)',
          }}
        >
          <img
            src="/senior.webp"
            alt="Transilvania Sport Academy team"
            width={1400}
            height={2100}
            loading="lazy"
            decoding="async"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>
    </section>
  )
}

const iconWrapStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 22,
  height: 22,
  color: '#FCD116',
  flex: 'none',
}

const contactLinkStyle = {
  color: '#fff',
  textDecoration: 'none',
  fontSize: 18,
  fontWeight: 500,
  letterSpacing: '-0.2px',
  wordBreak: 'break-word',
}
