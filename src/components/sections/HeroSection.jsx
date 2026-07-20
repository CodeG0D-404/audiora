import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useCart } from '../../context/CartContext'
import { getProductById } from '../../data/products'

// ─── Audio Waveform Canvas ────────────────────────────────────────
function WaveformCanvas() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    // Multiple waveform layers for depth
    const layers = [
      { freq: 0.008, amp: 0.12, speed: 0.012, phase: 0, color: 'rgba(59,130,246,0.5)', width: 1.5 },
      { freq: 0.012, amp: 0.08, speed: 0.018, phase: Math.PI / 3, color: 'rgba(96,165,250,0.35)', width: 1.2 },
      { freq: 0.006, amp: 0.16, speed: 0.007, phase: Math.PI / 6, color: 'rgba(147,197,253,0.2)', width: 2.2 },
      { freq: 0.02, amp: 0.05, speed: 0.025, phase: Math.PI / 2, color: 'rgba(37,99,235,0.4)', width: 0.8 },
      { freq: 0.015, amp: 0.10, speed: 0.01, phase: Math.PI, color: 'rgba(59,130,246,0.25)', width: 1.8 },
    ]

    // Simulated "audio beat" envelope for dynamism
    let beat = 0
    let beatTarget = 0

    function drawFrame() {
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      // Slowly evolving beat simulation
      if (Math.random() < 0.02) beatTarget = 0.3 + Math.random() * 0.7
      beat += (beatTarget - beat) * 0.05
      beatTarget *= 0.97

      timeRef.current += 1

      layers.forEach((layer) => {
        const t = timeRef.current
        const yBase = H * 0.5
        const ampPx = H * layer.amp * (1 + beat * 0.6)

        ctx.beginPath()
        ctx.strokeStyle = layer.color
        ctx.lineWidth = layer.width
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'

        const points = 180
        for (let i = 0; i <= points; i++) {
          const x = (i / points) * W
          const progress = i / points

          // Multiple sine waves combined for organic look
          const y =
            yBase +
            Math.sin(progress * W * layer.freq + t * layer.speed + layer.phase) * ampPx +
            Math.sin(progress * W * layer.freq * 2.3 + t * layer.speed * 1.7 + layer.phase) * ampPx * 0.4 +
            Math.sin(progress * W * layer.freq * 0.5 + t * layer.speed * 0.8 + layer.phase + 1) * ampPx * 0.3

          // Fade edges
          const edgeFade = Math.min(progress * 6, 1) * Math.min((1 - progress) * 6, 1)
          const yFinal = yBase + (y - yBase) * edgeFade

          if (i === 0) ctx.moveTo(x, yFinal)
          else ctx.lineTo(x, yFinal)
        }
        ctx.stroke()
      })

      // ─────────────────────────────────────────────
      // Frequency Bar Visualization (Spectrum Analyzer)
      // ─────────────────────────────────────────────

      const isDesktop = W >= 768
      const barCount = isDesktop ? Math.min(280, Math.floor(W / 5.5)) : 80
      const gap = isDesktop ? 1.5 : 2
      const barMaxH = H * 0.26

      const totalGap = gap * (barCount - 1)
      const barW = Math.max(1, (W - totalGap) / barCount)

      for (let i = 0; i < barCount; i++) {

        const x = i * (barW + gap)

        // Every bar has its own animation speed & phase
        const speed = 0.02 + ((i * 13) % 11) * 0.004
        const phase = i * 4.713

        // Independent oscillators (NOT based on neighboring bars)
        const level =
          (
            Math.abs(Math.sin(timeRef.current * speed + phase)) * 0.45 +
            Math.abs(Math.sin(timeRef.current * speed * 1.7 + phase * 1.9)) * 0.30 +
            Math.abs(Math.cos(timeRef.current * speed * 2.6 + phase * 0.8)) * 0.25
          )

        // Random small flicker
        const flicker =
          Math.abs(Math.sin(timeRef.current * 0.15 + i * 8.7)) * 0.12

        const h =
          10 +
          (level + flicker) *
          barMaxH *
          (0.8 + beat * 0.4)

        const y = H - h

        const alpha = barMaxH > 0 ? Math.min(1, 0.16 + (h / barMaxH) * 0.14) : 0.16

        const grad = ctx.createLinearGradient(x, y, x, H)
        grad.addColorStop(0, `rgba(96,165,250,${alpha})`)
        grad.addColorStop(1, `rgba(37,99,235,${alpha * 0.25})`)

        ctx.fillStyle = grad

        ctx.beginPath()
        ctx.roundRect(
          x,
          y,
          barW,
          h,
          Math.min(1, barW / 2)
        )

        ctx.fill()
      }
      animRef.current = requestAnimationFrame(drawFrame)
    }

    drawFrame()
    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="waveform-canvas"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    />
  )
}

// ─── Hero Section ─────────────────────────────────────────────────
export default function HeroSection() {
  const navigate = useNavigate()
  const { addItem } = useCart()

  const handleBuyNow = () => {
    const product = getProductById('x1-pro')
    if (product) {
      addItem(product, product.colors[0], 1)
      navigate('/cart')
    }
  }

  return (
    <section
      id="hero"
      className="relative h-screen overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial background glow */}
      <div className="absolute inset-0 hero-radial-glow pointer-events-none" aria-hidden="true" />

      {/* Audio waveform canvas — the signature brand element */}
      <WaveformCanvas />

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 hero-bottom-fade pointer-events-none" aria-hidden="true" />

      {/* Main content */}
      <div className="relative z-10 container-base flex-1 flex flex-col pt-20 sm:pt-24 pb-8 lg:py-4 justify-center h-full min-h-full">

        {/* Responsive grid: 1-col mobile, 2-col tablet, 3-col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center gap-8 md:gap-6 xl:gap-12 w-full">

          {/* ── Left: Eyebrow + Headline + Copy + CTAs ───────── */}
          <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">

            {/* Eyebrow tag */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-body font-medium tracking-[0.14em] uppercase animate-fade-in"
              style={{
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
                color: 'var(--color-accent)',
                opacity: 0,
                animationDelay: '0.1s',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Introducing AUDIORA X1 Pro
            </div>

            {/* Main headline */}
            <h1
              className="font-heading font-extrabold leading-none tracking-tight animate-fade-up"
              style={{
                fontSize: 'clamp(1.6rem, 5vw, 2.8rem)',
                opacity: 0,
                animationDelay: '0.25s',
              }}
            >
              <span className="gradient-text text-glow block">Pure Sound.</span>
              <span className="block mt-2" style={{ color: 'var(--color-text)' }}>Zero Distractions.</span>
            </h1>

            {/* Supporting copy */}
            <p
              className="font-body font-light leading-relaxed animate-fade-up"
              style={{
                fontSize: 'clamp(0.875rem, 1.4vw, 1.0625rem)',
                color: 'var(--color-text-muted)',
                maxWidth: '32ch',
                opacity: 0,
                animationDelay: '0.45s',
              }}
            >
              Experience crystal-clear audio, adaptive noise cancellation, and effortless comfort in one elegant design.
            </p>

            {/* CTA Row */}
            <div
              className="flex flex-col sm:flex-row items-center gap-4 animate-fade-up"
              style={{ opacity: 0, animationDelay: '0.6s' }}
            >
              <Button onClick={handleBuyNow} variant="primary" id="hero-shop-now-btn">
                Buy Now
              </Button>
              <Button to="/shop" variant="ghost" id="hero-explore-btn">
                Collection
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </div>
          </div>

          {/* ── Center: Product image ────── */}
          <div
            className="relative flex items-center justify-center animate-fade-in"
            style={{ opacity: 0, animationDelay: '0.7s' }}
          >
            {/* Ambient glow behind headphones */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full animate-glow-pulse pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            {/* Product image */}
            <img
              src="/headphones-hero.png"
              alt="AUDIORA X1 Pro premium over-ear headphones in matte black with electric blue accent lighting"
              className="relative z-10 w-full max-w-[180px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-sm animate-float drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 0 60px rgba(59,130,246,0.3))' }}
              loading="eager"
            />
          </div>

          {/* ── Right: Specs panel — hidden on mobile, visible from lg ── */}
          <div
            className="hidden lg:flex flex-col gap-4 animate-fade-in w-full max-w-sm mx-auto lg:mx-0"
            style={{ opacity: 0, animationDelay: '0.9s' }}
          >
            {/* Panel label */}
            <div className="flex flex-col gap-1 mb-1 text-center lg:text-left">
              <span
                className="font-body text-xs font-medium tracking-[0.18em] uppercase"
                style={{ color: 'var(--color-accent)' }}
              >
                Technical Specs
              </span>
              <span
                className="font-heading font-bold text-xl"
                style={{ color: 'var(--color-text)' }}
              >
                AUDIORA X1 Pro
              </span>
            </div>

            {/* Spec rows — glass card */}
            <div className="hero-spec-panel rounded-2xl overflow-hidden">
              {[
                { label: 'Driver Size', value: '40mm', icon: '◉' },
                { label: 'Battery Life', value: '40hrs', icon: '⚡' },
                { label: 'Frequency Range', value: '5–40kHz', icon: '〰' },
                { label: 'ANC Reduction', value: '–42dB', icon: '◈' },
                { label: 'Impedance', value: '32Ω', icon: '⌁' },
                { label: 'Weight', value: '280g', icon: '◇' },
              ].map(({ label, value, icon }, i, arr) => (
                <div
                  key={label}
                  className="flex items-center justify-between px-5 py-3 group hover:bg-white/[0.03] transition-colors duration-200"
                  style={{
                    borderBottom: i < arr.length - 1
                      ? '1px solid var(--color-border-subtle)'
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-xs leading-none"
                      style={{ color: 'var(--color-accent)', opacity: 0.7 }}
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <span
                      className="font-body text-sm"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {label}
                    </span>
                  </div>
                  <span
                    className="font-heading font-bold text-base tabular-nums"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Subtle micro-copy */}
            <p
              className="font-body text-xs text-center lg:text-left pl-1"
              style={{ color: 'var(--color-text-muted)', opacity: 0.6 }}
            >
              Measured at reference level. Individual results may vary.
            </p>
          </div>
        </div>

        {/* Scroll indicator — hidden on small screens */}
        <div
          className="hidden md:flex flex-col items-center gap-2 mt-8 lg:mt-4 animate-fade-in"
          style={{ opacity: 0, animationDelay: '1.4s' }}
          aria-hidden="true"
        >
          <span
            className="font-body text-xs tracking-[0.2em] uppercase"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Scroll
          </span>
          <div className="w-px h-6 bg-gradient-to-b from-border to-transparent" />
        </div>
      </div>
    </section>
  )
}
