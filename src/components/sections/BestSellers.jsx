import { useEffect } from 'react'
import { BestSellersCanvas } from '../ui/CanvasBackground'
import { useNavigate } from 'react-router-dom'
import { useIntersectionObserver } from '../../hooks/useScrollReveal'
import { Button } from '../ui/Button'
import { PRODUCTS as ALL_PRODUCTS } from '../../data/products'
import { getImageFilter } from '../../utils/colorFilter'

// ─── Product data ─────────────────────────────────────────────────
const BESTSELLER_IDS = ['x1-pro', 'air', 'studio-s']
const PRODUCTS = ALL_PRODUCTS.filter((p) => BESTSELLER_IDS.includes(p.id)).map((p) => ({
  ...p,
  price: `$${p.price}`,
  specs: p.highlights.slice(0, 3).map((h) => h.value),
}))

// ─── Product Visual ────────────────────────────────────────────────
function ProductVisual({ product }) {
  const { accentFrom, accentTo, id, colors } = product
  const primaryColor = colors?.[0]
  const imgSrc = primaryColor?.image
  const cssFilter = imgSrc ? getImageFilter(id, primaryColor?.name) : null

  return (
    <div
      className="relative w-full flex items-center justify-center"
      style={{ height: '200px' }}
      aria-hidden="true"
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 rounded-t-2xl"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 80%, ${accentFrom}22 0%, transparent 70%)`,
        }}
      />

      {imgSrc ? (
        <img
          src={imgSrc}
          alt={`${product.name} headphones`}
          className="relative z-10 object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-1"
          style={{
            height: '160px',
            width: 'auto',
            filter: cssFilter && cssFilter !== 'none'
              ? `${cssFilter} drop-shadow(0 8px 24px ${accentFrom}50)`
              : `drop-shadow(0 8px 24px ${accentFrom}50)`,
          }}
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      ) : (
        /* SVG fallback */
        <svg
          viewBox="0 0 120 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-32 h-28 drop-shadow-xl"
        >
          <defs>
            <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={accentFrom} />
              <stop offset="100%" stopColor={accentTo} />
            </linearGradient>
          </defs>
          <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#grad-${id})`} strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#grad-${id})`} opacity="0.9" />
          <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#grad-${id})`} opacity="0.9" />
          <rect x="11" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
          <rect x="95" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
        </svg>
      )}

      {/* Subtle waveform line */}
      <svg
        viewBox="0 0 200 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 w-40 opacity-30"
      >
        <polyline
          points="0,10 20,4 40,16 60,6 80,14 100,5 120,15 140,7 160,13 180,5 200,10"
          stroke={accentFrom}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────
function ProductCard({ product, delay }) {
  const navigate = useNavigate()
  const {
    id, name, category, tagline, price, badge,
    badgeColor, badgeBorder, accentFrom, accentTo,
    specs,
  } = product

  return (
    <article
      className="best-seller-card glass-card rounded-2xl overflow-hidden flex flex-col group reveal"
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`AUDIORA ${name} — ${price}`}
    >
      {/* Visual area */}
      <ProductVisual product={product} />

      {/* Card body */}
      <div className="flex flex-col gap-4 p-6 pt-4 flex-1">

        {/* Category badge + name */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span
              className="font-body text-xs font-medium tracking-[0.15em] uppercase"
              style={{ color: accentFrom }}
            >
              {category}
            </span>
            <h3
              className="font-heading font-bold text-xl"
              style={{ color: 'var(--color-text)' }}
            >
              AUDIORA {name}
            </h3>
          </div>
          <span
            className="px-2.5 py-1 rounded-full text-xs font-body font-medium whitespace-nowrap"
            style={{
              background: badgeColor,
              border: `1px solid ${badgeBorder}`,
              color: accentFrom,
            }}
          >
            {badge}
          </span>
        </div>

        {/* Tagline */}
        <p
          className="font-body text-sm leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {tagline}
        </p>

        {/* Spec chips */}
        <div className="flex flex-wrap gap-2">
          {specs.map((spec) => (
            <span
              key={spec}
              className="px-2.5 py-1 rounded-lg text-xs font-body"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <span
            className="font-heading font-extrabold text-2xl"
            style={{ color: 'var(--color-text)' }}
          >
            {price}
          </span>
          <button
            onClick={() => navigate(`/product/${id}`)}
            id={`best-seller-shop-${id}`}
            className="btn-primary py-2.5 px-5 text-sm"
            style={{
              background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})`,
            }}
          >
            Shop Now
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── Best Sellers Section ─────────────────────────────────────────
export default function BestSellers() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.08 })

  useEffect(() => {
    if (!isVisible || !ref.current) return
    const elements = ref.current.querySelectorAll('.reveal')
    elements.forEach((el) => el.classList.add('visible'))
  }, [isVisible, ref])

  return (
    <section
      id="best-sellers"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      aria-labelledby="best-sellers-heading"
    >
      {/* ── Background Layer Stack ──────────────────────────────── */}
      {/* Base surface */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--color-surface-2)' }} aria-hidden="true" />

      {/* Animated canvas — musical notes + spectrum bars */}
      <BestSellersCanvas />

      {/* Deep left glow orb */}
      <div
        className="animate-pulse-ambient absolute pointer-events-none rounded-full"
        style={{
          width: '700px',
          height: '700px',
          top: '-15%',
          left: '-18%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.09) 0%, rgba(37,99,235,0.04) 40%, transparent 70%)',
          filter: 'blur(70px)',
        }}
        aria-hidden="true"
      />

      {/* Deep right glow orb */}
      <div
        className="animate-pulse-ambient-alt absolute pointer-events-none rounded-full"
        style={{
          width: '600px',
          height: '600px',
          bottom: '-20%',
          right: '-15%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.07) 0%, rgba(59,130,246,0.03) 45%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      {/* Top edge accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{ width: '380px', background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.4), transparent)' }}
        aria-hidden="true"
      />

      {/* Bottom vignette */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(8,8,10,0.5))' }}
        aria-hidden="true"
      />

      <div className="relative container-base flex flex-col gap-14">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span
              className="font-body text-xs font-medium tracking-[0.18em] uppercase reveal"
              style={{ color: 'var(--color-accent)' }}
            >
              Best Sellers
            </span>
            <h2
              id="best-sellers-heading"
              className="font-heading font-extrabold leading-tight reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-text)' }}
            >
              Our Most Loved{' '}
              <span className="gradient-text">Headphones.</span>
            </h2>
            <p
              className="font-body text-sm leading-relaxed max-w-md reveal reveal-delay-2"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Crafted for audiophiles, worn by everyone. Three distinct experiences — one uncompromising standard.
            </p>
          </div>

          <div className="reveal reveal-delay-2">
            <Button to="/shop" variant="ghost" id="best-sellers-collection-btn">
              View Full Collection
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Product cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} delay={i * 130} />
          ))}
        </div>

        {/* Bottom section CTA */}
        <div className="flex flex-col items-center gap-5 pt-4 reveal reveal-delay-4">
          <p
            className="font-body text-sm text-center"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Free shipping on all orders · 30-day returns · 2-year warranty
          </p>
          <Button to="/shop" variant="primary" id="best-sellers-shop-all-btn">
            Shop All Headphones
          </Button>
        </div>
      </div>
    </section>
  )
}
