import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ['Über Transilvania', 'Galerie', 'Kalendar', 'Vereine', 'Kontakt']

  return (
    <>
      <nav
        style={{
          backgroundColor: 'transparent',
          height: '72px',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          borderBottom: 'none',
        }}
      >
        {/* Left: logo + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img
            src="/logo.webp"
            alt="Transilvania Sport Academy"
            width={48}
            height={48}
            decoding="async"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span
              className="font-ntf"
              style={{
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                lineHeight: 1.1,
              }}
            >
              Transilvania Sport Academy
            </span>
            <span
              className="font-rubik"
              style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '9px',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              Est. Oradea, Romania
            </span>
          </div>
        </div>

        {/* Right: hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <span
            style={{
              display: 'block',
              width: '28px',
              height: '2px',
              backgroundColor: menuOpen ? 'transparent' : '#ffffff',
              transition: 'transform 0.25s ease, background-color 0.25s ease',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }}
          />
          <span
            style={{
              display: 'block',
              width: '28px',
              height: '2px',
              backgroundColor: '#ffffff',
              transition: 'opacity 0.25s ease',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: 'block',
              width: '28px',
              height: '2px',
              backgroundColor: menuOpen ? 'transparent' : '#ffffff',
              transition: 'transform 0.25s ease, background-color 0.25s ease',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Slide-down mobile/desktop menu — transform/opacity for compositor-only animation */}
      <div
        aria-hidden={!menuOpen}
        style={{
          position: 'fixed',
          top: '72px',
          left: 0,
          right: 0,
          zIndex: 49,
          backgroundColor: '#0d0d0d',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          transformOrigin: 'top center',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-110%)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.25s ease',
          willChange: 'transform',
        }}
      >
        <div style={{ padding: '12px 20px 20px' }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {navLinks.map((item) => (
              <li key={item} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <a
                  href="#"
                  className="font-ntf"
                  style={{
                    display: 'block',
                    color: '#ffffff',
                    textDecoration: 'none',
                    padding: '14px 0',
                    fontSize: '18px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#CE1126')}
                  onMouseLeave={(e) => (e.target.style.color = '#ffffff')}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <a
              href="#"
              className="font-ntf"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '14px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                opacity: 0.7,
              }}
            >
              Anmelden
            </a>
            <a
              href="#"
              className="font-ntf"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '14px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '6px 18px',
                border: '2px solid #CE1126',
                borderRadius: '100px',
              }}
            >
              Registrierung
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
