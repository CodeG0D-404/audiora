import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useIntersectionObserver } from '../hooks/useScrollReveal'
import { getImageFilter } from '../utils/colorFilter'

// ─── Categories Mapping ────────────────────────────────────────────────────────
const COLLECTIONS = {
  'wireless': {
    title: 'Wireless.',
    tagline: 'Untethered acoustic fidelity. Zero cords, zero compromise.',
    description: 'Our wireless line delivers stable Bluetooth connections, ultra low latency, and high-resolution codecs for studio-grade listening anywhere.',
    filterKey: 'wireless',
    glow: 'rgba(59, 130, 246, 0.15)'
  },
  'noise-cancelling': {
    title: 'Silence.',
    tagline: 'Adaptive noise cancellation. Silence the chaos, reveal the sound.',
    description: 'Block out the world with AI-mapped sound sensors measuring ambient frequency profiles to create an opposite sound wave.',
    filterKey: 'noise-cancelling',
    glow: 'rgba(139, 92, 246, 0.15)'
  },
  'sports': {
    title: 'Performance.',
    tagline: 'Secure fit. Sweat proof. Engineered for intensity.',
    description: 'Designed for running, training, and action. Water-sealed components, lightweight bands, and deep bass signatures to push you forward.',
    filterKey: 'sports',
    glow: 'rgba(249, 115, 22, 0.15)'
  },
  'limited-edition': {
    title: 'Artistry.',
    tagline: 'Artisan designs. Rarity defined. Collectible grade.',
    description: 'Serialized limited runs, premium custom finishes, gold accenting, and exclusive certificates. Made in partnership with visionaries.',
    filterKey: 'limited-edition',
    glow: 'rgba(251, 191, 36, 0.15)'
  }
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function CollectionProductCard({ product, index }) {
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

  const primaryColor = product.colors?.[0]
  const imgSrc = primaryColor?.image
  const cssFilter = imgSrc ? getImageFilter(product.id, primaryColor?.name) : null

  return (
    <article
      ref={ref}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer shop-product-card transition-all duration-350"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/product/${product.id}`)}
      aria-label={`${product.name} — $${product.price}`}
    >
      <div className="relative overflow-hidden flex items-center justify-center" style={{ height: '200px' }}>
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={product.name}
            className="w-auto h-40 object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2 pointer-events-none"
            style={{
              filter: cssFilter && cssFilter !== 'none'
                ? `${cssFilter} drop-shadow(0 8px 20px ${product.accentFrom}40)`
                : `drop-shadow(0 8px 20px ${product.accentFrom}40)`
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 120 100" fill="none" className="w-32 h-28 drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2">
              <defs>
                <linearGradient id={`coll-grad-${product.id}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={product.accentFrom} />
                  <stop offset="100%" stopColor={product.accentTo} />
                </linearGradient>
              </defs>
              <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#coll-grad-${product.id})`} strokeWidth="4" strokeLinecap="round" fill="none" />
              <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#coll-grad-${product.id})`} opacity="0.9" />
              <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#coll-grad-${product.id})`} opacity="0.9" />
            </svg>
          </div>
        )}
        
        {/* Quick add on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 flex gap-2 p-3 transition-all duration-400 z-30"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)' }}
        >
          <button
            onClick={handleQuickAdd}
            className="flex-1 py-2 rounded-xl text-xs font-body font-semibold transition-all duration-200"
            style={{
              background: added ? 'rgba(34,197,94,0.2)' : `${product.accentFrom}20`,
              border: `1px solid ${added ? 'rgba(34,197,94,0.5)' : `${product.accentFrom}40`}`,
              color: added ? '#22c55e' : product.accentFrom,
            }}
          >
            {added ? '✓ Added' : '+ Quick Add'}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5 flex-1 pt-0">
        <div>
          <span className="font-body text-xs font-medium uppercase block mb-1" style={{ color: product.accentFrom }}>
            {product.category}
          </span>
          <h3 className="font-heading font-bold text-lg leading-tight" style={{ color: 'var(--color-text)' }}>
            {product.name}
          </h3>
          <p className="font-body text-xs mt-1 leading-relaxed line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
            {product.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 mt-auto pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <span className="font-heading font-extrabold text-xl" style={{ color: 'var(--color-text)' }}>
            ${product.price}
          </span>
          <span className="font-body text-xs font-semibold" style={{ color: product.accentFrom }}>
            View Details →
          </span>
        </div>
      </div>
    </article>
  )
}

// ─── Collection Page ──────────────────────────────────────────────────────────
export default function CollectionPage() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const collection = COLLECTIONS[categoryId]

  const [headerRef, headerVisible] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [categoryId])

  if (!collection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ background: 'var(--color-background)' }}>
        <h1 className="font-heading font-bold text-3xl" style={{ color: 'var(--color-text)' }}>Collection not found</h1>
        <button onClick={() => navigate('/shop')} className="btn-primary">Back to Shop</button>
      </div>
    )
  }

  const categoryProducts = PRODUCTS.filter((p) => p.filters.includes(collection.filterKey))

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      {/* Navbar spacer */}
      <div className="h-16 md:h-[72px]" />

      {/* Hero category header */}
      <header className="relative py-20 md:py-28 overflow-hidden text-center">
        {/* Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${collection.glow} 0%, transparent 70%)` }}
          aria-hidden="true"
        />

        <div ref={headerRef} className="container-base flex flex-col items-center gap-5 relative z-10">
          <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>
            Collection
          </span>
          <h1
            className="font-heading font-extrabold tracking-tight"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              color: 'var(--color-text)',
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease'
            }}
          >
            <span className="gradient-text">{collection.title}</span> Reimagined.
          </h1>
          <p
            className="font-body text-base max-w-xl leading-relaxed"
            style={{
              color: 'var(--color-text-muted)',
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s'
            }}
          >
            {collection.description}
          </p>
        </div>
      </header>

      {/* Grid */}
      <section className="container-base pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryProducts.map((p, i) => (
            <CollectionProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div className="flex flex-col items-center gap-6 mt-20 pt-10" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Explore other sound solutions in our comprehensive store.
          </p>
          <button onClick={() => navigate('/shop')} className="btn-ghost !py-2.5 !px-6 !text-sm">
            View All Products
          </button>
        </div>
      </section>
    </div>
  )
}
