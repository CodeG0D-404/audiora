import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRelatedProducts } from '../data/products'

// ─── Confetti Canvas ──────────────────────────────────────────────────────────
function ConfettiCanvas() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#1d4ed8', '#a5b4fc', '#ffffff', '#e2e8f0']

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: -20,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 2 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 8 + 4,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        opacity: 1,
        gravity: 0.05 + Math.random() * 0.05,
        wobble: Math.random() * 0.05,
        wobblePhase: Math.random() * Math.PI * 2,
      }
    }

    // Burst particles at start
    for (let i = 0; i < 120; i++) {
      const p = createParticle()
      p.y = -Math.random() * 200
      p.vy = Math.random() * 3 + 1
      particlesRef.current.push(p)
    }

    let frame = 0
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      // Occasionally add more particles for 3 seconds
      if (frame < 180 && Math.random() < 0.3) {
        particlesRef.current.push(createParticle())
      }

      particlesRef.current = particlesRef.current.filter((p) => p.opacity > 0.01)

      particlesRef.current.forEach((p) => {
        p.vy += p.gravity
        p.x += p.vx + Math.sin(frame * p.wobble + p.wobblePhase) * 0.8
        p.y += p.vy
        p.rotation += p.rotationSpeed
        if (p.y > canvas.height * 0.7) p.opacity -= 0.02
        if (p.y > canvas.height + 40) { p.opacity = 0; return }

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.fillStyle = p.color

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      })

      animRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      aria-hidden="true"
    />
  )
}

// ─── Animated Checkmark ───────────────────────────────────────────────────────
function AnimatedCheckmark() {
  return (
    <div className="relative w-24 h-24 mx-auto">
      {/* Outer ring */}
      <div
        className="absolute inset-0 rounded-full animate-glow-pulse"
        style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.3)' }}
      />
      {/* SVG checkmark */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle
          cx="50" cy="50" r="44"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="4"
          strokeDasharray="276"
          strokeDashoffset="0"
          style={{
            animation: 'successRing 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
          }}
        />
        <path
          d="M28 52 L44 68 L72 36"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="60"
          strokeDashoffset="60"
          style={{
            animation: 'successCheck 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards',
          }}
        />
      </svg>
    </div>
  )
}

import { getImageFilter } from '../utils/colorFilter'

// ─── Related Product Card ─────────────────────────────────────────────────────
function RelatedCard({ product }) {
  const navigate = useNavigate()
  const primaryColor = product.colors?.[0]
  const imgSrc = primaryColor?.image
  const cssFilter = imgSrc ? getImageFilter(product.id, primaryColor?.name) : null

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer best-seller-card"
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/product/${product.id}`)}
    >
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: '140px', background: `radial-gradient(ellipse at 50% 70%, ${product.accentFrom}18 0%, transparent 70%)` }}
        aria-hidden="true"
      >
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={product.name}
            className="w-auto h-28 object-contain drop-shadow-xl pointer-events-none"
            style={{
              filter: cssFilter && cssFilter !== 'none'
                ? `${cssFilter} drop-shadow(0 6px 14px ${product.accentFrom}40)`
                : `drop-shadow(0 6px 14px ${product.accentFrom}40)`
            }}
          />
        ) : (
          <svg viewBox="0 0 120 100" fill="none" className="w-24 h-20">
            <defs>
              <linearGradient id={`success-grad-${product.id}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={product.accentFrom} />
                <stop offset="100%" stopColor={product.accentTo} />
              </linearGradient>
            </defs>
            <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#success-grad-${product.id})`} strokeWidth="4" strokeLinecap="round" fill="none" />
            <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#success-grad-${product.id})`} opacity="0.9" />
            <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#success-grad-${product.id})`} opacity="0.9" />
            <rect x="11" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
            <rect x="95" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
          </svg>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-heading font-bold text-sm mb-1" style={{ color: 'var(--color-text)' }}>{product.name}</h4>
        <div className="flex justify-between items-center">
          <span className="font-heading font-extrabold text-lg" style={{ color: 'var(--color-text)' }}>${product.price}</span>
          <span className="font-body text-xs px-2.5 py-1 rounded-full" style={{ background: `${product.accentFrom}20`, color: product.accentFrom }}>View</span>
        </div>
      </div>
    </div>
  )
}

// ─── Order Success Page ───────────────────────────────────────────────────────
export default function OrderSuccessPage() {
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)
  const orderNumber = useRef(`AUD-${Math.floor(100000 + Math.random() * 900000)}`).current
  const recommended = getRelatedProducts('x1-pro', 3)

  // Estimated delivery: 5 business days from now
  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + 7)
  const deliveryStr = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  useEffect(() => {
    window.scrollTo({ top: 0 })
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      {/* Confetti */}
      <ConfettiCanvas />

      {/* Navbar spacer */}
      <div className="h-16 md:h-[72px]" />

      {/* Background radial */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(59,130,246,0.1) 0%, transparent 70%)', zIndex: 5 }}
        aria-hidden="true"
      />

      <main className="relative z-20 flex-1 flex flex-col items-center justify-center py-20 px-6">

        {/* Success card */}
        <div
          className="glass-card rounded-3xl p-8 md:p-12 flex flex-col items-center gap-8 max-w-lg w-full text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.97)',
            transition: 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Checkmark */}
          <AnimatedCheckmark />

          {/* Text */}
          <div>
            <p
              className="font-body text-xs font-medium tracking-[0.18em] uppercase mb-3"
              style={{ color: 'var(--color-accent)' }}
            >
              Order Confirmed
            </p>
            <h1
              className="font-heading font-extrabold leading-tight mb-3"
              style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', color: 'var(--color-text)' }}
            >
              Thank you for your order.
            </h1>
            <p className="font-body text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Your AUDIORA headphones are being prepared with care. You'll receive a confirmation email shortly.
            </p>
          </div>

          {/* Order details */}
          <div
            className="w-full rounded-2xl overflow-hidden"
            style={{ border: '1px solid var(--color-border)' }}
          >
            {[
              { label: 'Order Number', value: orderNumber, accent: true },
              { label: 'Estimated Delivery', value: deliveryStr },
              { label: 'Shipping Method', value: 'Standard Delivery' },
              { label: 'Payment Status', value: 'Confirmed ✓', green: true },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors"
                style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--color-border)' : 'none' }}
              >
                <span className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>{row.label}</span>
                <span
                  className="font-body text-sm font-semibold"
                  style={{
                    color: row.green ? '#22c55e' : row.accent ? 'var(--color-accent)' : 'var(--color-text)',
                    fontFamily: row.accent ? 'var(--font-heading)' : undefined,
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full">
            <button
              onClick={() => navigate('/shop')}
              className="btn-primary flex-1 justify-center"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => window.print()}
              className="btn-ghost flex-1 justify-center"
            >
              Download Invoice
            </button>
          </div>

          {/* Track order link */}
          <button
            className="font-body text-sm underline underline-offset-4 transition-colors hover:text-white"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Track My Order →
          </button>
        </div>

        {/* Recommended section */}
        <div
          className="mt-16 w-full max-w-3xl"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          <p className="font-body text-xs font-medium tracking-[0.18em] uppercase text-center mb-2" style={{ color: 'var(--color-accent)' }}>
            You May Also Like
          </p>
          <h2 className="font-heading font-extrabold text-2xl text-center mb-8" style={{ color: 'var(--color-text)' }}>
            Explore more AUDIORA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recommended.map((p) => (
              <RelatedCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
