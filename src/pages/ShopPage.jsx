import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { PRODUCTS, FILTERS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useIntersectionObserver } from '../hooks/useScrollReveal'
import { getImageFilter } from '../utils/colorFilter'

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ rating, size = 'sm' }) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1)
  const sz = size === 'sm' ? 'text-xs' : 'text-sm'
  return (
    <div className={`flex items-center gap-0.5 ${sz}`} aria-label={`Rated ${rating} out of 5`}>
      {stars.map((s) => (
        <span key={s} className={s <= Math.round(rating) ? 'star-filled' : 'star-empty'}>
          ★
        </span>
      ))}
    </div>
  )
}

// ─── Product Visual ───────────────────────────────────────────────────────────
function ProductVisual({ product }) {
  const { accentFrom, accentTo, id, colors } = product
  const primaryColor = colors[0]
  const imgSrc = primaryColor?.image
  const cssFilter = imgSrc ? getImageFilter(id, primaryColor?.name) : null

  return (
    <div className="relative w-full flex items-center justify-center overflow-hidden" style={{ height: '220px' }} aria-hidden="true">
      {/* Background glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse 70% 60% at 50% 80%, ${accentFrom}1a 0%, transparent 70%)` }}
      />
      {imgSrc ? (
        /* Real product image with CSS color tinting */
        <img
          src={imgSrc}
          alt={`${product.name} — ${primaryColor.name}`}
          className="relative z-10 object-contain transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-2 drop-shadow-2xl"
          style={{
            height: '180px',
            width: 'auto',
            maxWidth: '90%',
            filter: cssFilter && cssFilter !== 'none'
              ? `${cssFilter} drop-shadow(0 8px 24px ${accentFrom}50)`
              : `drop-shadow(0 8px 24px ${accentFrom}50)`,
          }}
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      ) : (
        /* SVG Fallback */
        <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-36 h-32 drop-shadow-xl transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-2">
          <defs>
            <linearGradient id={`shop-grad-${id}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={accentFrom} />
              <stop offset="100%" stopColor={accentTo} />
            </linearGradient>
          </defs>
          <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#shop-grad-${id})`} strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#shop-grad-${id})`} opacity="0.9" />
          <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#shop-grad-${id})`} opacity="0.9" />
          <rect x="11" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
          <rect x="95" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
        </svg>
      )}
      {/* Waveform */}
      <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-40 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
        <polyline points="0,10 20,4 40,16 60,6 80,14 100,5 120,15 140,7 160,13 180,5 200,10"
          stroke={accentFrom} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      {/* Hover glow ring */}
      <div
        className="absolute inset-0 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px ${accentFrom}15` }}
      />
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, index }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)

  function handleQuickAdd(e) {
    e.stopPropagation()
    addItem(product, product.colors[0], 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  function handleViewProduct() {
    navigate(`/product/${product.id}`)
  }

  return (
    <article
      ref={ref}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer shop-product-card"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleViewProduct}
      aria-label={`${product.name} — $${product.price}`}
    >
      {/* Image area */}
      <div className="relative overflow-hidden">
        <ProductVisual product={product} />
        {/* Badge */}
        <div
          className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-xs font-body font-semibold z-20"
          style={{ background: product.badgeColor, border: `1px solid ${product.badgeBorder}`, color: product.accentFrom }}
        >
          {product.badge}
        </div>
        {/* Quick actions — always visible on mobile, hover-reveal on desktop */}
        <div
          className="absolute bottom-0 left-0 right-0 flex gap-2 p-3 transition-all duration-300 z-30"
          style={{
            opacity: hovered ? 1 : undefined,
            transform: hovered ? 'translateY(0)' : undefined,
          }}
          // On desktop: show on hover via CSS; on mobile: always visible
        >
          {/* Mobile always-visible strip; desktop uses group-hover via CSS */}
          <div className="flex gap-2 w-full md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:transition-all md:duration-300 opacity-100">
            <button
              onClick={handleQuickAdd}
              className="flex-1 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-body font-semibold transition-all duration-200 shop-quick-add-btn"
              style={{
                background: added ? 'rgba(34,197,94,0.2)' : `${product.accentFrom}20`,
                border: `1px solid ${added ? 'rgba(34,197,94,0.5)' : `${product.accentFrom}40`}`,
                color: added ? '#22c55e' : product.accentFrom,
                backdropFilter: 'blur(8px)',
              }}
              aria-label={`Quick add ${product.name} to cart`}
            >
              {added ? '✓ Added' : '+ Quick Add'}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleViewProduct() }}
              className="flex-1 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-body font-medium transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'var(--color-text)',
                backdropFilter: 'blur(8px)',
              }}
              aria-label={`View ${product.name} details`}
            >
              View
            </button>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        {/* Category + Name */}
        <div>
          <span
            className="font-body text-xs font-medium tracking-[0.14em] uppercase block mb-1"
            style={{ color: product.accentFrom }}
          >
            {product.category}
          </span>
          <h3 className="font-heading font-bold text-lg leading-tight" style={{ color: 'var(--color-text)' }}>
            {product.name}
          </h3>
          <p className="font-body text-xs mt-1 leading-relaxed line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
            {product.tagline}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Color variants */}
        <div className="flex items-center gap-1.5">
          {product.colors.map((c) => (
            <div
              key={c.name}
              title={c.name}
              className="w-4 h-4 rounded-full border-2 transition-transform hover:scale-125"
              style={{ background: c.hex, borderColor: 'rgba(255,255,255,0.15)' }}
              aria-label={c.name}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="font-body text-xs ml-1" style={{ color: 'var(--color-text-muted)' }}>
              +{product.colors.length - 3}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div
          className="flex items-center justify-between gap-3 mt-auto pt-4 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div>
            <span className="font-heading font-extrabold text-2xl" style={{ color: 'var(--color-text)' }}>
              ${product.price}
            </span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); handleViewProduct() }}
            className="btn-primary !py-2.5 !px-5 !text-sm shop-view-btn"
            style={{ background: `linear-gradient(135deg, ${product.accentFrom}, ${product.accentTo})` }}
          >
            View
          </button>
        </div>
      </div>
    </article>
  )
}

// ─── Filter Bar ───────────────────────────────────────────────────────────────
function FilterBar({ active, onChange }) {
  const indicatorRef = useRef(null)
  const containerRef = useRef(null)
  const btnRefs = useRef({})

  useEffect(() => {
    const activeBtn = btnRefs.current[active]
    const container = containerRef.current
    const indicator = indicatorRef.current
    if (!activeBtn || !container || !indicator) return
    const rect = activeBtn.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()
    indicator.style.left = `${rect.left - containerRect.left}px`
    indicator.style.width = `${rect.width}px`
  }, [active])

  return (
    <div className="flex justify-center w-full overflow-x-auto pb-1 scrollbar-hide">
      <div
        ref={containerRef}
        className="relative inline-flex items-center gap-1 p-1.5 rounded-2xl flex-shrink-0"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--color-border)' }}
        role="tablist"
        aria-label="Product filters"
      >
        {/* Sliding indicator */}
        <div
          ref={indicatorRef}
          className="absolute top-1.5 bottom-1.5 rounded-xl transition-all duration-350"
          style={{
            background: 'var(--color-primary)',
            boxShadow: '0 4px 20px rgba(59,130,246,0.35)',
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          aria-hidden="true"
        />
        {FILTERS.map((f) => (
          <button
            key={f.id}
            ref={(el) => { btnRefs.current[f.id] = el }}
            onClick={() => onChange(f.id)}
            role="tab"
            aria-selected={active === f.id}
            className="relative z-10 px-4 py-2 rounded-xl font-body text-sm font-medium transition-colors duration-200 whitespace-nowrap"
            style={{ color: active === f.id ? '#ffffff' : 'var(--color-text-muted)' }}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Shop Header ──────────────────────────────────────────────────────────────
function ShopHeader() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 })
  return (
    <div ref={ref} className="relative text-center py-12 sm:py-16 md:py-24 overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      {/* Grid lines decoration */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="relative container-base flex flex-col items-center gap-6">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-body font-medium tracking-[0.14em] uppercase"
          style={{
            background: 'rgba(59,130,246,0.1)',
            border: '1px solid rgba(59,130,246,0.25)',
            color: 'var(--color-accent)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          AUDIORA Collection
        </div>

        {/* Headline */}
        <h1
          className="font-heading font-extrabold leading-none tracking-tight"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
          }}
        >
          <span className="gradient-text text-glow">Sound,</span>{' '}
          <span style={{ color: 'var(--color-text)' }}>Perfected.</span>
        </h1>

        {/* Subtext */}
        <p
          className="font-body text-base leading-relaxed max-w-xl"
          style={{
            color: 'var(--color-text-muted)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
          }}
        >
          Eight premium headphones. One uncompromising standard. Choose your perfect listening experience.
        </p>
      </div>
    </div>
  )
}

// ─── Shop Page ────────────────────────────────────────────────────────────────
export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [displayProducts, setDisplayProducts] = useState(PRODUCTS)

  useEffect(() => {
    if (activeFilter === 'all') {
      setDisplayProducts(PRODUCTS)
    } else {
      setDisplayProducts(PRODUCTS.filter((p) => p.filters.includes(activeFilter)))
    }
  }, [activeFilter])

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      {/* Spacer for fixed navbar */}
      <div className="h-16 md:h-[72px]" />

      {/* Hero header */}
      <ShopHeader />

      {/* Filter + grid */}
      <section className="container-base pb-28">
        {/* Filter bar */}
        <div className="mb-12">
          <FilterBar active={activeFilter} onChange={setActiveFilter} />
        </div>

        {/* Result count */}
        <div className="flex items-center justify-between mb-8">
          <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <span style={{ color: 'var(--color-text)' }} className="font-semibold">{displayProducts.length}</span>{' '}
            {displayProducts.length === 1 ? 'product' : 'products'} found
          </p>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-body"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            Sorted by: Featured
          </div>
        </div>

        {/* Products grid */}
        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {displayProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-24">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
              style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}
            >
              🎧
            </div>
            <p className="font-heading font-bold text-xl" style={{ color: 'var(--color-text)' }}>No products found</p>
            <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>Try a different filter</p>
            <button onClick={() => setActiveFilter('all')} className="btn-ghost !py-2.5 !px-6 !text-sm mt-2">
              View All
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        {displayProducts.length > 0 && (
          <div
            className="flex flex-col items-center gap-4 mt-20 pt-12"
            style={{ borderTop: '1px solid var(--color-border)' }}
          >
            <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Free shipping on all orders · 30-day returns · 2-year warranty
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
