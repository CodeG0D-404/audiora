import { useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useScrollReveal'
import { Button } from '../ui/Button'
import { WooferCanvas } from '../ui/CanvasBackground'

export default function ClosingCTA() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 })

  useEffect(() => {
    if (!isVisible || !ref.current) return
    const elements = ref.current.querySelectorAll('.reveal')
    elements.forEach((el) => el.classList.add('visible'))
  }, [isVisible, ref])

  return (
    <section
      id="shop"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      aria-labelledby="closing-cta-heading"
    >
      {/* ── Background ──────────────────────────────────────── */}
      {/* Base surface */}
      <div
        className="absolute inset-0"
        style={{ background: 'var(--color-surface-2)' }}
        aria-hidden="true"
      />

      {/* Bass woofer membrane canvas — the hero background */}
      <WooferCanvas />

      {/* Deep central bloom — sits behind canvas to add warm color */}
      <div
        className="animate-pulse-ambient absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '1000px',
          height: '800px',
          background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(37,99,235,0.1) 0%, rgba(59,130,246,0.04) 50%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      {/* Edge vignette — frames the content and concentrates attention */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 110% 110% at 50% 50%, transparent 40%, rgba(8,8,10,0.75) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{ width: '400px', background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.45), transparent)' }}
        aria-hidden="true"
      />

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{ width: '300px', background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.25), transparent)' }}
        aria-hidden="true"
      />


      <div className="relative container-base flex flex-col items-center text-center gap-10">

        {/* Icon mark */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center reveal"
          style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)' }}
        >
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
            <circle cx="16" cy="16" r="14" stroke="url(#ctaGrad)" strokeWidth="1.5" />
            <path d="M8 18 C8 11 24 11 24 18" stroke="url(#ctaGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
            <rect x="6" y="17" width="4.5" height="7" rx="2.25" fill="url(#ctaGrad)" />
            <rect x="21.5" y="17" width="4.5" height="7" rx="2.25" fill="url(#ctaGrad)" />
            <defs>
              <linearGradient id="ctaGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60a5fa"/>
                <stop offset="100%" stopColor="#3b82f6"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <h2
            id="closing-cta-heading"
            className="font-heading font-extrabold leading-none tracking-tight reveal reveal-delay-1"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            <span style={{ color: 'var(--color-text)' }}>Your ears deserve</span>
            <br />
            <span className="gradient-text">the extraordinary.</span>
          </h2>
          <p
            className="font-body font-light leading-relaxed mx-auto max-w-lg reveal reveal-delay-2"
            style={{ fontSize: 'clamp(0.95rem, 2vw, 1.125rem)', color: 'var(--color-text-muted)' }}
          >
            Free shipping. 30-day returns. 2-year warranty. Everything you need to shop with complete confidence.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 reveal reveal-delay-3">
          <Button to="/shop" variant="primary" id="closing-shop-now-btn">
            Shop Now — From $129
          </Button>
          <Button to="/shop" variant="ghost" id="closing-explore-btn">
            View Full Collection
          </Button>
        </div>

        {/* Trust micro-copy */}
        <p
          className="font-body text-xs reveal reveal-delay-4"
          style={{ color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}
        >
          ✓ Free worldwide shipping &nbsp;·&nbsp; ✓ 30-day risk-free trial &nbsp;·&nbsp; ✓ 2-year warranty
        </p>
      </div>
    </section>
  )
}
