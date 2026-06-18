export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--dark-blue)',
        borderTop: '1px solid rgba(255,255,255,0.12)',
        padding: '48px 0 32px',
      }}
    >
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <img src="/logo.webp" alt="Transilvania Sport Academy" width={52} height={52} loading="lazy" decoding="async" style={{ height: '52px', width: '52px', objectFit: 'cover', borderRadius: '50%' }} />

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 list-none m-0 p-0">
            {['Über Transilvania', 'Galerie', 'Kalendar', 'Vereine', 'Kontakt'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="font-ntf text-white text-xs uppercase no-underline hover:opacity-60 transition-opacity duration-150"
                  style={{ letterSpacing: '0.1em' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="font-ntf font-bold text-white text-xs uppercase tracking-wider no-underline hover:opacity-70 transition-opacity duration-150"
            >
              Anmelden
            </a>
            <a
              href="#"
              className="font-ntf font-bold text-white text-xs uppercase tracking-wider no-underline px-4 py-2 rounded-full border border-white hover:bg-white hover:text-dark-blue transition-colors duration-200"
            >
              Registrierung
            </a>
          </div>
        </div>

        <div
          className="text-center font-rubik text-white"
          style={{ fontSize: '12px', opacity: 0.4, letterSpacing: '0.05em' }}
        >
          © {new Date().getFullYear()} Transilvania Sport Academy. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
