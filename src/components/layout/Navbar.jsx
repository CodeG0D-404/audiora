import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useScrolled } from '../../hooks/useScrollReveal'
import { useCart } from '../../context/CartContext'

// ─── AUDIORA Logo ──────────────────────────────────────────────────────────────
function AudioraLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 group"
      aria-label="AUDIORA Home"
    >
      {/* Icon mark */}
      <div className="relative w-8 h-8">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="14" stroke="url(#logoGrad)" strokeWidth="1.5" />
          <path d="M8 18 C8 11 24 11 24 18" stroke="url(#logoGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <rect x="6" y="17" width="4.5" height="7" rx="2.25" fill="url(#logoGrad)" />
          <rect x="21.5" y="17" width="4.5" height="7" rx="2.25" fill="url(#logoGrad)" />
          <circle cx="16" cy="16" r="1.5" fill="url(#logoGrad)" opacity="0.6" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex items-baseline gap-0.5">
        <span
          className="font-heading text-xl tracking-[0.12em] uppercase"
          style={{
            fontWeight: 800,
            background: 'linear-gradient(135deg, #ffffff 30%, #93c5fd 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.16em',
          }}
        >
          AUDI
        </span>
        <span
          className="font-heading text-xl tracking-[0.12em] uppercase"
          style={{
            fontWeight: 800,
            background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.16em',
          }}
        >
          ORA
        </span>
        <span
          className="text-[9px] font-body tracking-widest uppercase ml-1 self-end mb-0.5"
          style={{ color: 'var(--color-text-muted)', letterSpacing: '0.22em' }}
        >
          ®
        </span>
      </div>
    </Link>
  )
}

// ─── Cart Icon ─────────────────────────────────────────────────────────────────
function CartIcon({ count }) {
  const navigate = useNavigate()
  return (
    <button
      id="navbar-cart-btn"
      onClick={() => navigate('/cart')}
      className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-colors hover:bg-white/5"
      aria-label={`Shopping cart, ${count} item${count !== 1 ? 's' : ''}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-muted)' }}>
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {count > 0 && (
        <span
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center font-body font-bold"
          style={{
            background: 'var(--color-primary)',
            fontSize: '10px',
            color: '#fff',
            boxShadow: '0 0 10px rgba(59,130,246,0.5)',
            animation: 'badgePop 0.3s cubic-bezier(0.68,-0.55,0.27,1.55)',
          }}
          aria-hidden="true"
        >
          {count > 9 ? '9+' : count}
        </span>
      )}
    </button>
  )
}

// ─── Nav Links ──────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Sound Lab', to: '/info/sound-lab' },
  { label: 'Story', to: '/info/about' },
  { label: 'Support', to: '/info/help' },
]

// ─── Navbar ─────────────────────────────────────────────────────────────────────
export default function Navbar() {
  const scrolled = useScrolled(30)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { totalItems } = useCart()
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 navbar-blur ${scrolled || mobileOpen ? 'scrolled' : ''}`}
      style={{
        backgroundColor: mobileOpen ? 'var(--color-background)' : undefined
      }}
      role="banner"
    >
      <div className="container-base">
        <nav
          className="flex items-center justify-between h-16 md:h-[72px]"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <AudioraLogo />

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link
                    to={link.to}
                    className="font-body text-sm font-medium transition-colors duration-200 tracking-wide"
                    style={{ color: location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="font-body text-sm font-medium text-text-muted hover:text-text-base transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop right: cart + shop */}
          <div className="hidden md:flex items-center gap-3">
            <CartIcon count={totalItems} />
            <Link
              to="/shop"
              className="btn-primary !py-2.5 !px-5 !text-sm"
              id="navbar-shop-btn"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <CartIcon count={totalItems} />
            <button
              id="mobile-menu-btn"
              className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border py-5 flex flex-col gap-4 animate-fade-in">
            {NAV_LINKS.map((link) => (
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="font-body text-base font-medium py-1 transition-colors"
                  style={{ color: location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-base font-medium text-text-muted hover:text-text-base transition-colors py-1"
                >
                  {link.label}
                </a>
              )
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <Link to="/shop" className="btn-primary !py-3 w-full justify-center text-center" id="mobile-shop-btn">
                Shop Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
