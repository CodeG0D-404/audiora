import { Link } from 'react-router-dom'

const FOOTER_SECTIONS = [
  {
    heading: 'Products',
    links: [
      { label: 'Wireless', to: '/collections/wireless' },
      { label: 'Noise Cancellation', to: '/collections/noise-cancelling' },
      { label: 'Sports', to: '/collections/sports' },
      { label: 'Limited Editions', to: '/collections/limited-edition' },
    ]
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/info/about' },
      { label: 'Careers', to: '/info/careers' },
      { label: 'Press', to: '/info/press' },
      { label: 'Partners', to: '/info/partners' },
    ]
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', to: '/info/help' },
      { label: 'Shipping', to: '/info/shipping' },
      { label: 'Returns', to: '/info/returns' },
      { label: 'Warranty', to: '/info/warranty' },
    ]
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/info/privacy' },
      { label: 'Terms of Service', to: '/info/terms' },
      { label: 'Cookie Policy', to: '/info/cookies' },
    ]
  }
]

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-10 border-t"
      style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
      role="contentinfo"
    >
      <div className="container-base">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <span
                className="font-heading font-extrabold text-lg tracking-[0.16em]"
                style={{
                  background: 'linear-gradient(135deg, #ffffff 30%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                AUDIORA
              </span>
            </div>
            <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Crafting extraordinary listening experiences for those who demand the absolute best in sound.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/5" style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube" className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/5" style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
                  <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* X (Twitter) */}
              <a href="#" aria-label="X (Twitter)" className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/5" style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading} className="flex flex-col gap-4">
              <h3 className="font-body font-semibold text-xs tracking-[0.14em] uppercase" style={{ color: 'var(--color-text)' }}>
                {section.heading}
              </h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="font-body text-sm transition-colors duration-200"
                      style={{ color: 'var(--color-text-muted)' }}
                      onMouseEnter={(e) => (e.target.style.color = 'var(--color-text)')}
                      onMouseLeave={(e) => (e.target.style.color = 'var(--color-text-muted)')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} AUDIORA Inc. All rights reserved.
          </p>
          <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Crafted with precision. Engineered for eternity.
          </p>
        </div>
      </div>
    </footer>
  )
}
