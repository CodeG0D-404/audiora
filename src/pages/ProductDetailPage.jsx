import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById, getRelatedProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useIntersectionObserver } from '../hooks/useScrollReveal'
import { getImageFilter } from '../utils/colorFilter'

// ─── Utilities ────────────────────────────────────────────────────────────────
function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={`text-sm ${i < Math.round(rating) ? 'star-filled' : 'star-empty'}`}>★</span>
        ))}
      </div>
      <span className="font-body text-sm font-medium" style={{ color: 'var(--color-text)' }}>{rating}</span>
      {count && <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>({count.toLocaleString()} reviews)</span>}
    </div>
  )
}

function RevealSection({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 })
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ─── Headphone Image (real photo + CSS filter tinting) ───────────────────────────────────────
function HeadphoneRender({ product, size = 'lg', colorOverride = null }) {
  const { accentFrom, accentTo, id } = product
  // colorOverride is a full color object {name, hex, image}
  const colorObj = colorOverride ?? product.colors[0]
  const imgSrc = colorObj?.image
  const cssFilter = imgSrc ? getImageFilter(id, colorObj?.name) : null
  const sizeClass = size === 'lg' ? 'w-64 h-56 md:w-80 md:h-72' : 'w-28 h-24'
  const imgHeight = size === 'lg' ? '240px' : '80px'

  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={`${product.name} headphones`}
        className={`object-contain drop-shadow-2xl ${size === 'lg' ? 'transition-transform duration-700' : ''}`}
        style={{
          height: imgHeight,
          width: 'auto',
          filter: cssFilter && cssFilter !== 'none'
            ? `${cssFilter} drop-shadow(0 12px 40px ${accentFrom}50)`
            : `drop-shadow(0 12px 40px ${accentFrom}50)`,
        }}
        loading="lazy"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
    )
  }

  // SVG fallback
  return (
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${sizeClass} drop-shadow-2xl`}>
      <defs>
        <linearGradient id={`pdp-grad-${id}-${size}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accentFrom} />
          <stop offset="100%" stopColor={accentTo} />
        </linearGradient>
        <filter id={`pdp-glow-${id}-${size}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#pdp-grad-${id}-${size})`} strokeWidth="4" strokeLinecap="round" fill="none" filter={`url(#pdp-glow-${id}-${size})`} />
      <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#pdp-grad-${id}-${size})`} opacity="0.9" />
      <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#pdp-grad-${id}-${size})`} opacity="0.9" />
      <rect x="11" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.3)" />
      <rect x="95" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.3)" />
    </svg>
  )
}

// ─── Spec Card ────────────────────────────────────────────────────────────────
function SpecCard({ icon, label, value, accent }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 })
  const [hovered, setHovered] = useState(false)
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card rounded-2xl p-5 flex flex-col gap-3 cursor-default transition-all duration-300"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.95)',
        transition: 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        borderColor: hovered ? `${accent}40` : undefined,
        boxShadow: hovered ? `0 8px 32px ${accent}15` : undefined,
      }}
    >
      <span className="text-2xl" aria-hidden="true" style={{ color: accent }}>{icon}</span>
      <div>
        <p className="font-body text-xs tracking-[0.12em] uppercase mb-1" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
        <p className="font-heading font-bold text-xl" style={{ color: 'var(--color-text)' }}>{value}</p>
      </div>
    </div>
  )
}

// ─── Feature Section ──────────────────────────────────────────────────────────
function FeatureSection({ feature, index, product }) {
  const isEven = index % 2 === 0
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.15 })
  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${!isEven ? 'md:[&>*:first-child]:order-2' : ''}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      {/* Text */}
      <div className="flex flex-col gap-5">
        <span className="font-body text-xs font-medium tracking-[0.18em] uppercase" style={{ color: product.accentFrom }}>
          Feature {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'var(--color-text)' }}>
          {feature.title}
        </h3>
        <p className="font-heading font-semibold text-lg" style={{ color: product.accentFrom }}>
          {feature.subtitle}
        </p>
        <p className="font-body text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          {feature.body}
        </p>
      </div>
      {/* Visual */}
      <div
        className="relative flex items-center justify-center rounded-3xl overflow-hidden"
        style={{
          height: '320px',
          background: `radial-gradient(ellipse at 50% 50%, ${product.accentFrom}12 0%, rgba(8,8,10,0) 70%)`,
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse 60% 50% at 50% 60%, ${product.accentFrom}1a 0%, transparent 70%)` }}
        />
        <div className="animate-float">
          <HeadphoneRender product={product} size="lg" />
        </div>
        {/* Spec overlay pill */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full font-body text-sm font-semibold whitespace-nowrap"
          style={{ background: `${product.accentFrom}20`, border: `1px solid ${product.accentFrom}40`, color: product.accentFrom }}
        >
          {feature.subtitle}
        </div>
      </div>
    </div>
  )
}

// ─── Review Card ─────────────────────────────────────────────────────────────
function ReviewCard({ review }) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={`text-sm ${i < review.rating ? 'star-filled' : 'star-empty'}`}>★</span>
        ))}
      </div>
      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        "{review.text}"
      </p>
      <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
        <span className="font-body text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{review.name}</span>
        <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{review.date}</span>
      </div>
    </div>
  )
}

// ─── Related Product Card ─────────────────────────────────────────────────────
function RelatedCard({ product }) {
  const navigate = useNavigate()
  return (
    <div
      className="glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer best-seller-card"
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/product/${product.id}`)}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ height: '160px', background: `radial-gradient(ellipse at 50% 80%, ${product.accentFrom}15 0%, transparent 70%)` }}
      >
        <HeadphoneRender product={product} size="sm" />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h4 className="font-heading font-bold text-base" style={{ color: 'var(--color-text)' }}>{product.name}</h4>
        <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{product.tagline}</p>
        <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
          <span className="font-heading font-extrabold text-lg" style={{ color: 'var(--color-text)' }}>${product.price}</span>
          <span className="font-body text-xs px-2.5 py-1 rounded-full" style={{ background: `${product.accentFrom}20`, color: product.accentFrom }}>
            View
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Sticky Purchase Panel ────────────────────────────────────────────────────
function StickyPanel({ product, selectedColor, selectedQty, onColorChange, onQtyChange, onAddToCart, onBuyNow, added }) {
  return (
    <div
      className="glass-card rounded-2xl p-6 flex flex-col gap-5 sticky top-24"
      style={{ border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Name & Price */}
      <div>
        <p className="font-body text-xs tracking-widest uppercase mb-1" style={{ color: product.accentFrom }}>{product.category}</p>
        <h2 className="font-heading font-extrabold text-xl leading-tight mb-2" style={{ color: 'var(--color-text)' }}>
          {product.name}
        </h2>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <p className="font-heading font-extrabold text-3xl mt-3" style={{ color: 'var(--color-text)' }}>
          ${product.price}
        </p>
        <p className="font-body text-xs mt-1" style={{ color: 'rgba(34,197,94,0.9)' }}>
          ✓ In Stock — Ships in 1-2 business days
        </p>
      </div>

      {/* Color selector */}
      <div>
        <p className="font-body text-xs font-semibold tracking-[0.1em] uppercase mb-3" style={{ color: 'var(--color-text-muted)' }}>
          Color — <span style={{ color: 'var(--color-text)' }}>{selectedColor.name}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => onColorChange(c)}
              title={c.name}
              aria-label={`Select color ${c.name}`}
              className="w-8 h-8 rounded-full transition-all duration-200"
              style={{
                background: c.hex,
                border: `2px solid ${selectedColor.name === c.name ? product.accentFrom : 'rgba(255,255,255,0.15)'}`,
                boxShadow: selectedColor.name === c.name ? `0 0 0 2px rgba(255,255,255,0.1), 0 0 12px ${product.accentFrom}50` : 'none',
                transform: selectedColor.name === c.name ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <p className="font-body text-xs font-semibold tracking-[0.1em] uppercase mb-3" style={{ color: 'var(--color-text-muted)' }}>
          Quantity
        </p>
        <div className="inline-flex items-center rounded-xl overflow-hidden" style={{ border: '1px solid var(--color-border)' }}>
          <button
            onClick={() => onQtyChange(Math.max(1, selectedQty - 1))}
            className="w-10 h-10 flex items-center justify-center font-body text-xl transition-colors hover:bg-white/5"
            style={{ color: 'var(--color-text)' }}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span
            className="w-12 h-10 flex items-center justify-center font-heading font-bold text-base tabular-nums"
            style={{ color: 'var(--color-text)', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)' }}
            aria-live="polite"
          >
            {selectedQty}
          </span>
          <button
            onClick={() => onQtyChange(selectedQty + 1)}
            className="w-10 h-10 flex items-center justify-center font-body text-xl transition-colors hover:bg-white/5"
            style={{ color: 'var(--color-text)' }}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-3">
        <button
          onClick={onBuyNow}
          className="btn-primary w-full justify-center text-base"
          style={{ background: `linear-gradient(135deg, ${product.accentFrom}, ${product.accentTo})` }}
        >
          Buy Now
        </button>
        <button
          onClick={onAddToCart}
          className="btn-ghost w-full justify-center text-base transition-all duration-200"
          style={{
            background: added ? 'rgba(34,197,94,0.08)' : undefined,
            borderColor: added ? 'rgba(34,197,94,0.4)' : undefined,
            color: added ? '#22c55e' : undefined,
          }}
        >
          {added ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>

      {/* Trust badges */}
      <div className="flex flex-col gap-2 pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
        {['Free shipping on all orders', '30-day free returns', '2-year warranty'].map((t) => (
          <div key={t} className="flex items-center gap-2">
            <span className="text-xs" style={{ color: product.accentFrom }}>✓</span>
            <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Product Detail Page ──────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const product = getProductById(id)
  const related = getRelatedProducts(id)

  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedQty, setSelectedQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [rotation, setRotation] = useState(0)
  const rotationRef = useRef(null)

  useEffect(() => {
    if (!product) return
    setSelectedColor(product.colors[0])
    setSelectedQty(1)
    setAdded(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id, product])

  // 360° rotation loop
  useEffect(() => {
    const tick = () => setRotation((r) => (r + 0.5) % 360)
    rotationRef.current = setInterval(tick, 16)
    return () => clearInterval(rotationRef.current)
  }, [])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ background: 'var(--color-background)' }}>
        <h1 className="font-heading font-bold text-3xl" style={{ color: 'var(--color-text)' }}>Product not found</h1>
        <button onClick={() => navigate('/shop')} className="btn-primary">Back to Shop</button>
      </div>
    )
  }

  function handleAddToCart() {
    addItem(product, selectedColor, selectedQty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  function handleBuyNow() {
    addItem(product, selectedColor, selectedQty)
    navigate('/cart')
  }

  if (!selectedColor) return null

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      {/* Navbar spacer */}
      <div className="h-16 md:h-[72px]" />

      {/* ── Hero Section ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden" aria-label="Product hero">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${product.accentFrom}12 0%, transparent 70%)` }}
          aria-hidden="true"
        />

        <div className="container-base py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Product visual */}
            <div className="flex flex-col gap-8">
              {/* Main render */}
              <div
                className="relative flex items-center justify-center rounded-3xl overflow-hidden"
                style={{
                  height: '420px',
                  background: `radial-gradient(ellipse at 50% 60%, ${product.accentFrom}18 0%, rgba(8,8,10,0) 70%)`,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {/* Ambient particles */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full animate-float"
                    style={{
                      background: product.accentFrom,
                      opacity: 0.3,
                      left: `${15 + i * 14}%`,
                      top: `${20 + (i % 3) * 20}%`,
                      animationDelay: `${i * 0.8}s`,
                      animationDuration: `${4 + i * 0.5}s`,
                    }}
                    aria-hidden="true"
                  />
                ))}
                <div className="animate-float drop-shadow-2xl" style={{ filter: `drop-shadow(0 0 50px ${product.accentFrom}40)` }}>
                  <HeadphoneRender product={product} size="lg" colorOverride={selectedColor} />
                </div>
                {/* Color indicator */}
                <div
                  className="absolute bottom-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: selectedColor.hex, border: '1px solid rgba(255,255,255,0.3)' }} />
                  <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{selectedColor.name}</span>
                </div>
              </div>

              {/* Gallery thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className="relative rounded-xl overflow-hidden transition-all duration-200"
                    style={{
                      height: '72px',
                      background: `radial-gradient(ellipse at 50% 60%, ${product.accentFrom}18 0%, rgba(8,8,10,0) 70%)`,
                      border: `1px solid ${selectedColor.name === c.name ? product.accentFrom : 'rgba(255,255,255,0.07)'}`,
                    }}
                    aria-label={`View ${c.name} variant`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <HeadphoneRender product={product} size="sm" colorOverride={c} />
                    </div>
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full" style={{ background: c.hex, border: '1px solid rgba(255,255,255,0.3)' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Sticky purchase panel */}
            <StickyPanel
              product={product}
              selectedColor={selectedColor}
              selectedQty={selectedQty}
              onColorChange={setSelectedColor}
              onQtyChange={setSelectedQty}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              added={added}
            />
          </div>
        </div>
      </section>

      {/* ── Highlights / Spec Cards ───────────────────────────────── */}
      <section className="py-20 md:py-28" aria-labelledby="specs-heading">
        <div className="container-base flex flex-col gap-12">
          <RevealSection className="text-center flex flex-col items-center gap-4">
            <span className="font-body text-xs font-medium tracking-[0.18em] uppercase" style={{ color: product.accentFrom }}>
              Engineering
            </span>
            <h2 id="specs-heading" className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--color-text)' }}>
              Every detail, <span className="gradient-text">perfected.</span>
            </h2>
          </RevealSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {product.highlights.map((h, i) => (
              <SpecCard key={h.label} icon={h.icon} label={h.label} value={h.value} accent={product.accentFrom} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 360° Showcase ─────────────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'var(--color-surface)' }}
        aria-labelledby="showcase-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${product.accentFrom}08 0%, transparent 70%)` }}
          aria-hidden="true"
        />
        <div className="container-base flex flex-col items-center gap-10">
          <RevealSection className="text-center flex flex-col items-center gap-3">
            <span className="font-body text-xs font-medium tracking-[0.18em] uppercase" style={{ color: product.accentFrom }}>
              360° Showcase
            </span>
            <h2 id="showcase-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
              View from every angle
            </h2>
          </RevealSection>
          <div className="relative flex items-center justify-center" style={{ height: '360px', width: '100%' }}>
            {/* Orbit ring */}
            <div
              className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full"
              style={{
                border: `1px dashed ${product.accentFrom}25`,
                transform: `rotateX(70deg) rotateZ(${rotation}deg)`,
                transition: 'transform 0ms linear',
              }}
              aria-hidden="true"
            />
            {/* Orbit dot */}
            <div
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: product.accentFrom,
                boxShadow: `0 0 12px ${product.accentFrom}`,
                top: '50%',
                left: '50%',
                transform: `translate(-50%, -50%) rotate(${rotation}deg) translateX(${typeof window !== 'undefined' && window.innerWidth >= 768 ? '192px' : '144px'})`,
                transition: 'transform 0ms linear',
              }}
              aria-hidden="true"
            />
            {/* Headphone — uses dedicated 360 image if available, otherwise selectedColor */}
            <div
              className="relative z-10"
              style={{
                filter: `drop-shadow(0 0 60px ${product.accentFrom}35)`,
                transform: `rotateY(${rotation * 0.3}deg)`,
                transition: 'transform 0ms linear',
              }}
            >
              {product.image360 ? (
                <img
                  src={product.image360}
                  alt={`${product.name} 360 view`}
                  style={{
                    height: '260px',
                    width: 'auto',
                    objectFit: 'contain',
                    filter: `${getImageFilter(product.id, product.colors[0]?.name) !== 'none' ? getImageFilter(product.id, product.colors[0]?.name) : ''} drop-shadow(0 12px 60px ${product.accentFrom}60)`.trim(),
                  }}
                  loading="lazy"
                />
              ) : (
                <HeadphoneRender product={product} size="lg" colorOverride={selectedColor} />
              )}
            </div>
            {/* Ambient glow */}
            <div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-8 rounded-full blur-2xl"
              style={{ background: product.accentFrom, opacity: 0.12 }}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ── Feature Sections ──────────────────────────────────────── */}
      <section className="py-20 md:py-28" aria-labelledby="features-heading">
        <div className="container-base flex flex-col gap-24">
          <RevealSection className="text-center flex flex-col items-center gap-3">
            <span className="font-body text-xs font-medium tracking-[0.18em] uppercase" style={{ color: product.accentFrom }}>
              Features
            </span>
            <h2 id="features-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
              Built different.
            </h2>
          </RevealSection>
          {product.features.map((f, i) => (
            <FeatureSection key={f.title} feature={f} index={i} product={product} />
          ))}
        </div>
      </section>

      {/* ── Specifications Table ──────────────────────────────────── */}
      <section
        className="py-20 md:py-24"
        style={{ background: 'var(--color-surface)' }}
        aria-labelledby="spec-table-heading"
      >
        <div className="container-base">
          <RevealSection className="mb-12">
            <span className="font-body text-xs font-medium tracking-[0.18em] uppercase block mb-3" style={{ color: product.accentFrom }}>
              Specifications
            </span>
            <h2 id="spec-table-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
              Technical details.
            </h2>
          </RevealSection>
          <div className="glass-card rounded-2xl overflow-hidden">
            {Object.entries(product.specs).map(([key, val], i, arr) => {
              const labels = {
                driver: 'Driver', anc: 'Noise Cancellation', battery: 'Battery Life',
                weight: 'Weight', latency: 'Latency', connectivity: 'Connectivity',
                frequency: 'Frequency Response', impedance: 'Impedance',
                chargingTime: 'Charging Time', fastCharge: 'Fast Charge',
              }
              return (
                <div
                  key={key}
                  className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--color-border)' : 'none' }}
                >
                  <span className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>{labels[key] || key}</span>
                  <span className="font-body text-sm font-semibold" style={{ color: 'var(--color-text)' }}>{val}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── What's in the Box ─────────────────────────────────────── */}
      <section className="py-20 md:py-24" aria-labelledby="box-heading">
        <div className="container-base">
          <RevealSection className="mb-12">
            <span className="font-body text-xs font-medium tracking-[0.18em] uppercase block mb-3" style={{ color: product.accentFrom }}>
              Included
            </span>
            <h2 id="box-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
              What's in the box.
            </h2>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {product.whatsInBox.map((item, i) => (
              <RevealSection key={item} delay={i * 60}>
                <div
                  className="glass-card rounded-xl px-5 py-4 flex items-center gap-4"
                  style={{ borderLeft: `2px solid ${product.accentFrom}40` }}
                >
                  <span className="text-lg" style={{ color: product.accentFrom }} aria-hidden="true">◎</span>
                  <span className="font-body text-sm font-medium" style={{ color: 'var(--color-text)' }}>{item}</span>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Customer Reviews ──────────────────────────────────────── */}
      <section
        className="py-20 md:py-24"
        style={{ background: 'var(--color-surface)' }}
        aria-labelledby="reviews-heading"
      >
        <div className="container-base flex flex-col gap-10">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-body text-xs font-medium tracking-[0.18em] uppercase block mb-3" style={{ color: product.accentFrom }}>
                Reviews
              </span>
              <h2 id="reviews-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
                What they're saying.
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className="text-xl star-filled">★</span>
                ))}
              </div>
              <span className="font-heading font-extrabold text-3xl" style={{ color: 'var(--color-text)' }}>{product.rating}</span>
              <span className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>{product.reviewCount.toLocaleString()} verified reviews</span>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {product.reviews.map((r, i) => (
              <RevealSection key={r.name} delay={i * 80}>
                <ReviewCard review={r} />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Products ──────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="py-20 md:py-24" aria-labelledby="related-heading">
          <div className="container-base flex flex-col gap-10">
            <RevealSection>
              <span className="font-body text-xs font-medium tracking-[0.18em] uppercase block mb-3" style={{ color: 'var(--color-accent)' }}>
                You May Also Like
              </span>
              <h2 id="related-heading" className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
                Explore more.
              </h2>
            </RevealSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {related.map((p, i) => (
                <RevealSection key={p.id} delay={i * 80}>
                  <RelatedCard product={p} />
                </RevealSection>
              ))}
            </div>
            <RevealSection className="text-center">
              <button onClick={() => navigate('/shop')} className="btn-ghost !py-3 !px-8">
                View All Products
              </button>
            </RevealSection>
          </div>
        </section>
      )}
    </div>
  )
}
